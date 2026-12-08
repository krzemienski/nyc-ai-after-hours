import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const rows = JSON.parse(readFileSync(new URL('../dist/events.json', import.meta.url)));
const page = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const required = ['date','time','title','venue','category','status','description','url','checked'];
// Attendance values must be ones the index's filters offer; calendar.js refuses to render anything else.
const offered = id => new Set([...page.match(new RegExp('<select id="'+id+'"[^]*?</select>'))[0].matchAll(/value="([^"]+)"/g)].map(m => m[1]).filter(v => v !== 'exclude-21'));
const attendance = {registration: offered('admission'), price: offered('price'), age: offered('age')};
const canonical = href => { const u = new URL(href); return u.hostname.replace(/^www\./,'') + u.pathname.replace(/\/+$/,'') + u.search; };
const seen = new Set();
for (const event of rows) {
  for (const field of required) assert.equal(typeof event[field] === 'string' && event[field].trim().length > 0, true, event.title + ': ' + field);
  for (const date of [event.date, event.checked, ...(event.end ? [event.end] : [])]) {
    assert.match(date,/^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(date+'T12:00:00Z').toISOString().slice(0,10),date);
  }
  if(event.end) assert.ok(event.end >= event.date);
  for(const url of [event.url,...(event.source?[event.source]:[])]) assert.equal(new URL(url).protocol,'https:');
  assert.equal(typeof event.address, 'string');
  for (const [field, values] of Object.entries(attendance)) assert.ok(values.has(event.attendance?.[field]), event.title + ': attendance.' + field);
  const key = event.date + ' ' + canonical(event.url);
  assert.ok(!seen.has(key), 'Duplicate: '+key);
  seen.add(key);
}
console.log(new Date().toISOString(), 'Validated', rows.length, 'listings');
