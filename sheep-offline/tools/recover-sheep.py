from pathlib import Path
from PIL import Image
import json,hashlib
R=Path('/Users/longjianwei/Library/Containers/com.tencent.xinWeChat/Data/Documents/app_data/radium/users/e5b937c7412eb3a342542f5a56c777ae/applet/local/wx141bfb9b73c970a9/usr/gamecaches');OUT=Path(__file__).resolve().parents[1];A=OUT/'assets/sheep';A.mkdir(exist_ok=True)
files=json.loads((R/'cacheList.json').read_text())['files'];src=R/'resources/17952378699706.json';a=json.loads(src.read_text());record=a[5][0];skeleton=record[4];atlas=record[2]
# Loading native texture UUID decoded from its dependency.
alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
def uuid(s):
 h=s[:2]
 for i in range(2,22,2):
  x,y=alphabet.index(s[i]),alphabet.index(s[i+1]);h+=f'{x>>2:x}{((x&3)<<2)|(y>>4):x}{y&15:x}'
 return '-'.join([h[:8],h[8:12],h[12:16],h[16:20],h[20:]])
uid=uuid(a[1][0]);texture=None
for u,v in files.items():
 if '/'+uid+'.' in u and u.endswith('.png'):texture=R/v['url'].split('gamecaches/')[1]
assert texture,uid
img=Image.open(texture).convert('RGBA');regions={};current=None
for line in atlas.splitlines():
 if not line:continue
 if not line.startswith(' ') and ':' not in line and not line.endswith('.png'):
  current=line;regions[current]={}
 elif current and line.startswith(' ') and ':' in line:
  k,v=line.strip().split(':',1);regions[current][k]=v.strip()
meta={}
for name,r in regions.items():
 if not all(k in r for k in ['xy','size','orig','offset']):continue
 x,y=map(int,r['xy'].split(','));w,h=map(int,r['size'].split(','));ow,oh=map(int,r['orig'].split(','));ox,oy=map(int,r['offset'].split(','));rot=r.get('rotate')=='true'
 piece=img.crop((x,y,x+(h if rot else w),y+(w if rot else h)))
 if rot:piece=piece.transpose(Image.Transpose.ROTATE_90)
 canvas=Image.new('RGBA',(ow,oh));canvas.alpha_composite(piece,(ox,oh-h-oy));dest=A/(name+'.png');dest.parent.mkdir(parents=True,exist_ok=True);canvas.save(dest)
 meta[name]={'file':'assets/sheep/'+name+'.png','width':ow,'height':oh,'rect':[x,y,w,h],'rotated':rot}
data={'skeleton':skeleton,'regions':meta,'source':{'json_sha256':hashlib.sha256(src.read_bytes()).hexdigest(),'texture_sha256':hashlib.sha256(texture.read_bytes()).hexdigest(),'spine_version':skeleton['skeleton']['spine'],'source_json':str(src),'source_texture':str(texture)},'limitations':['Subset renderer: region and weighted mesh attachments, bone timelines, two-bone IK and attachment/color timelines. Path constraints, deform timelines, events and non-selected draw-order changes are not evaluated. Only Loading/Sheep2 Run is validated.']}
(A/'loading-skeleton.json').write_text(json.dumps(data,ensure_ascii=False,indent=2));(OUT/'sheep-data.js').write_text('/* Recovered original Loading Spine 3.8.99 data; inert data, no original code. */\nglobalThis.SheepAnimationData = '+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
print('Recovered original sheep regions:',len(meta), 'Spine',skeleton['skeleton']['spine'],'animations',list(skeleton['animations']))
