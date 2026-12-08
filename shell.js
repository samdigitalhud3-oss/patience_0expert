// Shared layout for every page: side rail (desktop), top bar, bottom tabs (phones).
// Change the name or the menu here once and every page follows. Pages only hold their own <main>.
(()=>{
const BRAND={name:'PATIENCE EXPERT',tag:'Outreach control desk'};
const NAV=[
['messages','index.html','Messages','<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'],
['accounts','accounts.html','Accounts','<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'],
['batches','batches.html','Batches','<path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17l9 5 9-5"/>'],
['people','recipients.html','Recipients','<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M16 4.5a3.5 3.5 0 010 7M18 14c2.5.7 4 2.5 4 6"/>'],
['rotation','rotation.html','Rotation','<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'],
['activity','activity.html','Activity','<path d="M3 12h4l3-8 4 16 3-8h4"/>']];
const cur=document.body.dataset.page,main=document.querySelector('main');
if(!main)return;
const ic=p=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const links=(wrap)=>NAV.map(n=>`<a href="${n[1]}" data-tab="${n[0]}"${n[0]===cur?' class="on" aria-current="page"':''}>${wrap(n)}</a>`).join('');
const mk=(t,c,h)=>{const e=document.createElement(t);e.className=c;e.innerHTML=h;return e};
const [w1,w2]=BRAND.name.split(' ');
const side=mk('aside','side',`<a class="side-brand" href="index.html"><img class="mark" src="logo-mark.png" alt="" width="46" height="46"><span class="word">${w1}<br>${w2}<small>${BRAND.tag}</small></span></a>
<nav class="side-nav" aria-label="Workspace">${links(n=>ic(n[3])+'<span>'+n[2]+'</span>')}</nav>
<div class="queue-health"><h2>Queue health</h2><dl><div><dt>Ready</dt><dd id="qh-ready">0</dd></div><div><dt>Verified</dt><dd id="qh-ok">0</dd></div><div><dt>Needs review</dt><dd id="qh-bad">0</dd></div></dl></div>`);
const top=mk('header','top',`<a class="brand" href="index.html" style="display:flex;align-items:center;gap:10px;text-decoration:none"><img class="mark" src="logo-mark.png" alt="" width="36" height="36"><span class="word">${BRAND.name}</span></a>
<div class="stat-line"><span class="ready"><i></i>System ready</span><button class="btn" id="inst" type="button">Install app</button></div>`);
const tabs=mk('nav','tabs',links(n=>ic(n[3])+'<span>'+n[2]+'</span>'));tabs.setAttribute('aria-label','Sections');
const shell=mk('div','shell',''),col=mk('div','col','');
col.style.minWidth='0';
main.before(shell);col.append(top,main);shell.append(side,col);document.body.append(tabs);
})();
