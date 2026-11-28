/* کنکور سبوحا — افزونه نسخه ۲: همگام‌سازی ابری، فعالیت دو سطحی، شاخص دقت، گزارش drill، تحلیل، راهنما */
(function(){
'use strict';
let WOFF=0,MSEL='*',EDIT=null,HIDE_TODAY=false;const OPENC=new Set();
const _today=todayISO;
const curStart=()=>weekStart(shift(_today(),7*WOFF));
function withOff(fn){if(!WOFF)return fn();window.todayISO=()=>shift(_today(),7*WOFF);try{return fn()}finally{window.todayISO=_today}}
const $=id=>document.getElementById(id);
const nk=s=>String(s??'').replace(/[\u200c\s]/g,'');
const num=v=>{const n=parseFloat(toEn(v).replace(/[٫,\/]/g,'.'));return isFinite(n)?n:NaN};
const PRE=['پیشخوانی','پیشمطالعه'],TST=['تست','حلتمرین'];
const isP=t=>PRE.includes(nk(t)),isT=t=>TST.includes(nk(t));
const MAZ={'زیستشناسی':[12,90,60],'حسابان':[10,70,90],'زمینشناسی':[3,30,60],'فیزیک':[8,60,90],'شیمی':[9,70,60],'ادبیات':[3,0,0],'عربی':[2,0,0],'دینی':[1.5,0,0]};
const SPECIAL=['زیستشناسی','حسابان','زمینشناسی','فیزیک','شیمی'];
const rng=(a,b)=>{const o=[];for(let d=a;d<=b;d=shift(d,1))o.push(d);return o};
const pctCol=p=>p>=80?'#0f8a57':p>=50?'#a86a00':'#c93f45';
const row=(c,x)=>`<div style="display:flex;gap:8px;align-items:center;margin:6px 0">${c}</div>`;
function addCss(){const s=document.createElement('style');s.textContent=`
.bottom{grid-template-columns:repeat(7,1fr)!important}.bottom button{font-size:9.5px!important;padding-inline:0!important}
.wkgrid{display:grid;grid-template-columns:42px repeat(7,minmax(88px,1fr));gap:3px;min-width:700px;font-size:10px}
.wkgrid .hd{background:#edf4ff;color:#0759b2;padding:7px 4px;border-radius:6px;text-align:center;position:sticky;top:0;z-index:3}
.wkgrid .hr{background:#edf0f5;text-align:center;font-weight:bold;border-radius:5px;height:44px;display:grid;place-items:center}
.wkgrid .col{position:relative;background:#f7f9fc;border-radius:5px;background-image:linear-gradient(#e9edf4 1px,transparent 1px);background-size:100% 44px}
.wkgrid .col.today{background-color:#fff6ee}
.wkgrid .weekblock{position:absolute;box-sizing:border-box;margin:0;padding:2px 4px;overflow:hidden;line-height:1.35;z-index:1;font-size:10px}
.wkgrid .weekblock small{display:block;font-size:9px;opacity:.85}
.bar{flex:1;height:9px;border-radius:6px;background:#eef1f6;overflow:hidden}.bar i{display:block;height:100%;border-radius:6px}
.drow{display:flex;gap:8px;align-items:center;padding:8px;border-radius:10px;border:1px solid transparent}.drow.sel{background:#edf4ff;border-color:#0874df}
.drow b{min-width:92px;font-size:11px}.drow small{min-width:104px;text-align:left;font-size:10px;color:#738096;direction:ltr}
.idxt{width:100%;border-collapse:collapse;font-size:11px}.idxt th,.idxt td{padding:7px 3px;text-align:center;border-bottom:1px solid #e7ebf2}.idxt td:first-child,.idxt th:first-child{text-align:right}.idxt tfoot td{font-weight:bold;background:#f7f9fc}
.scoreIn{width:62px!important;min-height:32px!important;padding:4px!important;font-size:14px!important;margin:0 0 0 4px!important;display:inline-block!important}
.tc{display:inline-flex;gap:6px;align-items:center;font-size:10px;color:#a8323a;margin-top:5px}.tc input{width:64px;border:1px solid #e7ebf2;border-radius:8px;padding:4px;font-size:14px}
.insight{border-right:4px solid #0874df;background:#f7fbff;border-radius:10px;padding:9px;margin:7px 0;font-size:12px;line-height:1.8}
.guide h3{margin:14px 0 4px}.guide p,.guide li{font-size:12px;line-height:1.9;color:#33425a}
pre.sql{direction:ltr;text-align:left;background:#0f1b2d;color:#d6e4ff;border-radius:10px;padding:10px;font-size:10px;overflow:auto;white-space:pre-wrap}
.chips button{border:1px solid #e7ebf2;background:#fff;border-radius:999px;padding:6px 10px;font-size:12px;margin:2px}.chips button.sel{background:#0759b2;color:#fff}

.catbox{display:block}.catbox.open{grid-column:1/-1}.catbox .cat{width:100%}.cattools{display:flex;gap:6px;margin-top:5px}
.catacts{margin-top:6px;background:#f7f9fc;border-radius:12px;padding:6px}.arow{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:7px 4px;border-bottom:1px solid #e7ebf2}.arow:last-child{border:0}.atools{display:flex;gap:4px;flex-shrink:0}.tagmini{background:#edf4ff;color:#0759b2;border-radius:999px;padding:1px 7px;font-size:10px}
.wkgrid .schperiod{position:absolute;right:0;left:0;box-sizing:border-box;border:1px solid #9bb7da;background:rgba(220,232,250,.92);border-radius:5px;font-size:9px;padding:1px 4px;z-index:2;overflow:hidden;display:flex;align-items:center}
.wkgrid .schperiod.lit{background:#cfe3ff;border:2px solid #0874df;box-shadow:0 0 6px #0874df66}
.bx{position:relative}.bxbtn{position:absolute!important;top:10px;left:10px;z-index:3;min-width:34px}.bx.collapsed>*:not(.bxbtn):not(:nth-child(2)){display:none!important}
#matrixCard.mxfull,#trendCard.mxfull{position:fixed!important;inset:0!important;z-index:100!important;margin:0!important;border-radius:0!important;max-width:none!important;width:100vw!important;height:100dvh!important;background:#fff!important;padding:12px!important;overflow:auto!important}
.serchk{display:inline-flex;gap:5px;align-items:center;font-size:12px;margin:3px 8px 3px 0}.serchk i{width:12px;height:12px;border-radius:3px;display:inline-block}.serchk input{width:auto!important;margin:0}
#trendCard.mxfull .chart{width:100%;height:calc(100dvh - 330px);min-height:260px}
.wknav{align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin:6px 0}.wknav .wkLabel{font-size:11px}
.catwrap{position:relative}.catbox .cat{padding-bottom:42px!important}
.catplus{position:absolute;right:10px;bottom:10px;width:32px;height:32px;border-radius:50%;border:0;background:#0874df;color:#fff;font-size:20px;line-height:1;display:grid;place-items:center;box-shadow:0 2px 6px #0874df55;cursor:pointer}
.cattog{position:absolute;left:10px;bottom:10px;min-width:30px;height:28px;border-radius:9px;border:1px solid #e7ebf2;background:#fff;color:#33425a;font-size:16px;cursor:pointer}
.weekday{display:grid!important;grid-template-columns:repeat(7,1fr);gap:3px!important;overflow:visible!important}.weekday button{min-width:0!important;padding:6px 0!important;font-size:10px!important;white-space:normal!important;text-align:center;border-radius:8px!important;line-height:1.5}
`;document.head.appendChild(s)}

/* ---------- وضعیت و پیکربندی ---------- */
function ensure(){
  state.cfg=state.cfg||{};const c=state.cfg;c.classMin=c.classMin||50;c.maz=c.maz||{};c.special=c.special||{};
  for(const k in MAZ)if(!c.maz[k])c.maz[k]={hours:MAZ[k][0],tests:MAZ[k][1],sec:MAZ[k][2]};
  for(const k of SPECIAL)if(c.special[k]===undefined)c.special[k]=true;
  state.subs=state.subs||['پیش‌خوانی','مرور','حل تمرین','تست','هفتگی','ویدیو'];
  state.testCounts=state.testCounts||{};state.insights=state.insights||[];state.mazPlan=state.mazPlan||{};state.mazSyl=state.mazSyl||{};state.archive=state.archive||[];state.cfg.endSchool=state.cfg.endSchool||'23:00';state.cfg.endFree=state.cfg.endFree||'24:00';state.cfg.weekCapH=state.cfg.weekCapH||40;
}
const mz=cat=>state.cfg.maz[nk(cat.name)]||{hours:0,tests:0,sec:60};
const isSpecial=cat=>cat.kind==='study'&&!!state.cfg.special[nk(cat.name)];
const matchCat=s=>{s=nk(s);if(s==='ریاضی')s='حسابان';return state.categories.find(c=>{const n=nk(c.name);return s.length>=3&&(n.startsWith(s)||s.startsWith(n))})};

/* ---------- بازتعریف توابع هسته ---------- */
const _typeOf=typeOf;window.typeOf=function(a){return a.sub||_typeOf(a)};
window.instances=function(iso){
  const idx=dayIdx(iso),out=[];
  for(const a of [...state.activities,...(state.archive||[])]){
    if(a.hide&&HIDE_TODAY)continue;
    if(a.from&&iso<a.from||a.until&&iso>a.until)continue;
    if(a.repeat==='once'){if(a.date===iso)out.push(inst(a,iso,a.start,a.end))}
    else if(a.repeat==='monthly'){const jd=+toEn(jday(iso));if((a.mdays||[]).includes(jd))out.push(inst(a,iso,a.start,a.end))}
    else(a.slots||[]).filter(s=>+s.day===idx).forEach(s=>out.push(inst(a,iso,s.start,s.end)));
  }
  out.forEach(x=>{if(!x.fixed&&nk(x.type)==='تست'){const l=mazLabel(iso,x.cat);if(l)x.title=x.title+'_'+l}});
  return out.sort((x,y)=>x.start.localeCompare(y.start)||x.end.localeCompare(y.end));
};
const _store=store;
window.store=function(){const r=_store();if(r!==false&&sess){setMeta({dirty:true});schedulePush()}return r};
window.openManage=function(){showPage('settings');setTimeout(()=>$('newActCard')?.scrollIntoView({behavior:'smooth',block:'start'}),120)};
const E=()=>{if(state)ensure()};
const _renderAll=renderAll;window.renderAll=function(){E();_renderAll();extraRender()};
window.renderCats=function(){catsTree()};
const _renderSettings=renderSettings;window.renderSettings=function(){E();_renderSettings();renderSettingsExtra()};
const _renderToday=renderToday;window.renderToday=function(){E();HIDE_TODAY=true;try{_renderToday()}finally{HIDE_TODAY=false}injectTestCount();twLabel()};
const _renderWeekly=renderWeekly;window.renderWeekly=function(){E();withOff(()=>{_renderWeekly();renderIndex()});renderMatrix()};
const _renderHome=renderHome;window.renderHome=function(){E();_renderHome();if(WOFF)withOff(()=>gauge('weeklyGauge',weeklyPct()))};
const _renderExams=renderExams;window.renderExams=function(){E();_renderExams();injectScores()};

/* ---------- ماتریس روز × ساعت (نسخه ۳) ---------- */
function parseDay(line){const out=[];String(line||'').split(/[،,]/).forEach(tok=>{tok=toEn(tok).replace(/\(.*?\)/g,'').trim();if(!tok)return;const r=tok.match(/^(.+?)\s*[×x]\s*(\d+)$/i),n=r?+r[2]:1,name=(r?r[1]:tok).trim();for(let i=0;i<n;i++)out.push(name)});return out}
function periodCat(name){const k=nk(name);if(k==='نگارش')return state.categories.find(c=>nk(c.name)==='ادبیات')?.name;const c=state.categories.find(c=>c.kind!=='fixed'&&k.includes(nk(c.name)));return c?c.name:null}
const lit=c=>MSEL==='*'||c===MSEL;
function renderMatrix(){
  const host=$('weekMatrix');if(!host||!$('mxChips'))return;
  const start=curStart(),t=_today(),H=44,H0=7,H1=24;let zang=0,pre=0,tst=0;
  $('mxChips').innerHTML=`<button type="button" data-ms="*" class="${MSEL==='*'?'sel':''}">همه</button>`+state.categories.filter(c=>c.kind!=='fixed'&&c.name!=='مدرسه').map(c=>`<button type="button" data-ms="${esc(c.name)}" class="${MSEL===c.name?'sel':''}">${esc(c.icon||'')} ${esc(c.name)}</button>`).join('');
  let h='<div class="wkgrid"><div class="hd">ساعت</div>'+DAYS.map((d,i)=>`<div class="hd">${d}<br><small>${jday(shift(start,i))}</small></div>`).join('');
  h+=`<div>`+Array.from({length:H1-H0},(_,i)=>`<div class="hr" style="margin-bottom:3px;height:${H-3}px">${fa(pad(H0+i))}:۰۰</div>`).join('')+'</div>';
  for(let di=0;di<7;di++){
    const iso=shift(start,di),items=instances(iso).map(a=>({a,s:toMin(a.start),e:Math.min(toMin(a.end),H1*60)})).filter(o=>o.e>H0*60);
    items.forEach(o=>o.s=Math.max(o.s,H0*60));
    items.forEach((o,i)=>{o.lane=0;while(items.slice(0,i).some(p=>p.lane===o.lane&&p.s<o.e&&o.s<p.e))o.lane++});
    items.forEach(o=>{o.n=Math.max(...items.filter(p=>p.s<o.e&&o.s<p.e).map(p=>p.lane))+1});
    h+=`<div class="col ${iso===t?'today':''}" style="height:${(H1-H0)*H}px">`+items.map(o=>{const a=o.a,l=lit(a.cat),top=(o.s-H0*60)*H/60,ht=Math.max(18,(o.e-o.s)*H/60-2),w=100/o.n;
      if(a.cat===MSEL&&!a.fixed){if(isP(a.type))pre+=a.mins;if(isT(a.type))tst+=a.mins}
      return `<div class="weekblock k-${a.type}" style="top:${top}px;height:${ht}px;width:calc(${w}% - 2px);right:${o.lane*w}%;opacity:${l?1:.14};${l&&MSEL!=='*'&&!a.fixed?'box-shadow:0 0 0 2px #0874df;z-index:2':''}" title="${esc(a.title)} ${a.start}-${a.end}"><b>${esc(a.title)} ${fa(a.mins)}</b>${ht>30?`<small>${fa(a.start)}–${fa(a.end)}${a.progress?' · '+fa(a.progress)+'٪':''}</small>`:''}</div>`}).join('');
    const sc=items.find(o=>o.a.fixed&&nk(o.a.cat)==='مدرسه'),per=parseDay(state.school[di]);
    if(sc&&per.length){const seg=(sc.e-sc.s)/per.length;
      h+=per.map((nm,i)=>{const c=periodCat(nm),l=lit(c);if(c&&c===MSEL)zang++;
        return `<div class="schperiod ${l&&MSEL!=='*'?'lit':''}" style="top:${(sc.s-H0*60+i*seg)*H/60}px;height:${seg*H/60-1}px;opacity:${l?1:.16}"><b>${esc(nm)} ${fa(Math.round(seg))}</b></div>`}).join('')}
    h+='</div>';
  }
  host.innerHTML=h+'</div>';
  $('mxSum').textContent=MSEL==='*'?'همه فعالیت‌ها روشن‌اند. زنگ‌های مدرسه بر اساس جدول «کلاس‌های مدرسه» و به‌صورت تقسیم مساوی بازهٔ مدرسه (تقریبی) نشان داده می‌شوند.':`${MSEL}: ${fa(zang)} زنگ مدرسه · ${hr(pre)} ساعت پیش‌خوانی · ${hr(tst)} ساعت حل تمرین/تست در این هفته`;
}
/* ---------- خانه: درخت دسته‌ها و فعالیت‌ها ---------- */
function schedText(a){
  if(a.repeat==='once')return fa('یک‌بار '+(a.date?jalali(a.date):'')+' '+(a.start||'')+'–'+(a.end||''));
  if(a.repeat==='monthly')return fa('ماهانه، روز '+(a.mdays||[]).join('،')+' · '+a.start+'–'+a.end);
  const g={};(a.slots||[]).forEach(x=>{const k=x.start+'–'+x.end;(g[k]=g[k]||[]).push(DAYS[x.day])});
  return fa(Object.entries(g).map(([k,d])=>d.join('،')+' '+k).join(' · '));
}
function catsTree(){
  const host=$('categories');if(!host)return;
  host.innerHTML=state.categories.filter(c=>!c.hidden).map(c=>{
    const acts=state.activities.filter(a=>a.cat===c.name),m=schedMins(c.name),open=OPENC.has(c.name);
    const rows=acts.slice().sort((x,y)=>typeOf(x).localeCompare(typeOf(y))).map(a=>`<div class="arow"><div><span class="tagmini">${esc(typeOf(a))}</span> <b>${esc(a.title)}</b><div class="muted">${esc(schedText(a))}</div></div><div class="atools"><button type="button" class="btn sm" data-anew="${esc(a.id)}">New</button><button type="button" class="btn sm" data-aedit="${esc(a.id)}">Edit</button><button type="button" class="btn sm danger" data-arem="${esc(a.id)}">Remove</button></div></div>`).join('')||'<div class="muted">فعالیتی نیست.</div>';
    return `<div class="catbox ${open?'open':''}"><div class="catwrap"><button class="cat" data-cat="${esc(c.name)}"><span class="ico">${esc(c.icon||'🗂️')}</span><strong>${esc(c.name)}</strong><small>${fa(acts.length)} فعالیت${m?' · '+hr(m)+' س':''}</small></button><button type="button" class="catplus" data-cnew="${esc(c.name)}" aria-label="فعالیت جدید برای ${esc(c.name)}">＋</button><button type="button" class="cattog" data-ctog="${esc(c.name)}" aria-label="${open?'جمع کردن':'باز کردن'}">${open?'−':'+'}</button></div>${open?`<div class="catacts">${rows}</div>`:''}</div>`}).join('');
}
function openForm(pre={}){
  endEdit();showPage('settings');renderSettingsExtra();
  if(pre.cat)$('naCat').value=pre.cat;if(pre.sub){if(![...$('naSub').options].some(o=>o.value===pre.sub)){state.subs.push(pre.sub);renderSettingsExtra();$('naCat').value=pre.cat}$('naSub').value=pre.sub}
  const card=$('newActCard');card.classList.remove('collapsed');setTimeout(()=>card.scrollIntoView({behavior:'smooth',block:'start'}),120);
}
function endEdit(){EDIT=null;const c=$('newActCard');if(!c)return;c.querySelector('h3').textContent='فعالیت جدید';$('naSave').textContent='ذخیره فعالیت';$('naCancel')?.classList.add('hidden')}
function loadEdit(id){
  const a=state.activities.find(x=>x.id===id);if(!a)return;openForm();EDIT=id;
  const sb=typeOf(a);if(!state.subs.includes(sb))state.subs.push(sb);renderSettingsExtra();
  $('naCat').value=a.cat;$('naSub').value=sb;$('naSubNew').value='';$('naTitle').value=a.title;
  const rep=a.repeat==='monthly'||a.repeat==='once'?a.repeat:'weekly';$('naRep').value=rep;$('naRep').dispatchEvent(new Event('change'));
  newDaysSel=rep==='weekly'?[...new Set((a.slots||[]).map(x=>+x.day))]:[];document.querySelectorAll('#naDays [data-d]').forEach(b=>b.classList.toggle('sel',newDaysSel.includes(+b.dataset.d)));
  $('naMDays').value=(a.mdays||[]).join(' و ');const f=a.slots?.[0];
  $('naS').value=a.start||f?.start||'';$('naE').value=a.end||f?.end||'';
  $('naFrom').value=jalali(a.from||a.date||todayISO());$('naUntil').value=a.until?jalali(a.until):'۱۴۰۶/۰۳/۳۱';
  $('newActCard').querySelector('h3').textContent='ویرایش فعالیت: '+a.title;$('naSave').textContent='ذخیره تغییرات';$('naCancel').classList.remove('hidden');
}
/* ---------- روند هفتگی (مشابه PWA37): سطح تاریخ و سطح فعالیت ---------- */
const TS={mode:'date',dim:'day',lvl:1,cat:null,scope:'week',start:null,course:'',series:[]};window.__TS=TS;
const jp=iso=>{const [y,m,d]=toEn(jalali(iso)).split('/').map(Number);return{y,m,d}};
const mStart=iso=>shift(iso,-(jp(iso).d-1));
const nextMonth=f=>mStart(shift(f,32));
function yStart(iso){let d=mStart(iso),g=0;while(jp(d).m!==1&&g++<14)d=mStart(shift(d,-1));return d}
function nextYear(f){let d=shift(f,360),g=0;while(!(jp(d).m===1&&jp(d).d===1)&&g++<20)d=shift(d,1);return d}
const mName=iso=>{try{return new Intl.DateTimeFormat('fa-IR-u-ca-persian',{month:'long'}).format(new Date(iso+'T12:00:00')).replace(/[\u200e\u200f]/g,'')}catch(_){return fa(jp(iso).m)}};
const DIMS=['day','week','month','year'];
function dateBuckets(){
  const st=TS.start||_today(),b=[];
  if(TS.dim==='day'){const w=weekStart(st);for(let i=0;i<7;i++){const d=shift(w,i);b.push({key:d,label:DAYS[i]+' '+jday(d),from:d,to:d})}}
  else if(TS.dim==='week'){const w=weekStart(st);for(let i=6;i>=0;i--){const f=shift(w,-7*i);b.push({key:f,label:'هفته '+jshort(f),from:f,to:shift(f,6)})}}
  else if(TS.dim==='month'){let f=yStart(st);for(let i=0;i<12;i++){const nx=nextMonth(f);b.push({key:f,label:mName(f),from:f,to:shift(nx,-1)});f=nx}}
  else{let f=yStart(st);const arr=[];for(let i=0;i<3;i++){arr.unshift(f);f=yStart(shift(f,-1))}arr.forEach(f=>b.push({key:f,label:fa(jp(f).y),from:f,to:shift(nextYear(f),-1)}))}
  return b;
}
function rangeVal(f,t){let v=0;for(let d=f;d<=t;d=shift(d,1))instances(d).forEach(x=>{if(!x.fixed)v+=x.mins*x.progress/100});return v}
function scopeRange(){const st=TS.start||_today();
  if(TS.scope==='month'){const f=mStart(st);return[f,shift(nextMonth(f),-1)]}
  if(TS.scope==='year'){const f=yStart(st);return[f,shift(nextYear(f),-1)]}
  const f=weekStart(st);return[f,shift(f,6)]}
function catData(){
  const [f,t]=scopeRange(),m={};
  for(let d=f;d<=t;d=shift(d,1)){if(d<(state.startDate||''))continue;instances(d).forEach(x=>{if(x.fixed)return;if(TS.cat&&x.cat!==TS.cat)return;const k=TS.lvl===1?x.cat:x.type;{const o=m[k]=m[k]||{s:0,d:0};o.s+=x.mins;o.d+=x.mins*x.progress/100}});}
  return Object.keys(m).map(k=>({key:k,label:k,s:m[k].s,d:m[k].d})).sort((a,b)=>b.s-a.s);
}
function fillDim(){
  const el=$('trDim'),old=el.value;
  el.innerHTML=TS.mode==='date'?'<option value="day">روز</option><option value="week">هفته</option><option value="month">ماه</option><option value="year">سال</option>':'<option value="1">سطح ۱ – درس / دستهٔ اصلی</option><option value="2">سطح ۲ – ریز فعالیت (پیش‌خوانی، تست…)</option>';
  el.value=TS.mode==='date'?TS.dim:String(TS.lvl);if(!el.value)el.value=old;
}
const SERCOL=['#1474d4','#ff842d','#0f8a57','#8e44ad','#c93f45','#00a3a3','#a86a00','#5b6b82'];
function serTypes(){return [...new Set([...state.subs,...state.activities.map(a=>typeOf(a))])].filter(t=>t&&t!=='ثابت')}
function renderSeriesBox(){
  const box=$('trSeries');if(!box)return;const types=serTypes();
  TS.series=(TS.series||[]).filter(t=>types.includes(t));
  box.innerHTML=types.map(t=>`<label class="serchk"><input type="checkbox" data-ser="${esc(t)}" ${TS.series.includes(t)?'checked':''}><i style="background:${SERCOL[types.indexOf(t)%SERCOL.length]}"></i>${esc(t)}</label>`).join('');
  const c=$('trCourse'),old=TS.course||'';c.innerHTML='<option value="">همهٔ دروس</option>'+state.categories.filter(x=>x.kind!=='fixed').map(x=>`<option value="${esc(x.name)}">${esc(x.name)}</option>`).join('');c.value=[...c.options].some(o=>o.value===old)?old:'';
}
function rangeTypes(f,t){const m={};for(let d=f;d<=t;d=shift(d,1)){if(d<(state.startDate||''))continue;instances(d).forEach(x=>{if(x.fixed)return;if(TS.course&&x.cat!==TS.course)return;const o=m[x.type]=m[x.type]||{s:0,d:0};o.s+=x.mins;o.d+=x.mins*x.progress/100});}return m}
const hh=v=>fa(Math.round(v/60*10)/10);
function renderTrend(){
  const el=$('weekTrendChart');if(!el)return;if($('trSeries')&&$('trSeries').children.length!==serTypes().length)renderSeriesBox();
  const date=TS.mode==='date',t=_today(),types=serTypes(),sers=date?(TS.series||[]):[];
  let data;
  if(date){data=dateBuckets().map(b=>{const m=rangeTypes(b.from,b.to);return{...b,vals:sers.length?sers.map(s=>m[s]||{s:0,d:0}):[Object.values(m).reduce((a,c)=>({s:a.s+c.s,d:a.d+c.d}),{s:0,d:0})]}})}
  else data=catData().map(x=>({...x,vals:[{s:x.s,d:x.d}]}));
  if(data.length>12)data=data.slice(0,12);
  const n=Math.max(1,data[0]?.vals.length||1),step=300/Math.max(1,data.length),max=Math.max(1,...data.flatMap(x=>x.vals.map(v=>v.s)));
  const drillable=date?TS.dim!=='day':(TS.lvl===1&&!TS.cat);
  const colOf=i=>sers.length?SERCOL[types.indexOf(sers[i])%SERCOL.length]:SERCOL[0];
  const fs=data.length*n>16?5.5:data.length*n>9?7:8;
  el.innerHTML=data.length?data.map((x,i)=>{
    const slot=step*.8,bw=Math.max(4,Math.min(24,slot/n)),gx=10+i*step+(step-bw*n)/2,cur=date&&x.from<=t&&t<=x.to,lx=10+i*step+step/2,ly=data.length>8?178:184;
    return `<g class="trend-point" data-trend-key="${esc(x.key)}" style="cursor:${drillable?'pointer':'default'}">`+x.vals.map((v,k)=>{
      const h=v.s/max*100,y=125-h,hd=v.s?v.d/v.s*h:0,xx=gx+k*bw,w=bw-1,p=v.s?Math.round(v.d/v.s*100):0,c=colOf(k),wide=w>=15;
      const pt=h>=14?(wide?`<text x="${xx+w/2}" y="122" font-size="7.5" font-weight="700" text-anchor="middle" fill="${hd>=10?'#fff':'#14243b'}">٪${fa(p)}</text>`:`<text transform="translate(${xx+w/2+2.2},123) rotate(-90)" font-size="6.5" font-weight="700" fill="${hd>=22?'#fff':'#14243b'}">٪${fa(p)}</text>`):'';
      return `<rect x="${xx}" y="${y}" width="${w}" height="${Math.max(1,h)}" rx="2" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width=".6"><title>${esc(x.label)}${sers.length?' · '+esc(sers[k]):''}: برنامه ${hh(v.s)} ساعت · انجام ${hh(v.d)} ساعت · ${fa(p)}٪ تحقق</title></rect><rect x="${xx}" y="${125-hd}" width="${w}" height="${Math.max(0,hd)}" rx="2" fill="${c}"/>${pt}<text x="${xx+w/2}" y="${y-2}" font-size="${fs}" text-anchor="middle" fill="#14243b">${v.s?hh(v.s):''}</text>`}).join('')+`<text x="${lx}" y="${ly}" transform="rotate(-45 ${lx} ${ly})" font-size="${data.length>8?7:9}" text-anchor="end" fill="${cur?'#ff842d':'#738096'}" font-weight="${cur?700:400}">${esc(x.label.length>24?x.label.slice(0,23)+'…':x.label)}</text></g>`}).join(''):'<text x="160" y="75" text-anchor="middle" fill="#738096" font-size="12">داده‌ای برای نمایش نیست</text>';
  el._data=data;
  $('trLegend').innerHTML=(sers.length?sers.map((s,k)=>`<span class="serchk"><i style="background:${colOf(k)}"></i>${esc(s)}</span>`).join(''):'<span class="serchk"><i style="background:'+SERCOL[0]+'"></i>'+(date?'مجموع':'همه')+'</span>')+'<span class="serchk muted">ارتفاع و عدد بالا = ساعت برنامه · بخش پررنگ و ٪ داخل میله = تحقق</span>';
  $('trSeriesWrap').classList.toggle('hidden',!date);
  $('trDown').disabled=date?TS.dim==='day':(TS.lvl===2||!data.length);
  $('trUp').disabled=date?TS.dim==='year':(TS.lvl===1&&!TS.cat);
  $('trScopeWrap').classList.toggle('hidden',date);
  const prevTxt=date&&TS.dim==='day'?'هفته قبل':date&&TS.dim==='month'?'سال قبل':'دورهٔ قبل',nextTxt=date&&TS.dim==='day'?'هفته بعد':date&&TS.dim==='month'?'سال بعد':'دورهٔ بعد';
  document.querySelector('[data-tr="-1"]').textContent='‹ '+prevTxt;document.querySelector('[data-tr="1"]').textContent=nextTxt+' ›';
  let lab;if(date){const b=dateBuckets();lab=jalali(b[0].from)+' تا '+jalali(b[b.length-1].to)+(TS.course?' · '+TS.course:'')}else{const [f,to]=scopeRange();lab=jalali(f)+' تا '+jalali(to)+(TS.cat?' · '+TS.cat:' · همهٔ دروس')}
  $('trLabel').textContent=lab;
  $('trDesc').textContent=date?({day:'هفت روز هفته؛ ',week:'هفت هفتهٔ منتهی به هفتهٔ انتخابی؛ ',month:'ماه‌های سال شمسی از فروردین تا اسفند؛ ',year:'سه سال شمسی؛ '}[TS.dim])+(TS.dim!=='day'?'روی ستون بزن تا Drill down شود (سال ← ماه ← هفته ← روز). ':'')+(sers.length?'':'برای مقایسهٔ شاخص‌ها، آن‌ها را تیک بزن.'):(TS.lvl===1&&!TS.cat?'سطح درس‌ها؛ روی ستون یک درس بزن تا ریز فعالیت‌هایش را ببینی.':'سطح ریز فعالیت'+(TS.cat?' درس '+TS.cat:' (همهٔ دروس)')+'.');
}
function trendDown(key){
  if(TS.mode==='date'){const i=DIMS.indexOf(TS.dim);if(i>0){if(key)TS.start=key;TS.dim=DIMS[i-1]}}
  else if(TS.lvl===1){const top=key||$('weekTrendChart')._data?.[0]?.key;if(top){TS.cat=top;TS.lvl=2}}
  fillDim();renderTrend();
}
function trendUp(){
  if(TS.mode==='date'){const i=DIMS.indexOf(TS.dim);if(i<DIMS.length-1)TS.dim=DIMS[i+1]}
  else if(TS.lvl===2){TS.lvl=1;TS.cat=null}else TS.cat=null;
  fillDim();renderTrend();
}
function trendHtml(){return `<div class="row"><h3 style="margin:0">روند هفتگی</h3><div class="actions" style="margin:0"><button class="btn ghost" id="trFull" type="button" aria-label="تمام صفحه">⛶</button><button class="btn ghost" id="trDown" type="button" title="Drill down" aria-label="Drill down">↓</button><button class="btn ghost" id="trUp" type="button" title="Drill up" aria-label="Drill up">↑</button></div></div>
<div class="formgrid"><label class="field">مبنای تحلیل<select id="trMode"><option value="date">تاریخ</option><option value="cat">فعالیت</option></select></label><label class="field">سطح تحلیل<select id="trDim"></select></label></div>
<div id="trSeriesWrap"><label class="field">درس<select id="trCourse"></select></label><div class="muted">شاخص‌ها (هر کدام یک میله):</div><div class="chips" id="trSeries"></div></div>
<label class="field hidden" id="trScopeWrap">بازهٔ زمانی<select id="trScope"><option value="week">هفته</option><option value="month">ماه</option><option value="year">سال</option></select></label>
<div class="row week-nav wknav"><button class="btn ghost sm" data-tr="-1" type="button">‹ هفته قبل</button><span class="muted" id="trLabel"></span><button class="btn ghost sm" data-tr="0" type="button">جاری</button><button class="btn ghost sm" data-tr="1" type="button">هفته بعد ›</button></div>
<svg id="weekTrendChart" class="chart" viewBox="0 0 320 205" role="img" aria-label="نمودار روند پیشرفت"></svg><svg id="trendChart" style="display:none"></svg><div class="chips" id="trLegend" style="margin-top:6px"></div><div class="muted" id="trDesc"></div>`}
function bindTrend(){
  fillDim();renderSeriesBox();
  $('trMode').addEventListener('change',()=>{TS.mode=$('trMode').value;TS.cat=null;TS.lvl=1;fillDim();renderTrend()});
  $('trDim').addEventListener('change',()=>{if(TS.mode==='date')TS.dim=$('trDim').value;else{TS.lvl=+$('trDim').value;if(TS.lvl===1)TS.cat=null}renderTrend()});
  $('trScope').addEventListener('change',()=>{TS.scope=$('trScope').value;renderTrend()});
  $('trCourse').addEventListener('change',()=>{TS.course=$('trCourse').value;renderTrend()});
  $('trSeries').addEventListener('change',e=>{const c=e.target.closest('[data-ser]');if(!c)return;const v=c.dataset.ser;TS.series=c.checked?[...TS.series,v]:TS.series.filter(x=>x!==v);renderTrend()});
  $('trFull').addEventListener('click',()=>{const c=$('trendCard'),f=c.classList.toggle('mxfull');$('trFull').textContent=f?'✕':'⛶';$('trFull').title=f?'خروج از تمام صفحه':'تمام صفحه'});
  $('trDown').addEventListener('click',()=>trendDown());$('trUp').addEventListener('click',trendUp);
  $('weekTrendChart').addEventListener('click',e=>{const g=e.target.closest('[data-trend-key]');if(g)trendDown(g.dataset.trendKey)});
  document.addEventListener('click',e=>{const b=e.target.closest('[data-tr]');if(!b)return;const v=+b.dataset.tr,st=TS.start||_today();
    if(v===0)TS.start=null;else{const step=TS.mode==='date'?{day:7,week:49,month:365,year:1095}[TS.dim]:{week:7,month:31,year:365}[TS.scope];TS.start=shift(st,v*step)}renderTrend()});
}
/* ---------- امروز: هفته قبل/بعد ---------- */
function twLabel(){const e=$('twLabel');if(e)e.textContent=jalali(weekStart(selectedDate))+' تا '+jalali(shift(weekStart(selectedDate),6))}
/* ---------- برنامهٔ ماز: ایمپورت اکسل ---------- */
const MAZ_SEED={"syl": [["زیست‌شناسی", 1, "یاخته‌های بافت عصبی", "یاخته‌های بافت عصبی"], ["زیست‌شناسی", 2, "ساختار دستگاه عصبی", "ساختار دستگاه عصبی"], ["زیست‌شناسی", 3, "گیرنده‌های حسی", "گیرنده‌های حسی"], ["زیست‌شناسی", 4, "حواس ویژه", "حواس ویژه"], ["زیست‌شناسی", 5, "گیرنده‌های حسی جانوران", "گیرنده‌های حسی جانوران"], ["زیست‌شناسی", 6, "استخوان‌ها و اسکلت", "استخوان‌ها و اسکلت"], ["ریاضی", 1, "روش تغییر متغیر برای حل معادله درجه ۲ - مجموع و حاصل‌ضرب ریشه‌های معادله درجه ۲", "تغییر متغیر، مجموع و حاصل‌ضرب"], ["ریاضی", 2, "تشکیل معادله درجه ۲ با استفاده از S و P", "تشکیل معادله با S و P"], ["ریاضی", 3, "ماکزیمم و مینیمم سهمی", "ماکزیمم و مینیمم سهمی"], ["ریاضی", 4, "صفرهای تابع درجه ۲ - یافتن تابع درجه دو از روی نمودار", "صفرهای تابع درجه ۲"], ["ریاضی", 5, "معادلات گویا", "معادلات گویا"], ["ریاضی", 6, "معادلات رادیکالی", "معادلات رادیکالی"], ["ریاضی", 7, "فاصله بین دو نقطه - مختصات نقطه وسط یک پاره‌خط", "فاصله دو نقطه و نقطه وسط"], ["ریاضی", 8, "یادآوری معادله خط - دو خط عمود بر هم و موازی", "معادله خط، عمود و موازی"], ["ریاضی", 9, "فاصله یک نقطه از یک خط", "فاصله نقطه از خط"], ["ریاضی", 10, "مفاهیم اولیه ترسیم - برخی خواص عمودمنصف و ترسیم آن", "ترسیم و عمودمنصف"], ["ریاضی", 11, "رسم خط عمود بر یک خط و رسم خط موازی - برخی خواص نیمساز و ترسیم آن", "عمود، موازی و نیمساز"], ["ریاضی", 12, "نسبت و تناسب - استدلال - قضیه تالس و تعمیم آن", "نسبت، تناسب و قضیه تالس"], ["ریاضی", 13, "برهان خلف - عکس یک قضیه - عکس قضیه تالس", "برهان خلف و عکس قضیه تالس"], ["ریاضی", 14, "قضیه‌های دوشرطی - مثال نقض", "قضیه‌های دوشرطی، مثال نقض"], ["ریاضی", 15, "یادآوری تشابه و قضیه اساسی تشابه", "تشابه و قضیه اساسی تشابه"], ["ریاضی", 16, "برخی روابط طولی در مثلث قائم‌الزاویه", "روابط طولی در مثلث قائم‌الزاویه"], ["زمین‌شناسی", 1, "آفرینش کیهان و فرآیند آفرینش جهان - تشکیل عناصر - کهکشان راه شیری - سامانه خورشیدی", "آفرینش کیهان و سامانه خورشیدی"], ["زمین‌شناسی", 2, "تکوین زمین و آغاز زندگی در آن - سن زمین", "تکوین زمین و سن زمین"], ["زمین‌شناسی", 3, "زمان در زمین‌شناسی - تغییرات آب و هوایی - علم و زندگی و کارآفرینی", "زمان در زمین‌شناسی"], ["زمین‌شناسی", 4, "منابع معدنی در زندگی ما - غلظت عناصر در پوسته زمین - کانی‌های سیلیکاتی", "منابع معدنی و کانی‌های سیلیکاتی"], ["زمین‌شناسی", 5, "سری واکنش بوون - کانه و کانسنگ - طبقه‌بندی کانسنگ‌ها", "سری بوون و کانسنگ‌ها"], ["زمین‌شناسی", 6, "اکتشاف معدن - استخراج معدن و فرآوری ماده معدنی - گوهرها", "اکتشاف و استخراج معدن، گوهرها"], ["زمین‌شناسی", 7, "سوخت‌های فسیلی - علم و زندگی و کارآفرینی", "سوخت‌های فسیلی"], ["زمین‌شناسی", 8, "آب جاری - آب زیرزمینی", "آب جاری و زیرزمینی"], ["فیزیک", 1, "بار الکتریکی - پایستگی و کوانتیده بودن بار الکتریکی", "بار الکتریکی"], ["فیزیک", 2, "قانون کولن - برهم‌نهی نیروهای الکتروستاتیکی", "قانون کولن"], ["فیزیک", 3, "میدان الکتریکی - میدان الکتریکی حاصل از یک ذره باردار", "میدان الکتریکی"], ["فیزیک", 4, "برآیند میدان‌های الکتریکی - قواعد رسم خطوط میدان", "برآیند میدان‌ها"], ["فیزیک", 5, "میدان الکتریکی یکنواخت - نیروی وارد بر بار در میدان الکتریکی", "میدان یکنواخت و نیرو"], ["فیزیک", 6, "انرژی پتانسیل الکتریکی", "انرژی پتانسیل الکتریکی"], ["فیزیک", 7, "پتانسیل الکتریکی - رابطه اختلاف پتانسیل دو نقطه و اندازه میدان الکتریکی یکنواخت", "پتانسیل الکتریکی"], ["فیزیک", 8, "توزیع بار الکتریکی در اجسام رسانا", "توزیع بار در رساناها"], ["فیزیک", 9, "تعریف خازن - باردار کردن خازن - ظرفیت خازن", "خازن و ظرفیت"], ["فیزیک", 10, "ظرفیت خازن تخت - فروریزش الکتریکی - انرژی خازن", "خازن تخت و انرژی خازن"], ["شیمی", 1, "منابع شیمیایی و نقش آن در زندگی - الگوها و روندها در رفتار مواد و عنصرها", "منابع شیمیایی و روندها"], ["شیمی", 2, "رفتار عنصرها و شعاع اتم", "رفتار عنصرها و شعاع اتم"], ["شیمی", 3, "دنیای رنگی با عنصرهای دسته d", "عنصرهای دستهٔ d"], ["شیمی", 4, "عنصرها به چه شکلی در طبیعت یافت می‌شوند؟ - عنصر طلا، ویژگی‌ها و کاربردها", "طلا و یافت عنصرها"], ["شیمی", 5, "واکنش‌پذیری عنصرها - شناسایی کاتیون‌های آهن در ترکیبات - دنیای واقعی واکنش‌ها", "واکنش‌پذیری عنصرها"], ["شیمی", 6, "مفهوم درصد خلوص و مسائل آن", "درصد خلوص"], ["شیمی", 7, "مفهوم بازده درصدی و مسائل آن - گنج‌های اعماق دریا - جریان فلز بین محیط زیست و جامعه", "بازده درصدی"], ["شیمی", 8, "کربن استخوان‌بندی هیدروکربن‌ها - هیدروکربن‌های زنجیری (آلکان - آلکن - آلکین)", "هیدروکربن‌ها"]], "plan": [["1405/08/30", "زیست‌شناسی", "1", ""], ["1405/09/02", "زیست‌شناسی", "2", ""], ["1405/09/05", "زیست‌شناسی", "3", ""], ["1405/09/06", "زیست‌شناسی", "4", ""], ["1405/08/30", "ریاضی", "1 و 2", ""], ["1405/09/03", "ریاضی", "3 و 4", ""], ["1405/09/05", "ریاضی", "5 و 6", ""], ["1405/09/06", "ریاضی", "7 تا 9", ""], ["1405/09/04", "زمین‌شناسی", "1 و 2", ""], ["1405/09/05", "زمین‌شناسی", "3 و 4", ""], ["1405/09/06", "زمین‌شناسی", "5 و 6", ""], ["1405/09/01", "فیزیک", "1 و 2", ""], ["1405/09/03", "فیزیک", "3 و 4", ""], ["1405/09/05", "فیزیک", "5 و 6", ""], ["1405/09/06", "فیزیک", "7 و 8", ""], ["1405/09/05", "شیمی", "1 و 2", ""], ["1405/09/06", "شیمی", "3 و 4", ""], ["1405/09/07", "زیست‌شناسی", "5", ""], ["1405/09/08", "زیست‌شناسی", "6", ""], ["1405/09/07", "ریاضی", "10 و 11", ""], ["1405/09/08", "ریاضی", "12 و 13", ""], ["1405/09/09", "ریاضی", "14 و 15", ""], ["1405/09/10", "ریاضی", "16", ""], ["1405/09/09", "زمین‌شناسی", "7", ""], ["1405/09/10", "زمین‌شناسی", "8", ""], ["1405/09/07", "شیمی", "5 و 6", ""], ["1405/09/09", "شیمی", "7", ""], ["1405/09/10", "شیمی", "8", ""]], "exams": [["1405/09/13", "آزمون ماز"]]};
window.__maz=()=>({mazImport,testMins,classCounts,nk});
const trunc=(t,n=30)=>t.length>n?t.slice(0,n-1)+'…':t;
function parseUnits(txt){const t=toEn(String(txt??'')),out=[],re=/(\d+)\s*(?:تا|-|–)\s*(\d+)/g;let m;while((m=re.exec(t)))for(let i=+m[1];i<=+m[2];i++)out.push(i);(t.replace(re,' ').match(/\d+/g)||[]).forEach(n=>out.push(+n));return [...new Set(out)].sort((a,b)=>a-b)}
function mazLabel(iso,cat){const P=state.mazPlan||{};if(P[iso]&&P[iso][cat])return P[iso][cat];if(state.cfg&&state.cfg.mazCarry===false)return '';for(let i=1;i<=6;i++){const d=shift(iso,-i);if(P[d]&&P[d][cat])return P[d][cat]}return ''}
function cellDate(v){if(typeof v==='number'&&v>20000)return new Date(Math.round((v-25569)*86400000)).toISOString().slice(0,10);const s=toEn(String(v??'').trim());if(!s)return null;if(/^\d{4}-\d{2}-\d{2}/.test(s)&&+s.slice(0,4)>1700)return s.slice(0,10);return parseJalali(s)}
function mazMsg(t,bad){const e=$('mzStat');if(e){e.textContent=t;e.style.color=bad?'#c93f45':''}}
function mazStat(){const e=$('mzStat');if(!e||e.dataset.busy)return;const ks=Object.keys(state.mazPlan||{}).sort();e.textContent=ks.length?`برنامهٔ ماز: ${fa(ks.length)} روز، از ${jalali(ks[0])} تا ${jalali(ks[ks.length-1])}`:'هنوز برنامهٔ ماز وارد نشده است.'}
function applyMaz(d){
  ensure();let nS=0,nP=0;const bad=new Set();
  for(const r of d.syl||[]){const c=matchCat(r[0]);if(!c){if(r[0])bad.add(r[0]);continue}const u=+toEn(String(r[1])).replace(/\D/g,'');if(!u)continue;(state.mazSyl[c.name]=state.mazSyl[c.name]||{})[u]={t:String(r[2]||'').trim(),s:String(r[3]||'').trim()};nS++}
  for(const r of d.plan||[]){const iso=cellDate(r[0]),c=matchCat(r[1]);if(!iso||!c){if(r[1]&&!c)bad.add(r[1]);continue}const note=String(r[3]||'').trim(),us=parseUnits(r[2]);if(!us.length&&!note)continue;
    const S=state.mazSyl[c.name]||{},titles=note?[note]:us.map(u=>S[u]).filter(Boolean).map(x=>trunc(x.s||String(x.t).split(' - ')[0]));
    (state.mazPlan[iso]=state.mazPlan[iso]||{})[c.name]='واحد '+toEn(String(r[2]).trim()).replace(/\s+/g,' ')+(titles.length?':'+titles.join(' / '):'');nP++}
  for(const r of d.exams||[]){const iso=cellDate(r[0]);if(!iso)continue;const id='maz-'+iso;if(!state.exams.some(e=>e.id===id))state.exams.push({id,subject:String(r[1]||'آزمون ماز').trim(),date:iso,kind:'maz'})}
  save();mazMsg(`وارد شد: ${fa(nS)} سرفصل، ${fa(nP)} ردیف برنامه`+(bad.size?` · درس نامطابق: ${[...bad].join('، ')}`:''),bad.size>0&&!nP);
}
async function mazImport(file){
  if(typeof XLSX==='undefined')return mazMsg('کتابخانهٔ اکسل بارگذاری نشده است؛ یک بار با اینترنت صفحه را باز کن.',true);
  try{const wb=XLSX.read(await file.arrayBuffer(),{type:'array'});
    const sh=k=>{const n=wb.SheetNames.find(x=>nk(x).includes(k));return n?XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:''}).slice(1):[]};
    const d={syl:sh('سرفصل'),plan:sh('برنامه'),exams:sh('آزمون')};
    if(!d.plan.length&&!d.syl.length)return mazMsg('برگهٔ «برنامه» یا «سرفصل‌ها» پیدا نشد؛ قالب را دانلود کن.',true);
    applyMaz(d)}catch(e){mazMsg('خواندن اکسل ناموفق بود: '+e.message,true)}
}
function mazTemplate(){
  if(typeof XLSX==='undefined')return toast('کتابخانهٔ اکسل در دسترس نیست',true);
  const wb=XLSX.utils.book_new(),add=(n,rows,w)=>{const ws=XLSX.utils.aoa_to_sheet(rows);ws['!cols']=w.map(x=>({wch:x}));XLSX.utils.book_append_sheet(wb,ws,n)};
  add('راهنما',[['راهنمای قالب ماز'],['سرفصل‌ها: درس، واحد، عنوان، عنوان کوتاه (اختیاری)'],['برنامه: تاریخ شمسی (1405/08/30)، درس، واحدها (1 یا 1 و 2 یا 7 تا 9)، توضیح اختیاری'],['آزمون‌ها (اختیاری): تاریخ شمسی، عنوان'],['نام «ریاضی» به «حسابان» نگاشت می‌شود.']],[110]);
  add('سرفصل‌ها',[['درس','واحد','عنوان','عنوان کوتاه (اختیاری)'],...MAZ_SEED.syl],[16,8,70,36]);
  add('برنامه',[['تاریخ شمسی','درس','واحدها','توضیح (اختیاری)'],...MAZ_SEED.plan],[14,16,14,40]);
  add('آزمون‌ها',[['تاریخ شمسی','عنوان'],...MAZ_SEED.exams],[14,30]);
  wb.Workbook={Views:[{RTL:true}]};XLSX.writeFile(wb,'maz-template.xlsx');
}
function mazCardHtml(){return `<h3>برنامهٔ ماز (ایمپورت اکسل)</h3><p class="muted" style="margin-top:0">هر دو هفته یک بار برگهٔ «برنامه» را به‌روز و ایمپورت کن. نام بلوک‌های «تست» هر درس در همان روز به شکل «تست زیست‌شناسی_واحد 1:یاخته‌های بافت عصبی» درمی‌آید.</p>
<div class="actions"><button class="btn" id="mzTpl" type="button">دانلود قالب اکسل</button><label class="btn primary" style="cursor:pointer">ورود اکسل ماز<input type="file" id="mzFile" accept=".xlsx,.xls" hidden></label><button class="btn" id="mzSeed" type="button">بارگذاری داده‌های آذر ۱۴۰۵ (PDF)</button><button class="btn danger" id="mzClear" type="button">پاک‌کردن برنامهٔ ماز</button></div>
<label class="field" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="mzCarry" style="width:auto"> تست‌های روزِ بدون واحد، آخرین واحد قبلی (حداکثر ۶ روز) را بگیرند</label>
<div class="muted" id="mzStat"></div>`}

