import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const rows = JSON.parse(readFileSync(new URL('../dist/events.json', import.meta.url)));
const required = ['date','time','title','venue','category','status','description','url','checked'];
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
  const key = event.date + ' ' + event.url;
  assert.ok(!seen.has(key), 'Duplicate: '+key);
  seen.add(key);
}
console.log(new Date().toISOString(), 'Validated', rows.length, 'listings');
