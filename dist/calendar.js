'use strict';
const query = document.querySelector('#query');
const category = document.querySelector('#category');
const period = document.querySelector('#period');
const results = document.querySelector('#results');
const count = document.querySelector('#count');
const params = new URLSearchParams(location.search);
const dateLabel = new Intl.DateTimeFormat('en-US', {weekday:'long',month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
const nyParts = new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
const part = key => nyParts.find(p => p.type === key).value;
const today = [part('year'),part('month'),part('day')].join('-');
let events = [];
function element(tag, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
function link(text, href) {
  const url = new URL(href);
  if (url.protocol !== 'https:') throw Error('Unsupported link');
  const a = element('a', text);
  a.href = url;
  return a;
}
function card(event) {
  const node = element('article', '', 'record');
  const closed = /sold out|waitlist/i.test(event.status);
  node.append(element('div', event.time+' · '+event.category,'meta'),element('h4',event.title),element('div',event.venue,'venue'),element('p',event.description),element('div',event.status,'status'+(closed?' warn':'')));
  const links=element('div','','links');
  const action=/sold out/i.test(event.status)?'Host listing':/waitlist/i.test(event.status)?'Waitlist':/approval|apply/i.test(event.status)?'Request a spot':'Registration';
  links.append(link(action,event.url));
  if(event.address) links.append(link('Map','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(event.address)));
  if(event.source && event.source!==event.url) links.append(link('Source',event.source));
  node.append(links,element('div','Checked '+event.checked,'source'));
  return node;
}
function render() {
  const groups = new Map();
  const needle = query.value.trim().toLowerCase();
  for(const event of events) {
    const past = (event.end || event.date) < today;
    if((period.value==='past' && !past)||(period.value==='upcoming' && past)) continue;
    if(category.value && category.value!==event.category) continue;
    if(needle && ![event.title,event.description,event.venue,event.category,event.status,event.address].join(' ').toLowerCase().includes(needle)) continue;
    if(!groups.has(event.date)) groups.set(event.date,[]);
    groups.get(event.date).push(event);
  }
  results.replaceChildren();
  let total=0;
  for(const [date, items] of groups) {
    results.append(element('h3',dateLabel.format(new Date(date+'T12:00:00Z'))));
    const cards=element('div','','cards');
    cards.append(...items.map(card));results.append(cards);total+=items.length;
  }
  count.textContent=total ? total+' event'+(total===1?'':'s')+' shown' : 'No matching events. Try all dates or another search.';
}
function update() {
  const url=new URL(location.href);
  for(const [k,value] of [['q',query.value],['category',category.value],['when',period.value==='upcoming'?'':period.value]]) {
    if(value) url.searchParams.set(k,value);else url.searchParams.delete(k);
  }
  history.replaceState(null,'',url);render();
}
async function start(){
  const response=await fetch('events.json');
  if(!response.ok) throw Error('Catalog unavailable');
  events=(await response.json()).sort((a,b)=>a.date.localeCompare(b.date));
  for(const name of [...new Set(events.map(e=>e.category))].sort()) category.add(new Option(name,name));
  query.value=params.get('q')||'';
  if([...category.options].some(o=>o.value===params.get('category'))) category.value=params.get('category');
  if(['all','past'].includes(params.get('when')))period.value=params.get('when');
  render();query.oninput=category.onchange=period.onchange=update;
}
document.addEventListener('keydown',event=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();query.focus()}});
start().catch(()=>{count.replaceChildren('The index could not load. ',Object.assign(document.createElement('a'),{textContent:'Open Summit week',href:'summit-2026.html'}));});
if (/^#(?:week|pass|coffee|map|event-[\w-]+)$/.test(location.hash)) {
  location.replace('summit-2026.html' + location.hash);
}