/* ---------- برنامه‌ریز نسخه ۶: جلسات ۶۰ دقیقه‌ای تست، پر کردن کسری، شام و استراحت ---------- */
const BASE_ID=/^b\d+$/,DAY_START=['18:00','16:00','16:00','18:30','18:00','09:00','09:00'];
const dayEnd=d=>toMin((d===4||d===5)?(state.cfg.endFree||'24:00'):(state.cfg.endSchool||'23:00'));
function planPrepare(){ // برنامه‌های قبلی v6 را برمی‌گرداند تا ایدمپوتنت باشد
  if(state.cfg.planV6)revertPlan(true);
}
function revertPlan(silent){
  const p=state.cfg.planV6;if(!p)return;
  state.activities=state.activities.filter(a=>!String(a.id).startsWith('v6-'));
  (p.arch||[]).forEach(r=>{const i=state.archive.findIndex(a=>a.id===r.id);if(i>=0){const a=state.archive.splice(i,1)[0];if(r.until0)a.until=r.until0;else delete a.until;state.activities.push(a)}});
  Object.keys(p.targets||{}).forEach(n=>{const c=catOf(n);if(c)c.target=p.targets[n]});
  delete state.cfg.planV6;if(!silent){save();toast('برنامهٔ قبلی بازگردانده شد')}
}
function replan(){
  ensure();planPrepare();
  const eff=shift(todayISO(),1),cc=classCounts(),cm=state.cfg.classMin,special=c=>c.kind==='study'&&state.cfg.special[nk(c.name)];
  const olds=state.activities.filter(a=>BASE_ID.test(a.id)&&(a.repeat==='weekly'||!a.repeat)&&catOf(a.cat)?.kind==='study');
  const oldIds=new Set(olds.map(a=>a.id));
  const isTest=a=>isT(typeOf(a))&&special(catOf(a.cat));
  const busy=Array.from({length:7},(_,d)=>{const b=Array(48).fill(false);for(let c=0;c<48;c++)if(c*30<toMin(DAY_START[d])||c*30>=dayEnd(d))b[c]=true;return b});
  const mark=(d,s,e)=>{for(let c=Math.floor(s/30);c<Math.ceil(e/30);c++)if(c>=0&&c<48)busy[d][c]=true};
  state.activities.filter(a=>!oldIds.has(a.id)&&(a.repeat==='weekly'||!a.repeat)).forEach(a=>(a.slots||[]).forEach(x=>mark(+x.day,toMin(x.start),toMin(x.end))));
  for(let d=0;d<7;d++)mark(d,20*60+30,21*60);for(const d of [5,6])mark(d,13*60,14*60);
  const free=(d,n)=>{for(let i=0;i<=48-n;i++){let ok=true;for(let k=0;k<n;k++)if(busy[d][i+k]){ok=false;break}if(ok)return i}return -1};
  const take=(d,i,n)=>{for(let k=0;k<n;k++)busy[d][i+k]=true};
  const freeCnt=d=>busy[d].filter(x=>!x).length;
  // ۱) فشرده‌سازی بلوک‌های غیرتست
  const items=[];olds.filter(a=>!isTest(a)).forEach(a=>(a.slots||[]).forEach(x=>items.push({a,day:+x.day,start:toMin(x.start),n:Math.round(dur(x.start,x.end)/30)})));
  items.sort((x,y)=>x.day-y.day||x.start-y.start);const dropped=[],slotsOf={};
  for(const it of items){const i=free(it.day,it.n);if(i<0){dropped.push(it.a.title+' '+DAYS[it.day]);continue}take(it.day,i,it.n);(slotsOf[it.a.id]=slotsOf[it.a.id]||[]).push({day:it.day,start:fromMin(i*30),end:fromMin((i+it.n)*30)})}
  // ۲) جلسات تست ۶۰ دقیقه‌ای
  const courses=state.categories.filter(special),placed=[],used={},S={},report=[];
  const clsDay=(c,d)=>parseDay(state.school[d]).some(nm=>periodCat(nm)===c.name);
  courses.forEach(c=>{S[c.name]=Math.ceil((cc[nk(c.name)]||0)*cm/60);used[c.name]=[]});
  const place=(c,gain)=>{let best=null;for(let d=0;d<7;d++){if(used[c.name].includes(d))continue;const i=free(d,2);if(i<0)continue;const md=used[c.name].length?Math.min(...used[c.name].map(x=>Math.abs(x-d))):3;const sc=(clsDay(c,d)?3:0)+md*1.2+freeCnt(d)/12;if(!best||sc>best.sc)best={d,i,sc}}
    if(!best){for(let d=0;d<7&&!best;d++){const i=free(d,2);if(i>=0)best={d,i}}}if(!best)return false;
    take(best.d,best.i,2);used[c.name].push(best.d);placed.push({cat:c.name,day:best.d,start:fromMin(best.i*30),end:fromMin((best.i+2)*30)});return true};
  const order=courses.slice().sort((a,b)=>S[b.name]-S[a.name]||a.name.localeCompare(b.name));
  const maxS=Math.max(0,...Object.values(S));
  for(let k=0;k<maxS;k++)for(const c of order)if(k<S[c.name]&&!place(c))report.push('جای کافی برای یک جلسهٔ تست '+c.name+' نبود');
  // ۳) مازاد: بر اساس فاصله تا ساعت‌های کارنمای ماز
  const plannedMin=cat=>Object.values(slotsOf).length&&0;
  const minsOf=n=>{let s=placed.filter(p=>p.cat===n).reduce((t,p)=>t+60,0);olds.filter(a=>a.cat===n&&!isTest(a)).forEach(a=>(slotsOf[a.id]||[]).forEach(x=>s+=dur(x.start,x.end)));return s};
  let total=0;state.categories.filter(c=>c.kind==='study').forEach(c=>total+=minsOf(c.name));
  const cap=(+state.cfg.weekCapH||40)*60;let extra=0;
  for(;;){if(total+60>cap)break;let c0=null,g0=59;for(const c of courses){const g=(state.cfg.maz[nk(c.name)]?.hours||0)*60-minsOf(c.name);if(g>g0){g0=g;c0=c}}if(!c0)break;
    used[c0.name]=used[c0.name].length>=7?[]:used[c0.name];if(!place(c0))break;total+=60;extra++}
  // ۴) ساخت فعالیت‌ها
  const mk=[];
  olds.filter(a=>!isTest(a)).forEach(a=>{if(slotsOf[a.id])mk.push({...a,id:'v6-'+a.id,slots:slotsOf[a.id],from:eff,until:a.until&&a.until>eff?a.until:undefined})});
  courses.forEach(c=>{const sl=placed.filter(p=>p.cat===c.name).sort((x,y)=>x.day-y.day||x.start.localeCompare(y.start)).map(p=>({day:p.day,start:p.start,end:p.end}));if(sl.length)mk.push({id:'v6-t-'+nk(c.name),title:'تست '+c.name,cat:c.name,desc:'جلسهٔ ۶۰ دقیقه‌ای',repeat:'weekly',slots:sl,from:eff})});
  if(!catOf('شام و استراحت'))state.categories.push({name:'شام و استراحت',icon:'🍽️',target:0,kind:'fixed',hidden:true});
  mk.push({id:'v6-dinner',title:'شام و استراحت',cat:'شام و استراحت',desc:'',hide:true,repeat:'weekly',slots:DAYS.map((_,day)=>({day,start:'20:30',end:'21:00'})),from:eff});
  const arch=[],targets={},before={};
  state.categories.filter(c=>c.kind==='study').forEach(c=>{before[c.name]=testMins(c.name)});
  olds.forEach(a=>{arch.push({id:a.id,until0:a.until||null});a.until=shift(eff,-1);state.archive.push(a)});
  state.activities=state.activities.filter(a=>!oldIds.has(a.id)).concat(mk);
  state.categories.filter(c=>c.kind==='study').forEach(c=>{const m=schedMins(c.name);targets[c.name]=c.target;if(m>0)c.target=m});
  const rows=courses.map(c=>`${c.name}: تست ${fa(Math.round(before[c.name]/60*10)/10)} ← ${fa(placed.filter(p=>p.cat===c.name).length)} جلسه ۶۰ دقیقه‌ای (لازم ${fa(Math.round((cc[nk(c.name)]||0)*cm))} دقیقه)`);
  const tot=state.categories.filter(c=>c.kind==='study').reduce((s,c)=>s+schedMins(c.name),0);
  state.cfg.planV6={eff,arch,targets,stat:rows.concat([`مازاد بر اساس فاصله تا ماز: ${fa(extra)} جلسه`,`مجموع مطالعهٔ هفتگی: ${hr(tot)} ساعت (سقف ${fa(state.cfg.weekCapH||40)})`],dropped.length?['حذف‌شده به‌دلیل نبود جا: '+dropped.join('، ')]:[],report)};
  save();return state.cfg.planV6;
}
function testMins(cat){return state.activities.filter(a=>a.cat===cat&&(a.repeat==='weekly'||!a.repeat)&&isT(typeOf(a))).reduce((s,a)=>s+actMins(a),0)}
function planCardHtml(){return `<h3>برنامهٔ پیشنهادی (جلسات ۶۰ دقیقه‌ای)</h3><p class="muted" style="margin-top:0">جلسات تست/حل تمرین هر درس تخصصی ۶۰ دقیقه‌ای می‌شود، کسری نسبت به زنگ‌ها پر می‌شود، شام و استراحت ۲۰:۳۰ تا ۲۱ ثابت می‌شود و مازاد بر اساس فاصله تا ساعت‌های ماز تقسیم می‌شود. برنامه از فردا اجرا می‌شود و سوابق قبلی حفظ می‌ماند.</p>
<div class="formgrid"><label class="field">پایان مطالعه شب‌های مدرسه<input id="p6End1" class="clock-input" inputmode="numeric"></label><label class="field">پایان مطالعه شب‌های تعطیلی (چهارشنبه و پنجشنبه)<input id="p6End2" class="clock-input" inputmode="numeric"></label></div>
<label class="field">سقف مطالعهٔ هفتگی (ساعت)<input id="p6Cap" inputmode="numeric"></label>
<div class="actions"><button class="btn primary" id="p6Apply" type="button">اعمال برنامهٔ جدید از فردا</button><button class="btn" id="p6Revert" type="button">بازگردانی برنامهٔ قبلی</button></div>
<div class="muted" id="p6Stat" style="line-height:1.9"></div>`}
function renderPlanStat(){const e=$('p6Stat');if(!e)return;const p=state.cfg.planV6;e.innerHTML=p?`<b>اعمال‌شده از ${jalali(p.eff)}</b><br>`+p.stat.map(esc).join('<br>'):'هنوز اعمال نشده است.';if(document.activeElement?.id!=='p6End1'){$('p6End1').value=state.cfg.endSchool||'23:00';$('p6End2').value=state.cfg.endFree||'24:00';$('p6Cap').value=state.cfg.weekCapH||40}}

