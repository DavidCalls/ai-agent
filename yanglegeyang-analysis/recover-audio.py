from pathlib import Path
import json, hashlib, shutil
root=Path('/Users/longjianwei/Desktop/ai-agent')
r=Path('/Users/longjianwei/Library/Containers/com.tencent.xinWeChat/Data/Documents/app_data/radium/users/e5b937c7412eb3a342542f5a56c777ae/applet/local/wx141bfb9b73c970a9/usr/gamecaches')
files=json.loads((r/'cacheList.json').read_text())['files']
alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
def decode(s):
 if len(s)!=22:return s
 h=s[:2]
 for i in range(2,22,2):
  a=alphabet.index(s[i]);b=alphabet.index(s[i+1]);h+=f'{a>>2:x}{((a&3)<<2)|(b>>4):x}{b&15:x}'
 return '-'.join([h[:8],h[8:12],h[12:16],h[16:20],h[20:]])
config=next(v for u,v in files.items() if '/resources/config.' in u)
c=json.loads((r/config['url'].split('gamecaches/')[1]).read_text())
paths={decode(c['uuids'][int(i)]):p[0] for i,p in c['paths'].items() if p[0].startswith('audio/')}
records=[]
for u,v in files.items():
 if not u.endswith('.mp3'):continue
 uuid=u.rsplit('/',1)[-1].split('.')[0];name=paths.get(uuid)
 if not name:print('UNRESOLVED',u);continue
 src=r/v['url'].split('gamecaches/')[1]
 dest=root/'sheep-offline/assets'/f'{name}.mp3';dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(src,dest)
 record={'name':name.removeprefix('audio/'),'file':str(dest.relative_to(root/'sheep-offline')),'source_cache':str(src),'original_url':u,'sha256':hashlib.sha256(src.read_bytes()).hexdigest(),'bytes':src.stat().st_size};records.append(record)
 print(record['name'],record['bytes'])
(root/'sheep-offline/assets/audio-manifest.json').write_text(json.dumps(records,ensure_ascii=False,indent=2))
