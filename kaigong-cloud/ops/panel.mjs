// Operator tool only. Never distributed to customers.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash,randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';

process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const root='/opt/kaigong-cloud', domain='kaigong.mrtecn.com';
const lib=await import(path.join(os.homedir(),'.agents/skills/longjw-dev-1panel-newsite/scripts/lib.mjs'));
lib.loadEnv();
const c=await lib.createClient();
if(new URL(c.baseUrl).origin!=='https://ops.mrtecn.com') throw Error('Wrong 1Panel instance');
const post=(p,b)=>lib.must(c,'POST',p,b);
const exists=p=>post('/files/check',{path:p});
const hash=b=>createHash('sha256').update(b).digest('hex');
const [action,version]=process.argv.slice(2);
async function upload(file,dir,replace=false){
  const dest=dir+'/'+path.basename(file);
  if(!replace && await exists(dest)){
    if(hash(await lib.readRemote(c,dest))===hash(fs.readFileSync(file)))return;
    throw Error('Refusing to overwrite '+dest);
  }
  const res=await lib.uploadFile(c,file,dir);
  if(res.code!==200)throw Error('upload '+res.code+' '+dest);
  if(hash(await lib.readRemote(c,dest))!==hash(fs.readFileSync(file)))throw Error('mismatch '+dest);
  console.log('Verified',dest);
}
async function provision(){
  for(const p of [root,root+'/private',root+'/releases']){
    if(!(await exists(p)))await post('/files',{path:p,isDir:true,mode:p.endsWith('private')?448:493});
  }
  const name=root+'/private/payment.json';
  if(await exists(name))return console.log('Existing provider file retained');
  const cfg=fs.readFileSync(path.join(os.homedir(),'.config/kaizhang/xorpay.env'),'utf8');
  const cred={};
  for(const k of ['XORPAY_AID','XORPAY_SECRET']){
    const val=cfg.match(new RegExp('^(?:export +)?'+k+'=(.+)$','m'))?.[1].trim().replace(/^["']|["']$/g,'');
    if(!val||val.length<3)throw Error('Missing '+k);
    cred[k]=val;
  }
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'kg-'));
  const f=path.join(tmp,'payment.json');
  try{
    fs.writeFileSync(f,JSON.stringify(cred),{mode:0o600});
    const res=await lib.uploadFile(c,f,root+'/private');
    if(res.code!==200)throw Error('Cannot upload private payment configuration');
    // Parent is owner-only. Bind just this single file to the unprivileged container.
    await post('/files/mode',{path:name,mode:292});
    console.log('Payment config installed in private directory');
  }finally{fs.unlinkSync(f);fs.rmdirSync(tmp)}
}

async function qiniu(){
  // The image space credentials stay on the operator machine and are mounted as a secret.
  const env={};
  for(const file of [path.join(os.homedir(),'.openclaw/.env'),path.join(os.homedir(),'.openclaw/secrets.env')]){
    if(!fs.existsSync(file))continue;
    for(const line of fs.readFileSync(file,'utf8').split('\n')){
      const m=line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
      if(m)env[m[1]]=m[2].trim().replace(/^["']|["']$/g,'');
    }
  }
  const cred={};
  for(const k of ['QINIU_ACCESS_KEY','QINIU_SECRET_KEY','QINIU_BUCKET','QINIU_CDN_DOMAIN','QINIU_UPLOAD_URL']){
    const val=env[k];
    if(!val||val.length<3)throw Error('Missing '+k);
    cred[k]=val;
  }
  const name=root+'/private/qiniu.json';
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'kgq-'));
  const f=path.join(tmp,'qiniu.json');
  try{
    fs.writeFileSync(f,JSON.stringify(cred),{mode:0o600});
    const res=await lib.uploadFile(c,f,root+'/private');
    if(res.code!==200)throw Error('Cannot upload image space configuration');
    await post('/files/mode',{path:name,mode:292});
    console.log('Image space configuration installed in private directory');
  }finally{fs.unlinkSync(f);fs.rmdirSync(tmp)}
}
async function release(){
  const d='.build/release',meta=JSON.parse(fs.readFileSync(d+'/latest.json'));
  if(!/^kaigong-cloud-client-\d+\.\d+\.\d+\.tar\.gz$/.test(meta.file))throw Error('bad name');
  if(hash(fs.readFileSync(d+'/'+meta.file))!==meta.sha256)throw Error('bad hash');
  for(const name of [meta.file,meta.file+'.sha256',meta.file+'.sig'])await upload(d+'/'+name,root+'/releases');
  await upload(d+'/latest.json',root+'/releases',true);
}
async function deploy(){
  if(!/^v[0-9]{6,14}$/.test(version))throw Error('Expected vYYYYMMDDhhmm');
  const build=root+'/builds/'+version;
  await upload('ops/Dockerfile',build);
  await upload('.build/server.tar.gz',build);
  const content=fs.readFileSync('ops/compose.yml','utf8').replaceAll('RELEASE_ID',version);
  const filePath=root+'/compose.yml',taskID=randomUUID(), name='kaigong-cloud';
  const result=await post('/containers/compose/search',{page:1,pageSize:100,info:name});
  const old=(result.items||[]).find(i=>i.name===name);
  if(old && old.path!==filePath)throw Error('Unmanaged compose path: '+old.path);
  if(old){
    await post('/containers/compose/update',{name,path:filePath,detailPath:filePath,env:"",content,taskID,forcePull:false});
  }else{
    if(await exists(filePath))throw Error('Unmanaged compose file');
    fs.mkdirSync('.build',{recursive:true});
    fs.writeFileSync('.build/compose.yml',content);
    await upload('.build/compose.yml',root);
    await post('/containers/compose',{name,from:'path',path:filePath,taskID,forcePull:false});
  }
  console.log('Compose submitted',name,taskID);
}
async function status(){
 const out=await post('/containers/search',{page:1,pageSize:80,state:'all',name:'kaigong-cloud',orderBy:'createdAt',order:'descending',filters:''});
 console.log((out.items||[]).filter(i=>i.name.includes('kaigong')).map(({name,state,ports})=>({name,state,ports})));
 const list=await post('/containers/compose/search',{page:1,pageSize:100,info:'kaigong-cloud'});
 console.log((list.items||[]).filter(i=>i.name==='kaigong-cloud').map(({name,path})=>({name,path})));
}
async function landing(){
 const file='..'+'/kaizhang-landing/index.html';
 const dir='/opt/1panel/www/sites/deploy.mrtecn.com/index';
 const old=await lib.readRemote(c,dir+'/index.html');
 if(hash(old)===hash(fs.readFileSync(file)))return console.log('No change');
 if(hash(old)!==version)throw Error('Live landing page changed; recheck baseline');
 const backup='.build/landing-'+hash(old)+'.html';
 fs.writeFileSync(backup,old);
 await upload(backup,root+'/backups');
 await upload(file,dir,true);
}
const actions={provision,release,deploy,status,landing,qiniu};
if(!Object.hasOwn(actions,action))throw Error('Unknown operation');
await actions[action]();
