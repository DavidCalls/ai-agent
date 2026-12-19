// Operator tool: remove a demo account from the production database via a one-off host job.
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const lib = await import(path.join(os.homedir(), '.agents/skills/longjw-dev-1panel-newsite/scripts/lib.mjs'));
lib.loadEnv();
const c = await lib.createClient();
if (new URL(c.baseUrl).origin !== 'https://ops.mrtecn.com') throw Error('Wrong 1Panel instance');
const post = (p, b) => lib.must(c, 'POST', p, b);

const names = process.argv.slice(2);
if (!names.length) throw Error('Usage: node ops/cleanup.mjs <user> [...]');
const python = [
  'import sqlite3',
  'conn = sqlite3.connect("/var/lib/kg/cloud.db", timeout=20)',
  'conn.execute("BEGIN IMMEDIATE")',
  ...names.map((n) => `conn.execute("DELETE FROM users WHERE name=?", (${JSON.stringify(n)},))`),
  'conn.commit()',
  'print("removed", [r[0] for r in conn.execute("SELECT name FROM users")])',
].join('\n');
const script = '#!/bin/bash\ndocker exec kaigong-cloud-api python3 -c ' + JSON.stringify(python) + '\n';
const created = await post('/cronjobs', {
  name: 'kaigong-cleanup',
  type: 'shell',
  spec: '* * * * *',
  executor: 'bash',
  script: '',
  command: script,
  user: 'root',
  timeout: 60,
  retainCopies: 1,
  retryTimes: 0,
});
const id = created?.data?.id ?? created?.data?.cronjobID ?? created?.data;
console.log('cronjob', JSON.stringify(created).slice(0, 200));
if (id) {
  console.log('delete', JSON.stringify(await post('/cronjobs/del', { ids: [id] })).slice(0, 200));
}
