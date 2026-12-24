"""Read-only, filename-only index of installed vendor preset directories.
Neither opens preset contents nor executes plugins. No user folders, network,
arbitrary paths, preview audio, licence data, or plugin housekeeping.
"""
from pathlib import Path
import hashlib, json, os, re, unicodedata
from datetime import datetime, timezone
from urllib.parse import parse_qs

def preset_norm(s):
    return ''.join(c for c in unicodedata.normalize('NFKD',str(s)).casefold() if c.isascii() and c.isalnum())

def preset_scan(soundtoys=Path('/Users/Shared/Soundtoys/Soundtoys 5'), audio=Path('/Library/Audio/Presets'), izotope=Path('/Library/Application Support/iZotope')):
    rows={}; found=[]; truncated=False; max_files=30000; walked=0
    def visit(root,vendor,plugin,exts,source):
        nonlocal truncated,walked
        if not root.is_dir() or root.is_symlink():return
        for directory,folders,files in os.walk(root,followlinks=False):
            here=Path(directory)
            rel=here.relative_to(root)
            if len(rel.parts)>8:
                folders[:]=[];truncated=True;continue
            folders[:]=sorted(x for x in folders if not x.startswith('.') and not (here/x).is_symlink() and x.casefold() not in ('user','user presets','custom','custom presets','trash','backup','backups','nks'))
            for file in sorted(files):
                if walked>=max_files:truncated=True;return
                walked+=1
                f=here/file
                if f.is_symlink() or f.suffix.lower() not in exts or file.startswith('.'):continue
                name=f.stem;category=' / '.join(rel.parts) or 'Presets'
                if len(name)>180 or len(category)>240 or len(plugin)>120 or any(ord(c)<32 for c in name+category+plugin):continue
                key=(vendor,plugin,category,name)
                if key not in rows:
                    ident=hashlib.sha256('\0'.join(key).encode('utf-8')).hexdigest()[:20]
                    rows[key]={'id':ident,'publisher':vendor,'plugin':plugin,'name':name,'category':category,'formats':[],'source':source}
                fmt=exts[f.suffix.lower()]
                if fmt not in rows[key]['formats']:rows[key]['formats'].append(fmt)
    if soundtoys.is_dir() and not soundtoys.is_symlink():
        found.append('Soundtoys')
        for d in sorted(soundtoys.iterdir()):
            if d.name in ('Rhythms','ShapeRhythms','StepRhythms','WaveShapes') or d.name.startswith('.'):continue
            visit(d,'Soundtoys',d.name,{'.toy':'Soundtoys preset'},'installed vendor preset folder')
    if audio.is_dir() and not audio.is_symlink():
        for vendor in ('Sonnox','Softube','Plugin Alliance','Universal Audio'):
            vd=audio/vendor
            if not vd.is_dir() or vd.is_symlink():continue
            found.append(vendor)
            for d in sorted(vd.iterdir()):
                if d.name.startswith('.') or d.name=='NKS':continue
                visit(d,vendor,d.name,{'.aupreset':'AU preset','.vstpreset':'VST3 preset','.papreset':'Plugin Alliance preset'},'installed system preset folder')
    if izotope.is_dir() and not izotope.is_symlink():
        found.append('iZotope')
        for d in sorted(izotope.iterdir()):
            if not d.is_dir() or d.is_symlink() or d.name.startswith('.'):continue
            visit(d/'Presets','iZotope',d.name,{'.xml':'iZotope preset'},'installed vendor preset folder')
    items=sorted(rows.values(),key=lambda x:(x['publisher'].casefold(),x['plugin'].casefold(),x['category'].casefold(),x['name'].casefold()))
    return {'schema_version':1,'scanned_at':datetime.now(timezone.utc).isoformat(),'rows':items,'providers':sorted(set(found)),'truncated':truncated,
            'count':len(items),'plugins':len({(x['publisher'],x['plugin']) for x in items})}

def preset_query(index,plugin,publisher='',query='',limit=1000):
    if not plugin or len(plugin)>120 or len(publisher)>120 or len(query)>180:return {'ok':False,'error':'Invalid preset search'}
    pn,vn,qn=map(preset_norm,(plugin,publisher,query))
    matching=[x for x in index['rows'] if preset_norm(x['plugin'])==pn and (not vn or preset_norm(x['publisher'])==vn)]
    providers={x['publisher'] for x in matching}
    if len(providers)>1:return {'ok':False,'error':'Ambiguous plugin publisher'}
    results=[x for x in matching if not qn or qn in preset_norm(x['name']+' '+x['category'])]
    return {'ok':True,'schema_version':1,'plugin':plugin,'publisher':publisher,'count':len(results),'total_for_plugin':len(matching),'catalogue_count':index['count'],'catalogue_plugins':index['plugins'],'providers':index['providers'],'truncated':index['truncated'] or len(results)>limit,'rows':results[:limit]}
