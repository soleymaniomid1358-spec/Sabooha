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
const isP=t=>PRE.includes(nk(t)),isT=t=>TST.includes(nk(t)),isTst=t=>nk(t)==='تست',isPr=t=>nk(t)==='حلتمرین';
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
.field{margin:3px 0!important}.field,.field *{}
.field{font-size:10px!important}
.field input,.field select,.field textarea{min-height:32px!important;padding:5px 9px!important;margin-top:3px!important;font-size:13px!important;border-radius:9px!important}
textarea{min-height:60px!important}
.btn{min-height:34px!important;padding:6px 11px!important;font-size:11px!important;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}
.btn.sm{min-height:28px!important;padding:3px 8px!important;font-size:10.5px!important}
.pct,.scoreIn{font-size:11px!important;min-height:28px!important;padding:3px 6px!important}
.formgrid{gap:6px!important}.chips button{font-size:11px!important;padding:4px 9px!important}
.bxbar{display:flex;gap:6px;align-items:center;justify-content:flex-end;margin:4px 0}
.bx{padding-top:34px!important}.bxbtn{top:6px!important;left:8px!important;min-width:30px!important;height:26px!important;min-height:26px!important;padding:0 8px!important}
.swatch{display:inline-block;width:11px;height:11px;border-radius:3px;margin-left:5px;vertical-align:middle}
.tagx{background:#e2545a!important;color:#fff}
.card{padding:10px 12px!important;margin:7px 0!important}.card h3{font-size:13.5px!important;margin:0 0 5px!important}
.actions{gap:5px!important;margin-top:6px!important}.arow{padding:5px 3px!important}
details.mgsec{border:1px solid #e7ebf2;border-radius:11px;margin:6px 0;padding:0 8px;background:#fbfcfe}
details.mgsec>summary{padding:8px 2px;font-weight:700;font-size:12px;cursor:pointer}
#lockOv{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;background:rgba(15,27,45,.45)}#lockOv[hidden]{display:none}
#lockOv.hard{background:#eef2f9}.lockbox{background:#fff;border-radius:16px;padding:16px;width:min(92vw,360px);box-shadow:0 8px 30px #0003}
`;document.head.appendChild(s)}

/* ---------- وضعیت و پیکربندی ---------- */
function ensure(){
  state.cfg=state.cfg||{};const c=state.cfg;c.classMin=c.classMin||50;c.maz=c.maz||{};c.special=c.special||{};
  for(const k in MAZ)if(!c.maz[k])c.maz[k]={hours:MAZ[k][0],tests:MAZ[k][1],sec:MAZ[k][2]};
  for(const k of SPECIAL)if(c.special[k]===undefined)c.special[k]=true;
  state.subs=state.subs||['پیش‌خوانی','حل تمرین','تست'];
  state.testCounts=state.testCounts||{};state.insights=state.insights||[];state.mazPlan=state.mazPlan||{};state.mazSyl=state.mazSyl||{};state.archive=state.archive||[];state.tomb=state.tomb||{};state.subColors=state.subColors||{};if(!state.cfg.subsV8){const used=new Set();[...state.activities,...state.archive].forEach(a=>{if(a.sub&&!CORE_SUBS.some(c=>nk(c)===nk(a.sub)))used.add(a.sub)});state.subs=[...CORE_SUBS,...used];state.cfg.subsV8=true}state.cfg.endSchool=state.cfg.endSchool||'23:00';state.cfg.endFree=state.cfg.endFree||'24:00';state.cfg.weekCapH=state.cfg.weekCapH||40;
}
const mz=cat=>state.cfg.maz[nk(cat.name)]||{hours:0,tests:0,sec:60};
const isSpecial=cat=>cat.kind==='study'&&!!state.cfg.special[nk(cat.name)];
const matchCat=s=>{s=nk(s);if(s==='ریاضی')s='حسابان';return state.categories.find(c=>{const n=nk(c.name);return s.length>=3&&(n.startsWith(s)||s.startsWith(n))})};

/* ---------- بازتعریف توابع هسته ---------- */
const _typeOf=typeOf;window.typeOf=function(a){return a.sub||(/^حل[\s\u200c]*تمرین/.test(a.title)?'حل تمرین':_typeOf(a))};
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
const _renderToday=renderToday;window.renderToday=function(){E();HIDE_TODAY=true;try{_renderToday()}finally{HIDE_TODAY=false}injectTestCount();restyleToday();twLabel()};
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
  const card=$('newActCard');card.classList.remove('collapsed');{const dt=card.closest('details');if(dt)dt.open=true;$('actMerged')?.classList.remove('collapsed')}setTimeout(()=>card.scrollIntoView({behavior:'smooth',block:'start'}),120);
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
const TS={mode:'date',dim:'day',lvl:1,cat:null,scope:'week',start:null,course:'',series:[],chart:'bar'};window.__TS=TS;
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
  for(let d=f;d<=t;d=shift(d,1)){if(d<(state.startDate||'')||(TS.scope!=='week'&&d>_today()))continue;instances(d).forEach(x=>{if(x.fixed)return;if(TS.cat&&x.cat!==TS.cat)return;if(TS.course&&x.cat!==TS.course)return;const sk=subKey(x.type),k=TS.lvl===1?x.cat:sk;const o=m[k]=m[k]||{},p=o[sk]=o[sk]||{s:0,d:0};p.s+=x.mins;p.d+=x.mins*x.progress/100})}
  return Object.keys(m).map(k=>{const bt=m[k],tt=Object.values(bt).reduce((a,c)=>({s:a.s+c.s,d:a.d+c.d}),{s:0,d:0});return{key:k,label:k,s:tt.s,d:tt.d,bt}}).sort((a,b)=>b.s-a.s);
}
function fillDim(){
  const el=$('trDim'),old=el.value;
  el.innerHTML=TS.mode==='date'?'<option value="day">روز</option><option value="week">هفته</option><option value="month">ماه</option><option value="year">سال</option>':'<option value="1">سطح ۱ – درس / دستهٔ اصلی</option><option value="2">سطح ۲ – ریز فعالیت (پیش‌خوانی، تست…)</option>';
  el.value=TS.mode==='date'?TS.dim:String(TS.lvl);if(!el.value)el.value=old;
}
const SERCOL=['#1474d4','#ff842d','#0f8a57','#8e44ad','#c93f45','#00a3a3','#a86a00','#5b6b82'];
function serTypes(){return [...state.subs,'سایر']}
function renderSeriesBox(){
  const box=$('trSeries');if(!box)return;const types=serTypes();box.dataset.sig=types.join('|');
  TS.series=(TS.series||[]).filter(t=>types.includes(t));
  box.innerHTML=types.map(t=>`<label class="serchk"><input type="checkbox" data-ser="${esc(t)}" ${TS.series.includes(t)?'checked':''}><i style="background:${typeColor(t)}"></i>${esc(t)}</label>`).join('');
  const c=$('trCourse'),old=TS.course||'';c.innerHTML='<option value="">همهٔ دروس</option>'+state.categories.filter(x=>x.kind!=='fixed').map(x=>`<option value="${esc(x.name)}">${esc(x.name)}</option>`).join('');c.value=[...c.options].some(o=>o.value===old)?old:'';
}
function rangeTypes(f,t){const m={};for(let d=f;d<=t;d=shift(d,1)){if(d<(state.startDate||'')||(TS.dim!=='day'&&d>_today()))continue;instances(d).forEach(x=>{if(x.fixed)return;if(TS.course&&x.cat!==TS.course)return;const kk=subKey(x.type),o=m[kk]=m[kk]||{s:0,d:0};o.s+=x.mins;o.d+=x.mins*x.progress/100});}return m}
const hh=v=>fa(Math.round(v/60*10)/10);
const CORE_SUBS=['پیش‌خوانی','حل تمرین','تست'];
const subKey=t=>state.subs.find(x=>nk(x)===nk(t))||'سایر';
const typeColor=t=>(state.subColors&&state.subColors[t])||(t==='سایر'?'#8896ab':SERCOL[Math.max(0,state.subs.indexOf(t))%SERCOL.length]);
function xLabel(x,lx,cur,many){const parts=x.label.split(' '),sh=w=>w.length>9?w.slice(0,8)+'…':w,l1=sh(parts[0]),l2=sh(parts.slice(1).join(' '));return `<text x="${lx}" y="138" font-size="${many?7:8.5}" text-anchor="middle" fill="${cur?'#ff842d':'#738096'}" font-weight="${cur?700:400}"><tspan x="${lx}" dy="0">${esc(l1)}</tspan>${l2?`<tspan x="${lx}" dy="9">${esc(l2)}</tspan>`:''}</text>`}
const tip=(x,v)=>`<title>${esc(x.label)}: برنامه ${hh(v.s)} ساعت · انجام ${hh(v.d)} ساعت · ${fa(v.s?Math.round(v.d/v.s*100):0)}٪ تحقق</title>`;
function barSvg(data,max,n,step,drillable,t,date){
  const fs=data.length*n>16?6:data.length*n>9?7.5:8.5;
  return data.map((x,i)=>{
    const slot=step*.82,bw=Math.max(5,Math.min(26,slot/n)),gx=10+i*step+(step-bw*n)/2,cur=date&&x.from<=t&&t<=x.to,lx=10+i*step+step/2;
    return `<g class="trend-point" data-trend-key="${esc(x.key)}" style="cursor:${drillable?'pointer':'default'}">`+x.vals.map((v,k)=>{
      const h=v.s/max*100,y=125-h,hd=v.s?v.d/v.s*h:0,xx=gx+k*bw,w=bw-1,c=v.color,wide=w>=17,txt=hh(v.d);
      const pt=h>=14?(wide?`<text x="${xx+w/2}" y="121" font-size="9" font-weight="700" text-anchor="middle" fill="${hd>=12?'#fff':'#14243b'}">${txt}</text>`:`<text transform="translate(${xx+w/2+3},122) rotate(-90)" font-size="8" font-weight="700" fill="${hd>=16?'#fff':'#14243b'}">${txt}</text>`):'';
      return `<rect x="${xx}" y="${y}" width="${w}" height="${Math.max(1,h)}" rx="2" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width=".6">${tip(x,v)}</rect><rect x="${xx}" y="${125-hd}" width="${w}" height="${Math.max(0,hd)}" rx="2" fill="${c}"/>${pt}<text x="${xx+w/2}" y="${y-2}" font-size="${fs}" text-anchor="middle" fill="#14243b">${v.s?hh(v.s):''}</text>`}).join('')+xLabel(x,lx,cur,data.length>8)+'</g>'}).join('');
}
function lineSvg(data,max,n,step,drillable,t,date){
  const N=data.length,xs=i=>N===1?160:20+i*(280/(N-1));let o='<line x1="10" y1="125" x2="312" y2="125" stroke="#d8dfeb"/><line x1="10" y1="25" x2="312" y2="25" stroke="#eef1f6"/>';
  for(let k=0;k<n;k++){const c=data[0].vals[k].color;
    o+=`<polyline points="${data.map((x,i)=>xs(i)+','+(125-x.vals[k].s/max*100)).join(' ')}" fill="none" stroke="${c}" stroke-width="2"/><polyline points="${data.map((x,i)=>xs(i)+','+(125-x.vals[k].d/max*100)).join(' ')}" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="3 2.5" opacity=".85"/>`}
  data.forEach((x,i)=>{const cx=xs(i),cur=date&&x.from<=t&&t<=x.to;
    o+=`<g class="trend-point" data-trend-key="${esc(x.key)}" style="cursor:${drillable?'pointer':'default'}"><rect x="${cx-step/2}" y="14" width="${step}" height="118" fill="transparent"/>`+x.vals.map((v,k)=>`<circle cx="${cx}" cy="${125-v.s/max*100}" r="3" fill="${v.color}">${tip(x,v)}</circle><circle cx="${cx}" cy="${125-v.d/max*100}" r="2.4" fill="#fff" stroke="${v.color}" stroke-width="1.4"/>${v.s?`<text x="${cx}" y="${125-v.s/max*100-5-k*0}" font-size="7.5" text-anchor="middle" fill="#14243b">${hh(v.s)}</text>`:''}`).join('')+xLabel(x,cx,cur,N>8)+'</g>'});
  return o;
}
function radarSvg(data,max,n){
  const N=data.length;if(N<3)return '<text x="160" y="85" text-anchor="middle" fill="#738096" font-size="11">برای نمودار عنکبوتی حداقل ۳ محور لازم است</text>';
  const cx=160,cy=88,R=56,ang=i=>-Math.PI/2+2*Math.PI*i/N,pt=(i,v)=>[cx+R*v*Math.cos(ang(i)),cy+R*v*Math.sin(ang(i))],P=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
  let o='';[.25,.5,.75,1].forEach(r=>{o+=`<polygon points="${P(data.map((_,i)=>pt(i,r)))}" fill="none" stroke="#e3e8f1"/><text x="${cx+2}" y="${cy-R*r-1}" font-size="6.5" fill="#9aa6b8">${hh(max*r)}</text>`});
  data.forEach((x,i)=>{const [ex,ey]=pt(i,1),c=Math.cos(ang(i)),lx=cx+(R+8)*c,ly=cy+(R+8)*Math.sin(ang(i))+3;o+=`<line x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}" stroke="#e3e8f1"/><text x="${lx}" y="${ly}" font-size="8" text-anchor="${c>.25?'start':c<-.25?'end':'middle'}" fill="#5b6b82">${esc(x.label.length>11?x.label.slice(0,10)+'…':x.label)}</text>`});
  for(let k=0;k<n;k++){const c=data[0].vals[k].color;
    o+=`<polygon points="${P(data.map((x,i)=>pt(i,x.vals[k].s/max)))}" fill="${c}" fill-opacity=".1" stroke="${c}" stroke-width="1.6"/><polygon points="${P(data.map((x,i)=>pt(i,x.vals[k].d/max)))}" fill="${c}" fill-opacity=".5" stroke="${c}" stroke-width="1"/>`;
    data.forEach((x,i)=>{const [px,py]=pt(i,x.vals[k].s/max);o+=`<circle cx="${px}" cy="${py}" r="2.4" fill="${c}">${tip(x,x.vals[k])}</circle>`})}
  return o;
}
function bubbleSvg(data,max,n,step,drillable,t,date){
  const rMax=Math.min(15,step/2.1);let o='';[0,50,100].forEach(p=>{o+=`<line x1="22" y1="${125-p}" x2="312" y2="${125-p}" stroke="${p?'#eef1f6':'#d8dfeb'}"/><text x="2" y="${128-p}" font-size="7" fill="#9aa6b8">٪${fa(p)}</text>`});
  data.forEach((x,i)=>{const bx=22+i*((290)/Math.max(1,data.length))+145/Math.max(1,data.length),cur=date&&x.from<=t&&t<=x.to;
    o+=`<g class="trend-point" data-trend-key="${esc(x.key)}" style="cursor:${drillable?'pointer':'default'}">`+x.vals.map((v,k)=>{if(!v.s)return '';const p=v.d/v.s,r=3+Math.sqrt(v.s/max)*(rMax-3),off=(k-(n-1)/2)*Math.min(rMax*1.5,(290/Math.max(1,data.length))/(n+0.5));
      return `<circle cx="${bx+off}" cy="${125-p*100}" r="${r}" fill="${v.color}" fill-opacity=".5" stroke="${v.color}">${tip(x,v)}</circle>${r>=8?`<text x="${bx+off}" y="${125-p*100+2.5}" font-size="7" text-anchor="middle" fill="#14243b">${hh(v.s)}</text>`:''}`}).join('')+xLabel(x,bx,cur,data.length>8)+'</g>'});
  return o;
}
function gridData(){
  const bs=dateBuckets(),date=TS.mode==='date',sers=TS.series||[],t=_today();let cols;
  if(date)cols=sers.length?sers.map(s=>({label:s,test:x=>subKey(x.type)===s})):[{label:'مجموع',test:()=>true}];
  else if(TS.lvl===1)cols=state.categories.filter(c=>c.kind!=='fixed'&&!c.hidden&&(!TS.course||c.name===TS.course)).map(c=>({label:c.name,test:x=>x.cat===c.name&&(!sers.length||sers.includes(subKey(x.type)))}));
  else cols=[...state.subs,'سایر'].filter(s=>!sers.length||sers.includes(s)).map(s=>({label:s,test:x=>subKey(x.type)===s&&(!TS.cat||x.cat===TS.cat)}));
  const rows=bs.map(b=>{const cells=cols.map(()=>({s:0,d:0}));
    for(let d=b.from;d<=b.to;d=shift(d,1)){if(d<(state.startDate||'')||(TS.dim!=='day'&&d>t))continue;
      instances(d).forEach(x=>{if(x.fixed)return;if(TS.course&&x.cat!==TS.course)return;cols.forEach((c,i)=>{if(c.test(x)){cells[i].s+=x.mins;cells[i].d+=x.mins*x.progress/100}})})}
    return{b,cells}});
  return{cols,rows};
}
function gridHtml(){
  const {cols,rows}=gridData(),tot=cols.map(()=>({s:0,d:0})),drill=TS.mode==='date'&&TS.dim!=='day';
  const cell=c=>{if(!c.s)return '<td>—</td>';const p=c.d/c.s,bg=p>=.8?'#e4f6ec':p>=.5?'#fff3dc':'#fdeaea';return `<td style="background:${bg}">${hh(c.s)}/${hh(c.d)}</td>`};
  return `<div style="overflow:auto"><table class="idxt"><thead><tr><th>بازه</th>${cols.map(c=>`<th>${esc(c.label)}</th>`).join('')}<th>جمع</th></tr></thead><tbody>`+
   rows.map(r=>{let rs=0,rd=0;r.cells.forEach((c,i)=>{rs+=c.s;rd+=c.d;tot[i].s+=c.s;tot[i].d+=c.d});return `<tr${drill?` data-grid-key="${esc(r.b.key)}" style="cursor:pointer"`:''}><td>${esc(r.b.label)}</td>${r.cells.map(cell).join('')}${cell({s:rs,d:rd})}</tr>`}).join('')+
   `</tbody><tfoot><tr><td>جمع</td>${tot.map(cell).join('')}${cell(tot.reduce((a,c)=>({s:a.s+c.s,d:a.d+c.d}),{s:0,d:0}))}</tr></tfoot></table></div>`;
}
const CHART_NOTE={bar:'ارتفاع و عدد بالا = ساعت برنامه · بخش پررنگ و عدد داخل میله = ساعت تحقق',line:'خط پررنگ = ساعت برنامه · خط‌چین = ساعت تحقق',grid:'هر سلول: ساعت برنامه / ساعت تحقق؛ رنگ سلول = درصد تحقق',radar:'چندضلعی کم‌رنگ = برنامه · پررنگ = تحقق',bubble:'اندازهٔ حباب = ساعت برنامه · ارتفاع = درصد تحقق'};
function renderTrend(){
  const el=$('weekTrendChart');if(!el)return;if($('trSeries')&&$('trSeries').dataset.sig!==serTypes().join('|'))renderSeriesBox();
  const date=TS.mode==='date',t=_today(),sers=TS.series||[],chart=TS.chart||'bar';
  const tot=m=>Object.values(m).reduce((a,c)=>({s:a.s+c.s,d:a.d+c.d}),{s:0,d:0}),Z0={s:0,d:0};
  let data;
  if(date)data=dateBuckets().map(b=>{const m=rangeTypes(b.from,b.to);return{...b,vals:sers.length?sers.map(s=>({...(m[s]||Z0),color:typeColor(s)})):[{...tot(m),color:SERCOL[0]}]}});
  else{let cd=catData();if(TS.lvl===2&&sers.length)cd=cd.filter(x=>sers.includes(x.key));
    data=cd.map(x=>({...x,vals:TS.lvl===1&&sers.length?sers.map(s=>({...(x.bt[s]||Z0),color:typeColor(s)})):[{s:x.s,d:x.d,color:TS.lvl===2?typeColor(x.key):SERCOL[0]}]}))}
  if(data.length>12)data=data.slice(0,12);
  const n=Math.max(1,data[0]?.vals.length||1),step=300/Math.max(1,data.length),max=Math.max(1,...data.flatMap(x=>x.vals.map(v=>v.s)));
  const drillable=date?TS.dim!=='day':(TS.lvl===1&&!TS.cat);
  el.style.display=chart==='grid'?'none':'';$('trGrid').style.display=chart==='grid'?'':'none';
  if(chart==='grid')$('trGrid').innerHTML=gridHtml();
  else el.innerHTML=data.length?({bar:barSvg,line:lineSvg,radar:radarSvg,bubble:bubbleSvg}[chart]||barSvg)(data,max,n,step,drillable,t,date):'<text x="160" y="75" text-anchor="middle" fill="#738096" font-size="12">داده‌ای برای نمایش نیست</text>';
  el._data=data;
  const lg=sers.length?sers.map(s=>`<span class="serchk"><i style="background:${typeColor(s)}"></i>${esc(s)}</span>`).join(''):(!date&&TS.lvl===2?'':'<span class="serchk"><i style="background:'+SERCOL[0]+'"></i>مجموع</span>');
  $('trLegend').innerHTML=(chart==='grid'?'':lg)+'<span class="serchk muted">'+CHART_NOTE[chart]+'</span>';
  
  $('trDown').disabled=date?TS.dim==='day':(TS.lvl===2||!data.length);
  $('trUp').disabled=date?TS.dim==='year':(TS.lvl===1&&!TS.cat);
  $('trScopeWrap').classList.toggle('hidden',date);
  const prevTxt=date&&TS.dim==='day'?'هفته قبل':date&&TS.dim==='month'?'سال قبل':'دورهٔ قبل',nextTxt=date&&TS.dim==='day'?'هفته بعد':date&&TS.dim==='month'?'سال بعد':'دورهٔ بعد';
  document.querySelector('[data-tr="-1"]').textContent='‹ '+prevTxt;document.querySelector('[data-tr="1"]').textContent=nextTxt+' ›';
  let lab;if(date){const b=dateBuckets();lab=jalali(b[0].from)+' تا '+jalali(b[b.length-1].to)+(TS.course?' · '+TS.course:'')}else{const [f,to]=scopeRange();lab=jalali(f)+' تا '+jalali(to)+(TS.cat?' · '+TS.cat:TS.course?' · '+TS.course:' · همهٔ دروس')}
  $('trLabel').textContent=lab;
  $('trDesc').textContent=date?({day:'هفت روز هفته؛ ',week:'هفت هفتهٔ منتهی به هفتهٔ انتخابی؛ ',month:'ماه‌های سال شمسی از فروردین (۱) تا اسفند (۱۲)؛ ',year:'سه سال شمسی؛ '}[TS.dim])+(TS.dim!=='day'?'روی ستون/ردیف بزن تا Drill down شود (سال ← ماه ← هفته ← روز). ':'')+(sers.length?'':'برای مقایسهٔ شاخص‌ها، آن‌ها را تیک بزن.'):(TS.lvl===1&&!TS.cat?'سطح درس‌ها؛ شاخص‌ها را تیک بزن تا برای هر درس یک میلهٔ جدا بیاید، یا روی یک درس بزن تا ریز فعالیت‌هایش را ببینی.':'سطح ریز فعالیت'+(TS.cat?' درس '+TS.cat:' (همهٔ دروس)')+(sers.length?' (فقط شاخص‌های تیک‌خورده)':'')+'.');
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
function trendHtml(){return `<div class="row"><h3 style="margin:0">ترند</h3><div class="actions" style="margin:0"><button class="btn ghost" id="trFull" type="button" aria-label="تمام صفحه">⛶</button><button class="btn ghost" id="trDown" type="button" title="Drill down" aria-label="Drill down">↓</button><button class="btn ghost" id="trUp" type="button" title="Drill up" aria-label="Drill up">↑</button></div></div>
<div class="formgrid"><label class="field">مبنای تحلیل<select id="trMode"><option value="date">تاریخ</option><option value="cat">فعالیت</option></select></label><label class="field">سطح تحلیل<select id="trDim"></select></label></div>
<label class="field">نوع نمودار<select id="trChart"><option value="bar">میله‌ای</option><option value="line">خطی</option><option value="grid">دو بعدی (جدول)</option><option value="radar">عنکبوتی (Spider)</option><option value="bubble">حبابی (Bubble)</option></select></label>
<label class="field" id="trCourseWrap">فعالیت اصلی (درس / دسته)<select id="trCourse"></select></label>
<div id="trSeriesWrap"><div class="muted">شاخص‌ها (هر کدام یک میله):</div><div class="chips" id="trSeries"></div></div>
<label class="field hidden" id="trScopeWrap">بازهٔ زمانی<select id="trScope"><option value="week">هفته</option><option value="month">ماه</option><option value="year">سال</option></select></label>
<div class="row week-nav wknav"><button class="btn ghost sm" data-tr="-1" type="button">‹ هفته قبل</button><span class="muted" id="trLabel"></span><button class="btn ghost sm" data-tr="0" type="button">جاری</button><button class="btn ghost sm" data-tr="1" type="button">هفته بعد ›</button></div>
<svg id="weekTrendChart" class="chart" viewBox="0 0 320 205" role="img" aria-label="نمودار روند پیشرفت"></svg><div id="trGrid" style="display:none"></div><svg id="trendChart" style="display:none"></svg><div class="chips" id="trLegend" style="margin-top:6px"></div><div class="muted" id="trDesc"></div>`}
function bindTrend(){
  fillDim();renderSeriesBox();
  $('trMode').addEventListener('change',()=>{TS.mode=$('trMode').value;TS.cat=null;TS.lvl=1;fillDim();renderTrend()});
  $('trDim').addEventListener('change',()=>{if(TS.mode==='date')TS.dim=$('trDim').value;else{TS.lvl=+$('trDim').value;if(TS.lvl===1)TS.cat=null}renderTrend()});
  $('trChart').addEventListener('change',()=>{TS.chart=$('trChart').value;renderTrend()});
  $('trGrid').addEventListener('click',e=>{const r=e.target.closest('[data-grid-key]');if(r)trendDown(r.dataset.gridKey)});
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
window.__maz=()=>({mazImport,testMins,classCounts,nk,parseTemplateWb,applyTemplate,revertPlan,changePassword,TPL_SEED,filterNoteRows,mergeState,cleanLegacy});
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

/* ---------- تمپلیت اکسل، پروفایل‌ها و بازنشانی ---------- */
const TPL_SEED={"classMin":50,"school":["حسابان×۴، فیزیک×۲، تاریخ، ورزش","دینی×۲، شیمی×۲، نگارش، ادبیات، فیزیک×۲","عربی×۲، مطالعه×۳، تست شیمی، محیط زیست، آزمون","ادبیات×۲، زیست‌شناسی×۴، زبان×۲","زمین‌شناسی×۲ (یک زنگ مشاوره)، شیمی×۲، فیزیک، تست فیزیک، حسابان×۲","",""],"courses":[{"name":"زیست‌شناسی","icon":"🧬","z":4,"sp":true,"G":90,"H":60,"kind":"درسی","J":6.5,"maz":12},{"name":"شیمی","icon":"⚗️","z":4,"sp":true,"G":70,"H":60,"kind":"درسی","J":6,"maz":9},{"name":"فیزیک","icon":"🧲","z":5,"sp":true,"G":30,"H":90,"kind":"درسی","J":6,"maz":8},{"name":"حسابان","icon":"📐","z":6,"sp":true,"G":30,"H":90,"kind":"درسی","J":7.5,"maz":10},{"name":"زمین‌شناسی","icon":"🌍","z":2,"sp":true,"G":30,"H":60,"kind":"درسی","J":2.5,"maz":3},{"name":"ادبیات","icon":"📖","z":4,"sp":false,"G":0,"H":0,"kind":"درسی","J":2,"maz":3},{"name":"دینی","icon":"📘","z":2,"sp":false,"G":0,"H":0,"kind":"درسی","J":1.5,"maz":1.5},{"name":"عربی","icon":"📜","z":2,"sp":false,"G":0,"H":0,"kind":"درسی","J":1.5,"maz":2},{"name":"محیط زیست","icon":"🌱","z":1,"sp":false,"G":0,"H":0,"kind":"درسی","J":0.5,"maz":null},{"name":"تاریخ","icon":"🏛️","z":1,"sp":false,"G":0,"H":0,"kind":"درسی","J":0.5,"maz":null},{"name":"پیانو","icon":"🎹","z":0,"sp":false,"G":0,"H":0,"kind":"فوق‌برنامه","J":4.5,"maz":null},{"name":"ورزش","icon":"🏋️","z":0,"sp":false,"G":0,"H":0,"kind":"فوق‌برنامه","J":5,"maz":null},{"name":"مدرسه","icon":"🏫","z":0,"sp":false,"G":0,"H":0,"kind":"ثابت","J":0,"maz":null},{"name":"شام و استراحت","icon":"🍽️","z":0,"sp":false,"G":0,"H":0,"kind":"ثابت","J":3.5,"maz":null}],"plan":[["مدرسه","مدرسه",0,"07:00","15:00","","","1405/07/01","1406/03/31"],["باشگاه","ورزش",0,"15:00","17:30","","","1405/07/01","1406/03/31"],["حل تمرین فیزیک","فیزیک",0,"18:00","19:30","","","1405/07/01","1406/03/31"],["حل تمرین حسابان","حسابان",0,"19:30","20:00","","","1405/07/01","1406/03/31"],["شام و استراحت","شام و استراحت",0,"20:00","20:30","","","1405/07/01","1406/03/31"],["تمرین پیانو","پیانو",0,"20:30","21:00","","","1405/07/01","1406/03/31"],["پیش‌خوانی شیمی","شیمی",0,"21:00","21:30","","","1405/07/01","1406/03/31"],["پیش‌خوانی فیزیک","فیزیک",0,"21:30","22:00","","","1405/07/01","1406/03/31"],["پیش‌خوانی ادبیات","ادبیات",0,"22:00","22:30","","","1405/07/01","1406/03/31"],["حل تمرین حسابان","حسابان",0,"22:30","24:00","","","1405/07/01","1406/03/31"],["مدرسه","مدرسه",1,"07:00","15:00","","","1405/07/01","1406/03/31"],["حل تمرین حسابان","حسابان",1,"16:00","18:00","","","1405/07/01","1406/03/31"],["حل تمرین حسابان","حسابان",1,"18:30","19:30","","","1405/07/01","1406/03/31"],["حل تمرین تاریخ","تاریخ",1,"19:30","20:00","","","1405/07/01","1406/03/31"],["شام و استراحت","شام و استراحت",1,"20:00","20:30","","","1405/07/01","1406/03/31"],["حل تمرین شیمی","شیمی",1,"20:30","22:00","","","1405/07/01","1406/03/31"],["پیش‌خوانی عربی","عربی",1,"22:00","22:30","","","1405/07/01","1406/03/31"],["مدرسه","مدرسه",2,"07:00","15:00","","","1405/07/01","1406/03/31"],["حل تمرین شیمی","شیمی",2,"16:00","16:30","","","1405/07/01","1406/03/31"],["حل تمرین فیزیک","فیزیک",2,"16:30","18:00","","","1405/07/01","1406/03/31"],["حل تمرین ادبیات","ادبیات",2,"18:30","19:30","","","1405/07/01","1406/03/31"],["حل تمرین دینی","دینی",2,"19:30","20:00","","","1405/07/01","1406/03/31"],["شام و استراحت","شام و استراحت",2,"20:00","20:30","","","1405/07/01","1406/03/31"],["تمرین پیانو","پیانو",2,"20:30","21:00","","","1405/07/01","1406/03/31"],["حل تمرین دینی","دینی",2,"21:00","21:30","","","1405/07/01","1406/03/31"],["حل تمرین عربی","عربی",2,"21:30","22:00","","","1405/07/01","1406/03/31"],["پیش‌خوانی زیست‌شناسی","زیست‌شناسی",2,"22:00","23:00","","","1405/07/01","1406/03/31"],["مدرسه","مدرسه",3,"07:00","15:00","","","1405/07/01","1406/03/31"],["کلاس پیانو","پیانو",3,"15:00","18:00","","","1405/07/01","1406/03/31"],["حل تمرین عربی","عربی",3,"18:00","18:30","","","1405/07/01","1406/03/31"],["حل تمرین محیط زیست","محیط زیست",3,"18:30","19:00","","","1405/07/01","1406/03/31"],["حل تمرین زیست‌شناسی","زیست‌شناسی",3,"19:00","20:00","","","1405/07/01","1406/03/31"],["شام و استراحت","شام و استراحت",3,"20:00","20:30","","","1405/07/01","1406/03/31"],["حل تمرین زیست‌شناسی","زیست‌شناسی",3,"20:30","21:00","","","1405/07/01","1406/03/31"],["پیش‌خوانی شیمی","شیمی",3,"21:00","21:30","","","1405/07/01","1406/03/31"],["پیش‌خوانی حسابان","حسابان",3,"21:30","22:00","","","1405/07/01","1406/03/31"],["پیش‌خوانی زمین‌شناسی","زمین‌شناسی",3,"22:00","22:30","","","1405/07/01","1406/03/31"],["مدرسه","مدرسه",4,"07:00","15:00","","","1405/07/01","1406/03/31"],["باشگاه","ورزش",4,"15:00","17:30","","","1405/07/01","1406/03/31"],["حل تمرین زیست‌شناسی","زیست‌شناسی",4,"18:00","20:00","","","1405/07/01","1406/03/31"],["شام و استراحت","شام و استراحت",4,"20:00","20:30","","","1405/07/01","1406/03/31"],["حل تمرین ادبیات","ادبیات",4,"20:30","21:00","","","1405/07/01","1406/03/31"],["حل تمرین شیمی","شیمی",4,"21:00","22:30","","","1405/07/01","1406/03/31"],["حل تمرین فیزیک","فیزیک",4,"23:00","24:00","","","1405/07/01","1406/03/31"],["حل تمرین حسابان","حسابان",5,"09:00","10:30","","","1405/07/01","1406/03/31"],["حل تمرین زمین‌شناسی","زمین‌شناسی",5,"10:30","11:00","","","1405/07/01","1406/03/31"],["حل تمرین زمین‌شناسی","زمین‌شناسی",5,"11:30","12:30","","","1405/07/01","1406/03/31"],["تست حسابان","حسابان",5,"12:30","13:00","","","1405/07/01","1406/03/31"],["تست حسابان","حسابان",5,"14:00","14:30","","","1405/07/01","1406/03/31"],["تست زیست‌شناسی","زیست‌شناسی",5,"14:30","15:30","","","1405/07/01","1406/03/31"],["تست فیزیک","فیزیک",5,"15:30","16:00","","","1405/07/01","1406/03/31"],["تمرین پیانو","پیانو",5,"16:00","16:30","","","1405/07/01","1406/03/31"],["تست فیزیک","فیزیک",5,"16:30","17:00","","","1405/07/01","1406/03/31"],["تست شیمی","شیمی",5,"17:00","17:30","","","1405/07/01","1406/03/31"],["شام و استراحت","شام و استراحت",5,"20:00","20:30","","","1405/07/01","1406/03/31"],["تست زیست‌شناسی","زیست‌شناسی",6,"09:00","10:00","","","1405/07/01","1406/03/31"],["تست شیمی","شیمی",6,"10:00","11:00","","","1405/07/01","1406/03/31"],["تست زمین‌شناسی","زمین‌شناسی",6,"11:30","12:00","","","1405/07/01","1406/03/31"],["پیش‌خوانی فیزیک","فیزیک",6,"12:00","12:30","","","1405/07/01","1406/03/31"],["پیش‌خوانی حسابان","حسابان",6,"12:30","13:00","","","1405/07/01","1406/03/31"],["پیش‌خوانی حسابان","حسابان",6,"14:00","14:30","","","1405/07/01","1406/03/31"],["شام و استراحت","شام و استراحت",6,"20:00","20:30","","","1405/07/01","1406/03/31"]]};
const mr=(x,m=30)=>Math.floor(x/m+0.5)*m;
function tnum(v){const n=parseFloat(toEn(String(v??'')).replace(/[٫,]/g,'.'));return isFinite(n)?n:NaN}
function tTime(v){if(typeof v==='number'&&v>0&&v<=1){const m=Math.round(v*1440);return pad(Math.floor(m/60))+':'+pad(m%60)}return toEn(String(v||'').trim())}
const dayIdxOf=s=>DAYS.findIndex(d=>nk(d)===nk(s));
function revertPlan(silent){
  const p=state.cfg.planV6;if(!p)return;
  state.activities=state.activities.filter(a=>{if(String(a.id).startsWith('v6-')){state.tomb[a.id]=1;return false}return true});
  (p.arch||[]).forEach(r=>{const i=state.archive.findIndex(a=>a.id===r.id);if(i>=0){const a=state.archive.splice(i,1)[0];if(r.until0)a.until=r.until0;else delete a.until;state.activities.push(a)}});
  Object.keys(p.targets||{}).forEach(n=>{const c=catOf(n);if(c)c.target=p.targets[n]});
  if(p.school)state.school=p.school;
  delete state.cfg.planV6;if(!silent){save();toast('برنامهٔ قبلی بازگردانده شد')}
}
function testMins(cat){return state.activities.filter(a=>a.cat===cat&&(a.repeat==='weekly'||!a.repeat)&&isTst(typeOf(a))).reduce((s,a)=>s+actMins(a),0)}
function parseTemplateWb(wb){
  const find=k=>wb.SheetNames.find(x=>nk(x)===k)||wb.SheetNames.find(x=>nk(x).includes(k));
  const get=k=>{const n=find(k);return n?XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:''}):null};
  const plan=get('برنامههفتگی'),crs=get('دروس'),cls=get('کلاسهای');
  if(!plan||!crs||!cls)throw Error('برگه‌های «برنامه هفتگی»، «دروس» و «کلاس‌های مدرسه» لازم‌اند');
  const school=Array(7).fill(''),errs=[];let classMin=50;
  for(const r of cls.slice(1)){const k=nk(r[0]);if(k.startsWith('مدتهرزنگ')){const v=tnum(r[1]);if(v>0)classMin=v;continue}const i=dayIdxOf(r[0]);if(i>=0)school[i]=String(r[1]||'').trim()}
  const courses=[];
  for(const r of crs.slice(1)){
    const name=String(r[0]||'').trim();if(!name)continue;if(nk(name)==='جمع')break;
    const kind=String(r[10]||'درسی').trim(),study=nk(kind)==='درسی',z=tnum(r[2])||0,sp=r[3]===1||r[3]==='1'||nk(r[3])==='بله',G=tnum(r[6])||0;let H=tnum(r[7]);
    let J=tnum(r[9]);
    if(study){if(!(H>0)&&sp)H=mr(z*0.5*classMin)||30;const noPre=['محیطزیست','تاریخ'].includes(nk(name));
      const E=noPre?0:mr(z*(sp?0.25:0.15)*classMin),F=mr(sp?z*classMin:z/2*classMin),I=sp&&H>0&&G>0?mr(H/60*G*1.2):0;J=(E+F+I)/60}
    courses.push({name,icon:String(r[1]||'').trim(),z,sp,G,H:H>0?H:0,kind,J:isNaN(J)?0:J,maz:isNaN(tnum(r[11]))?null:tnum(r[11])});
  }
  const rows=[],hd=(plan[0]||[]).map(h=>nk(h));
  const col=(...ns)=>hd.findIndex(h=>ns.some(n=>h.startsWith(nk(n))));
  const iT=Math.max(0,col('عنوان')),iC=col('درس')<0?1:col('درس'),iD=col('روز')<0?2:col('روز'),iS=col('شروع')<0?3:col('شروع'),iE=col('پایان')<0?4:col('پایان');
  const iF=col('تاریخشروع'),iU=col('تاریخپایان'),iDesc=col('توضیح')<0?6:col('توضیح');
  let iDate=hd.findIndex(h=>h.startsWith('تاریخ')&&!h.startsWith('تاریخشروع')&&!h.startsWith('تاریخپایان'));if(iDate<0)iDate=iF>=0?9:7;
  for(const r of plan.slice(1)){const title=String(r[iT]||'').trim();if(!title)continue;const date=String(r[iDate]??'').trim(),di=dayIdxOf(r[iD]);if(di<0&&!date){errs.push(title+' (روز نامعتبر)');continue}
    rows.push([title,String(r[iC]||'').trim(),di,tTime(r[iS]),tTime(r[iE]),String(r[iDesc]||'').trim(),date,iF>=0?String(r[iF]??'').trim():'',iU>=0?String(r[iU]??'').trim():''])}
  if(!rows.length)throw Error('برگهٔ «برنامه هفتگی» خالی است');
  return{classMin,school,courses,plan:rows,errs};
}
function applyTemplate(seed,{reset=false,start='tomorrow'}={}){
  ensure();const eff=reset?null:start==='week'?weekStart(todayISO()):start==='today'?todayISO():shift(todayISO(),1);
  const stamp=(eff||todayISO())+'-'+Date.now().toString(36).slice(-3);
  if(state.cfg.planV6)revertPlan(true);
  const kindOf=k=>nk(k)==='درسی'?'study':nk(k).startsWith('فوق')?'extra':'fixed';
  const cats=seed.courses.map(c=>({name:c.name,icon:c.icon||'🗂️',target:Math.round((c.J||0)*60),kind:kindOf(c.kind),...(nk(c.name)==='شامواستراحت'?{hidden:true}:{})}));
  const targets={};
  if(reset)state.categories=cats;
  else cats.forEach(c=>{const o=catOf(c.name);if(o){targets[o.name]=o.target;Object.assign(o,c)}else state.categories.push(c)});
  state.cfg.classMin=seed.classMin||50;state.cfg.special={};
  seed.courses.forEach(c=>{if(kindOf(c.kind)!=='study')return;const k=nk(c.name);state.cfg.special[k]=!!c.sp;const old=state.cfg.maz[k]||{};state.cfg.maz[k]={hours:c.maz??old.hours??0,tests:c.G||0,sec:c.H||old.sec||60}});
  const oldSchool=state.school.slice();state.school=seed.school.slice();
  // فعالیت‌ها
  const g=new Map();
  const DEF_FROM=cellDate('1405/07/01'),DEF_UNTIL=cellDate('1406/03/31');
  seed.plan.forEach(r=>{const [title,cat,day,start,end,desc,date,f0,u0]=r,iso=date?cellDate(date):null;let fr=(f0&&cellDate(f0))||DEF_FROM,un=(u0&&cellDate(u0))||DEF_UNTIL;if(eff&&fr<eff)fr=eff;const key=title+'|'+cat+'|'+(iso||'')+'|'+fr+'|'+un;let a=g.get(key);
    if(!a){a={id:'v6-'+stamp+'-'+g.size,title,cat,desc:desc||'',repeat:iso?'once':'weekly',slots:[],...(nk(cat)==='شامواستراحت'?{hide:true}:{})};if(iso){a.date=iso;a.start=start;a.end=end}else{a.from=fr;a.until=un}g.set(key,a)}
    if(!iso)a.slots.push({day:+day,start,end})});
  const mk=[...g.values()];
  if(reset){[...state.activities,...state.archive].forEach(a=>{state.tomb[a.id]=1});state.activities=mk;state.archive=[];delete state.cfg.planV6;state.subs=CORE_SUBS.slice();state.subColors={};state.cfg.subsV8=true}
  else{const arch=[];state.activities.forEach(a=>{arch.push({id:a.id,until0:a.until||null});a.until=shift(eff,-1);state.archive.push(a)});state.activities=mk;state.cfg.planV6={eff,arch,targets,school:oldSchool}}
  state.cfg.tplApplied=true;state.cfg.tplInfo={at:todayISO(),eff,reset,acts:mk.length,cats:cats.length};
  save();return state.cfg.tplInfo;
}
function resetLogs(){
  state.progress={};state.logs=[];state.notes={};state.carried={};state.testCounts={};state.startDate=todayISO();
  save();
}
function tplCardHtml(){return `<h3>تمپلیت اصلی و بازنشانی</h3><p class="muted" style="margin-top:0">اگر هنوز بلوک‌هایی مثل «مرور» می‌بینی، برنامهٔ قدیمی هنوز فعال یا مربوط به روزهای گذشته است؛ «بازگشت به تنظیمات اولیه» همه‌جا (حتی گذشته) برنامهٔ تمپلیت را می‌گذارد. تعداد تست، ثانیه هر تست، ساعت ماز، ساعت‌های تخصیص‌یافته (ستون «هدف هفتگی محاسباتی»)، کلاس‌های مدرسه و برنامهٔ هفتگی از فایل تمپلیت می‌آیند. همین فایل را بگیر، ویرایش کن و دوباره بارگذاری کن.</p>
<div class="actions"><a class="btn" id="tplDl" href="konkur-SaboohaTemplate.xlsx" download>دریافت تمپلیت اصلی (اکسل)</a><label class="btn primary" style="cursor:pointer">بارگذاری برنامه از تمپلیت<input type="file" id="tplFile" accept=".xlsx" hidden></label></div>
<label class="field">شروع اجرای برنامهٔ تمپلیت<select id="tplStart"><option value="tomorrow">از فردا (سوابق امروز حفظ می‌شود)</option><option value="week">از ابتدای هفتهٔ جاری (ماتریس این هفته هم یکدست می‌شود)</option><option value="today">از امروز</option></select></label>
<div class="actions"><button class="btn primary" id="tplApply" type="button">اعمال برنامهٔ تمپلیت داخلی</button></div>
<div class="actions"><button class="btn danger" id="tplReset" type="button">بازگشت به تنظیمات اولیه (تمپلیت)</button><button class="btn danger" id="logReset" type="button">ریست ساعات ثبت‌شده</button><button class="btn" id="tplRevert" type="button">بازگردانی برنامهٔ قبل از تمپلیت</button></div>
<div class="muted" id="tplStat" style="line-height:1.9"></div>`}
function renderTplStat(){const e=$('tplStat');if(!e)return;const i=state.cfg.tplInfo;e.textContent=i?`آخرین اعمال: ${jalali(i.at)} · ${fa(i.acts)} فعالیت، ${fa(i.cats)} دسته · ${i.reset?'بازنشانی کامل':'اجرا از '+jalali(i.eff)}`:'تمپلیت هنوز اعمال نشده است.'}
/* ---------- پروفایل‌ها ---------- */
const PK='konkur-profiles';
function profs(){try{const p=JSON.parse(localStorage.getItem(PK)||'null');if(p&&p.list&&p.list.length)return p}catch(_){}return{active:'main',list:[{id:'main',name:'پروفایل اصلی'}]}}
function setProfs(p){localStorage.setItem(PK,JSON.stringify(p))}
function saveProfileSlot(id){localStorage.setItem('konkur-pd-'+id,JSON.stringify(state));localStorage.setItem('konkur-pc-'+id,JSON.stringify({c:localStorage.getItem(CK),m:localStorage.getItem(MK)}))}
function loadProfileSlot(id,fresh){
  let st=null;try{st=JSON.parse(localStorage.getItem('konkur-pd-'+id)||'null')}catch(_){}
  if(fresh||!st){st=defaults();state=st;ensure();applyTemplate(TPL_SEED,{reset:true});state.startDate=todayISO();st=state}
  else{state=typeof normalize==='function'?normalize(st):st;ensure()}
  const pc=(()=>{try{return JSON.parse(localStorage.getItem('konkur-pc-'+id)||'null')}catch(_){return null}})()||{};
  if(pc.c)localStorage.setItem(CK,pc.c);else localStorage.removeItem(CK);if(pc.m)localStorage.setItem(MK,pc.m);else localStorage.removeItem(MK);
  sess=cfgC().session||null;clearInterval(poll);if(sess)startPoll();
  _store();renderAll();renderProfiles();lockIfNeeded();
}
function switchProfile(id,fresh){const p=profs();saveProfileSlot(p.active);p.active=id;setProfs(p);loadProfileSlot(id,fresh)}
function renderProfiles(){
  const p=profs(),el=$('profSel');if(!el)return;
  el.innerHTML=p.list.map(x=>`<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('');el.value=p.active;
  if($('lockSw'))$('lockSw').checked=!!cfgC().lockOn;$('profNote').textContent='پروفایل فعال: '+(p.list.find(x=>x.id===p.active)?.name||'')+(sess?' · وارد حساب ابری شده':' · حساب ابری متصل نیست');
}
function profCardHtml(){return `<h3>پروفایل و حساب</h3><p class="muted" style="margin-top:0">هر پروفایل داده‌ها و حساب ابری جدا دارد. پروفایل جدید از تمپلیت اصلی شروع می‌شود.</p>
<label class="field">پروفایل<select id="profSel"></select></label>
<div class="actions"><button class="btn primary" id="profNew" type="button">پروفایل جدید</button><button class="btn" id="profRename" type="button">تغییر نام</button><button class="btn danger" id="profDel" type="button">حذف پروفایل</button></div>
<label class="field" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="lockSw" style="width:auto"> رمز ورود به برنامه (برای پروفایل فعلی)</label>
<p class="muted" style="margin-top:0">اگر فعال باشد، هر بار که برنامه باز می‌شود رمز پرسیده و در Supabase اعتبارسنجی می‌شود؛ با ورود موفق، همگام‌سازی خودکار برقرار می‌شود. رمز فقط در Supabase ذخیره می‌شود و برای ورود اینترنت لازم است.</p>
<label class="field">رمز جدید حساب ابری<input id="pwNew" type="password" autocomplete="new-password" dir="ltr" placeholder="حداقل ۶ نویسه"></label>
<div class="actions"><button class="btn" id="pwChange" type="button">تغییر رمز</button></div><p class="muted" id="profNote"></p>`}
async function changePassword(){
  const c=cfgC(),pw=$('pwNew').value;if(!sess)return toast('ابتدا وارد حساب ابری شو',true);if(pw.length<6)return toast('رمز حداقل ۶ نویسه باشد',true);
  try{if(sess.expires_at&&sess.expires_at*1000<Date.now()+60000)await refresh();
    const r=await fetch(c.url+'/auth/v1/user',{method:'PUT',headers:{apikey:c.key,Authorization:'Bearer '+sess.access_token,'Content-Type':'application/json'},body:JSON.stringify({password:pw})});
    const j=await r.json().catch(()=>({}));if(!r.ok)throw Error(j.msg||j.message||j.error_description||'HTTP '+r.status);$('pwNew').value='';toast('رمز تغییر کرد');cst('رمز تغییر کرد')}
  catch(e){toast('تغییر رمز ناموفق: '+e.message,true)}
}


/* ---------- دسته‌های فرعی و تنظیم فعالیت‌ها ---------- */
const RULES={'پیش‌خوانی':'روز قبل از زنگ؛ تخصصی ۲۵٪ زمان زنگ‌ها، سایر ۱۵٪ (رُند ۳۰)','حل تمرین':'همان روز درس؛ تخصصی ۱۰۰٪ زمان زنگ‌ها، سایر ۵۰٪ (رُند ۳۰)','تست':'۲ تا ۳ روز بعد از حل تمرین؛ تعداد تست × ثانیه × ۱٫۲ (رُند ۳۰)'};
function subCardHtml(){return `<h3>فعالیت فرعی جدید</h3><p class="muted" style="margin-top:0">دسته‌های فرعی (پیش‌خوانی، حل تمرین، تست و موارد جدید) در فرم فعالیت، ترند و همهٔ بخش‌های وابسته به‌صورت پویا می‌آیند.</p>
<div class="formgrid"><label class="field">نام دستهٔ فرعی<input id="subName" placeholder="مثلاً ویدیو ماز"></label><label class="field">رنگ در نمودار<input id="subColor" type="color" value="#8e44ad" style="padding:2px"></label></div>
<div class="actions"><button class="btn primary" id="subAdd" type="button">افزودن</button></div><div id="subList"></div>`}
function schedCardHtml(){return `<h3>تنظیم فعالیت‌ها</h3><p class="muted" style="margin-top:0">زمان‌بندی فعالیت‌ها به تفکیک دستهٔ فرعی: ویرایش، حذف یا افزودن بازهٔ جدید.</p><div id="schedBody"></div>`}
function subCount(sub){return state.activities.filter(a=>subKey(typeOf(a))===sub||typeOf(a)===sub).length}
function renderSubList(){
  const e=$('subList');if(!e)return;
  const others=state.activities.filter(a=>catOf(a.cat)?.kind!=='fixed'&&subKey(typeOf(a))==='سایر');
  e.innerHTML=state.subs.map(sb=>{const core=CORE_SUBS.some(c=>nk(c)===nk(sb));return `<div class="arow"><div><i class="swatch" style="background:${typeColor(sb)}"></i><b>${esc(sb)}</b> <span class="muted">${fa(subCount(sb))} فعالیت${core?' · پایه':''}</span></div><div class="atools">${core?'':`<button class="btn sm" data-subren="${esc(sb)}" type="button">تغییر نام</button><button class="btn sm danger" data-subdel="${esc(sb)}" type="button">حذف</button>`}</div></div>`}).join('')+`<div class="arow"><div><i class="swatch" style="background:#8896ab"></i><b>سایر</b> <span class="muted">خودکار · ${fa(others.length)} فعالیت: ${esc([...new Set(others.map(a=>a.title))].join('، ')||'—')}</span></div></div>`;
}
function renderSched(){
  const e=$('schedBody');if(!e)return;const open=new Set([...e.querySelectorAll('details[open]')].map(d=>d.dataset.sub));
  const groups=[...state.subs,'سایر'].map(sb=>({sb,acts:state.activities.filter(a=>catOf(a.cat)?.kind!=='fixed'&&subKey(typeOf(a))===sb)}));
  e.innerHTML=groups.filter(g=>g.sb!=='سایر'||g.acts.length).map(g=>{const mins=g.acts.filter(a=>a.repeat==='weekly'||!a.repeat).reduce((t,a)=>t+actMins(a),0);
    return `<details data-sub="${esc(g.sb)}" ${open.has(g.sb)?'open':''}><summary><i class="swatch" style="background:${typeColor(g.sb)}"></i><b>${esc(g.sb)}</b> <span class="muted">${fa(g.acts.length)} فعالیت · ${hr(mins)} ساعت در هفته</span></summary>${RULES[g.sb]?`<div class="muted" style="margin:4px 0">${RULES[g.sb]}</div>`:''}
    <div class="catacts">${g.acts.map(a=>`<div class="arow"><div><b>${esc(a.title)}</b><div class="muted">${esc(schedText(a))}</div></div><div class="atools"><button class="btn sm" data-aedit="${esc(a.id)}" type="button">Edit</button><button class="btn sm danger" data-arem="${esc(a.id)}" type="button">Remove</button></div></div>`).join('')||'<div class="muted">فعالیتی نیست.</div>'}</div>
    ${g.sb==='سایر'?'':`<div class="actions"><button class="btn sm" data-anewsub="${esc(g.sb)}" type="button">＋ زمان‌بندی جدید برای ${esc(g.sb)}</button></div>`}</details>`}).join('');
}

/* ---------- جست‌وجو و خروجی یادداشت‌ها ---------- */
const NOTE_DAY='__daynote',NOTE_ALL='__allnotes',KD='یادداشت روزانه',KB='یادداشت بلوک';
function noteRows(){
  const rows=[];
  for(const d in state.notes){const t=state.notes[d];if(t&&String(t).trim())rows.push({date:d,kind:KD,cat:'',title:'',start:'',progress:'',mins:'',text:String(t)})}
  state.logs.forEach(l=>{if(l.note)rows.push({date:l.date,kind:KB,cat:l.cat||'',title:l.title||'',start:l.start||'',progress:l.progress||0,mins:l.minutes||0,text:l.note})});
  return rows.sort((a,b)=>(b.date+(b.start||'')).localeCompare(a.date+(a.start||'')));
}
function filterNoteRows(all){
  let r=noteRows();if(all)return r;
  const ft=$('filterFrom').value,tt=$('filterTo').value,from=ft?parseJalali(ft):'',to=tt?parseJalali(tt):'',cat=$('filterCat').value,q=normalizeSearch($('filterText').value);
  r=r.filter(x=>(!from||x.date>=from)&&(!to||x.date<=to)&&(!q||normalizeSearch([x.text,x.title,x.cat,x.kind].join(' ')).includes(q)));
  if(cat===NOTE_DAY)r=r.filter(x=>x.kind===KD);else if(cat&&cat!==NOTE_ALL)r=r.filter(x=>x.cat===cat&&x.kind!==KD);
  return r;
}
const noteRowHtml=x=>`<div class="task"><div class="time">${jshort(x.date)}</div><div><strong>${x.kind===KD?'📝 '+KD:'📝 '+esc(x.title)}</strong><div class="meta" style="white-space:pre-wrap">${x.cat?esc(x.cat)+' · ':''}${esc(x.text)}</div></div><button class="btn sm" data-gotoday="${x.date}" type="button">رفتن به روز</button></div>`;
const _fill=fillFilterCats;
window.fillFilterCats=function(){const fc=$('filterCat'),v=fc.value;_fill();fc.options[0].insertAdjacentHTML('afterend','<option value="'+NOTE_DAY+'">📝 یادداشت روزانه</option><option value="'+NOTE_ALL+'">📝 همهٔ یادداشت‌ها (روزانه + بلوک)</option>');fc.value=v};
const _renderLogs=renderLogs;
window.renderLogs=function(){
  const fc=$('filterCat');if(fc&&fc.options.length&&![...fc.options].some(o=>o.value===NOTE_DAY)){window.fillFilterCats()}
  const cat=fc.value;
  if(cat===NOTE_DAY||cat===NOTE_ALL){
    const r=filterNoteRows(),nd=r.filter(x=>x.kind===KD).length;
    $('reportCount').textContent=`${fa(r.length)} یادداشت (روزانه ${fa(nd)}، بلوک ${fa(r.length-nd)})`;
    $('logsList').innerHTML=r.length?r.slice(0,400).map(noteRowHtml).join(''):'<div class="empty">یادداشتی با این فیلترها پیدا نشد.</div>';return;
  }
  _renderLogs();
  const q=normalizeSearch($('filterText').value);
  if(q&&!cat){const dn=filterNoteRows().filter(x=>x.kind===KD);if(dn.length)$('logsList').insertAdjacentHTML('beforeend','<div class="muted" style="margin:8px 0 2px"><b>یادداشت‌های روزانهٔ منطبق ('+fa(dn.length)+')</b></div>'+dn.map(noteRowHtml).join(''))}
};
function exportNotes(rows,name){
  const aoa=[['تاریخ شمسی','نوع','درس','عنوان بلوک','ساعت شروع','درصد پیشرفت','دقیقه','متن یادداشت'],...rows.map(x=>[jalali(x.date),x.kind,x.cat,x.title,x.start,x.progress,x.mins,x.text])];
  if(!rows.length)return toast('یادداشتی برای خروجی نیست',true);
  if(typeof XLSX!=='undefined'){const wb=XLSX.utils.book_new(),ws=XLSX.utils.aoa_to_sheet(aoa);ws['!cols']=[12,14,14,26,10,10,8,80].map(w=>({wch:w}));XLSX.utils.book_append_sheet(wb,ws,'یادداشت‌ها');wb.Workbook={Views:[{RTL:true}]};XLSX.writeFile(wb,name+'.xlsx')}
  else{const q=s=>'"'+String(s??'').replace(/"/g,'""')+'"';dl(name+'.csv','\ufeff'+aoa.map(r=>r.map(q).join(',')).join('\n'),'text/csv')}
}
/* پاک‌سازی بقایای برنامه‌ریز قدیمی (برای جلوگیری از بازگشت «مرور» از ابر) */
const LEGACY_V6=/^v6-(b\d+|t-.*|dinner)$/;
function cleanLegacy(){
  if(!state.cfg||!state.cfg.tplApplied)return false;
  const before=state.activities.length;
  state.activities=state.activities.filter(a=>{if(LEGACY_V6.test(String(a.id))){state.tomb[a.id]=1;return false}return true});
  state.archive=state.archive.filter(a=>!LEGACY_V6.test(String(a.id)));
  return state.activities.length!==before;
}


function mergeSettings(){
  const set=$('settings'),act=$('newActCard'),sub=$('subCard'),sch=$('schedCard'),ed=$('settingsActivities')?.closest('.card'),ct=$('catEditor')?.closest('.card');
  if(!set||!act||!sub||!sch||!ed||!ct||$('actMerged'))return;
  const M=document.createElement('div');M.className='card';M.id='actMerged';
  M.innerHTML='<h3>فعالیت‌ها و دسته‌ها</h3><p class="muted" style="margin-top:0">ایجاد، ویرایش و زمان‌بندی فعالیت‌ها، دسته‌های فرعی و دروس در یک‌جا. برای ویرایش در فهرست روی Edit بزن.</p>';
  const sec=(title,els,open)=>{const d=document.createElement('details');d.className='mgsec';if(open)d.open=true;const sm=document.createElement('summary');sm.textContent=title;d.appendChild(sm);els.forEach(e=>d.appendChild(e));M.appendChild(d)};
  const body=(card,skip)=>[...card.children].filter(c=>!c.classList.contains('bxbtn')&&!skip(c));
  act.classList.remove('card','bx','collapsed');act.querySelector(':scope>.bxbtn')?.remove();
  const head=set.querySelector('.sectionhead');head.after(M);
  sec('فعالیت جدید / ویرایش',[act],true);
  sec('فهرست و زمان‌بندی فعالیت‌ها',body(sch,c=>c.tagName==='H3'||c.tagName==='P'),true);
  sec('دسته‌های فرعی',body(sub,c=>c.tagName==='H3'||c.tagName==='P'),false);
  sec('دروس و دسته‌های اصلی',body(ct,c=>c.tagName==='H3'),false);
  sec('ویرایش پیشرفته بازه‌ها (ساعت‌های متفاوت در روزهای مختلف)',body(ed,c=>c.classList.contains('row')),false);
  [sch,sub,ed,ct].forEach(c=>c.remove());
}
const DATE_IDS=/^(newDate|examDate|filterFrom|filterTo|naFrom|naUntil)$/;
const isDateInput=el=>el&&el.tagName==='INPUT'&&(DATE_IDS.test(el.id)||/[0-9۰-۹]{4}\/[0-9۰-۹]{2}\/[0-9۰-۹]{2}/.test(el.placeholder||''));
function bindDates(){
  document.querySelectorAll('input').forEach(el=>{if(isDateInput(el)){el.setAttribute('inputmode','numeric');el.maxLength=10;el.setAttribute('autocomplete','off')}});
  document.addEventListener('input',e=>{const el=e.target;if(!isDateInput(el))return;
    const dg=toEn(el.value).replace(/\D/g,'').slice(0,8);let o=dg.slice(0,4);if(dg.length>4)o+='/'+dg.slice(4,6);if(dg.length>6)o+='/'+dg.slice(6,8);
    if((dg.length===4||dg.length===6)&&e.inputType&&e.inputType.startsWith('insert'))o+='/';if(el.value!==o)el.value=o});
}

/* ---------- قفل ورود با رمز (اعتبارسنجی در Supabase) ---------- */
async function authPassword(email,password){
  const c=cfgC();if(!c.url||!c.key)throw Error('ابتدا آدرس و کلید Supabase را ذخیره کن');
  if(!navigator.onLine)throw Error('برای تأیید رمز اتصال اینترنت لازم است');
  const r=await fetch(c.url+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:c.key,'Content-Type':'application/json'},body:JSON.stringify({email,password})});
  const j=await r.json().catch(()=>({}));if(!r.ok||!j.access_token)throw Error(r.status===400?'ایمیل یا رمز اشتباه است':(j.msg||j.error_description||j.message||'ورود ناموفق'));return j;
}
async function signupPassword(email,password){
  const c=cfgC();if(!c.url||!c.key)throw Error('ابتدا آدرس و کلید Supabase را ذخیره کن');
  const r=await fetch(c.url+'/auth/v1/signup',{method:'POST',headers:{apikey:c.key,'Content-Type':'application/json'},body:JSON.stringify({email,password})});
  const j=await r.json().catch(()=>({}));if(!r.ok)throw Error(j.msg||j.message||j.error_description||'ساخت حساب ناموفق');
  if(!j.access_token)throw Error('حساب ساخته شد؛ ایمیل را تأیید کن و دوباره وارد شو');return j;
}
let LOCK_MODE='unlock';
function lockOverlay(){
  let o=$('lockOv');if(o)return o;
  o=document.createElement('div');o.id='lockOv';o.hidden=true;
  o.innerHTML='<div class="lockbox"><h3 id="lkTitle" style="margin:0 0 6px"></h3><p class="muted" id="lkMsg" style="margin-top:0"></p><label class="field" id="lkMailW">ایمیل<input id="lkMail" type="email" dir="ltr" autocomplete="username"></label><label class="field">رمز<input id="lkPass" type="password" dir="ltr" autocomplete="current-password"></label><div class="actions"><button class="btn primary" id="lkOk" type="button">ورود</button><button class="btn" id="lkSignup" type="button" hidden>ساخت حساب</button><button class="btn ghost" id="lkCancel" type="button">انصراف</button></div><div id="lkErr" style="color:#c93f45;font-size:11px;min-height:16px"></div></div>';
  document.body.appendChild(o);
  const go=async()=>{
    const email=$('lkMail').value.trim(),pw=$('lkPass').value,err=m=>{$('lkErr').textContent=m};err('');
    if(!email||!pw)return err('ایمیل و رمز را وارد کن');
    $('lkOk').disabled=true;
    try{
      const sign=LOCK_MODE==='enable'&&$('lkOk').dataset.signup==='1';
      const j=sign?await signupPassword(email,pw):await authPassword(email,pw);
      if(LOCK_MODE==='disable'){setC({lockOn:false});hideLock();renderProfiles();toast('رمز ورود غیرفعال شد');return}
      sess=j;setC({session:j,...(LOCK_MODE==='enable'?{lockOn:true,lockEmail:email}:{})});
      hideLock();renderProfiles();cst('ورود موفق؛ همگام‌سازی…');if(LOCK_MODE==='enable')toast('رمز ورود فعال شد');
      await pull(true);startPoll();
    }catch(e){err(e.message);if(LOCK_MODE==='enable'&&/اشتباه/.test(e.message)){$('lkSignup').hidden=false}}
    finally{$('lkOk').disabled=false;$('lkPass').value=''}
  };
  $('lkOk').addEventListener('click',()=>{$('lkOk').dataset.signup='0';go()});
  $('lkSignup').addEventListener('click',()=>{$('lkOk').dataset.signup='1';go()});
  $('lkPass').addEventListener('keydown',e=>{if(e.key==='Enter'){$('lkOk').dataset.signup='0';go()}});
  $('lkCancel').addEventListener('click',()=>{hideLock();renderProfiles()});
  return o;
}
function showLock(mode){
  LOCK_MODE=mode;const o=lockOverlay(),c=cfgC();
  const t={unlock:['ورود به برنامه','رمز حساب این پروفایل را وارد کن؛ پس از تأیید Supabase همگام‌سازی خودکار انجام می‌شود.'],enable:['فعال‌سازی رمز ورود','با ایمیل و رمز حساب Supabase تأیید کن. رمز فقط در Supabase (به‌صورت هش‌شده) ذخیره می‌شود، نه روی این دستگاه.'],disable:['غیرفعال‌سازی رمز ورود','برای غیرفعال کردن، رمز را دوباره وارد کن.']}[mode];
  $('lkTitle').textContent=t[0];$('lkMsg').textContent=t[1];
  $('lkMail').value=c.lockEmail||(mode==='enable'?($('cMail')?.value||''):'')||'';$('lkMail').readOnly=mode!=='enable';
  $('lkPass').value='';$('lkErr').textContent='';$('lkSignup').hidden=true;
  $('lkCancel').hidden=mode==='unlock';
  o.classList.toggle('hard',mode==='unlock');o.hidden=false;setTimeout(()=>{(mode==='enable'?$('lkMail'):$('lkPass')).focus()},60);
}
function hideLock(){const o=$('lockOv');if(o)o.hidden=true}
function lockIfNeeded(){const c=cfgC();if(c.lockOn&&c.url&&c.key){sess=null;clearInterval(poll);showLock('unlock');return true}return false}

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
  const subc=mk('subCard',subCardHtml()),schc=mk('schedCard',schedCardHtml());act.after(subc);subc.after(schc);bk.querySelector('h3').textContent='پشتیبان‌گیری';
  head.querySelector('h2').textContent='تنظیمات فعالیت‌ها';
  $('naSave').insertAdjacentHTML('afterend','<button class="btn ghost hidden" id="naCancel" type="button">انصراف از ویرایش</button>');
  set.querySelectorAll(':scope>.card').forEach(c=>{if(c.querySelector(':scope>.bxbtn'))return;c.classList.add('bx');const b=document.createElement('button');b.type='button';b.className='btn ghost sm bxbtn';b.textContent='−';b.setAttribute('aria-expanded','true');c.prepend(b)});
  $('clearFilters').insertAdjacentHTML('afterend','<button class="btn" id="noteXlsx" type="button">خروجی اکسل (فیلتر فعلی)</button><button class="btn" id="noteXlsxAll" type="button">خروجی همهٔ یادداشت‌ها (اکسل)</button>');
  window.fillFilterCats();
  // روند هفتگی جدید در گزارش
  const tcard=$('trendChart').closest('.card');tcard.id='trendCard';tcard.innerHTML=trendHtml();
  const mzc=mk('mazImpCard',mazCardHtml());$('cfgCard').after(mzc);const pcard=mk('tplCard',tplCardHtml());mzc.after(pcard);const prc=mk('profCard',profCardHtml());$('cloudCard').after(prc);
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
function initBoxes(){
  document.querySelectorAll('main .page').forEach(pg=>{
    const cards=[...pg.children].filter(c=>c.classList&&c.classList.contains('card'));if(!cards.length)return;
    cards.forEach(c=>{if(c.querySelector(':scope>.bxbtn'))return;c.classList.add('bx');const b=document.createElement('button');b.type='button';b.className='btn ghost sm bxbtn';b.textContent='−';b.setAttribute('aria-expanded','true');b.setAttribute('aria-label','جمع کردن یا باز کردن');c.prepend(b)});
    if(cards.length>1&&!pg.querySelector(':scope>.bxbar')){const bar=document.createElement('div');bar.className='bxbar';bar.innerHTML='<span class="muted">جعبه‌ها</span><button type="button" class="btn ghost sm" data-bxall="open" aria-label="باز کردن همهٔ جعبه‌ها">++</button><button type="button" class="btn ghost sm" data-bxall="close" aria-label="جمع کردن همهٔ جعبه‌ها">−−</button>';const hd=pg.querySelector(':scope>.sectionhead');if(hd)hd.after(bar);else pg.prepend(bar)}
  });
}
function bindV3(){
  const on=(id,ev,fn)=>$(id).addEventListener(ev,fn);
  bindTrend();
  on('noteXlsx','click',()=>exportNotes(filterNoteRows(),'notes-filtered-'+todayISO()));
  on('noteXlsxAll','click',()=>exportNotes(filterNoteRows(true),'notes-all-'+todayISO()));
  $('logsList').addEventListener('click',e=>{const g=e.target.closest('[data-gotoday]');if(g){selectedDate=g.dataset.gotoday;showPage('today');renderToday()}});
  document.addEventListener('click',e=>{const b=e.target.closest('[data-tw]');if(!b)return;const v=+b.dataset.tw;selectedDate=v===0?todayISO():shift(selectedDate,7*v);renderToday()});
  on('subAdd','click',()=>{const n=$('subName').value.trim();if(!n)return toast('نام دستهٔ فرعی را وارد کن',true);if(state.subs.some(x=>nk(x)===nk(n)))return toast('این دستهٔ فرعی وجود دارد',true);state.subs.push(n);state.subColors[n]=$('subColor').value;$('subName').value='';save();toast('دستهٔ فرعی افزوده شد')});
  $('subList').addEventListener('click',e=>{
    const rn=e.target.closest('[data-subren]');if(rn){const o=rn.dataset.subren,n=(prompt('نام جدید:',o)||'').trim();if(!n||n===o)return;if(state.subs.some(x=>nk(x)===nk(n)))return toast('این نام وجود دارد',true);
      state.subs=state.subs.map(x=>x===o?n:x);if(state.subColors[o]){state.subColors[n]=state.subColors[o];delete state.subColors[o]}[...state.activities,...state.archive].forEach(a=>{if(a.sub===o)a.sub=n});TS.series=(TS.series||[]).map(x=>x===o?n:x);save();return}
    const dl=e.target.closest('[data-subdel]');if(dl){const o=dl.dataset.subdel;if(subCount(o))return toast('این دسته فعالیت دارد؛ ابتدا فعالیت‌ها را جابه‌جا یا حذف کن',true);if(confirm('دستهٔ فرعی «'+o+'» حذف شود؟')){state.subs=state.subs.filter(x=>x!==o);delete state.subColors[o];save()}}});
  $('schedBody').addEventListener('click',e=>{
    const ae=e.target.closest('[data-aedit]');if(ae)return loadEdit(ae.dataset.aedit);
    const ar=e.target.closest('[data-arem]');if(ar){const a=state.activities.find(x=>x.id===ar.dataset.arem);if(a&&confirm('فعالیت «'+a.title+'» حذف شود؟ (ثبت‌های گذشته می‌مانند)')){state.activities=state.activities.filter(x=>x.id!==a.id);state.tomb[a.id]=1;save();toast('حذف شد')}return}
    const an=e.target.closest('[data-anewsub]');if(an)openForm({sub:an.dataset.anewsub})});
  on('tplFile','change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(typeof XLSX==='undefined')return toast('کتابخانهٔ اکسل در دسترس نیست',true);
    try{const seed=parseTemplateWb(XLSX.read(await f.arrayBuffer(),{type:'array'}));if(!confirm(`برنامه از فردا طبق این فایل اجرا شود؟ (${seed.plan.length} بازه، ${seed.courses.length} دسته). سوابق حفظ می‌شود و قابل بازگردانی است.`))return;applyTemplate(seed,{start:$('tplStart').value});toast('برنامه از تمپلیت اعمال شد'+(seed.errs.length?' · ردیف ناقص: '+seed.errs.length:''))}catch(err){toast('خواندن تمپلیت ناموفق: '+err.message,true)}});
  on('tplApply','click',()=>{const st=$('tplStart').value;if(!confirm('برنامهٔ تمپلیت اعمال شود؟'+(st==='tomorrow'?'':' ثبت‌های بلوک‌های تغییرکردهٔ همین بازه در گزارش‌های بلوکی دیده نمی‌شود.')+' با «بازگردانی» برنامهٔ قبل برمی‌گردد.'))return;applyTemplate(TPL_SEED,{start:st});toast('تمپلیت اعمال شد')});
  on('tplReset','click',()=>{if(confirm('همهٔ دسته‌ها، فعالیت‌ها، کلاس‌ها و اهداف به تنظیمات اولیهٔ تمپلیت برگردد؟ گزارش‌ها و یادداشت‌ها می‌مانند.')){applyTemplate(TPL_SEED,{reset:true});toast('تنظیمات اولیه اعمال شد')}});
  on('logReset','click',()=>{if(confirm('همهٔ ساعات و درصدهای ثبت‌شده، یادداشت‌ها و تعداد تست‌ها پاک شود تا اجرا از همین لحظه شروع شود؟ این کار قابل بازگشت نیست.')){resetLogs();toast('ساعات ثبت‌شده پاک شد')}});
  on('tplRevert','click',()=>{if(!state.cfg.planV6)return toast('برنامهٔ قبلی برای بازگردانی نیست');if(confirm('به برنامهٔ قبل از تمپلیت بازگردد؟'))revertPlan()});
  on('profSel','change',()=>{const id=$('profSel').value;if(id!==profs().active)switchProfile(id)});
  on('profNew','click',()=>{const n=(prompt('نام پروفایل جدید:')||'').trim();if(!n)return;const p=profs();const id='p'+Date.now().toString(36);p.list.push({id,name:n});setProfs(p);switchProfile(id,true);toast('پروفایل جدید از تمپلیت ساخته شد')});
  on('profRename','click',()=>{const p=profs(),cur=p.list.find(x=>x.id===p.active),n=(prompt('نام جدید:',cur.name)||'').trim();if(n){cur.name=n;setProfs(p);renderProfiles()}});
  on('profDel','click',()=>{const p=profs();if(p.list.length<2)return toast('حداقل یک پروفایل لازم است',true);const cur=p.list.find(x=>x.id===p.active);if(!confirm('پروفایل «'+cur.name+'» و داده‌های محلی آن حذف شود؟'))return;
    localStorage.removeItem('konkur-pd-'+cur.id);localStorage.removeItem('konkur-pc-'+cur.id);p.list=p.list.filter(x=>x.id!==cur.id);setProfs(p);switchProfile(p.list[0].id)});
  on('pwChange','click',changePassword);
  on('lockSw','change',()=>{const c=cfgC();if($('lockSw').checked){if(!c.url||!c.key){$('lockSw').checked=false;return toast('ابتدا آدرس و کلید Supabase را در کارت همگام‌سازی ذخیره کن',true)}showLock('enable')}else{if(!c.lockOn)return;showLock('disable')}});
  on('mzTpl','click',mazTemplate);on('mzFile','change',e=>{const f=e.target.files[0];if(f)mazImport(f);e.target.value=''});
  on('mzSeed','click',()=>applyMaz(MAZ_SEED));
  on('mzClear','click',()=>{if(confirm('برنامهٔ ماز (سرفصل‌ها و واحدهای روزانه) پاک شود؟')){state.mazPlan={};state.mazSyl={};save();toast('پاک شد')}});
  on('mzCarry','change',()=>{state.cfg.mazCarry=$('mzCarry').checked;save()});
  document.addEventListener('click',e=>{
    const w=e.target.closest('[data-wk]');if(w){const v=+w.dataset.wk;WOFF=v===0?0:WOFF+v;renderAll();return}
    const ms=e.target.closest('[data-ms]');if(ms){MSEL=ms.dataset.ms;renderMatrix();return}
    const ba=e.target.closest('[data-bxall]');if(ba){const open=ba.dataset.bxall==='open';ba.closest('.page').querySelectorAll(':scope>.bx').forEach(c=>{c.classList.toggle('collapsed',!open);c.querySelector(':scope>.bxbtn').textContent=open?'−':'+'});return}
    const bx=e.target.closest('.bxbtn');if(bx){const c=bx.closest('.bx'),col=c.classList.toggle('collapsed');bx.textContent=col?'+':'−';bx.setAttribute('aria-expanded',String(!col))}
  });
  on('catExp','click',()=>{state.categories.forEach(c=>OPENC.add(c.name));catsTree()});on('catCol','click',()=>{OPENC.clear();catsTree()});
  on('naCancel','click',()=>{endEdit();$('naTitle').value='';toast('ویرایش لغو شد')});
  on('mxFull','click',()=>{const c=$('matrixCard'),f=c.classList.toggle('mxfull');$('mxFull').textContent=f?'✕ خروج از تمام‌صفحه':'⛶ تمام‌صفحه'});
  document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if($('matrixCard').classList.contains('mxfull'))$('mxFull').click();if($('trendCard')?.classList.contains('mxfull'))$('trFull').click()});
  $('categories').addEventListener('click',e=>{
    const g=e.target.closest('[data-ctog]');if(g){const n=g.dataset.ctog;OPENC.has(n)?OPENC.delete(n):OPENC.add(n);catsTree();return}
    const cn=e.target.closest('[data-cnew]');if(cn){openForm({cat:cn.dataset.cnew});return}
    const an=e.target.closest('[data-anew]');if(an){const a=state.activities.find(x=>x.id===an.dataset.anew);if(a)openForm({cat:a.cat,sub:typeOf(a)});return}
    const ae=e.target.closest('[data-aedit]');if(ae){loadEdit(ae.dataset.aedit);return}
    const ar=e.target.closest('[data-arem]');if(ar){const a=state.activities.find(x=>x.id===ar.dataset.arem);if(a&&confirm('فعالیت «'+a.title+'» حذف شود؟ (ثبت‌های گذشته می‌مانند)')){state.activities=state.activities.filter(x=>x.id!==a.id);state.tomb[a.id]=1;save();toast('حذف شد')}}
  });
}

/* ---------- شاخص دقت برنامه‌ریزی + مقایسه ماز ---------- */
function classCounts(){
  const m={};(state.school||[]).forEach(line=>String(line||'').split(/[،,]/).forEach(tok=>{
    tok=toEn(tok).replace(/\(.*?\)/g,'').trim();if(!tok)return;const r=tok.match(/^(.+?)\s*[×x]\s*(\d+)$/i);
    const n=r?+r[2]:1;let k=nk(r?r[1]:tok);if(k==='نگارش')k='ادبیات';m[k]=(m[k]||0)+n}));
  return m;
}
function weeklyMins(cat,f){return state.activities.filter(a=>a.cat===cat&&(a.repeat==='weekly'||!a.repeat)&&f(typeOf(a))).reduce((s,a)=>s+actMins(a),0)}
function courseNeeds(c){
  const z=classCounts()[nk(c.name)]||0,sp=!!state.cfg.special[nk(c.name)],cm=state.cfg.classMin,m=mz(c),noPre=['محیطزیست','تاریخ'].includes(nk(c.name));
  return{z,sp,E:noPre?0:mr(z*(sp?0.25:0.15)*cm),F:mr(sp?z*cm:z/2*cm),I:sp&&m.sec>0&&m.tests>0?mr(m.sec/60*m.tests*1.2):0,m};
}
function renderIndex(){
  const host=$('idxCard');if(!host)return;
  const rows=[],st=curStart();let T={z:0,np:0,ap:0,nr:0,ar:0,nt:0,at:0},short=[];
  state.categories.filter(c=>c.kind==='study').forEach(c=>{
    const n=courseNeeds(c);if(!(n.E+n.F+n.I))return;
    const ap=Math.min(n.E,weeklyMins(c.name,isP)),ar=Math.min(n.F,weeklyMins(c.name,isPr)),at=Math.min(n.I,weeklyMins(c.name,isTst));
    let done=0;rng(st,shift(st,6)).forEach(d=>instances(d).filter(x=>x.cat===c.name).forEach(x=>done+=(+state.testCounts[x.instance]||0)));
    const need=n.E+n.F+n.I,p=need?Math.round((ap+ar+at)/need*100):0;
    T.z+=n.z;T.np+=n.E;T.ap+=ap;T.nr+=n.F;T.ar+=ar;T.nt+=n.I;T.at+=at;
    if(ap<n.E)short.push(`${c.name}: پیش‌خوانی ${fa(Math.round(n.E-ap))} دقیقه کم`);if(ar<n.F)short.push(`${c.name}: حل تمرین ${fa(Math.round(n.F-ar))} دقیقه کم`);if(at<n.I)short.push(`${c.name}: تست ${fa(Math.round(n.I-at))} دقیقه کم`);
    rows.push(`<tr><td>${esc(c.icon)} ${esc(c.name)}</td><td>${fa(n.z)}</td><td>${fa(Math.round(ap))}/${fa(n.E)}</td><td>${fa(Math.round(ar))}/${fa(n.F)}</td><td>${n.I?fa(Math.round(at))+'/'+fa(n.I):'—'}</td><td>${n.m.tests?fa(done)+'/'+fa(n.m.tests):'—'}</td><td style="color:${pctCol(p)};font-weight:bold">${fa(p)}٪</td></tr>`);
  });
  const need=T.np+T.nr+T.nt,got=T.ap+T.ar+T.at,p=need?Math.round(got/need*100):0;
  host.innerHTML=`<div class="row"><h3 style="margin:0">شاخص دقت برنامه‌ریزی</h3><span class="pill">طبق شیت دروس</span></div>
  <div style="display:flex;align-items:baseline;gap:10px;margin:10px 0"><b style="font-size:34px;color:${pctCol(p)}">${fa(p)}٪</b><span class="muted">${fa(Math.round(got))} از ${fa(Math.round(need))} دقیقه لازم در برنامه هست</span></div>
  <div class="bar"><i style="width:${p}%;background:${pctCol(p)}"></i></div>
  <div style="overflow:auto;margin-top:10px"><table class="idxt"><thead><tr><th>درس</th><th>زنگ</th><th>پیش‌خوانی</th><th>حل تمرین</th><th>تست (دقیقه)</th><th>تعداد تست انجام‌شده / حداقل ماز</th><th>٪</th></tr></thead><tbody>${rows.join('')}</tbody>
  <tfoot><tr><td>جمع</td><td>${fa(T.z)}</td><td>${fa(Math.round(T.ap))}/${fa(T.np)}</td><td>${fa(Math.round(T.ar))}/${fa(T.nr)}</td><td>${fa(Math.round(T.at))}/${fa(T.nt)}</td><td>—</td><td>${fa(p)}٪</td></tr></tfoot></table></div>
  <details style="margin-top:8px"><summary class="muted">کمبودها (${fa(short.length)} مورد)</summary>${short.map(x=>`<div class="muted" style="margin:3px 0">• ${esc(x)}</div>`).join('')||'<div class="muted">کمبودی نیست 👏</div>'}</details>
  <p class="muted">منطق (برگه «دروس»): پیش‌خوانی = ۲۵٪ زمان زنگ‌ها (تخصصی) یا ۱۵٪ (سایر؛ محیط زیست و تاریخ صفر)؛ حل تمرین = ۱۰۰٪ (تخصصی) یا ۵۰٪؛ تست = تعداد تست × ثانیه × ۱٫۲؛ همه رُند به ۳۰ دقیقه. هر زنگ ${fa(state.cfg.classMin)} دقیقه. مازاد شمرده نمی‌شود.</p>`;
  // مقایسه با ماز
  const cmp=state.categories.filter(c=>c.kind==='study'&&state.cfg.maz[nk(c.name)]);let th=0,tp=0;
  $('mazCard').innerHTML=`<h3>مقایسه با کارنمای ماز (ساعت در هفته)</h3><table class="idxt"><thead><tr><th>درس</th><th>ماز</th><th>برنامه ما</th><th>اختلاف</th></tr></thead><tbody>${cmp.map(c=>{const h=state.cfg.maz[nk(c.name)].hours,p=schedMins(c.name)/60;th+=h;tp+=p;const d=p-h;return `<tr><td>${esc(c.icon)} ${esc(c.name)}</td><td>${fa(h)}</td><td>${fa(Math.round(p*10)/10)}</td><td style="color:${d<-0.05?'#c93f45':'#0f8a57'}">${fa(Math.round(d*10)/10)}</td></tr>`}).join('')}</tbody><tfoot><tr><td>جمع</td><td>${fa(th)}</td><td>${fa(Math.round(tp*10)/10)}</td><td>${fa(Math.round((tp-th)*10)/10)}</td></tr></tfoot></table><p class="muted">مقادیر ماز در تنظیمات قابل ویرایش‌اند. بیش از ۳۵ ساعت هفتگی برای پایه یازدهم لزوماً توصیه نمی‌شود؛ این جدول فقط سنجش است.</p>`;
}

/* ---------- تعداد تست و نمره امتحان ---------- */
function restyleToday(){
  const map={};instances(selectedDate).forEach(x=>map[x.instance]=x);
  document.querySelectorAll('#todayList .task:not(.fixed)').forEach(el=>{
    const ck=el.querySelector('[data-check]');if(!ck)return;const x=map[ck.dataset.check],st=el.querySelector('.taskline strong');if(!x||!st)return;
    const sub=subKey(x.type);let name=x.title;
    if(sub!=='سایر'){const re=new RegExp('^('+['پیش[\\u200c ]*خوانی','پیش[\\u200c ]*مطالعه','حل[\\u200c ]*تمرین','تست',sub.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')].join('|')+')\\s*');name=name.replace(re,'')||x.title}
    st.innerHTML='<span class="tag tagx">'+esc(sub)+'</span>'+esc(name);
  });
}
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
<h3>↗ گزارش</h3><p><b>ترند:</b> نوع نمودار: میله‌ای (پیش‌فرض)، خطی، دو بعدی (جدول: ردیف = بازه، ستون = شاخص/درس، سلول = ساعت برنامه/تحقق)، عنکبوتی و حبابی.  مبنای «تاریخ» (روز، هفته، ماه، سال) یا «فعالیت» (سطح درس و سپس ریز فعالیت مثل پیش‌خوانی و تست). روی ستون بزن یا ↓ تا Drill down شود و ↑ برای Drill up؛ هفته/دورهٔ قبل و بعد با دکمه‌های بالای نمودار. <b>تطبیق نمره:</b> درصد آزمون در برابر تحقق پیش‌خوانی، مرور، تست و… <b>جست‌وجوی یادداشت‌ها:</b> در «جست‌وجوی گزارش فعالیت‌ها» گزینهٔ «📝 یادداشت روزانه» یا «همهٔ یادداشت‌ها» را از لیست درس/دسته انتخاب کن؛ فیلتر تاریخ و متن هم کار می‌کند و «خروجی اکسل» یادداشت‌ها را می‌دهد. <b>تحلیل یادداشت‌ها:</b> موضوعات تکرارشونده. برای تحلیل دقیق‌تر خروجی CSV را بده به ابزار AI، دستور آماده را کپی کن و Insightها را برگردان.</p>
<h3>⚙ تنظیمات</h3><p><b>فعالیت فرعی جدید:</b> دسته‌های فرعی (پایه: پیش‌خوانی، حل تمرین، تست) را بساز، تغییر نام بده یا حذف کن؛ همه‌جا از جمله ترند پویا می‌آید. <b>تنظیم فعالیت‌ها:</b> زمان‌بندی فعالیت‌های هر دستهٔ فرعی.</p><p><b>همگام‌سازی ابری:</b> آدرس و کلید Supabase، ساخت حساب/ورود، یک‌بار SQL را در SQL Editor اجرا کن. تغییرات خودکار ارسال می‌شود و اگر اینترنت نبود در صف می‌ماند. <b>پشتیبان JSON:</b> هفته‌ای یک بار. <b>فعالیت جدید:</b> دسته اصلی و فرعی، تکرار هفتگی/ماهانه/یک‌بار، تاریخ شروع (پیش‌فرض امروز) و پایان (پیش‌فرض ۱۴۰۶/۰۳/۳۱). <b>شاخص و ماز:</b> مدت زنگ، دروس تخصصی، ساعت و حداقل تست ماز.</p>
<h3>📑 تمپلیت اصلی، پروفایل و بازنشانی</h3><p>در تنظیمات، کارت «تمپلیت اصلی و بازنشانی»: «دریافت تمپلیت اصلی» فایل konkur-SaboohaTemplate.xlsx را می‌دهد (برگه‌های برنامه هفتگی، دروس، کلاس‌های مدرسه و راهنما؛ منطق برنامه‌ریزی در راهنمای همان فایل است). فایل را ویرایش کن و با «بارگذاری برنامه از تمپلیت» از فردا اجرا کن؛ سوابق حفظ می‌شود و «بازگردانی» برنامهٔ قبل را برمی‌گرداند. ستون‌های «تاریخ شروع» و «تاریخ پایان» هر سطر هم خوانده می‌شود (پیش‌فرض ۱۴۰۵/۰۷/۰۱ تا ۱۴۰۶/۰۳/۳۱). در همهٔ فیلدهای تاریخ فقط رقم بزن؛ «/» خودکار گذاشته می‌شود. «بازگشت به تنظیمات اولیه» همهٔ تنظیمات را به تمپلیت برمی‌گرداند و «ریست ساعات ثبت‌شده» ثبت‌ها را پاک می‌کند تا اجرا از همان لحظه شروع شود. تعداد تست، ثانیهٔ هر تست، ساعت ماز و ساعت‌های تخصیص‌یافته (هدف هفتگی محاسباتی) از همین فایل می‌آیند. «پروفایل و حساب»: پروفایل جدید (با داده و حساب ابری جدا)، تغییر نام، حذف و تغییر رمز حساب ابری.</p><h3>🗓 برنامهٔ پیشنهادی ۶۰ دقیقه‌ای (قدیمی)</h3><p>در تنظیمات، کارت «برنامهٔ پیشنهادی»: جلسات تست و حل تمرین هر درس تخصصی ۶۰ دقیقه‌ای می‌شوند، کسری نسبت به زنگ‌ها پر می‌شود، «شام و استراحت» ۲۰:۳۰ تا ۲۱ در ماتریس می‌آید (در لیست امروز نه) و مازاد بر اساس فاصله تا ساعت‌های ماز تقسیم می‌شود. اجرا از فردا است، سوابق قبلی در گزارش حفظ می‌ماند و «بازگردانی» برنامهٔ قبلی را برمی‌گرداند. پایان مطالعهٔ شب‌ها و سقف ساعت هفتگی قابل تغییر است.</p><p>در روند هفتگی، ارتفاع هر میله ساعت برنامه است و بخش پررنگ و عدد داخل میله ساعت تحقق را نشان می‌دهد؛ در مبنای «فعالیت» هم شاخص‌ها با تیک قابل انتخاب‌اند. هر جعبه دکمهٔ −/+ دارد و بالای هر صفحه ++ و −− همه را باز یا بسته می‌کند. تحلیل ماهانه از فروردین تا اسفند است.</p><h3>🧪 برنامهٔ ماز</h3><p>در تنظیمات، کارت «برنامهٔ ماز»: قالب اکسل را دانلود کن، هر دو هفته برگهٔ «برنامه» (تاریخ، درس، واحدها) را پر و ایمپورت کن. نام بلوک‌های «تست» همان روز می‌شود «تست زیست‌شناسی_واحد 1:عنوان کوتاه». «بارگذاری داده‌های آذر» برنامهٔ ۳۰ آبان تا ۱۳ آذر ۱۴۰۵ را از روی PDF وارد می‌کند. تست‌های روز بدون واحد، آخرین واحد قبلی را می‌گیرند (قابل خاموش‌کردن).</p><h3>🔐 رمز ورود</h3><p>در تنظیمات، کارت «پروفایل و حساب»، گزینهٔ «رمز ورود به برنامه» را برای هر پروفایل جدا روشن کن (ایمیل و رمز حساب Supabase را وارد می‌کنی؛ اگر حساب نداری «ساخت حساب» را بزن). از آن به بعد هر بار که برنامه باز شود رمز پرسیده می‌شود، Supabase آن را اعتبارسنجی می‌کند و با ورود موفق، همگام‌سازی خودکار شروع می‌شود. رمز فقط در Supabase (هش‌شده) ذخیره می‌شود. برای ورود اینترنت لازم است. این قفل جلوی نمایش برنامه را می‌گیرد ولی داده‌های محلی را رمزنگاری نمی‌کند.</p><h3>اصول مطالعه</h3><p>مرور فعال و تست فاصله‌دار بیش از خواندن مجدد اثر دارد. شب قبل از آزمون مطلب جدید نخوان و بخواب. آزمون ماز را بعد از برگزاری با پاسخنامه تحلیل کن.</p></div>`;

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
function extraRender(){if(!$('cloudCard')||!$('weekTrendChart'))return;ensure();renderSubList();renderSched();renderIndex();renderMazAn();renderNotes();renderMatrix();renderTrend();renderTplStat();renderProfiles();mazStat();if($('mzCarry'))$('mzCarry').checked=state.cfg.mazCarry!==false;document.querySelectorAll('.wkLabel').forEach(e=>e.textContent=jalali(curStart())+' تا '+jalali(shift(curStart(),6)))}

/* ---------- همگام‌سازی ابری ---------- */
const CK='konkur-sabooha-cloud',MK='konkur-sabooha-cloud-meta',TB='konkur_sabooha_data';
function cfgC(){try{return JSON.parse(localStorage.getItem(CK)||'{}')}catch(_){return{}}}
function setC(p){localStorage.setItem(CK,JSON.stringify({...cfgC(),...p}))}
function meta(){try{return JSON.parse(localStorage.getItem(MK)||'{}')}catch(_){return{}}}
function setMeta(p){localStorage.setItem(MK,JSON.stringify({...meta(),...p}))}
let sess=cfgC().session||null,busy=false,ptimer=null;
const cst=s=>{const e=$('cloudStatus');if(e)e.textContent='وضعیت: '+s};
function mergeBy(l=[],r=[],f='id'){const m=new Map();for(const x of r||[])m.set(x[f],x);for(const x of l||[])m.set(x[f],x);return [...m.values()]}
function mergeState(l,r){const b={...(r||{}),...l};for(const k of ['activities','logs','exams','insights','archive'])b[k]=mergeBy(l[k],r?.[k]);b.tomb={...(r?.tomb||{}),...(l.tomb||{})};{const ar=new Set(b.archive.map(a=>a.id));b.activities=b.activities.filter(a=>!ar.has(a.id)&&!b.tomb[a.id]);b.archive=b.archive.filter(a=>!b.tomb[a.id])}b.categories=mergeBy(l.categories,r?.categories,'name');for(const k of ['progress','notes','carried','testCounts'])b[k]={...(r?.[k]||{}),...(l[k]||{})};b.cfg={...(r?.cfg||{}),...(l.cfg||{})};b.subs=[...new Set([...(r?.subs||[]),...(l.subs||[])])];b.subColors={...(r?.subColors||{}),...(l.subColors||{})};b.mazPlan={...(r?.mazPlan||{})};for(const d in (l.mazPlan||{}))b.mazPlan[d]={...(b.mazPlan[d]||{}),...l.mazPlan[d]};b.mazSyl={...(r?.mazSyl||{})};for(const c in (l.mazSyl||{}))b.mazSyl[c]={...(b.mazSyl[c]||{}),...l.mazSyl[c]};return b}
async function refresh(){const c=cfgC();if(!sess?.refresh_token)return false;try{const r=await fetch(c.url+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:c.key,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:sess.refresh_token})});const j=await r.json().catch(()=>({}));if(!r.ok||!j.access_token){if([400,401,403].includes(r.status)){sess=null;setC({session:null})}return false}sess=j;setC({session:j});return true}catch(_){return false}}
async function req(path,opts={}){const c=cfgC();if(!sess?.access_token)throw Error('ابتدا وارد حساب شوید');if(sess.expires_at&&sess.expires_at*1000<Date.now()+60000)await refresh();if(!sess)throw Error('نشست منقضی شد؛ دوباره وارد شوید');
  const run=()=>fetch(c.url+path,{...opts,headers:{apikey:c.key,Authorization:'Bearer '+sess.access_token,'Content-Type':'application/json',...(opts.headers||{})}});
  let r=await run();if((r.status===401||r.status===403)&&await refresh())r=await run();const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch(_){}if(!r.ok)throw Error(j?.message||t||('HTTP '+r.status));return j}
