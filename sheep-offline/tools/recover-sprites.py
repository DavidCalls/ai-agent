from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import json,hashlib,re,shutil
CACHE=Path('/Users/longjianwei/Library/Containers/com.tencent.xinWeChat/Data/Documents/app_data/radium/users/e5b937c7412eb3a342542f5a56c777ae/applet/local/wx141bfb9b73c970a9/usr/gamecaches')
OUT=Path(__file__).resolve().parents[1]/'assets';OUT.mkdir(exist_ok=True)
files=json.loads((CACHE/'cacheList.json').read_text())['files']
alpha='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
def uuid(s):
 if len(s)!=22:return s
 h=s[:2]
 for i in range(2,22,2):
  a,b=alpha.index(s[i]),alpha.index(s[i+1]);h+=f'{a>>2:x}{((a&3)<<2)|(b>>4):x}{b&15:x}'
 return '-'.join([h[:8],h[8:12],h[12:16],h[16:20],h[20:]])
def local(v):return CACHE/v['url'].split('gamecaches/')[1]
textures={};configs={};paths={}
for url,v in files.items():
 bundle=v['bundle']
 if url.endswith('.png'):textures[(bundle,url.rsplit('/',1)[1].split('.')[0])]=local(v)
 if '/config.' in url:
  c=json.loads(local(v).read_text());configs[bundle]=c
  for i,p in c.get('paths',{}).items():paths[(bundle,uuid(c['uuids'][int(i)]))]=p[0]
records=[];missing=[]
def extract(bundle,assetid,section,deps,source):
 if not(isinstance(section,list) and len(section)>=6 and isinstance(section[0],list)):return
 objs=section[0]
 frames=[o for o in objs if isinstance(o,dict) and 'rect' in o and 'name' in o]
 if not frames:return
 depidx=section[-1]
 if not(isinstance(depidx,list) and depidx and isinstance(depidx[0],int) and depidx[0]<len(deps)):return
 texid=uuid(deps[depidx[0]]);texture=textures.get((bundle,texid))
 if texture is None:missing.append({'name':frames[0]['name'],'texture':texid});return
 frame=frames[0];resource=paths.get((bundle,uuid(assetid)),bundle+'/'+frame['name'])
 # Preserve exact crop, rotation and original untrimmed size from Cocos SpriteFrame.
 x,y,w,h=frame['rect'];img=Image.open(texture).convert('RGBA')
 if frame.get('rotated'):cropped=img.crop((x,y,x+h,y+w)).transpose(Image.Transpose.ROTATE_90)
 else:cropped=img.crop((x,y,x+w,y+h))
 ow,oh=frame.get('originalSize',[w,h]);ox,oy=frame.get('offset',[0,0]);canvas=Image.new('RGBA',(int(ow),int(oh)));canvas.alpha_composite(cropped,(round((ow-w)/2+ox),round((oh-h)/2-oy)))
 dest=OUT/'sprites'/Path(resource+'.png');dest.parent.mkdir(parents=True,exist_ok=True);canvas.save(dest)
 records.append({'resource':resource,'file':str(dest.relative_to(OUT.parent)),'name':frame['name'],'rect':frame['rect'],'originalSize':[ow,oh],'rotated':bool(frame.get('rotated')),'capInsets':frame.get('capInsets',[0,0,0,0]),'texture':texid,'source':source,'source_sha256':hashlib.sha256(texture.read_bytes()).hexdigest()})
for url,v in files.items():
 if '/import/' not in url or not url.endswith('.json'):continue
 try:a=json.loads(local(v).read_text())
 except:continue
 if not isinstance(a,list) or len(a)<6 or a[0]!=1:continue
 bundle=v['bundle'];assetid=url.rsplit('/',1)[1].split('.')[0]
 if len(a)==6 and isinstance(a[5],list):
  indices=configs.get(bundle,{}).get('packs',{}).get(assetid,[]);uuids=configs.get(bundle,{}).get('uuids',[])
  for j,section in enumerate(a[5]):extract(bundle,uuids[indices[j]] if j<len(indices) else '',section,a[1],url)
 elif len(a)>=11:extract(bundle,assetid,a[5:],a[1],url)
(OUT/'sprite-manifest.json').write_text(json.dumps({'sprites':records,'missing':missing},ensure_ascii=False,indent=2))
# Visual inventory for selecting exact images, with source resource paths.
select=[r for r in records if any(k in r['resource'] for k in ['block/daily','game/image','main/','mainLayer','main_ui','public/'])]
if not select:select=records
thumbs=select[:240];cw,ch=170,135;sheet=Image.new('RGB',(cw*6,ch*((len(thumbs)+5)//6)), '#d1dcbd');draw=ImageDraw.Draw(sheet)
font=ImageFont.load_default()
for i,r in enumerate(thumbs):
 im=Image.open(OUT.parent/r['file']);im.thumbnail((150,95));xx=(i%6)*cw;yy=(i//6)*ch;sheet.paste(im,(xx+(cw-im.width)//2,yy),im)
 draw.text((xx+4,yy+98),r['resource'][-26:],fill='black',font=font)
 draw.text((xx+4,yy+112),str(r['originalSize'])+' #'+str(records.index(r)),fill='black',font=font)
sheet.save(OUT/'contact-sheet.jpg');print('Recovered sprites',len(records),'missing textures',len(missing),'selected',len(select));print('\n'.join(r['resource'] for r in records if 'block/daily' in r['resource']))
