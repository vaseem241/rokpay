'use strict';
/* RokPay AutoPay Check: wizard + 100% browser-side statement scanner.
   No data leaves the device. Analytics: generic event names only. */
var APPS = {
  gpay: {name:'Google Pay', steps:[
    'Open Google Pay and tap your profile photo (top right).',
    'Tap Autopay.',
    'Open the Live tab — these are mandates that can still debit you. (Pending = requests waiting for your approval; decline anything you do not recognise. Completed = already over.)',
    'Tap a mandate to see amount, frequency and past debits.',
    'To stop it: Cancel autopay, then confirm with your UPI PIN inside the app. Check it moves to Completed.']},
  phonepe: {name:'PhonePe', steps:[
    'Open PhonePe and tap your profile picture.',
    'Open Autopay Settings (under Payment Management in some versions).',
    'Read the Active list — merchant, amount and frequency for every mandate.',
    'Tap a mandate you do not want and choose Delete / Cancel AutoPay (Pause is also offered for a temporary stop).',
    'Confirm with your UPI PIN inside the app, then re-open the list to confirm it is gone.']},
  paytm: {name:'Paytm', steps:[
    'Open Paytm and tap your profile icon.',
    'Tap UPI & Payment Settings.',
    'Tap Automatic UPI Payments to see active mandates with merchant name and amount.',
    'Select the mandate and choose Cancel / Revoke.',
    'Confirm with your UPI PIN inside the app, then check the list again.']},
  bhim: {name:'BHIM', steps:[
    'Open BHIM and go to the Mandates section.',
    'Open the Active tab to see every live mandate.',
    'Tap the mandate you want to stop and choose Revoke / Cancel.',
    'Confirm with your UPI PIN inside the app.',
    'Check the mandate no longer shows under Active.']},
  bank: {name:'Bank app', steps:[
    'Open your bank app and look under UPI, Payments or Manage bank accounts.',
    'Open Mandates / UPI AutoPay / Recurring mandates.',
    'Read the active list — this is your bank\u2019s own record of mandates on the account.',
    'Select a mandate and choose Revoke / Cancel; confirm with your UPI PIN or app PIN as asked.',
    'If a debit is not listed here, it may be a card e-mandate or NACH mandate — scan your statement below.']}
};

/* Keyword -> service id (data/services.js) for statement matching. */
var KEYWORDS = [
  ['netflix','netflix-india'],['hotstar','jiohotstar'],['jiostar','jiohotstar'],
  ['amazon prime','amazon-prime-india'],['prime video','amazon-prime-india'],
  ['sonyliv','sonyliv'],['sony liv','sonyliv'],['zee5','zee5'],
  ['spotify','spotify-india'],['youtube','youtube-premium-india'],['google youtube','youtube-premium-india'],
  ['apple.com','apple-music-india'],['apple music','apple-music-india'],['itunes','apple-music-india'],
  ['swiggy','swiggy-one'],['zomato','zomato-gold'],['cult','cult-fit'],['curefit','cult-fit'],
  ['healthify','healthifyme'],['unacademy','unacademy'],['physicswallah','physicswallah'],['pw live','physicswallah'],
  ['byju','byjus'],['adobe','adobe-india'],['canva','canva-india'],
  ['microsoft','microsoft-365-india'],['google one','google-one-india'],['google storage','google-one-india'],
  ['times prime','times-prime'],['timesprime','times-prime'],['jiocinema','jiocinema'],
  ['airtel xstream','airtel-xstream'],['xstream','airtel-xstream'],
  ['jio postpaid','jio-postpaid'],['reliance jio','jio-postpaid'],
  ['vodafone','vi-subscriptions'],['vi prepaid','vi-subscriptions'],
  ['the hindu','the-hindu'],['hindu digital','the-hindu'],
  ['et prime','et-prime'],['economic times','et-prime'],['indiatimes','et-prime'],
  ['linkedin','linkedin-premium-india'],['openai','chatgpt-plus-india'],['chatgpt','chatgpt-plus-india'],
  ['amazon music','amazon-music-india'],['audible','audible-india']
];

function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