/* ---------- ساخت رابط نسخه ۳ ---------- */
const NAV=`<div class="row week-nav wknav"><button class="btn ghost sm" data-wk="-1" type="button">‹ هفته قبل</button><span class="muted wkLabel"></span><button class="btn ghost sm" data-wk="0" type="button">هفته جاری</button><button class="btn ghost sm" data-wk="1" type="button">هفته بعد ›</button></div>`;
function buildV3(){
  const set=$('settings'),mk=(id,html)=>{const d=document.createElement('div');d.className='card';d.id=id;d.innerHTML=html;return d};
  // ماتریس: انتقال از تب هفته به تنظیمات
  const mx=mk('matrixCard',`<h3>ماتریس روز × ساعت</h3>${NAV}<div class="actions"><button class="btn ghost" id="mxFull" type="button" aria-label="تمام صفحه">⛶ تمام‌صفحه</button></div><div class="muted">درس:</div><div class="chips" id="mxChips"></div><p class="muted" id="mxSum"></p><div id="mxHost"></div>`);
  const old=$('weekMatrix'),oldCard=old.closest('.card');mx.querySelector('#mxHost').appendChild(old);oldCard.remove();
  // ترتیب مطابق تنظیمات PWA37: تعریف فعالیت ← ماتریس ← پشتیبان ← همگام‌سازی ← بقیه
  const act=$('newActCard'),bk=$('exportData').closest('.card'),cloud=$('cloudCard'),head=set.querySelector('.sectionhead');
  head.after(act);act.after(mx);mx.after(bk);bk.after(cloud);
  head.querySelector('h2').textContent='تنظیمات فعالیت‌ها';
  head.insertAdjacentHTML('beforeend','<div class="actions"><button class="btn ghost" id="stExp" type="button" aria-label="باز کردن همه">++</button><button class="btn ghost" id="stCol" type="button" aria-label="جمع کردن همه">−−</button></div>');
  head.style.cssText='display:flex;align-items:center;justify-content:space-between';
  $('naSave').insertAdjacentHTML('afterend','<button class="btn ghost hidden" id="naCancel" type="button">انصراف از ویرایش</button>');
  set.querySelectorAll(':scope>.card').forEach(c=>{if(c.querySelector(':scope>.bxbtn'))return;c.classList.add('bx');const b=document.createElement('button');b.type='button';b.className='btn ghost sm bxbtn';b.textContent='−';b.setAttribute('aria-expanded','true');c.prepend(b)});
  // روند هفتگی جدید در گزارش
  const tcard=$('trendChart').closest('.card');tcard.id='trendCard';tcard.innerHTML=trendHtml();
  const mzc=mk('mazImpCard',mazCardHtml());$('cfgCard').after(mzc);const pcard=mk('plan6Card',planCardHtml());mzc.after(pcard);
  set.querySelectorAll(':scope>.card').forEach(c=>{if(c.querySelector(':scope>.bxbtn'))return;c.classList.add('bx');const b=document.createElement('button');b.type='button';b.className='btn ghost sm bxbtn';b.textContent='−';b.setAttribute('aria-expanded','true');c.prepend(b)});
  $('dateStrip').insertAdjacentHTML('beforebegin','<div class="row week-nav wknav"><button class="btn ghost sm" data-tw="-1" type="button">‹ هفته قبل</button><span class="muted" id="twLabel"></span><button class="btn ghost sm" data-tw="0" type="button">امروز</button><button class="btn ghost sm" data-tw="1" type="button">هفته بعد ›</button></div>');
  // ناوبری هفته: خانه، هفته
  document.querySelector('#home .metricgrid').insertAdjacentHTML('beforebegin',NAV);
  document.querySelector('#weekly .sectionhead').insertAdjacentHTML('afterend',NAV);
  // خانه: ++ و −−
  const hh=document.querySelector('#home .sectionhead'),add=hh.querySelector('[data-open="manage"]');
  const w=document.createElement('div');w.className='actions';w.innerHTML='<button class="btn ghost" id="catExp" type="button" aria-label="باز کردن همه">++</button><button class="btn ghost" id="catCol" type="button" aria-label="جمع کردن همه">−−</button>';add.before(w);w.appendChild(add);
  const sec=document.querySelector('#weekly .sectionhead');const wm=document.createElement('p');wm.className='muted';wm.textContent='ماتریس روز × ساعت به تب تنظیمات منتقل شده است.';sec.after(wm);
}
function bindV3(){
  const on=(id,ev,fn)=>$(id).addEventListener(ev,fn);
  bindTrend();
  on('p6Apply','click',()=>{const a=fixTime($('p6End1').value),b=fixTime($('p6End2').value),cap=num($('p6Cap').value);
    if(!validTime(a)||!(b==='24:00'||validTime(b))||!(cap>=10&&cap<=80))return toast('پایان مطالعه یا سقف ساعت معتبر نیست');
    if(!confirm('برنامهٔ جدید از فردا اعمال شود؟ سوابق گذشته حفظ می‌شود و با «بازگردانی» برمی‌گردد.'))return;
    state.cfg.endSchool=a;state.cfg.endFree=b;state.cfg.weekCapH=cap;delete state.cfg.planV6Off;try{replan();toast('برنامهٔ جدید اعمال شد')}catch(e){console.error(e);toast('خطا در اعمال برنامه: '+e.message,true)}});
  on('p6Revert','click',()=>{if(!state.cfg.planV6)return toast('برنامهٔ جدیدی اعمال نشده است');if(confirm('به برنامهٔ قبلی بازگردد؟')){state.cfg.planV6Off=true;revertPlan()}});
  document.addEventListener('click',e=>{const b=e.target.closest('[data-tw]');if(!b)return;const v=+b.dataset.tw;selectedDate=v===0?todayISO():shift(selectedDate,7*v);renderToday()});
  on('mzTpl','click',mazTemplate);on('mzFile','change',e=>{const f=e.target.files[0];if(f)mazImport(f);e.target.value=''});
  on('mzSeed','click',()=>applyMaz(MAZ_SEED));
  on('mzClear','click',()=>{if(confirm('برنامهٔ ماز (سرفصل‌ها و واحدهای روزانه) پاک شود؟')){state.mazPlan={};state.mazSyl={};save();toast('پاک شد')}});
  on('mzCarry','change',()=>{state.cfg.mazCarry=$('mzCarry').checked;save()});
  document.addEventListener('click',e=>{
    const w=e.target.closest('[data-wk]');if(w){const v=+w.dataset.wk;WOFF=v===0?0:WOFF+v;renderAll();return}
    const ms=e.target.closest('[data-ms]');if(ms){MSEL=ms.dataset.ms;renderMatrix();return}
    const bx=e.target.closest('.bxbtn');if(bx){const c=bx.closest('.bx'),col=c.classList.toggle('collapsed');bx.textContent=col?'+':'−';bx.setAttribute('aria-expanded',String(!col))}
  });
  on('stExp','click',()=>document.querySelectorAll('#settings .bx').forEach(c=>{c.classList.remove('collapsed');c.querySelector('.bxbtn').textContent='−'}));
  on('stCol','click',()=>document.querySelectorAll('#settings .bx').forEach(c=>{c.classList.add('collapsed');c.querySelector('.bxbtn').textContent='+'}));
  on('catExp','click',()=>{state.categories.forEach(c=>OPENC.add(c.name));catsTree()});on('catCol','click',()=>{OPENC.clear();catsTree()});
  on('naCancel','click',()=>{endEdit();$('naTitle').value='';toast('ویرایش لغو شد')});
  on('mxFull','click',()=>{const c=$('matrixCard'),f=c.classList.toggle('mxfull');$('mxFull').textContent=f?'✕ خروج از تمام‌صفحه':'⛶ تمام‌صفحه'});
  document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if($('matrixCard').classList.contains('mxfull'))$('mxFull').click();if($('trendCard')?.classList.contains('mxfull'))$('trFull').click()});
  $('categories').addEventListener('click',e=>{
    const g=e.target.closest('[data-ctog]');if(g){const n=g.dataset.ctog;OPENC.has(n)?OPENC.delete(n):OPENC.add(n);catsTree();return}
    const cn=e.target.closest('[data-cnew]');if(cn){openForm({cat:cn.dataset.cnew});return}
    const an=e.target.closest('[data-anew]');if(an){const a=state.activities.find(x=>x.id===an.dataset.anew);if(a)openForm({cat:a.cat,sub:typeOf(a)});return}
    const ae=e.target.closest('[data-aedit]');if(ae){loadEdit(ae.dataset.aedit);return}
    const ar=e.target.closest('[data-arem]');if(ar){const a=state.activities.find(x=>x.id===ar.dataset.arem);if(a&&confirm('فعالیت «'+a.title+'» حذف شود؟ (ثبت‌های گذشته می‌مانند)')){state.activities=state.activities.filter(x=>x.id!==a.id);save();toast('حذف شد')}}
  });
}

