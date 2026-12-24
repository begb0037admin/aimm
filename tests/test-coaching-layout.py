from pathlib import Path
import os, tempfile
from playwright.sync_api import sync_playwright
REPO=Path(__file__).resolve().parent.parent
BASE='https://aimm-layout-fixture.test'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('AIMM_CHROMIUM_PATH'),args=['--no-sandbox','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':1600,'height':1000}); errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  u=r.request.url
  if not u.startswith(BASE+'/'):return r.fulfill(status=503,body='external blocked')
  path=u[len(BASE):].split('?',1)[0]
  if path.startswith(('/api/','/kb/')):return r.fulfill(status=503,body='fixture')
  file=(REPO/(path.lstrip('/') if path.startswith('/docs/knowledge/') else 'standalone/assets/'+path.lstrip('/'))).resolve()
  if not file.is_file() or REPO not in file.parents:return r.fulfill(status=404)
  mime={'.html':'text/html','.js':'application/javascript','.json':'application/json','.md':'text/plain','.woff2':'font/woff2'}.get(file.suffix,'application/octet-stream')
  return r.fulfill(body=file.read_bytes(),content_type=mime)
 p.route('**/*',route);p.goto(BASE+'/index.html')
 p.evaluate("""async()=>{await handleToolCall('switch_tab',{tab:'mixbus'});const entries=[['master','VU Meter','Metering only; monitor average level.\u000aThis is not an integrated loudness or true-peak meter.'],['vocal','R-Vox','Gate: off\u000aCompression: adjust for 2–4 dB gain reduction on peaks\u000aMatch output level'],['808','Decapitator','Drive: 1\u000aMix: 20%\u000aPunish: off\u000aMatch output level; bypass if unnecessary'],['drums','R-Comp','Ratio: 2:1\u000aAttack: 30 ms\u000aRelease: 100 ms\u000aThreshold: aim for 1–2 dB gain reduction\u000aMatch output level'],['fx','R-Verb','Plate reverb\u000aDecay: 1.2 s\u000aWet: 100% on a dedicated send return\u000aRaise send to taste']];for(const [bus,plugin,notes] of entries){const pick=allPlugins().find(x=>x.n===plugin);if(!pick)throw Error(plugin);STATE.chain[bus]=[{...pick,notes}];}renderChain();}""".replace('\u000a','\\n'))
 p.locator('#busGrid .chain-coach-note').first.wait_for()
 assert p.locator('#busGrid .chain-coach-note').count()==5
 assert p.locator('[data-bus="master"] .chain-setting-plain').inner_text()=='Metering only; monitor average level.'
 assert p.locator('[data-bus="vocal"] .chain-coach-note').inner_text().endswith('Match output level')
 assert p.locator('[data-bus="808"] .chain-setting-value').count()==3
 assert p.locator('[data-bus="808"] .chain-setting-value').first.evaluate("x=>getComputedStyle(x).fontSize")==p.locator('[data-bus="master"] .chain-setting-plain').evaluate("x=>getComputedStyle(x).fontSize")
 assert p.locator('[data-bus="808"] .chain-coach-note').bounding_box()['x']>p.locator('[data-bus="808"] .chain-settings').bounding_box()['x']
 old=p.evaluate("STATE.chain['808'][0].notes")
 p.locator('[data-bus="808"] .chain-panel-edit').click()
 assert p.locator('[data-bus="808"] .chain-setting-input').count()==4
 p.locator('[data-bus="808"] .chain-edit-actions .save').click()
 assert p.evaluate("STATE.chain['808'][0].notes")==old
 p.evaluate("hopeNativeThinkingSet(true)")
 assert p.locator('[data-native-thinking]').count()==1
 p.evaluate("aichatRender()")
 assert p.locator('[data-native-thinking]').count()==1
 p.evaluate("hopeNativeThinkingSet(false)")
 assert p.locator('[data-native-thinking]').count()==0
 plan=p.evaluate("mixBusExportPlan('logic')")
 assert plan['schema_version']==1 and len(plan['buses'])==5
 assert plan['buses'][2]['plugins'][0]['name']=='Decapitator'
 assert plan['buses'][2]['plugins'][0]['settings'][1]=={'parameter':'Mix','value':'20%'}
 assert plan['buses'][2]['plugins'][0]['coaching_notes']==['Match output level; bypass if unnecessary']
 md=p.evaluate("mixBusExportMarkdown(mixBusExportPlan('logic'))")
 assert 'Do not replace' in md and 'Decapitator' in md and 'Mix: 20%' in md and 'Hope’s note' in md
 import zipfile
 before=p.evaluate("JSON.stringify(STATE.chain)")
 with p.expect_download() as dl:result=p.evaluate("async()=>await handleToolCall('export_mixbus_plan',{})")
 assert result['card_ready'] and result['download_started'] and result['plugin_count']==5
 assert dl.value.suggested_filename=='AIMM-MixBus-all.zip'
 with zipfile.ZipFile(dl.value.path()) as z:
  assert z.testzip() is None
  names=z.namelist();assert names==['AIMM-MixBus-logic.md','AIMM-MixBus-splice.md','AIMM-MixBus-ace.md']
  docs=[z.read(n).decode('utf-8') for n in names]
  assert 'Audio Unit' in docs[0] and 'Rheo' in docs[1] and 'MCP/CLI' in docs[2]
  for doc in docs:assert 'Decapitator' in doc and 'Mix: 20%' in doc and 'Hope’s note' in doc
 assert p.evaluate("JSON.stringify(STATE.chain)")==before
 assert p.get_by_role('link',name='Download again (.zip)').count()==1
 p.evaluate("STATE.chain['808']=[];renderChain();saveState()")
 with p.expect_download() as dl:p.get_by_role('link',name='Download again (.zip)').click()
 with zipfile.ZipFile(dl.value.path()) as z:assert 'Decapitator' in z.read('AIMM-MixBus-logic.md').decode()
 p.reload();p.get_by_role('link',name='Download again (.zip)').wait_for()
 with p.expect_download() as dl:p.get_by_role('link',name='Download again (.zip)').click()
 with zipfile.ZipFile(dl.value.path()) as z:assert z.namelist()==names and 'Decapitator' in z.read(names[0]).decode()
 p.wait_for_function("YT_KB.loaded && YT_KB.videos.some(x=>x.video_id==='5-e-72xajrQ')")
 for query,vid in [('ACE Studio MCP effects chain','5-e-72xajrQ'),('Splice Create Rheo mixers and plugins','cl53-VFNFmA')]:
  result=p.evaluate("async(q)=>await handleToolCall('search_yt_knowledge',{query:q})",query)
  assert any(x['video_id']==vid and x['source_type']=='daw_reference' for x in result['results'])
  note=p.evaluate("async(id)=>await handleToolCall('read_yt_knowledge',{video_id:id,query:'plugin effect'})",vid)
  assert note['source_type']=='daw_reference' and note['official_docs'] and 'not a video transcript' in note['note']
 assert not errors,errors
 p.screenshot(path=str(Path(tempfile.gettempdir())/'aimm-coaching-layout.png'),full_page=True)
 print('PASS five exact fixture chains, separate right notes, matched fonts, edit round-trip, transient thinking lifecycle, no browser errors')
 b.close()