/* ---------- CSV / text parsing (local only) ---------- */
function parseCSV(text){
  var rows=[],row=[],cur='',inQ=false,i,c;
  for(i=0;i<text.length;i++){c=text[i];
    if(inQ){ if(c==='"'){ if(text[i+1]==='"'){cur+='"';i++;} else inQ=false; } else cur+=c; }
    else if(c==='"') inQ=true;
    else if(c===','||c==='\t'||c===';'){row.push(cur);cur='';}
    else if(c==='\n'||c==='\r'){ if(c==='\r'&&text[i+1]==='\n')i++; row.push(cur);cur=''; if(row.some(function(x){return x.trim()!=='';}))rows.push(row); row=[]; }
    else cur+=c;
  }
  row.push(cur); if(row.some(function(x){return x.trim()!=='';}))rows.push(row);
  return rows;
}
function parseDate(s){
  if(!s)return null; s=String(s).trim();
  var m=s.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if(m)return new Date(+m[1],+m[2]-1,+m[3]);
  m=s.match(/(\d{1,2})[-/ ](\d{1,2})[-/ ](\d{2,4})/);
  if(m){var y=+m[3]; if(y<100)y+=2000; return new Date(y,+m[2]-1,+m[1]);}
  var months={jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11};
  m=s.match(/(\d{1,2})[- ]([A-Za-z]{3,9})[- ,]+(\d{2,4})/);
  if(m&&months[m[2].slice(0,3).toLowerCase()]!==undefined){var y2=+m[3]; if(y2<100)y2+=2000; return new Date(y2,months[m[2].slice(0,3).toLowerCase()],+m[1]);}
  m=s.match(/([A-Za-z]{3,9})[- ](\d{1,2}),?\s+(\d{4})/);
  if(m&&months[m[1].slice(0,3).toLowerCase()]!==undefined)return new Date(+m[3],months[m[1].slice(0,3).toLowerCase()],+m[2]);
  return null;
}
function parseAmount(s){
  if(s==null)return null;
  var t=String(s).replace(/[₹,\s]/g,'').replace(/^(rs\.?|inr)/i,'');
  var neg=/^\(.*\)$/.test(t)||/-$/.test(t)||/^-/.test(t);
  t=t.replace(/[()\-]/g,'').replace(/(dr|cr)$/i,'');
  var v=parseFloat(t);
  if(!isFinite(v))return null;
  return neg?-v:v;
}
function extractTransactions(text){
  var rows=parseCSV(text),txns=[],i;
  if(!rows.length)return txns;
  /* Find a header row naming date / narration / debit or amount columns. */
  var hdr=-1,cols={date:-1,desc:-1,debit:-1,amount:-1};
  for(i=0;i<Math.min(rows.length,15);i++){
    var joined=rows[i].join(' ').toLowerCase();
    if(/(date|narration|description|particulars|debit|withdrawal)/.test(joined)){
      hdr=i;
      rows[i].forEach(function(h,idx){h=h.toLowerCase();
        if(cols.date<0&&/date/.test(h))cols.date=idx;
        else if(cols.desc<0&&/(narration|description|particulars|remarks|details)/.test(h))cols.desc=idx;
        else if(cols.debit<0&&/(debit|withdrawal|paid out|money out)/.test(h))cols.debit=idx;
        else if(cols.amount<0&&/amount/.test(h))cols.amount=idx;
      });
      break;
    }
  }
  var start=hdr>=0?hdr+1:0;
  for(i=start;i<rows.length;i++){
    var r=rows[i],date=null,desc='',amt=null;
    if(hdr>=0&&(cols.date>=0||cols.desc>=0)){
      date=cols.date>=0?parseDate(r[cols.date]):null;
      desc=cols.desc>=0?String(r[cols.desc]||'').trim():'';
      if(cols.debit>=0)amt=parseAmount(r[cols.debit]);
      if((amt==null||amt===0)&&cols.amount>=0)amt=parseAmount(r[cols.amount]);
      if(amt!=null&&amt<0)amt=-amt;
    }
    if(!date||!desc||!(amt>0)){
      /* Fallback: scan the whole line for a date and the largest plausible amount. */
      var line=r.join(' ');
      date=date||parseDate(line);
      var noDate=line.replace(/\d{4}[-/]\d{1,2}[-/]\d{1,2}/g,' ')
        .replace(/\d{1,2}[-/ ]\d{1,2}[-/ ]\d{2,4}/g,' ')
        .replace(/\d{1,2}[- ][A-Za-z]{3,9}[- ,]+\d{2,4}/g,' ')
        .replace(/[A-Za-z]{3,9}[- ]\d{1,2},?\s+\d{4}/g,' ');
      var nums=noDate.match(/-?\(?\d+(?:,\d+)*(?:\.\d{1,2})?\)?/g)||[];
      var best=null,bestDec=null;
      nums.forEach(function(n){var v=parseAmount(n);
        if(v!=null&&v>0&&v<10000000){
          if(!best||v>best)best=v;
          if(/\.\d/.test(n)&&(!bestDec||v>bestDec))bestDec=v;
        }});
      if(bestDec)best=bestDec;
      if(!(amt>0))amt=best;
      if(!desc)desc=line.replace(/\d{1,2}[-/ ]\d{1,2}[-/ ]\d{2,4}/g,'').replace(/-?\(?\d+(?:,\d+)*(?:\.\d{1,2})?\)?/g,' ').replace(/\s+/g,' ').trim();
    }
    if(date&&desc&&amt>0)txns.push({date:date,desc:desc,amount:amt});
  }
  return txns;
}
function normalizeDesc(d){
  return d.toLowerCase()
    .replace(/\b(upi|nach|ecs|ach|pos|ecom|autopay|auto pay|mandate|debit|payment|pay|txn|ref|rrn|imps|neft|rtgs|dr|cr|jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec|january|february|march|april|june|july|august|september|october|november|december)\b/g,' ')
    .replace(/[0-9]+/g,' ')
    .replace(/[^a-z ]+/g,' ')
    .replace(/\s+/g,' ').trim();
}
function matchService(desc){
  var d=' '+desc.toLowerCase()+' ';
  for(var i=0;i<KEYWORDS.length;i++){
    if(d.indexOf(KEYWORDS[i][0])>=0){
      var id=KEYWORDS[i][1];
      var svc=(typeof SERVICES!=='undefined')?SERVICES.filter(function(s){return s.id===id;})[0]:null;
      return {id:id,name:svc?svc.name:id};
    }
  }
  if(typeof SERVICES!=='undefined'){
    for(var j=0;j<SERVICES.length;j++){
      var nm=SERVICES[j].name.toLowerCase().replace(/\(.*?\)/g,'').trim();
      var first=nm.split(/[^a-z0-9]+/)[0];
      if(first.length>3&&d.indexOf(first)>=0)return {id:SERVICES[j].id,name:SERVICES[j].name};
    }
  }
  return null;
}
function frequencyLabel(days){
  if(days==null)return 'repeating';
  if(days<=10)return 'weekly';
  if(days<=45)return 'monthly';
  if(days<=120)return 'quarterly';
  if(days<=200)return 'half-yearly';
  return 'yearly';
}
function findRecurring(txns){
  var groups={};
  txns.forEach(function(t){
    var key=normalizeDesc(t.desc);
    if(key.length<3)return;
    var amtKey=Math.round(t.amount);
    var gk=key+'|'+amtKey;
    if(!groups[gk])groups[gk]={key:key,amount:t.amount,items:[]};
    groups[gk].items.push(t);
  });
  var out=[];
  Object.keys(groups).forEach(function(gk){
    var g=groups[gk];
    if(g.items.length<2)return;
    g.items.sort(function(a,b){return a.date-b.date;});
    var gaps=[];
    for(var i=1;i<g.items.length;i++)gaps.push(Math.round((g.items[i].date-g.items[i-1].date)/86400000));
    gaps.sort(function(a,b){return a-b;});
    var median=gaps.length?gaps[Math.floor(gaps.length/2)]:null;
    if(median!=null&&median<5)return; /* same-week repeats are usually not subscriptions */
    var sample=g.items[g.items.length-1].desc;
    out.push({
      desc:sample, amount:g.amount, count:g.items.length,
      frequency:frequencyLabel(median), gapDays:median,
      first:g.items[0].date, last:g.items[g.items.length-1].date,
      total:g.items.reduce(function(s,t){return s+t.amount;},0),
      service:matchService(sample+' '+g.key)
    });
  });
  out.sort(function(a,b){return (b.service?1:0)-(a.service?1:0)||b.amount-a.amount;});
  return out;
}
function scanStatement(text){ return findRecurring(extractTransactions(text)); }