/* ---------- شاخص دقت برنامه‌ریزی + مقایسه ماز ---------- */
function classCounts(){
  const m={};(state.school||[]).forEach(line=>String(line||'').split(/[،,]/).forEach(tok=>{
    tok=toEn(tok).replace(/\(.*?\)/g,'').trim();if(!tok)return;const r=tok.match(/^(.+?)\s*[×x]\s*(\d+)$/i);
    const n=r?+r[2]:1,k=nk(r?r[1]:tok);m[k]=(m[k]||0)+n}));
  return m;
}
function weeklyMins(cat,f){return state.activities.filter(a=>a.cat===cat&&(a.repeat==='weekly'||!a.repeat)&&f(typeOf(a))).reduce((s,a)=>s+actMins(a),0)}
function renderIndex(){
  const host=$('idxCard');if(!host)return;
  const cc=classCounts(),cm=state.cfg.classMin,rows=[],st=curStart();
  let T={z:0,np:0,ap:0,nr:0,ar:0},short=[];
  state.categories.filter(isSpecial).forEach(c=>{
    const z=cc[nk(c.name)]||0,np=z*cm/4,nr=z*cm,ap=Math.min(np,weeklyMins(c.name,isP)),ar=Math.min(nr,weeklyMins(c.name,isT));
    const m=mz(c),tmin=weeklyMins(c.name,isT),plannedT=m.sec?Math.round(tmin*60/m.sec):0;
    let done=0;rng(st,shift(st,6)).forEach(d=>instances(d).filter(x=>x.cat===c.name).forEach(x=>done+=(+state.testCounts[x.instance]||0)));
    const need=np+nr,p=need?Math.round((ap+ar)/need*100):0;
    T.z+=z;T.np+=np;T.ap+=ap;T.nr+=nr;T.ar+=ar;
    if(ap<np)short.push(`${c.name}: پیش‌مطالعه ${fa(Math.round(np-ap))} دقیقه کم`);if(ar<nr)short.push(`${c.name}: حل تمرین ${fa(Math.round(nr-ar))} دقیقه کم`);
    if(m.tests&&plannedT<m.tests)short.push(`${c.name}: تست برنامه‌ریزی‌شده ${fa(plannedT)} از حداقل ${fa(m.tests)}`);
    rows.push(`<tr><td>${esc(c.icon)} ${esc(c.name)}</td><td>${fa(z)}</td><td>${fa(Math.round(ap))}/${fa(Math.round(np))}</td><td>${fa(Math.round(ar))}/${fa(Math.round(nr))}</td><td>${m.tests?fa(plannedT)+'/'+fa(m.tests):'—'}</td><td>${fa(done)}</td><td style="color:${pctCol(p)};font-weight:bold">${fa(p)}٪</td></tr>`);
  });
  const need=T.np+T.nr,p=need?Math.round((T.ap+T.ar)/need*100):0;
  host.innerHTML=`<div class="row"><h3 style="margin:0">شاخص دقت برنامه‌ریزی</h3><span class="pill">دروس تخصصی</span></div>
  <div style="display:flex;align-items:baseline;gap:10px;margin:10px 0"><b style="font-size:34px;color:${pctCol(p)}">${fa(p)}٪</b><span class="muted">${fa(Math.round(T.ap+T.ar))} از ${fa(Math.round(need))} دقیقه لازم در برنامه هست</span></div>
  <div class="bar"><i style="width:${p}%;background:${pctCol(p)}"></i></div>
  <div style="overflow:auto;margin-top:10px"><table class="idxt"><thead><tr><th>درس</th><th>زنگ</th><th>پیش‌مطالعه</th><th>حل تمرین</th><th>تست (برنامه/حداقل ماز)</th><th>تست انجام‌شده</th><th>٪</th></tr></thead><tbody>${rows.join('')}</tbody>
  <tfoot><tr><td>جمع</td><td>${fa(T.z)}</td><td>${fa(Math.round(T.ap))}/${fa(Math.round(T.np))}</td><td>${fa(Math.round(T.ar))}/${fa(Math.round(T.nr))}</td><td>—</td><td>—</td><td>${fa(p)}٪</td></tr></tfoot></table></div>
  <details style="margin-top:8px"><summary class="muted">کمبودها (${fa(short.length)} مورد)</summary>${short.map(s=>`<div class="muted" style="margin:3px 0">• ${esc(s)}</div>`).join('')||'<div class="muted">کمبودی نیست 👏</div>'}</details>
  <p class="muted">اعداد: دقیقه در برنامه / دقیقه لازم. برای هر زنگ درس تخصصی: یک‌چهارم زمان زنگ «پیش‌مطالعه» و به‌اندازه زمان زنگ «حل تمرین/تست». همه بلوک‌های این انواع در هفته شمرده می‌شوند و مازاد حساب نمی‌شود. مدت زنگ و دروس تخصصی در تنظیمات قابل تغییر است. ستون تست: دقیقه تست × ۶۰ ÷ ثانیه استاندارد هر تست ماز.</p>`;
  // مقایسه با ماز
  const cmp=state.categories.filter(c=>c.kind==='study'&&state.cfg.maz[nk(c.name)]);let th=0,tp=0;
  $('mazCard').innerHTML=`<h3>مقایسه با کارنمای ماز (ساعت در هفته)</h3><table class="idxt"><thead><tr><th>درس</th><th>ماز</th><th>برنامه ما</th><th>اختلاف</th></tr></thead><tbody>${cmp.map(c=>{const h=state.cfg.maz[nk(c.name)].hours,p=schedMins(c.name)/60;th+=h;tp+=p;const d=p-h;return `<tr><td>${esc(c.icon)} ${esc(c.name)}</td><td>${fa(h)}</td><td>${fa(Math.round(p*10)/10)}</td><td style="color:${d<-0.05?'#c93f45':'#0f8a57'}">${fa(Math.round(d*10)/10)}</td></tr>`}).join('')}</tbody><tfoot><tr><td>جمع</td><td>${fa(th)}</td><td>${fa(Math.round(tp*10)/10)}</td><td>${fa(Math.round((tp-th)*10)/10)}</td></tr></tfoot></table><p class="muted">مقادیر ماز در تنظیمات قابل ویرایش‌اند. بیش از ۳۵ ساعت هفتگی برای پایه یازدهم لزوماً توصیه نمی‌شود؛ این جدول فقط سنجش است.</p>`;
}

