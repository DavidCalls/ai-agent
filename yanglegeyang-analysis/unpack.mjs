import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const appid='wx141bfb9b73c970a9';
const src='/Users/longjianwei/Library/Containers/com.tencent.xinWeChat/Data/Documents/app_data/radium/users/e5b937c7412eb3a342542f5a56c777ae/applet/packages/'+appid+'/515';
const root='/Users/longjianwei/Desktop/ai-agent/yanglegeyang-analysis';
const records=[];
for(const file of fs.readdirSync(src).filter(n=>n.endsWith('.wxapkg'))){
 const original=fs.readFileSync(path.join(src,file));let d=original;
 if(d.subarray(0,6).toString()==='V1MMWX'){
  const key=crypto.pbkdf2Sync(appid,'saltiest',1000,32,'sha1');
  const dec=crypto.createDecipheriv('aes-256-cbc',key,Buffer.from('the iv: 16 bytes'));dec.setAutoPadding(false);
  const head=Buffer.concat([dec.update(d.subarray(6,1030)),dec.final()]).subarray(0,1023);
  const tail=Buffer.from(d.subarray(1030));for(let i=0;i<tail.length;i++)tail[i]^=appid.charCodeAt(appid.length-2);
  d=Buffer.concat([head,tail]);
 }
 if(d[0]!==0xbe||d[13]!==0xed)throw Error('Invalid decoded header: '+file);
 const count=d.readUInt32BE(14);if(count>100000)throw Error('Too many entries');
 let pos=18;const entries=[];const out=path.join(root,'extracted',file.replace('.wxapkg',''));
 for(let i=0;i<count;i++){
  const len=d.readUInt32BE(pos);pos+=4;if(len>4096)throw Error('Invalid name');
  const name=d.subarray(pos,pos+len).toString();pos+=len;const offset=d.readUInt32BE(pos),size=d.readUInt32BE(pos+4);pos+=8;
  const dst=path.resolve(out,name.replace(/^\/+/,''));if(!dst.startsWith(out+'/')||offset+size>d.length)throw Error('Unsafe entry');
  const bytes=d.subarray(offset,offset+size);fs.mkdirSync(path.dirname(dst),{recursive:true});fs.writeFileSync(dst,bytes);
  entries.push({name,offset,size,sha256:crypto.createHash('sha256').update(bytes).digest('hex')});
 }
 records.push({file,source: path.join(src,file),source_sha256:crypto.createHash('sha256').update(original).digest('hex'),decoded_sha256:crypto.createHash('sha256').update(d).digest('hex'),entries});
 console.log(file,count,'entries',entries.filter(e=>/\.(js|json)$/.test(e.name)).slice(0,15).map(e=>e.name));
}
fs.writeFileSync(path.join(root,'package-manifest.json'),JSON.stringify({appid,cache_version:515,records},null,2));
