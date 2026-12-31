
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cats=[...new Set(SERVICES.map(s=>s.category))].sort();
cats.forEach(c=>{const o=document.createElement('option');o.textContent=c;$('catFilter').appendChild(o)});
let page=1, perPage=10;
function filtered(){
 const q=$('search').value.toLowerCase(),cat=$('catFilter').value,diff=$('diffFilter').value;
 return SERVICES.filter(s=>(!q||s.name.toLowerCase().includes(q)||s.category.toLowerCase().includes(q))&&(!cat||s.category===cat)&&(!diff||s.difficulty===diff));
}
function render(){
 const list=filtered();
 const totalPages=perPage==='all'?1:Math.max(1,Math.ceil(list.length/perPage));
 if(page>totalPages)page=totalPages; if(page<1)page=1;
 const start=perPage==='all'?0:(page-1)*perPage;
 const shown=perPage==='all'?list:list.slice(start,start+perPage);
 $('count').textContent=list.length+' services'+(list.length?` — showing ${start+1}–${start+shown.length}`:'');
 $('grid').innerHTML=shown.map(s=>`<button class="card" data-id="${esc(s.id)}"><span class="tag">${esc(s.category)}</span> <span class="diff-${esc(s.difficulty)}"><strong>${esc(s.difficulty)}</strong></span><h3>${esc(s.name)}</h3><p class="small muted">Last verified: ${esc(s.last_verified)}</p><span style="color:var(--accent)">View dual-layer steps →</span></button>`).join('')||'<p class="muted">No match. Try another name.</p>';
 document.querySelectorAll('.card').forEach(el=>el.onclick=()=>openGuide(el.dataset.id));
 const pg=$('pagination');
 if(totalPages<=1){pg.innerHTML='';return}
 let nums='';
 for(let i=1;i<=totalPages;i++){
   if(i===1||i===totalPages||Math.abs(i-page)<=2) nums+=`<button class="secondary pageBtn${i===page?' current':''}" data-page="${i}" ${i===page?'aria-current="page"':''}>${i}</button>`;
   else if(!nums.endsWith('…</span>')) nums+='<span class="muted">…</span>';
 }
 pg.innerHTML=`<button class="secondary" id="prevPage" ${page===1?'disabled':''}>← Previous</button>${nums}<button class="secondary" id="nextPage" ${page===totalPages?'disabled':''}>Next →</button><span class="small muted">Page ${page} of ${totalPages}</span>`;
 const go=n=>{page=n;render();if(window.rokpayTrack)rokpayTrack('pagination',{page:n});document.getElementById('grid').scrollIntoView({behavior:'smooth',block:'start'})};
 const prev=$('prevPage'),next=$('nextPage');
 if(prev)prev.onclick=()=>go(page-1);
 if(next)next.onclick=()=>go(page+1);
 document.querySelectorAll('.pageBtn').forEach(b=>b.onclick=()=>go(+b.dataset.page));
}
let searchTracked=false;
$('search').addEventListener('input',()=>{page=1;render();if(!searchTracked&&$('search').value.trim()){searchTracked=true;if(window.rokpayTrack)rokpayTrack('search_used')}});
$('catFilter').addEventListener('input',()=>{page=1;render();if(window.rokpayTrack)rokpayTrack('category_filter',{category:$('catFilter').value||'all'})});
$('diffFilter').addEventListener('input',()=>{page=1;render();if(window.rokpayTrack)rokpayTrack('difficulty_filter',{difficulty:$('diffFilter').value||'any'})});
$('perPage').addEventListener('change',()=>{perPage=$('perPage').value==='all'?'all':+$('perPage').value;page=1;render();if(window.rokpayTrack)rokpayTrack('per_page_change',{per_page:String(perPage)})});
let active=null;
function emailTemplate(s){return `Subject: Cancellation request — stop auto-renewal\n\nHi ${s.name} Support Team,\n\nPlease cancel my subscription and stop all future recurring billing / UPI AutoPay mandates with immediate effect. Please send written confirmation of cancellation.\n\nRegistered email/phone: [YOUR DETAILS]\n\nThank you.`}
function openGuide(id){
 const s=SERVICES.find(x=>x.id===id); if(!s)return; active=s; if(window.rokpayTrack)rokpayTrack('guide_open',{service_id:s.id,category:s.category});
 $('modal').innerHTML=`<button class="secondary" id="modalClose" style="float:right">✕</button>
 <h2>${esc(s.name)}</h2><p class="muted small">${esc(s.category)} • Difficulty: ${esc(s.difficulty)} • Last verified: ${esc(s.last_verified)}</p>
 <h3>Step 1 — Cancel at the merchant</h3><ol>${s.steps_merchant.map(st=>`<li>${esc(st)}</li>`).join('')}</ol>
 <p class="small muted">Refund/access: ${esc(s.refund_policy)}</p>
 <div class="warn"><h3>Step 2 — Revoke the UPI AutoPay mandate</h3>
 <ul><li><strong>PhonePe:</strong> Profile → AutoPay / Mandates → select merchant → Pause/Revoke.</li>
 <li><strong>Google Pay:</strong> Profile photo → AutoPay → select mandate → Cancel AutoPay.</li>
 <li><strong>Paytm:</strong> Profile → UPI &amp; Payment Settings → Automatic Payments / Mandates → revoke.</li>
 <li><strong>BHIM:</strong> Mandates section → select mandate → revoke.</li></ul>
 <p class="small">Menu names vary by app version. You can also check mandate status on <a href="https://upihelp.npci.org.in" target="_blank" rel="noopener noreferrer nofollow">NPCI UPI Help</a>. Revoking the mandate stops the debit but does not by itself cancel the merchant contract — do Step 1 too.</p></div>
 <div class="row">${s.cancel_url?`<a class="btn" data-track-official="${esc(s.id)}" href="${esc(s.cancel_url)}" target="_blank" rel="noopener noreferrer nofollow">Open official page</a>`:''}
 <button class="secondary" id="copyEmail">Copy cancellation email</button>
 <a class="btn secondary" data-track-guide="${esc(s.id)}" href="pages/cancel-${esc(s.id)}.html">Full guide page</a></div>
 ${s.support_email?`<p class="small">Official support email: <a href="mailto:${esc(s.support_email)}">${esc(s.support_email)}</a></p>`:'<p class="small muted">No official support email publicly listed — use the official help page above.</p>'}`;
 $('modal').showModal();
 const mc=$('modalClose'); if(mc)mc.addEventListener('click',()=>{$('modal').close();if(window.rokpayTrack)rokpayTrack('modal_close')});
 document.querySelectorAll('[data-track-official]').forEach(a=>a.addEventListener('click',()=>{if(window.rokpayTrack)rokpayTrack('official_link_click',{service_id:a.dataset.trackOfficial})}));
 document.querySelectorAll('[data-track-guide]').forEach(a=>a.addEventListener('click',()=>{if(window.rokpayTrack)rokpayTrack('full_guide_click',{service_id:a.dataset.trackGuide})}));
 $('copyEmail').onclick=async()=>{await navigator.clipboard.writeText(emailTemplate(s));$('copyEmail').textContent='Copied ✓';if(window.rokpayTrack)rokpayTrack('email_copy')};
}
function downloadICS(){
 const name=$('icsName').value.trim()||'Subscription',amt=$('icsAmount').value.trim(),ds=$('icsDate').value;
 if(!ds){alert('Please pick the next billing date.');return}
 let days=parseInt($('icsDays').value,10); if($('icsDays').value==='custom')days=parseInt($('icsCustomDays').value,10); if(!(days>=0)||days>365){alert('Choose reminder days between 0 and 365.');return}
 const d=new Date(ds+'T09:00:00'); d.setDate(d.getDate()-days);
 const f=x=>x.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
 const end=new Date(d.getTime()+30*60000);
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//RokPay//EN','BEGIN:VEVENT','UID:'+Date.now()+'@rokpay',
 'SUMMARY:Cancel '+name+(amt?' (₹'+amt+')':'')+' before renewal',
 'DESCRIPTION:'+days+'-day warning before auto-debit. Cancel at the merchant AND revoke the UPI AutoPay mandate. Guide: https://vaseem241.github.io/rokpay/',
 'DTSTART:'+f(d),'DTEND:'+f(end),'BEGIN:VALARM','TRIGGER:-PT0M','ACTION:DISPLAY','DESCRIPTION:Subscription renewal in '+days+' days','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));
 a.download='cancel-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.ics';a.click();URL.revokeObjectURL(a.href);if(window.rokpayTrack)rokpayTrack('ics_download',{days_before:days});rokpayTrack('reminder_set',{days_before:days});
}
$('icsBtn').onclick=downloadICS;
let savings=[];
function renderSavings(){
 $('saveList').innerHTML=savings.map((x,i)=>`<li>${esc(x.name)} — ₹${x.amount}/month <button class="secondary" data-i="${i}">Remove</button></li>`).join('');
 document.querySelectorAll('#saveList button').forEach(b=>b.onclick=()=>{savings.splice(+b.dataset.i,1);renderSavings()});
 const yearly=savings.reduce((t,x)=>t+x.amount,0)*12;
 $('saveTotal').innerHTML=yearly?`<strong>You could save ₹${yearly.toLocaleString('en-IN')}/year.</strong>`:'';
 const text=yearly?`I could save ₹${yearly.toLocaleString('en-IN')}/year by cancelling unwanted subscriptions. Cancel yours before they renew: https://vaseem241.github.io/rokpay/`:'Cancel unwanted UPI AutoPay subscriptions with RokPay: https://vaseem241.github.io/rokpay/';
 $('waShare').href='https://wa.me/?text='+encodeURIComponent(text);
}
$('saveAdd').onclick=()=>{const n=$('saveName').value.trim(),a=parseFloat($('saveAmount').value);if(!n||!(a>0)){alert('Enter a service and monthly amount.');return}savings.push({name:n,amount:a});$('saveName').value='';$('saveAmount').value='';renderSavings();if(window.rokpayTrack)rokpayTrack('savings_calc')};
$('waShare').addEventListener('click',()=>{if(window.rokpayTrack)rokpayTrack('whatsapp_share')});
$('icsDays').addEventListener('change',()=>{$('icsCustomDays').style.display=$('icsDays').value==='custom'?'':'none'});
// --- Service-name autocomplete (reminder + savings) ---
let acTracked=false;
function attachAutocomplete(inputId,listId){
 const input=$(inputId),list=$(listId); if(!input||!list)return;
 let items=[],activeIdx=-1;
 function close(){list.hidden=true;list.innerHTML='';items=[];activeIdx=-1;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant')}
 function choose(name){input.value=name;input.focus();close();if(!acTracked){acTracked=true;if(window.rokpayTrack)rokpayTrack('autocomplete_used')}}
 function renderList(){
  const q=input.value.trim().toLowerCase();
  if(!q){close();return}
  const starts=SERVICES.filter(s=>s.name.toLowerCase().startsWith(q));
  const contains=SERVICES.filter(s=>!s.name.toLowerCase().startsWith(q)&&s.name.toLowerCase().includes(q));
  items=[...starts,...contains].slice(0,10); activeIdx=-1;
  if(!items.length){list.innerHTML='<div class="ac-empty">No matching service — you can still type any name.</div>';list.hidden=false;input.setAttribute('aria-expanded','true');return}
  list.innerHTML=items.map((s,i)=>`<button type="button" class="ac-item" role="option" id="${listId}-opt-${i}" data-i="${i}" aria-selected="false"><span>${esc(s.name)}</span><span class="ac-cat">${esc(s.category)}</span></button>`).join('');
  list.hidden=false;input.setAttribute('aria-expanded','true');
  list.querySelectorAll('.ac-item').forEach(el=>{
   el.addEventListener('mousedown',e=>{e.preventDefault();choose(items[+el.dataset.i].name)});
  });
 }
 function setActive(i){
  const els=list.querySelectorAll('.ac-item'); if(!els.length)return;
  activeIdx=(i+els.length)%els.length;
  els.forEach((el,j)=>{el.classList.toggle('active',j===activeIdx);el.setAttribute('aria-selected',j===activeIdx?'true':'false')});
  input.setAttribute('aria-activedescendant',els[activeIdx].id);
 }
 input.addEventListener('input',renderList);
 input.addEventListener('focus',()=>{if(input.value.trim())renderList()});
 input.addEventListener('blur',()=>setTimeout(close,150));
 input.addEventListener('keydown',e=>{
  if(list.hidden)return;
  if(e.key==='ArrowDown'){e.preventDefault();setActive(activeIdx+1)}
  else if(e.key==='ArrowUp'){e.preventDefault();setActive(activeIdx-1)}
  else if(e.key==='Enter'&&activeIdx>=0&&items[activeIdx]){e.preventDefault();choose(items[activeIdx].name)}
  else if(e.key==='Escape'){close()}
 });
}
attachAutocomplete('icsName','icsSuggest');
attachAutocomplete('saveName','saveSuggest');

render();