/* ---------- تعداد تست و نمره امتحان ---------- */
function injectTestCount(){
  const map={};instances(selectedDate).forEach(x=>map[x.instance]=x);
  document.querySelectorAll('#todayList [data-pct]').forEach(sel=>{
    const x=map[sel.dataset.pct];if(!x||x.fixed||!isT(x.type))return;
    const meta=sel.closest('.task')?.querySelector('.meta');if(!meta)return;
    const l=document.createElement('label');l.className='tc';l.innerHTML=`🧪 تعداد تست <input type="number" inputmode="numeric" min="0" data-tc="${x.instance}" value="${state.testCounts[x.instance]??''}">`;meta.after(l);
  });
}
function injectScores(){
  document.querySelectorAll('#examList .examrow').forEach(r=>{
    const del=r.querySelector('[data-del-exam]');if(!del)return;const e=state.exams.find(x=>x.id===del.dataset.delExam);if(!e)return;
    const box=del.parentElement;
    const w=document.createElement('span');w.innerHTML=`<select data-kind="${e.id}" class="pct" style="width:64px"><option value="school" ${e.kind!=='maz'?'selected':''}>مدرسه</option><option value="maz" ${e.kind==='maz'?'selected':''}>ماز</option></select> <input class="scoreIn" data-score="${e.id}" inputmode="decimal" placeholder="${e.kind==='maz'?'درصد':'نمره'}" value="${e.score??''}">`;
    box.prepend(w);
  });
}