const readRow=async()=>(await req(`/rest/v1/${TB}?select=payload,updated_at&user_id=eq.${sess.user.id}`))?.[0]||null;
function applyMerged(m){state=m;ensure();cleanLegacy();_store();renderAll()}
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
  try{const row=await readRow();if(!row){cst('ابر خالی است؛ داده‌های این دستگاه در حال ارسال است…');setMeta({dirty:true});schedulePush(300);return}
    applyMerged(mergeState(state,row.payload));setMeta({last:row.updated_at,dirty:true});cst('دریافت و ادغام شد · '+new Date().toLocaleTimeString('fa-IR'));if(!silent)toast('ادغام شد');busy=false;schedulePush(500)}
  catch(e){cst('دریافت ناموفق: '+e.message)}finally{busy=false}
}
function schedulePush(ms=3000){clearTimeout(ptimer);ptimer=setTimeout(push,ms)}
async function auth(mode){
  const c=cfgC();if(!c.url||!c.key)return toast('ابتدا آدرس و کلید را ذخیره کن');
  const email=$('cMail').value.trim(),password=$('cPass').value;if(!email||!password)return toast('ایمیل و رمز را وارد کن');
  try{const r=await fetch(c.url+(mode==='up'?'/auth/v1/signup':'/auth/v1/token?grant_type=password'),{method:'POST',headers:{apikey:c.key,'Content-Type':'application/json'},body:JSON.stringify({email,password})});const j=await r.json();if(!r.ok)throw Error(j.msg||j.message||j.error_description||'ورود ناموفق');
    if(!j.access_token){cst('حساب ساخته شد؛ اگر تأیید ایمیل فعال است، ایمیل را تأیید و وارد شو.');return}
    sess=j;setC({session:j});renderProfiles();cst('ورود موفق؛ در حال دریافت…');await pull(true);startPoll()}catch(e){cst('خطا: '+e.message)}
}
let poll=null;
function startPoll(){clearInterval(poll);poll=setInterval(tick,30000)}
async function tick(){if(!sess||busy||!navigator.onLine)return;if(meta().dirty)return push();try{const row=await readRow();if(row&&row.updated_at!==meta().last)pull(true)}catch(_){}}

