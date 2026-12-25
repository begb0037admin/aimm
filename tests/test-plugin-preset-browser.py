from pathlib import Path
import os, tempfile
from playwright.sync_api import sync_playwright
import json, urllib.parse, hashlib
REPO=Path(__file__).resolve().parent.parent
BASE='http://127.0.0.1:8001'
def preset(name,category):
    data={'name':name,'plugin':'Decapitator','publisher':'Soundtoys','category':category,'formats':['Soundtoys preset'],'source':'installed vendor preset folder'}
    data['id']=hashlib.sha256(('Soundtoys\0Decapitator\0'+category+'\0'+name).encode()).hexdigest()[:20]
    return data
rows=[preset('DarkFat','01 Bass'),preset('Beefy','01 Bass'),preset('DarkFatMix','04 Guitar')]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('AIMM_CHROMIUM_PATH'),args=['--no-sandbox','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':1600,'height':1000});errors=[];requests=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  u=r.request.url
  if not u.startswith(BASE+'/'):return r.fulfill(status=503,body='external blocked')
  parts=urllib.parse.urlsplit(u);path=parts.path
  if path=='/api/hope/plugin-presets':
   q=urllib.parse.parse_qs(parts.query);plugin=q.get('plugin',[''])[0];pub=q.get('publisher',[''])[0];query=q.get('q',[''])[0]
   requests.append((plugin,pub,query))
   candidates=rows if plugin=='Decapitator' and pub=='Soundtoys' else []
   found=[x for x in candidates if not query or query.replace(' ','').lower() in (x['name']+x['category']).replace(' ','').lower()]
   return r.fulfill(json={'ok':True,'schema_version':1,'plugin':plugin,'publisher':pub,'count':len(found),'total_for_plugin':len(candidates),'rows':found,'truncated':False,'catalogue_count':3,'catalogue_plugins':1,'providers':['Soundtoys']})
  if path.startswith(('/api/','/kb/')):return r.fulfill(status=503,body='fixture')
  file=(REPO/(path.lstrip('/') if path.startswith('/docs/knowledge/') else 'standalone/assets/'+path.lstrip('/'))).resolve()
  if not file.is_file() or REPO not in file.parents:return r.fulfill(status=404)
  mime={'.html':'text/html','.js':'application/javascript','.json':'application/json','.md':'text/plain','.woff2':'font/woff2'}.get(file.suffix,'application/octet-stream')
  body=file.read_bytes()
  if path=='/index.html':body=body.replace(b'</head>',b'<script>window.__AIMM_PRIVATE_ALLOWED=new Set(["search_plugin_presets","set_plugin_preset","open_plugin_edit"]);</script></head>')
  return r.fulfill(body=body,content_type=mime)
 p.route('**/*',route);p.goto(BASE+'/index.html')
 p.evaluate("""async()=>{await handleToolCall('switch_tab',{tab:'mixbus'});const pick=allPlugins().find(x=>x.n==='Decapitator');STATE.chain['808']=[{...pick}];renderChain();saveState();}""")
 panel=p.locator('#busGrid .chain-panel[data-bus="808"]')
 opened=p.evaluate("""async()=>await handleToolCall('open_plugin_edit',{bus:'808',position:1})""")
 assert opened['ok'] and opened['plugin']=='Decapitator'
 panel.get_by_role('radio',name='DarkFat 01 Bass · Soundtoys preset',exact=True).wait_for()
 assert panel.locator('.preset-option').count()==3
 panel.locator('.preset-search').fill('dark fat')
 assert panel.locator('.preset-option').count()==2
 panel.get_by_role('radio',name='DarkFat 01 Bass · Soundtoys preset',exact=True).click()
 assert panel.get_by_role('radio',name='DarkFat 01 Bass · Soundtoys preset',exact=True).get_attribute('aria-checked')=='true'
 assert p.evaluate("STATE.chain['808'][0].preset.name")=='DarkFat'
 assert p.evaluate("mixBusExportPlan('logic').buses[2].plugins[0].preset.name")=='DarkFat'
 p.wait_for_function("JSON.parse(localStorage.getItem('trapMasterState_v1')).chain['808'][0].preset.name==='DarkFat'")
 assert not panel.locator('.chain-edit-actions .save').is_enabled()
 panel.locator('.chain-edit-actions .cancel').click()
 assert p.evaluate("STATE.chain['808'][0].preset.name")=='DarkFat'
 panel.locator('.chain-panel-edit').click()
 assert panel.get_by_role('radio',name='DarkFat 01 Bass · Soundtoys preset',exact=True).get_attribute('aria-checked')=='true'
 panel.locator('.preset-clear').click()
 assert p.evaluate("STATE.chain['808'][0].preset||null") is None
 panel.get_by_role('radio',name='DarkFat 01 Bass · Soundtoys preset',exact=True).click()
 panel.locator('.chain-edit-actions .cancel').click()
 assert p.locator('#busGrid .chain-preset-chip').inner_text().strip()=='Preset\nDarkFat\n· 01 Bass'
 assert p.evaluate("STATE.chain['808'][0].preset.name")=='DarkFat'
 result=p.evaluate("""async()=>await handleToolCall('search_plugin_presets',{plugin:'Decapitator',publisher:'Soundtoys',query:'bass'})""")
 assert result['ok'] and result['count']==2 and result['manual']['url'].startswith('https://store.soundtoys.com/')
 bad=p.evaluate("""async()=>await handleToolCall('set_plugin_preset',{bus:'808',position:1,preset_id:'not-a-real-id'})""")
 assert not bad['ok'] and p.evaluate("STATE.chain['808'][0].preset.name")=='DarkFat'
 good=p.evaluate("""async(args)=>await handleToolCall('set_plugin_preset',args)""",{'bus':'808','position':1,'preset_id':rows[1]['id']})
 assert good['ok'] and p.evaluate("STATE.chain['808'][0].preset.name")=='Beefy'
 p.evaluate("""async()=>await handleToolCall('set_plugin_settings',{bus:'808',position:1,settings:'Drive: 1\\nMix: 20%'})""")
 plan=p.evaluate("mixBusExportPlan('logic')")
 assert plan['buses'][2]['plugins'][0]['preset']['name']=='Beefy'
 assert plan['buses'][2]['plugins'][0]['settings'][1]=={'parameter':'Mix','value':'20%'}
 md=p.evaluate("mixBusExportMarkdown(mixBusExportPlan('logic'))")
 assert 'Load exact verified preset first: Beefy' in md and 'Mix: 20%' in md and 'overrides only' in md
 assert p.evaluate("buildContextSummary().chain['808'][0]").find('Beefy')>=0
 assert 'Bass / 808' in md and 'keep them separate' in md
 added=p.evaluate("""async()=>await handleToolCall('add_plugin_to_bus',{bus:'808',plugin:'Devil-Loc'})""")
 assert added['ok'],added
 tiles=p.locator('#busGrid .chain-item[data-bus="808"]')
 assert tiles.count()==2 and 'Devil-Loc' in tiles.nth(1).get_attribute('aria-label')
 moved=p.evaluate("""async()=>await handleToolCall('move_plugin',{bus:'808',from:2,to:1})""")
 assert moved['ok'] and 'Devil-Loc' in tiles.nth(0).get_attribute('aria-label')
 removed=p.evaluate("""async()=>await handleToolCall('remove_plugin_from_bus',{bus:'808',position:1})""")
 assert removed['ok'] and tiles.count()==1 and 'Decapitator' in tiles.nth(0).get_attribute('aria-label')

 panel.locator('.chain-panel-edit').click()
 panel.get_by_role('radio',name='DarkFat 01 Bass · Soundtoys preset',exact=True).click()
 p.screenshot(path=str(Path(tempfile.gettempdir())/'aimm-preset-picker.png'),full_page=True)
 assert not errors,errors
 print('PASS searchable installed presets, separate manual, immediate preset select, persistence, clear, export without Save, validated voice tool, pin overrides, export, context and no browser errors')
 b.close()