/* ---------- کارت‌های تنظیمات ---------- */
const SQL=`create table if not exists public.konkur_sabooha_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.konkur_sabooha_data enable row level security;
create policy "own select" on public.konkur_sabooha_data for select to authenticated using (auth.uid() = user_id);
create policy "own insert" on public.konkur_sabooha_data for insert to authenticated with check (auth.uid() = user_id);
create policy "own update" on public.konkur_sabooha_data for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);`;
let newDaysSel=[];
function buildStaticUI(){
  const set=$('settings'),head=set.querySelector('.sectionhead');
  const mk=(id,html)=>{const d=document.createElement('div');d.className='card';d.id=id;d.innerHTML=html;return d};
  const cloud=mk('cloudCard',`<h3>همگام‌سازی ابری (Supabase)</h3><p class="muted" style="margin-top:0">برای استفاده هم‌زمان از موبایل، تبلت و رایانه. فقط آدرس پروژه و کلید عمومی <b>anon/publishable</b> را وارد کن؛ هرگز <b>service_role</b> را وارد نکن.</p>
  <label class="field">آدرس پروژه<input id="cUrl" dir="ltr" placeholder="https://xxxx.supabase.co"></label>
  <label class="field">کلید عمومی<input id="cKey" dir="ltr" placeholder="anon / publishable key"></label>
  <div class="actions"><button class="btn primary" id="cSave">ذخیره اتصال</button></div>
  <label class="field">ایمیل<input id="cMail" dir="ltr" type="email" autocomplete="username"></label>
  <label class="field">رمز عبور<input id="cPass" dir="ltr" type="password" autocomplete="current-password"></label>
  <div class="actions"><button class="btn primary" id="cLogin">ورود</button><button class="btn" id="cSignup">ساخت حساب</button><button class="btn ghost" id="cLogout">خروج</button></div>
  <div class="actions"><button class="btn" id="cPush">ارسال همین دستگاه</button><button class="btn" id="cPull">دریافت و ادغام</button></div>
  <p class="muted" id="cloudStatus">وضعیت: متصل نیست</p>
  <details><summary class="muted">کد SQL یک‌بارهٔ پروژه</summary><pre class="sql" id="sqlBox"></pre><button class="btn sm" id="cCopySql">کپی SQL</button></details>
  <p class="muted">ادغام: فعالیت‌ها، ثبت‌ها و امتحانات بر اساس شناسه یکی می‌شوند و در تعارض، نسخهٔ همین دستگاه می‌ماند. تغییرات ارسال‌نشده روی دستگاه می‌مانند و با برگشت اینترنت دوباره ارسال می‌شوند. حذف یک مورد روی یک دستگاه ممکن است با ادغام دوباره برگردد.</p>`);
  const act=mk('newActCard',`<h3>فعالیت جدید</h3><p class="muted" style="margin-top:0">دسته اصلی (درس، موسیقی، ورزش…) و دسته فرعی (پیش‌خوانی، مرور، حل تمرین، تست، ویدیو…).</p>
  <details><summary class="muted">＋ دسته اصلی جدید (ساعت هفتگی اختیاری)</summary><div class="formgrid"><label class="field">نام<input id="mcName"></label><label class="field">نوع<select id="mcKind"><option value="study">درسی</option><option value="extra">فوق‌برنامه</option></select></label><label class="field">هدف هفتگی (ساعت، اختیاری)<input id="mcTarget" inputmode="decimal"></label></div><button class="btn sm" id="mcAdd">افزودن دسته اصلی</button></details>
  <div class="formgrid"><label class="field">دسته اصلی<select id="naCat"></select></label><label class="field">دسته فرعی<select id="naSub"></select></label></div>
  <div class="formgrid"><label class="field">دسته فرعی جدید (اختیاری)<input id="naSubNew" placeholder="مثلاً ویدیو ماز"></label><label class="field">عنوان (اختیاری)<input id="naTitle"></label></div>
  <label class="field">نوع زمان‌بندی<select id="naRep"><option value="weekly">تکرار هفتگی</option><option value="monthly">تکرار ماهانه</option><option value="once">یک‌بار</option></select></label>
  <div id="naWeekly"><div class="muted">روزهای هفته</div><div class="chips" id="naDays"></div></div>
  <label class="field hidden" id="naMonthly">روزهای ماه شمسی (مثلاً ۱ و ۱۵)<input id="naMDays" inputmode="numeric"></label>
  <div class="formgrid"><label class="field" id="naDateWrap">تاریخ شروع شمسی<input id="naFrom" inputmode="numeric"></label><label class="field" id="naUntilWrap">تاریخ پایان شمسی<input id="naUntil" inputmode="numeric"></label></div>
  <div class="formgrid"><label class="field">ساعت شروع<input id="naS" class="clock-input" inputmode="numeric" placeholder="18:30"></label><label class="field">ساعت پایان<input id="naE" class="clock-input" inputmode="numeric" placeholder="19:00"></label></div>
  <div class="actions"><button class="btn primary" id="naSave">ذخیره فعالیت</button></div>`);
  const cfg=mk('cfgCard',`<h3>شاخص دقت و کارنمای ماز</h3><p class="muted" style="margin-top:0">مدت زنگ، دروس تخصصی، ساعت هفتگی ماز، «حداقل تست هفته» و ثانیه استاندارد هر تست.</p><label class="field">مدت هر زنگ (دقیقه)<input id="cfgClass" inputmode="numeric"></label><div id="cfgRows"></div><div class="actions"><button class="btn primary" id="cfgSave">ذخیره</button></div>`);
  const bk=$('exportData').closest('.card');
  head.after(cloud);cloud.after(bk);bk.after(act);const alloc=$('allocTable').closest('.card');alloc.before(cfg);
  $('sqlBox').textContent=SQL;
  // گزارش: انتقال روند هفتگی و کارت‌های جدید
  const rep=$('report'),trend=$('trendChart').closest('.card');trend.querySelector('h3').textContent='روند هفتگی';
  rep.querySelector('.sectionhead h2').textContent='گزارش و تحلیل';
  const mazA=mk('mazAnCard',`<h3>تطبیق نمره/درصد آزمون با تحقق برنامه</h3><p class="muted" style="margin-top:0">برای هر آزمون یا امتحانِ دارای نمره، تحقق بلوک‌های ۱۴ روز قبل از آن مقایسه می‌شود.</p><div id="mazAn"></div>`);
  const nt=mk('notesCard',`<h3>تحلیل یادداشت‌های روز</h3><div id="notesAn"></div><div class="actions"><button class="btn" id="ntExport">خروجی یادداشت‌ها (CSV)</button><button class="btn" id="ntPrompt">کپی دستور برای AI</button></div>
  <label class="field">ورود Insightهای پیشنهادی AI (هر خط یک مورد، یا JSON آرایه‌ای از {title,text})<textarea id="ntImport" rows="4"></textarea></label><div class="actions"><button class="btn primary" id="ntAdd">افزودن به گزارش</button></div><div id="insightList"></div>`);
  rep.querySelector('.sectionhead').after(trend);trend.after(mazA);mazA.after(nt);
  // هفته: کارت‌ها
  const wk=$('weekly');const wl=$('weeklyList').closest('.card');
  const idx=mk('idxCard','');const mzc=mk('mazCard','');wl.before(idx);wl.before(mzc);
  // راهنما
  const g=document.createElement('section');g.className='page';g.id='guide';g.innerHTML=GUIDE;$('settings').after(g);
  const nav=document.querySelector('nav.bottom'),b=document.createElement('button');b.dataset.page='guide';b.innerHTML='<span>؟</span>راهنما';nav.appendChild(b);
  $('naDays').innerHTML=DAYS.map((d,i)=>`<button type="button" data-d="${i}">${d}</button>`).join('');
}
const GUIDE=`<div class="sectionhead"><h2>راهنمای کار با برنامه</h2></div><div class="card guide">
<h3>🏠 خانه</h3><p>دسته‌های اصلی (درس‌ها، پیانو، ورزش…) را می‌بینی. دکمه «＋ درس / فعالیت» به تنظیمات و کارت «فعالیت جدید» می‌رود. کارت پیشرفت امروز و تحقق هفته در همین‌جاست.</p>
<h3>▦ امروز</h3><p>هر بلوک را با تیک (۱۰۰٪) یا درصد پیشرفت ثبت کن. برای بلوک‌های «تست» و «حل تمرین» کادر «تعداد تست» هست. «+یادداشت» برای هر بلوک و «یادداشت روز» برای کل روز است؛ مهم‌ترین ماده تحلیل همین یادداشت‌هاست، پس مبحث مبهم، تست غلط و دلیل خطا را بنویس. بلوک ناقص را در تب هفته «جبران» کن. با «هفته قبل / هفته بعد» بالای نوار روزها، می‌توانی بلوک‌های هفتهٔ قبل را تکمیل و هفتهٔ بعد را ببینی.</p>
<h3>◷ هفته</h3><p>ماتریس هفتگی (هر بلوک به اندازهٔ زمانش). <b>شاخص دقت برنامه‌ریزی</b>: برای هر زنگ درس تخصصی یک‌چهارم زنگ پیش‌مطالعه و به اندازهٔ زنگ حل تمرین/تست لازم است؛ همهٔ بلوک‌های هفته شمرده می‌شوند و مازاد حساب نمی‌شود. ستون تست، برنامهٔ تست را با «حداقل تست هفتهٔ ماز» می‌سنجد. جدول مقایسه با ماز ساعت هفتگی ما را با کارنما نشان می‌دهد.</p>
<h3>✎ امتحان</h3><p>تاریخ و درس امتحان را وارد کن؛ نوع (مدرسه/ماز) و نمره یا درصد را در همان ردیف بنویس. نمرهٔ مدرسه از ۲۰ و درصد ماز از ۱۰۰ است.</p>
<h3>↗ گزارش</h3><p><b>روند هفتگی:</b> مبنای «تاریخ» (روز، هفته، ماه، سال) یا «فعالیت» (سطح درس و سپس ریز فعالیت مثل پیش‌خوانی و تست). روی ستون بزن یا ↓ تا Drill down شود و ↑ برای Drill up؛ هفته/دورهٔ قبل و بعد با دکمه‌های بالای نمودار. <b>تطبیق نمره:</b> درصد آزمون در برابر تحقق پیش‌خوانی، مرور، تست و… <b>تحلیل یادداشت‌ها:</b> موضوعات تکرارشونده. برای تحلیل دقیق‌تر خروجی CSV را بده به ابزار AI، دستور آماده را کپی کن و Insightها را برگردان.</p>
<h3>⚙ تنظیمات</h3><p><b>همگام‌سازی ابری:</b> آدرس و کلید Supabase، ساخت حساب/ورود، یک‌بار SQL را در SQL Editor اجرا کن. تغییرات خودکار ارسال می‌شود و اگر اینترنت نبود در صف می‌ماند. <b>پشتیبان JSON:</b> هفته‌ای یک بار. <b>فعالیت جدید:</b> دسته اصلی و فرعی، تکرار هفتگی/ماهانه/یک‌بار، تاریخ شروع (پیش‌فرض امروز) و پایان (پیش‌فرض ۱۴۰۶/۰۳/۳۱). <b>شاخص و ماز:</b> مدت زنگ، دروس تخصصی، ساعت و حداقل تست ماز.</p>
<h3>🗓 برنامهٔ پیشنهادی ۶۰ دقیقه‌ای</h3><p>در تنظیمات، کارت «برنامهٔ پیشنهادی»: جلسات تست و حل تمرین هر درس تخصصی ۶۰ دقیقه‌ای می‌شوند، کسری نسبت به زنگ‌ها پر می‌شود، «شام و استراحت» ۲۰:۳۰ تا ۲۱ در ماتریس می‌آید (در لیست امروز نه) و مازاد بر اساس فاصله تا ساعت‌های ماز تقسیم می‌شود. اجرا از فردا است، سوابق قبلی در گزارش حفظ می‌ماند و «بازگردانی» برنامهٔ قبلی را برمی‌گرداند. پایان مطالعهٔ شب‌ها و سقف ساعت هفتگی قابل تغییر است.</p><p>در روند هفتگی، ارتفاع هر میله ساعت برنامه است و بخش پررنگ و ٪ داخل میله تحقق را نشان می‌دهد. تحلیل ماهانه از فروردین تا اسفند است.</p><h3>🧪 برنامهٔ ماز</h3><p>در تنظیمات، کارت «برنامهٔ ماز»: قالب اکسل را دانلود کن، هر دو هفته برگهٔ «برنامه» (تاریخ، درس، واحدها) را پر و ایمپورت کن. نام بلوک‌های «تست» همان روز می‌شود «تست زیست‌شناسی_واحد 1:عنوان کوتاه». «بارگذاری داده‌های آذر» برنامهٔ ۳۰ آبان تا ۱۳ آذر ۱۴۰۵ را از روی PDF وارد می‌کند. تست‌های روز بدون واحد، آخرین واحد قبلی را می‌گیرند (قابل خاموش‌کردن).</p><h3>اصول مطالعه</h3><p>مرور فعال و تست فاصله‌دار بیش از خواندن مجدد اثر دارد. شب قبل از آزمون مطلب جدید نخوان و بخواب. آزمون ماز را بعد از برگزاری با پاسخنامه تحلیل کن.</p></div>`;

