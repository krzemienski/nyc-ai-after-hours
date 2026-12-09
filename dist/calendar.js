'use strict';
const query = document.querySelector('#query');
const category = document.querySelector('#category');
const period = document.querySelector('#period');
const admission = document.querySelector('#admission');
const price = document.querySelector('#price');
const age = document.querySelector('#age');
const attendanceLabels = {
  registration: {open:'Open registration',approval:'Approval required',waitlist:'Waitlist only','invite-only':'Invitation only',unconfirmed:'Admission unconfirmed','sold-out':'Sold out'},
  price: {free:'Free entry',paid:'Paid entry',mixed:'Free for members / paid otherwise',unconfirmed:'Price unconfirmed'},
  age: {'all-ages':'All ages','21-plus':'21+',unconfirmed:'Age requirement unconfirmed'}
};
const actions = {open:'Registration',approval:'Request a spot',waitlist:'Waitlist','invite-only':'Invitation details',unconfirmed:'Check admission','sold-out':'Host listing'};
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
function card(event, past) {
  const node = element('article', '', 'record'+(past?' past':''));
  const closed = ['sold-out','waitlist'].includes(event.attendance.registration);
  node.append(element('div', (past?'Past · ':'')+event.time+' · '+event.category,'meta'),element('h4',event.title),element('div',event.venue,'venue'),element('p',event.description),element('div',event.status,'status'+(closed?' warn':'')));
  const links=element('div','','links');
  node.append(element('div',Object.entries(attendanceLabels).map(([field,labels])=>labels[event.attendance[field]]).join(' · '),'meta'));
  const action=past?'Host listing':actions[event.attendance.registration];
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
    if(admission.value && event.attendance.registration!==admission.value) continue;
    if(price.value && event.attendance.price!==price.value) continue;
    if(age.value==='exclude-21' && event.attendance.age==='21-plus') continue;
    if(age.value && age.value!=='exclude-21' && event.attendance.age!==age.value) continue;
    if(needle && ![event.title,event.description,event.venue,event.category,event.status,event.address].join(' ').toLowerCase().includes(needle)) continue;
    const day=!past && event.date<today ? today : event.date;
    if(!groups.has(day)) groups.set(day,[]);
    groups.get(day).push([event,past]);
  }
  results.replaceChildren();
  let total=0;
  for(const [date, items] of groups) {
    results.append(element('h3',dateLabel.format(new Date(date+'T12:00:00Z'))));
    const cards=element('div','','cards');
    cards.append(...items.map(([event,past])=>card(event,past)));results.append(cards);total+=items.length;
  }
  count.textContent=total ? total+' event'+(total===1?'':'s')+' shown' : 'No matching events. Try all dates or another search.';
}
function update() {
  const url=new URL(location.href);
  for(const [k,value] of [['q',query.value],['category',category.value],['when',period.value==='upcoming'?'':period.value],['admission',admission.value],['price',price.value],['age',age.value]]) {
    if(value) url.searchParams.set(k,value);else url.searchParams.delete(k);
  }
  history.replaceState(null,'',url);render();
}
async function start(){
  const response=await fetch('events.json');
  if(!response.ok) throw Error('Catalog unavailable');
  // Every value is editorial data, never inferred from prose or missing fields.
  // A record with an unreviewed attendance value is left out instead of taking the index down.
  const reviewed=event=>Object.entries(attendanceLabels).every(([field,labels])=>Object.hasOwn(labels,event.attendance?.[field]));
  events=(await response.json()).filter(reviewed).sort((a,b)=>a.date.localeCompare(b.date));
  for(const name of [...new Set(events.map(e=>e.category))].sort()) category.add(new Option(name,name));
  query.value=params.get('q')||'';
  if([...category.options].some(o=>o.value===params.get('category'))) category.value=params.get('category');
  if(['all','past'].includes(params.get('when')))period.value=params.get('when');
  for(const [key,control] of [['admission',admission],['price',price],['age',age]]) {
    if([...control.options].some(o=>o.value===params.get(key))) control.value=params.get(key);
  }
  render();query.oninput=category.onchange=period.onchange=admission.onchange=price.onchange=age.onchange=update;
}
document.addEventListener('keydown',event=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();query.focus()}});
start().catch(()=>{for(const control of [query,category,period,admission,price,age]) control.disabled=true;count.replaceChildren('The index could not load. ',Object.assign(document.createElement('a'),{textContent:'Try again',href:location.href}),' or ',Object.assign(document.createElement('a'),{textContent:'open Summit week',href:'summit-2026.html'}),'.');});
if (/^#(?:week|pass|coffee|map|event-[\w-]+)$/.test(location.hash)) {
  location.replace('summit-2026.html' + location.hash);
}
