from pathlib import Path
import json,hashlib,shutil
root=Path('/Users/longjianwei/Desktop/ai-agent');cache=Path('/Users/longjianwei/Library/Containers/com.tencent.xinWeChat/Data/Documents/app_data/radium/users/e5b937c7412eb3a342542f5a56c777ae/applet/local/wx141bfb9b73c970a9/temp')
def fields(buf):
 p=0;out=[]
 def varint():
  nonlocal p
  v=0;s=0
  while True:
   if p>=len(buf):raise ValueError('truncated varint')
   b=buf[p];p+=1;v|=(b&127)<<s
   if not b&128:return v
   s+=7
   if s>70:raise ValueError('invalid varint')
 while p<len(buf):
  tag=varint();num=tag>>3;wire=tag&7
  if wire==0:v=varint()
  elif wire==2:
   n=varint();v=buf[p:p+n];p+=n
   if p>len(buf):raise ValueError('length out of bounds')
  elif wire==1:v=buf[p:p+8];p+=8
  elif wire==5:v=buf[p:p+4];p+=4
  else:raise ValueError('unknown wire')
  out.append((num,wire,v))
 return out

def node(b):
 names={1:'id',2:'type',3:'rolNum',4:'rowNum',5:'layerNum',6:'moldType',7:'metaType',8:'metaData'}
 d={'id':'','type':0,'rolNum':0,'rowNum':0,'layerNum':0,'moldType':0,'metaType':0,'metaData':0}
 for n,w,v in fields(b):d[names[n]]=v.decode() if n==1 else v
 return d

def decode(b):
 d={'widthNum':0,'heightNum':0,'levelKey':0,'blockTypeData':{},'levelData':{},'blockTypeCfg':{},'cdNum':0}
 for n,w,v in fields(b):
  if n in [1,2,3,8]:d[{1:'widthNum',2:'heightNum',3:'levelKey',8:'cdNum'}[n]]=v
  elif n in [4,5,7]:
   vals={f:vv for f,ww,vv in fields(v)};key=vals[1].decode();val=vals[2]
   if n==5:d['levelData'][key]=[node(nn) for f,ww,nn in fields(val) if f==1]
   else:d['blockTypeData' if n==4 else 'blockTypeCfg'][key]=val
  else:d['rawField'+str(n)]=v.hex() if isinstance(v,bytes) else v
 return d
for p in cache.iterdir():
 if not p.is_file():continue
 with p.open('rb') as f:header=f.read(21)
 if not header.startswith(b'.map'):continue
 b=p.read_bytes();d=decode(b[21:]);key=d['levelKey'];dst=root/'sheep-offline/assets/maps'/f'{key}.map';shutil.copy2(p,dst)
 record={'source_cache':str(p),'sha256':hashlib.sha256(b).hexdigest(),'header_hex':header.hex(),'bytes':len(b),'protobuf_offset':21,'decoded':d}
 (root/'sheep-offline/assets/maps'/f'{key}.json').write_text(json.dumps(record,ensure_ascii=False,indent=2))
 print(key,'size',len(b),'types',d['blockTypeData'],'nodes',sum(map(len,d['levelData'].values())),'layers',list(d['levelData']), 'width',d['widthNum'],'height',d['heightNum'])
 print('firstnodes',list(d['levelData'].items())[:1])