/* ---------- Browser UI ---------- */
if(typeof document!=='undefined'){
  var $=function(id){return document.getElementById(id);};
  var btns=$('appBtns');
  Object.keys(APPS).forEach(function(k){
    var b=document.createElement('button');
    b.className='secondary'; b.textContent=APPS[k].name; b.type='button';
    b.onclick=function(){
      if(window.rokpayTrack)rokpayTrack('wizard_app_select',{app:k});
      var a=APPS[k];
      $('wizardOut').innerHTML='<h3>See all active mandates in '+esc(a.name)+'</h3><ol>'+
        a.steps.map(function(s){return '<li>'+esc(s)+'</li>';}).join('')+'</ol>'+
        '<p class="small muted">That list is the real one — it comes from your bank/UPI app, not from us. '+
        'Anything you revoke here still needs cancelling at the merchant: see the <a href="index.html">dual-layer guides</a>. '+
        'Card/NACH debits won\u2019t appear in this list — scan your statement below for those.</p>';
      $('wizardOut').scrollIntoView({behavior:'smooth',block:'nearest'});
    };
    btns.appendChild(b);
  });

  var SAMPLE=[
    'Date,Narration,Debit,Credit,Balance',
    '05/10/2026,UPI/NETFLIX/9876543210,649.00,,45210.00',
    '05/11/2026,UPI/NETFLIX/9876543211,649.00,,43800.00',
    '05/12/2026,UPI/NETFLIX/9876543212,649.00,,42100.00',
    '12/10/2026,ACH/SPOTIFY INDIA,119.00,,45091.00',
    '12/11/2026,ACH/SPOTIFY INDIA,119.00,,43681.00',
    '12/12/2026,ACH/SPOTIFY INDIA,119.00,,41981.00',
    '01/11/2026,UPI/GROCERY STORE,1320.00,,43000.00',
    '18/11/2026,UPI/PETROL PUMP,2000.00,,41000.00',
    '03/12/2026,NEFT SALARY,,85000.00,126000.00'
  ].join('\n');
  $('sampleBtn').onclick=function(){$('stmtText').value=SAMPLE;runScan();};

  function fmtDate(d){return d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});}
  function fmtAmt(v){return '₹'+Number(v).toLocaleString('en-IN',{maximumFractionDigits:2});}
  function runScan(){
    var text=$('stmtText').value;
    var file=$('stmtFile').files&&$('stmtFile').files[0];
    var done=function(t){
      if(window.rokpayTrack)rokpayTrack('statement_scan');
      var txns=extractTransactions(t||'');
      var hits=findRecurring(txns);
      if(!txns.length){
        $('scanOut').innerHTML='<p class="muted">We could not read any dated debit rows from that. Try your bank\u2019s CSV export (3–12 months), or paste rows that include a date, narration and amount.</p>';
        return;
      }
      if(!hits.length){
        $('scanOut').innerHTML='<p>✅ Read '+txns.length+' debit rows on your device — no repeating subscription-like debits found. If the statement covers only one month, try 3+ months so repeats can show up.</p>';
        return;
      }
      var monthly=hits.filter(function(h){return h.frequency==='monthly';})
        .reduce(function(s,h){return s+h.amount;},0);
      var html='<p><strong>Found '+hits.length+' repeating debit pattern'+(hits.length>1?'s':'')+'</strong> in '+txns.length+' rows (scanned locally, nothing uploaded).'+
        (monthly?' Monthly repeats add up to about <strong>'+fmtAmt(monthly)+'/month</strong> ('+fmtAmt(monthly*12)+'/year).':'')+'</p>';
      html+=hits.map(function(h){
        var guide=h.service
          ? ' <a class="btn" href="pages/cancel-'+esc(h.service.id)+'.html">Cancel '+esc(h.service.name)+' — dual-layer guide</a>'
          : ' <a href="index.html">Search cancellation guides</a>';
        return '<div class="panel" style="margin:12px 0"><h3>'+esc(h.service?h.service.name:h.desc)+'</h3>'+
          '<p class="muted small">Statement narration: '+esc(h.desc)+'<br>'+
          fmtAmt(h.amount)+' • '+esc(h.frequency)+' • seen '+h.count+' times • last debit '+fmtDate(h.last)+
          ' • total in statement '+fmtAmt(h.total)+'</p>'+
          '<p class="small">Next: revoke the mandate in your UPI app (Step 1 above) <strong>and</strong> cancel at the merchant.'+guide+'</p></div>';
      }).join('');
      html+='<p class="small muted">Likely matches only — rent, EMIs, SIPs and bills repeat too. Confirm each one before cancelling.</p>';
      $('scanOut').innerHTML=html;
    };
    if(file&&!text.trim()){
      var reader=new FileReader();
      reader.onload=function(){done(String(reader.result||''));};
      reader.onerror=function(){$('scanOut').innerHTML='<p class="muted">That file could not be read in the browser. Try the CSV export from your bank.</p>';};
      reader.readAsText(file);
    }else{
      done(text);
    }
  }
  $('scanBtn').onclick=runScan;
  if(window.rokpayTrack)window.addEventListener('load',function(){rokpayTrack('autopay_check_open');});
}
if(typeof module!=='undefined'&&module.exports){
  module.exports={parseCSV:parseCSV,parseDate:parseDate,extractTransactions:extractTransactions,findRecurring:findRecurring,scanStatement:scanStatement,APPS:APPS};
}
