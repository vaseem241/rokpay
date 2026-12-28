
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cats=[...new Set(SERVICES.map(s=>s.category))].sort();
cats.forEach(c=>{const o=document.createElement('option');o.textContent=c;$('catFilter').appendChild(o)});
function render(){
 const q=$('search').value.toLowerCase(),cat=$('catFilter').value,diff=$('diffFilter').value;
 const list=SERVICES.filter(s=>(!q||s.name.toLowerCase().includes(q)||s.category.toLowerCase().includes(q))&&(!cat||s.category===cat)&&(!diff||s.difficulty===diff));
 $('count').textContent=list.length+' services';
 $('grid').innerHTML=list.map(s=>`<button class="card" data-id="${esc(s.id)}"><span class="tag">${esc(s.category)}</span> <span class="diff-${esc(s.difficulty)}"><strong>${esc(s.difficulty)}</strong></span><h3>${esc(s.name)}</h3><p class="small muted">Last verified: ${esc(s.last_verified)}</p><span style="color:var(--accent)">View dual-layer steps →</span></button>`).join('')||'<p class="muted">No match. Try another name.</p>';
 document.querySelectorAll('.card').forEach(el=>el.onclick=()=>openGuide(el.dataset.id));
}
['search','catFilter','diffFilter'].forEach(id=>$(id).addEventListener('input',render));
let active=null;
function emailTemplate(s){return `Subject: Cancellation request — stop auto-renewal\n\nHi ${s.name} Support Team,\n\nPlease cancel my subscription and stop all future recurring billing / UPI AutoPay mandates with immediate effect. Please send written confirmation of cancellation.\n\nRegistered email/phone: [YOUR DETAILS]\n\nThank you.`}
function openGuide(id){
 const s=SERVICES.find(x=>x.id===id); if(!s)return; active=s; if(window.rokpayTrack)rokpayTrack('guide_open',{service_id:s.id,category:s.category});
 $('modal').innerHTML=`<button class="secondary" onclick="document.getElementById('modal').close()" style="float:right">✕</button>
 <h2>${esc(s.name)}</h2><p class="muted small">${esc(s.category)} • Difficulty: ${esc(s.difficulty)} • Last verified: ${esc(s.last_verified)}</p>
 <h3>Step 1 — Cancel at the merchant</h3><ol>${s.steps_merchant.map(st=>`<li>${esc(st)}</li>`).join('')}</ol>
 <p class="small muted">Refund/access: ${esc(s.refund_policy)}</p>
 <div class="warn"><h3>Step 2 — Revoke the UPI AutoPay mandate</h3>
 <ul><li><strong>PhonePe:</strong> Profile → AutoPay / Mandates → select merchant → Pause/Revoke.</li>
 <li><strong>Google Pay:</strong> Profile photo → AutoPay → select mandate → Cancel AutoPay.</li>
 <li><strong>Paytm:</strong> Profile → UPI &amp; Payment Settings → Automatic Payments / Mandates → revoke.</li>
 <li><strong>BHIM:</strong> Mandates section → select mandate → revoke.</li></ul>
 <p class="small">Menu names vary by app version. You can also check mandate status on <a href="https://upihelp.npci.org.in" target="_blank" rel="noopener noreferrer nofollow">NPCI UPI Help</a>. Revoking the mandate stops the debit but does not by itself cancel the merchant contract — do Step 1 too.</p></div>
 <div class="row">${s.cancel_url?`<a class="btn" href="${esc(s.cancel_url)}" target="_blank" rel="noopener noreferrer nofollow">Open official page</a>`:''}
 <button class="secondary" id="copyEmail">Copy cancellation email</button>
 <a class="btn secondary" href="pages/cancel-${esc(s.id)}.html">Full guide page</a></div>
 ${s.support_email?`<p class="small">Official support email: <a href="mailto:${esc(s.support_email)}">${esc(s.support_email)}</a></p>`:'<p class="small muted">No official support email publicly listed — use the official help page above.</p>'}`;
 $('modal').showModal();
 $('copyEmail').onclick=async()=>{await navigator.clipboard.writeText(emailTemplate(s));$('copyEmail').textContent='Copied ✓';if(window.rokpayTrack)rokpayTrack('email_copy')};
}
function downloadICS(){
 const name=$('icsName').value.trim()||'Subscription',amt=$('icsAmount').value.trim(),ds=$('icsDate').value;
 if(!ds){alert('Please pick the next billing date.');return}
 const d=new Date(ds+'T09:00:00'); d.setDate(d.getDate()-3);
 const f=x=>x.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
 const end=new Date(d.getTime()+30*60000);
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//RokPay//EN','BEGIN:VEVENT','UID:'+Date.now()+'@rokpay',
 'SUMMARY:Cancel '+name+(amt?' (₹'+amt+')':'')+' before renewal',
 'DESCRIPTION:3-day warning before auto-debit. Cancel at the merchant AND revoke the UPI AutoPay mandate. Guide: https://vaseem241.github.io/rokpay/',
 'DTSTART:'+f(d),'DTEND:'+f(end),'BEGIN:VALARM','TRIGGER:-PT0M','ACTION:DISPLAY','DESCRIPTION:Subscription renewal in 3 days','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));
 a.download='cancel-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.ics';a.click();URL.revokeObjectURL(a.href);if(window.rokpayTrack)rokpayTrack('ics_download');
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
render();
