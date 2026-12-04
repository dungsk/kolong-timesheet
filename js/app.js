// Entry point: the shared frame (shell.js) around the timesheet screen, plus the one-time move from 코롱이 노트.
import { ST, kv } from './store.js';
import { sync } from './drive.js';
import { fmtH } from './core.js';
import { sheet, renderTs, resetForm, todayTotal } from './timesheet.js';
import { startShell } from './shell.js';

/* ---------- one-time move from 코롱이 노트 (the timesheet used to live there) ----------
   Copies the ts rows, the Drive file ids of ts files and the unsynced ts files. The diary's copy is left alone. */
function readOldDb() {
  return new Promise(res => {
    if (!window.indexedDB) return res(null);
    const r = indexedDB.open('kolong-note');
    r.onupgradeneeded = () => { r.transaction.abort(); res(null); }; // no old database here
    r.onerror = () => res(null);
    r.onsuccess = () => {
      const db = r.result;
      if (!db.objectStoreNames.contains('kv')) { db.close(); return res(null); }
      const out = {}, t = db.transaction('kv'), s = t.objectStore('kv');
      for (const k of ['acct', 'data:local']) s.get(k).onsuccess = e => { out[k] = e.target.result; };
      s.getAllKeys().onsuccess = e => { for (const k of e.target.result) if (String(k).startsWith('data:')) s.get(k).onsuccess = ev => { out[k] = ev.target.result; }; };
      t.oncomplete = () => { db.close(); res(out); }; t.onerror = () => { db.close(); res(null); };
    };
  });
}
async function migrate() {
  if (await kv.get('migrated')) return;
  const old = await readOldDb();
  if (old) {
    if (old.acct && !(await kv.get('acct'))) await kv.set('acct', old.acct);
    for (const [k, d] of Object.entries(old)) {
      if (!k.startsWith('data:') || !d || !d.ts || !Object.keys(d.ts).length) continue;
      const mine = (await kv.get(k)) || {};
      const isTs = f => /^ts-/.test(f);
      await kv.set(k, {
        ...mine,
        ts: { ...d.ts, ...(mine.ts || {}) },
        remote: { ...Object.fromEntries(Object.entries(d.remote || {}).filter(([f]) => isTs(f))), ...(mine.remote || {}) },
        dirty: [...new Set([...(mine.dirty || []), ...(d.dirty || []).filter(isTs)])],
      });
    }
  }
  await kv.set('migrated', true);
}

await startShell({
  render: renderTs,
  chip: () => { const u = todayTotal(); return u ? `오늘 ${fmtH(u)}` : '오늘 기록 없음'; },
  migrate,
});
resetForm();

window.kolong = { ST, sheet, sync }; // for debugging in the browser console
