import importlib.util, tempfile
from pathlib import Path
spec=importlib.util.spec_from_file_location('presets',Path('scripts/preset-index.py'))
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
with tempfile.TemporaryDirectory() as tmp:
 root=Path(tmp);st=root/'Soundtoys';au=root/'Audio';iz=root/'iZotope'
 def create(p):p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(b'not read')
 create(st/'Decapitator/01 Bass/DarkFat.toy');create(st/'Decapitator/01 Bass/Beefy.toy');create(st/'Rhythms/NotAPlugin.toy')
 create(au/'Sonnox/Oxford EQ/Classic.aupreset');create(au/'Sonnox/Oxford EQ/Classic.vstpreset')
 create(iz/'Ozone 12 Exciter/Presets/Exciter Presets/Subtle Tape.xml');create(iz/'Ozone 12 Exciter/Presets/Custom/Private.xml')
 (st/'Decapitator/01 Bass/Link.toy').symlink_to(st/'Decapitator/01 Bass/DarkFat.toy')
 d=m.preset_scan(st,au,iz);assert d['count']==4,d
 q=m.preset_query(d,'Decapitator','Soundtoys','dark fat');assert q['count']==1 and q['rows'][0]['name']=='DarkFat'
 assert len(m.preset_query(d,'Oxford EQ','Sonnox')['rows'][0]['formats'])==2
 assert m.preset_query(d,'Ozone 12 Exciter','iZotope')['count']==1
 assert not m.preset_query(d,'','Soundtoys')['ok']
 assert not any('path' in r for r in d['rows'])
 print('Preset scan dedup, exact matching, category, no symlinks, no custom preset indexing, metadata-only passed')