/* ---------- رندر تنظیمات و گزارش ---------- */
function renderSettingsExtra(){
  ensure();const c=cfgC();
  if(document.activeElement?.id!=='cUrl'){$('cUrl').value=c.url||'';$('cKey').value=c.key||''}
  const pc=$('naCat').value,ps=$('naSub').value;
  $('naCat').innerHTML=state.categories.map(x=>`<option>${esc(x.name)}</option>`).join('');
  $('naSub').innerHTML=state.subs.map(x=>`<option>${esc(x)}</option>`).join('');
  if([...$('naCat').options].some(o=>o.value===pc))$('naCat').value=pc;if([...$('naSub').options].some(o=>o.value===ps))$('naSub').value=ps;
  if(!$('naFrom').value)$('naFrom').value=jalali(todayISO());if(!$('naUntil').value)$('naUntil').value='۱۴۰۶/۰۳/۳۱';
  $('cfgClass').value=state.cfg.classMin;
  $('cfgRows').innerHTML=`<table class="idxt"><thead><tr><th>درس</th><th>تخصصی</th><th>ساعت ماز</th><th>حداقل تست</th><th>ثانیه/تست</th></tr></thead><tbody>`+state.categories.filter(x=>x.kind==='study').map(x=>{const k=nk(x.name),m=state.cfg.maz[k]||{hours:0,tests:0,sec:60};
    return `<tr><td>${esc(x.icon)} ${esc(x.name)}</td><td><input type="checkbox" data-sp="${k}" ${state.cfg.special[k]?'checked':''}></td><td><input data-mh="${k}" value="${m.hours}" style="width:54px"></td><td><input data-mt="${k}" value="${m.tests}" style="width:54px"></td><td><input data-ms="${k}" value="${m.sec}" style="width:54px"></td></tr>`}).join('')+'</tbody></table>';
}
function agg(dates,keyFn,filt){const m={};for(const d of dates)for(const x of instances(d)){if(x.fixed||(filt&&!filt(x)))continue;const k=keyFn(x,d),o=m[k]=m[k]||{s:0,d:0,t:0};o.s+=x.mins;o.d+=x.mins*x.progress/100;o.t+=+state.testCounts[x.instance]||0}return m}
function renderMazAn(){
  const ex=state.exams.filter(e=>e.score!==undefined&&e.score!==''&&e.date<=todayISO()).sort((a,b)=>b.date.localeCompare(a.date));
  if(!ex.length){$('mazAn').innerHTML='<div class="empty">در تب امتحان برای هر آزمون نمره/درصد وارد کن.</div>';return}
  const pts=[];
  const html=ex.map(e=>{
    const c=matchCat(e.subject),sc=num(e.score),p=e.kind==='maz'?sc:sc*5;
    if(!c)return `<div class="insight">${esc(e.subject)} (${jshort(e.date)}): درس مطابق در برنامه پیدا نشد.</div>`;
    const m=agg(rng(shift(e.date,-14),shift(e.date,-1)),x=>x.type,x=>x.cat===c.name),tot=Object.values(m).reduce((a,b)=>({s:a.s+b.s,d:a.d+b.d}),{s:0,d:0}),real=tot.s?Math.round(tot.d/tot.s*100):0;
    pts.push([real,p]);
    const subs=Object.keys(m).filter(k=>m[k].s>0).sort((a,b)=>m[a].d/m[a].s-m[b].d/m[b].s);
    const weak=subs[0],wp=weak?Math.round(m[weak].d/m[weak].s*100):0;
    let msg=p<60&&real<70?'درصد پایین با تحقق پایین برنامه همخوان است؛ ابتدا تحقق را بالا ببر.':p<60&&real>=80?'با وجود تحقق بالا درصد پایین است؛ کیفیت مطالعه، نوع تست یا مرور غلط‌ها را بررسی کن.':p>=70&&real<50?'درصد خوب با تحقق کم: احتمالاً تکیه بر پایهٔ قبلی؛ ریسک افت دارد.':'تحقق و نتیجه تقریباً هم‌راستا هستند.';
    return `<div class="insight"><b>${esc(c.icon)} ${esc(e.subject)}</b> · ${jshort(e.date)} · ${e.kind==='maz'?'ماز':'مدرسه'} · نتیجه ${fa(Math.round(p))}٪ · تحقق ۱۴ روز قبل ${fa(real)}٪${subs.map(k=>{const q=Math.round(m[k].d/m[k].s*100);return `<div style="display:flex;gap:8px;align-items:center"><span style="min-width:70px">${esc(k)}</span><div class="bar"><i style="width:${q}%;background:${pctCol(q)}"></i></div><span>${fa(q)}٪</span></div>`}).join('')}<div>${weak?`ضعیف‌ترین تحقق: «${esc(weak)}» (${fa(wp)}٪). `:''}${msg}</div></div>`;
  }).join('');
  let corr='';if(pts.length>=3){const n=pts.length,mx=pts.reduce((a,b)=>a+b[0],0)/n,my=pts.reduce((a,b)=>a+b[1],0)/n;const sxy=pts.reduce((a,b)=>a+(b[0]-mx)*(b[1]-my),0),sx=Math.sqrt(pts.reduce((a,b)=>a+(b[0]-mx)**2,0)),sy=Math.sqrt(pts.reduce((a,b)=>a+(b[1]-my)**2,0));if(sx&&sy)corr=`<p class="muted">همبستگی تحقق و نتیجه در ${fa(n)} آزمون: ${fa(Math.round(sxy/sx/sy*100)/100)} (با نمونهٔ کم، فقط راهنماست).</p>`}
  $('mazAn').innerHTML=html+corr;
}
/* ---------- تحلیل یادداشت‌ها ---------- */
const STOP=new Set('این؛که؛برای؛یعنی؛خیلی؛باید؛هم؛شد؛شده؛است؛بود؛رو؛را؛با؛از؛در؛به؛تا؛اما؛ولی؛هر؛یک؛چند؛بعد؛قبل؛امروز؛فردا؛بیشتر؛کمتر؛نشد؛نمی؛می؛دارم؛داشتم؛کردم؛کنم؛باشه؛خوب؛مثل؛همه؛هیچ؛چون؛اگه؛اگر؛هنوز؛فقط؛بود؛بودم؛باز؛دوباره؛درس؛مبحث؛تست؛تستها؛تستهای'.split('؛'));
function allNotes(){
  const L=[];for(const d in state.notes)L.push({d,cat:'',src:'روز',text:state.notes[d]});
  for(const l of state.logs)if(l.note)L.push({d:l.date,cat:l.cat||'',src:'بلوک',text:l.note});return L;
}
function tokens(s){s=toEn(s).replace(/ي/g,'ی').replace(/ك/g,'ک');return s.split(/[^\u0600-\u06FFa-zA-Z0-9\u200c]+/).map(w=>w.replace(/^\u200c+|\u200c+$/g,'')).filter(w=>w.length>=3&&!/^\d+$/.test(w)&&!STOP.has(nk(w)))}
function analyzeNotes(){
  const T={},t=todayISO();
  for(const n of allNotes()){const tk=tokens(n.text),seen=new Set();tk.forEach((w,i)=>{seen.add(w);if(tk[i+1])seen.add(w+' '+tk[i+1])});
    seen.forEach(w=>{const o=T[w]=T[w]||{w,days:new Set(),cats:{},last:''};o.days.add(n.d);if(n.cat)o.cats[n.cat]=(o.cats[n.cat]||0)+1;if(n.d>o.last)o.last=n.d})}
  return Object.values(T).filter(o=>o.days.size>=2).map(o=>({...o,n:o.days.size,score:o.days.size*(o.w.includes(' ')?1.4:1),recent:[...o.days].filter(d=>d>=shift(t,-14)).length})).sort((a,b)=>b.score-a.score||b.last.localeCompare(a.last)).slice(0,10);
}
function renderNotes(){
  const top=analyzeNotes(),cnt=allNotes().length;
  $('notesAn').innerHTML=top.length?top.map(o=>{const cat=Object.keys(o.cats).sort((a,b)=>o.cats[b]-o.cats[a])[0];return `<div class="insight"><b>«${esc(o.w)}»</b> در ${fa(o.n)} روز تکرار شده (آخرین: ${jshort(o.last)})${cat?` — بیشتر در ${esc(cat)}`:''}${o.recent>=2?' — در دو هفتهٔ اخیر هم ادامه دارد':' — اخیراً کم‌تر دیده شده'}.<br>پیشنهاد: ${o.recent>=2?'یک جلسهٔ مرور هدفمند و چند تست مرتبط در برنامهٔ هفتهٔ بعد بگذار و علت تکرار را (مفهوم، محاسبه یا بی‌دقتی) مشخص کن.':'اگر هنوز مشکل دارد یک مرور کوتاه بگذار؛ در غیر این‌صورت ببند.'}</div>`}).join(''):`<div class="empty">${cnt?'هنوز موضوعی در دست‌کم دو روز تکرار نشده است.':'یادداشتی ثبت نشده است.'}</div>`;
  const ins=state.insights;$('insightList').innerHTML=ins.length?'<h3>Insightهای وارد‌شده</h3>'+ins.slice().reverse().map(i=>`<div class="insight"><b>${esc(i.title||'Insight')}</b> <span class="muted">${jshort(i.date)}</span> <button class="btn danger sm" data-insdel="${i.id}">حذف</button><br>${esc(i.text)}</div>`).join(''):'';
}
function dl(name,text,type){const b=new Blob([text],{type});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
function extraRender(){if(!$('cloudCard')||!$('weekTrendChart'))return;ensure();renderIndex();renderMazAn();renderNotes();renderMatrix();renderTrend();renderPlanStat();mazStat();if($('mzCarry'))$('mzCarry').checked=state.cfg.mazCarry!==false;document.querySelectorAll('.wkLabel').forEach(e=>e.textContent=jalali(curStart())+' تا '+jalali(shift(curStart(),6)))}

/* ---------- همگام‌سازی ابری ---------- */
const CK='konkur-sabooha-cloud',MK='konkur-sabooha-cloud-meta',TB='konkur_sabooha_data';
function cfgC(){try{return JSON.parse(localStorage.getItem(CK)||'{}')}catch(_){return{}}}
function setC(p){localStorage.setItem(CK,JSON.stringify({...cfgC(),...p}))}
function meta(){try{return JSON.parse(localStorage.getItem(MK)||'{}')}catch(_){return{}}}
function setMeta(p){localStorage.setItem(MK,JSON.stringify({...meta(),...p}))}
let sess=cfgC().session||null,busy=false,ptimer=null;
const cst=s=>{const e=$('cloudStatus');if(e)e.textContent='وضعیت: '+s};
function mergeBy(l=[],r=[],f='id'){const m=new Map();for(const x of r||[])m.set(x[f],x);for(const x of l||[])m.set(x[f],x);return [...m.values()]}
function mergeState(l,r){const b={...(r||{}),...l};for(const k of ['activities','logs','exams','insights','archive'])b[k]=mergeBy(l[k],r?.[k]);{const ar=new Set(b.archive.map(a=>a.id));b.activities=b.activities.filter(a=>!ar.has(a.id))}b.categories=mergeBy(l.categories,r?.categories,'name');for(const k of ['progress','notes','carried','testCounts'])b[k]={...(r?.[k]||{}),...(l[k]||{})};b.cfg={...(r?.cfg||{}),...(l.cfg||{})};b.subs=[...new Set([...(r?.subs||[]),...(l.subs||[])])];b.mazPlan={...(r?.mazPlan||{})};for(const d in (l.mazPlan||{}))b.mazPlan[d]={...(b.mazPlan[d]||{}),...l.mazPlan[d]};b.mazSyl={...(r?.mazSyl||{})};for(const c in (l.mazSyl||{}))b.mazSyl[c]={...(b.mazSyl[c]||{}),...l.mazSyl[c]};return b}
async function refresh(){const c=cfgC();if(!sess?.refresh_token)return false;try{const r=await fetch(c.url+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:c.key,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:sess.refresh_token})});const j=await r.json().catch(()=>({}));if(!r.ok||!j.access_token){if([400,401,403].includes(r.status)){sess=null;setC({session:null})}return false}sess=j;setC({session:j});return true}catch(_){return false}}
async function req(path,opts={}){const c=cfgC();if(!sess?.access_token)throw Error('ابتدا وارد حساب شوید');if(sess.expires_at&&sess.expires_at*1000<Date.now()+60000)await refresh();if(!sess)throw Error('نشست منقضی شد؛ دوباره وارد شوید');
  const run=()=>fetch(c.url+path,{...opts,headers:{apikey:c.key,Authorization:'Bearer '+sess.access_token,'Content-Type':'application/json',...(opts.headers||{})}});
  let r=await run();if((r.status===401||r.status===403)&&await refresh())r=await run();const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch(_){}if(!r.ok)throw Error(j?.message||t||('HTTP '+r.status));return j}