/* ---------- رویدادها ---------- */
function bind(){
  const on=(id,ev,fn)=>$(id).addEventListener(ev,fn);
  on('cSave','click',()=>{const url=$('cUrl').value.trim().replace(/\/$/,''),key=$('cKey').value.trim();if(!/^https:\/\/[\w.-]+\.supabase\.(co|in)$/.test(url)||!key)return toast('آدرس پروژه یا کلید معتبر نیست');if(/service_role/i.test(key)||(key.split('.')[1]&&(()=>{try{return JSON.parse(atob(key.split('.')[1])).role==='service_role'}catch(_){return false}})()))return toast('کلید service_role مجاز نیست',true);setC({url,key});cst('اتصال ذخیره شد؛ وارد حساب شوید.');toast('ذخیره شد')});
  on('cLogin','click',()=>auth('in'));on('cSignup','click',()=>auth('up'));
  on('cLogout','click',()=>{sess=null;setC({session:null});clearInterval(poll);renderProfiles();cst('خارج شدید')});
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
try{addCss();ensure();buildStaticUI();buildV3();bind();mergeSettings();bindV3();bindDates();initBoxes();if(cleanLegacy())_store();if(!state.cfg.tplApplied){try{applyTemplate(TPL_SEED);setTimeout(()=>toast('برنامهٔ تمپلیت از فردا اعمال شد؛ بازگردانی در تنظیمات'),800)}catch(e){console.error(e)}}{const rb=$('resetPlan');if(rb)rb.closest('.card')?.remove();const li=document.querySelector('.principles li');if(li)li.textContent='هدف حدود ۳۵ ساعت مطالعه در هفته (بر اساس شیت دروس)؛ تقریباً بعد از هر ۲ ساعت مطالعه ۳۰ دقیقه استراحت.'}
  lockIfNeeded();if(sess)startPoll();renderAll();if(sess&&meta().dirty)setTimeout(push,2500)}catch(err){console.error(err);setTimeout(()=>{try{toast('خطا در بارگذاری افزونه: '+err.message,true)}catch(_){}},500)}

}
if(typeof state!=='undefined'&&state)boot();else document.addEventListener('DOMContentLoaded',()=>setTimeout(boot,0));
})();