const readRow=async()=>(await req(`/rest/v1/${TB}?select=payload,updated_at&user_id=eq.${sess.user.id}`))?.[0]||null;
function applyMerged(m){state=m;ensure();_store();renderAll()}
async function push(){
  if(!sess)return cst('برای همگام‌سازی وارد حساب شوید');if(busy){schedulePush(2500);return}
  busy=true;
  try{
    for(let i=0;i<4;i++){
      const snap=JSON.stringify(state),row=await readRow();
      if(!row){const now=new Date().toISOString();const r=await req(`/rest/v1/${TB}`,{method:'POST',headers:{Prefer:'return=representation'},body:JSON.stringify({user_id:sess.user.id,payload:state,updated_at:now})});setMeta({last:r?.[0]?.updated_at||now,dirty:JSON.stringify(state)!==snap});break}
      if(row.updated_at!==meta().last)applyMerged(mergeState(state,row.payload));
      const snap2=JSON.stringify(state),now=new Date().toISOString();
      const r=await req(`/rest/v1/${TB}?user_id=eq.${sess.user.id}&updated_at=eq.${encodeURIComponent(row.updated_at)}`,{method:'PATCH',headers:{Prefer:'return=representation'},body:JSON.stringify({payload:state,updated_at:now})});
      if(r&&r.length){setMeta({last:r[0].updated_at,dirty:JSON.stringify(state)!==snap2});break}
      if(i===3)throw Error('تعارض هم‌زمان؛ بعداً دوباره تلاش می‌شود');
    }
    cst('همگام‌سازی شد · '+new Date().toLocaleTimeString('fa-IR')+(meta().dirty?' · تغییر جدید در صف است':''));if(meta().dirty)schedulePush();
  }catch(e){setMeta({dirty:true});cst('ارسال ناموفق؛ تغییرات روی دستگاه در صف ماند: '+e.message)}
  finally{busy=false}
}
async function pull(silent){
  if(!sess)return cst('وارد حساب شوید');if(busy)return;busy=true;
  try{const row=await readRow();if(!row){cst('هنوز داده‌ای در ابر نیست؛ «ارسال همین دستگاه» را بزن.');return}
    applyMerged(mergeState(state,row.payload));setMeta({last:row.updated_at,dirty:true});cst('دریافت و ادغام شد · '+new Date().toLocaleTimeString('fa-IR'));if(!silent)toast('ادغام شد');busy=false;schedulePush(500)}
  catch(e){cst('دریافت ناموفق: '+e.message)}finally{busy=false}
}
function schedulePush(ms=3000){clearTimeout(ptimer);ptimer=setTimeout(push,ms)}
async function auth(mode){
  const c=cfgC();if(!c.url||!c.key)return toast('ابتدا آدرس و کلید را ذخیره کن');
  const email=$('cMail').value.trim(),password=$('cPass').value;if(!email||!password)return toast('ایمیل و رمز را وارد کن');
  try{const r=await fetch(c.url+(mode==='up'?'/auth/v1/signup':'/auth/v1/token?grant_type=password'),{method:'POST',headers:{apikey:c.key,'Content-Type':'application/json'},body:JSON.stringify({email,password})});const j=await r.json();if(!r.ok)throw Error(j.msg||j.message||j.error_description||'ورود ناموفق');
    if(!j.access_token){cst('حساب ساخته شد؛ اگر تأیید ایمیل فعال است، ایمیل را تأیید و وارد شو.');return}
    sess=j;setC({session:j});cst('ورود موفق؛ در حال دریافت…');await pull(true);startPoll()}catch(e){cst('خطا: '+e.message)}
}
let poll=null;
function startPoll(){clearInterval(poll);poll=setInterval(tick,30000)}
async function tick(){if(!sess||busy||!navigator.onLine)return;if(meta().dirty)return push();try{const row=await readRow();if(row&&row.updated_at!==meta().last)pull(true)}catch(_){}}

/* ---------- رویدادها ---------- */
function bind(){
  const on=(id,ev,fn)=>$(id).addEventListener(ev,fn);
  on('cSave','click',()=>{const url=$('cUrl').value.trim().replace(/\/$/,''),key=$('cKey').value.trim();if(!/^https:\/\/[\w.-]+\.supabase\.(co|in)$/.test(url)||!key)return toast('آدرس پروژه یا کلید معتبر نیست');if(/service_role/i.test(key)||(key.split('.')[1]&&(()=>{try{return JSON.parse(atob(key.split('.')[1])).role==='service_role'}catch(_){return false}})()))return toast('کلید service_role مجاز نیست',true);setC({url,key});cst('اتصال ذخیره شد؛ وارد حساب شوید.');toast('ذخیره شد')});
  on('cLogin','click',()=>auth('in'));on('cSignup','click',()=>auth('up'));
  on('cLogout','click',()=>{sess=null;setC({session:null});clearInterval(poll);cst('خارج شدید')});
  on('cPush','click',()=>push());on('cPull','click',()=>pull());
  on('cCopySql','click',()=>{navigator.clipboard?.writeText(SQL);toast('کپی شد')});
  window.addEventListener('online',()=>{if(sess&&meta().dirty)push()});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
  // فعالیت جدید
  on('mcAdd','click',()=>{const n=$('mcName').value.trim();if(!n)return toast('نام دسته را وارد کن');if(catOf(n))return toast('این دسته وجود دارد');const t=num($('mcTarget').value);state.categories.push({name:n,icon:'🗂️',target:isNaN(t)?0:Math.round(t*60),kind:$('mcKind').value});$('mcName').value='';save();toast('دسته اصلی افزوده شد')});
  on('naRep','change',()=>{const v=$('naRep').value;$('naWeekly').classList.toggle('hidden',v!=='weekly');$('naMonthly').classList.toggle('hidden',v!=='monthly');$('naUntilWrap').classList.toggle('hidden',v==='once');$('naDateWrap').firstChild.textContent=v==='once'?'تاریخ (شمسی)':'تاریخ شروع شمسی'});
  on('naDays','click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const i=+b.dataset.d;newDaysSel=newDaysSel.includes(i)?newDaysSel.filter(x=>x!==i):[...newDaysSel,i];b.classList.toggle('sel')});
  on('naSave','click',()=>{
    const cat=$('naCat').value,rep=$('naRep').value;let sub=$('naSubNew').value.trim()||$('naSub').value;
    const s=fixTime($('naS').value),e=fixTime($('naE').value);$('naS').value=s;$('naE').value=e;
    if(!validTime(s)||!validTime(e)||dur(s,e)<=0)return toast('ساعت شروع/پایان معتبر نیست');
    const from=parseJalali($('naFrom').value),until=rep==='once'?null:parseJalali($('naUntil').value);
    if(!from)return toast('تاریخ شروع معتبر نیست');if(rep!=='once'&&(!until||until<from))return toast('تاریخ پایان معتبر نیست');
    const a={id:EDIT||uid(),title:$('naTitle').value.trim()||(sub+' '+cat),cat,sub,desc:'',repeat:rep,slots:[]};
    if(rep==='weekly'){if(!newDaysSel.length)return toast('حداقل یک روز انتخاب کن');a.slots=newDaysSel.map(day=>({day,start:s,end:e}));a.from=from;a.until=until}
    else if(rep==='monthly'){const md=[...new Set(toEn($('naMDays').value).split(/[^\d]+/).filter(Boolean).map(Number).filter(n=>n>=1&&n<=31))];if(!md.length)return toast('روز ماه را وارد کن');a.mdays=md;a.start=s;a.end=e;a.from=from;a.until=until}
    else{a.date=from;a.start=s;a.end=e}
    if(rep!=='monthly'){const keep=state.activities;state.activities=keep.filter(x=>x.id!==a.id);const cf=conflictsFor(a);state.activities=keep;if(cf.length&&!confirm('تداخل با: '+cf.join('، ')+'\nذخیره شود؟'))return}
    if(!state.subs.includes(sub))state.subs.push(sub);
    const ix=state.activities.findIndex(x=>x.id===a.id);if(ix>=0)state.activities[ix]={...state.activities[ix],from:null,until:null,mdays:null,date:null,start:null,end:null,slots:[],...a};else state.activities.push(a);const was=EDIT;endEdit();$('naSubNew').value='';$('naTitle').value='';save();toast(was?'فعالیت ویرایش شد':'فعالیت افزوده شد')});
  // تنظیمات شاخص
  on('cfgSave','click',()=>{const cm=num($('cfgClass').value);if(!(cm>0))return toast('مدت زنگ نامعتبر است');state.cfg.classMin=cm;
    document.querySelectorAll('[data-sp]').forEach(el=>{const k=el.dataset.sp;state.cfg.special[k]=el.checked;const m=state.cfg.maz[k]=state.cfg.maz[k]||{};const g=a=>{const v=num(document.querySelector(`[data-${a}="${k}"]`).value);return isNaN(v)?0:v};m.hours=g('mh');m.tests=g('mt');m.sec=g('ms')||60});save();toast('ذخیره شد')});
  // امروز: تعداد تست
  $('todayList').addEventListener('change',e=>{const el=e.target.closest('[data-tc]');if(!el)return;const v=num(el.value);if(isNaN(v)||v<0)delete state.testCounts[el.dataset.tc];else state.testCounts[el.dataset.tc]=Math.round(v);save()});
  // امتحان: نمره
  let before=0;$('addExam').addEventListener('click',()=>{before=state.exams.length},true);
  $('addExam').addEventListener('click',()=>{if(state.exams.length>before){const sc=$('exScore')?.value;const e=state.exams[state.exams.length-1];e.kind=$('exKind').value;if(sc!==''&&!isNaN(num(sc)))e.score=num(sc);$('exScore').value='';save()}});
  $('examList').addEventListener('change',e=>{const s=e.target.closest('[data-score]'),k=e.target.closest('[data-kind]');if(s){const x=state.exams.find(y=>y.id===s.dataset.score);if(x){const v=num(s.value);if(isNaN(v))delete x.score;else x.score=v;save()}}if(k){const x=state.exams.find(y=>y.id===k.dataset.kind);if(x){x.kind=k.value;save()}}});
  const fg=document.querySelector('#exams .formgrid');fg.insertAdjacentHTML('beforeend','<label class="field">نوع<select id="exKind"><option value="school">امتحان مدرسه</option><option value="maz">آزمون ماز</option></select></label><label class="field">نمره (از ۲۰) یا درصد ماز<input id="exScore" inputmode="decimal"></label>');
  // یادداشت‌ها
  on('ntExport','click',()=>{const q=s=>'"'+String(s).replace(/"/g,'""')+'"';dl('notes-'+todayISO()+'.csv','\ufeffتاریخ,درس,منبع,متن\n'+allNotes().sort((a,b)=>a.d.localeCompare(b.d)).map(n=>[jalali(n.d),n.cat,n.src,n.text].map(q).join(',')).join('\n'),'text/csv')});
  on('ntPrompt','click',()=>{const t='این فایل CSV یادداشت‌های روزانهٔ یک دانش‌آموز یازدهم تجربی است. موضوعات تکرارشونده، ضعف‌های مفهومی، الگوی خطا و روند را تحلیل کن و حداکثر ۸ Insight کاربردی بده. خروجی فقط JSON باشد: [{"title":"...","text":"...","course":"..."}]';navigator.clipboard?.writeText(t);toast('دستور کپی شد')});
  on('ntAdd','click',()=>{const v=$('ntImport').value.trim();if(!v)return;let items=[];try{const j=JSON.parse(v.replace(/^```json|```$/g,'').trim());items=(Array.isArray(j)?j:[j]).map(x=>({title:x.title||x.course||'Insight',text:x.text||String(x)}))}catch(_){items=v.split(/\n+/).filter(Boolean).map(t=>({title:'Insight',text:t}))}
    items.forEach(i=>state.insights.push({id:uid(),date:todayISO(),...i}));$('ntImport').value='';save();toast('Insight افزوده شد')});
  $('insightList').addEventListener('click',e=>{const d=e.target.closest('[data-insdel]');if(d){state.insights=state.insights.filter(i=>i.id!==d.dataset.insdel);save()}});
}

/* ---------- شروع ---------- */
function boot(){
try{addCss();ensure();buildStaticUI();buildV3();bind();bindV3();if(!state.cfg.planV6&&!state.cfg.planV6Off&&!sess&&state.activities.some(a=>BASE_ID.test(a.id))){try{replan();setTimeout(()=>toast('برنامهٔ جدید از فردا اعمال شد؛ بازگردانی در تنظیمات'),800)}catch(e){console.error(e)}}document.querySelector('#weekly .sectionhead h2')?.insertAdjacentText('beforeend','');
  if(sess)startPoll();renderAll();if(sess&&meta().dirty)setTimeout(push,2500)}catch(err){console.error(err);setTimeout(()=>{try{toast('خطا در بارگذاری افزونه: '+err.message,true)}catch(_){}},500)}

}
if(typeof state!=='undefined'&&state)boot();else document.addEventListener('DOMContentLoaded',()=>setTimeout(boot,0));
})();
