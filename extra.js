/* کنکور سبوحا — افزونه نسخه ۲: همگام‌سازی ابری، فعالیت دو سطحی، شاخص دقت، گزارش drill، تحلیل، راهنما */
(function(){
'use strict';
let WOFF=0,MSEL='*',EDIT=null;const OPENC=new Set();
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
#matrixCard.mxfull{position:fixed!important;inset:0!important;z-index:100!important;margin:0!important;border-radius:0!important;max-width:none!important;width:100vw!important;height:100dvh!important;background:#fff!important;padding:12px!important;overflow:auto!important}
.wknav{align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin:6px 0}.wknav .wkLabel{font-size:11px}
`;document.head.appendChild(s)}

/* ---------- وضعیت و پیکربندی ---------- */
function ensure(){
  state.cfg=state.cfg||{};const c=state.cfg;c.classMin=c.classMin||50;c.maz=c.maz||{};c.special=c.special||{};
  for(const k in MAZ)if(!c.maz[k])c.maz[k]={hours:MAZ[k][0],tests:MAZ[k][1],sec:MAZ[k][2]};
  for(const k of SPECIAL)if(c.special[k]===undefined)c.special[k]=true;
  state.subs=state.subs||['پیش‌خوانی','مرور','حل تمرین','تست','هفتگی','ویدیو'];
  state.testCounts=state.testCounts||{};state.insights=state.insights||[];
}
const mz=cat=>state.cfg.maz[nk(cat.name)]||{hours:0,tests:0,sec:60};
const isSpecial=cat=>cat.kind==='study'&&!!state.cfg.special[nk(cat.name)];
const matchCat=s=>{s=nk(s);if(s==='ریاضی')s='حسابان';return state.categories.find(c=>{const n=nk(c.name);return s.length>=3&&(n.startsWith(s)||s.startsWith(n))})};

/* ---------- بازتعریف توابع هسته ---------- */
const _typeOf=typeOf;window.typeOf=function(a){return a.sub||_typeOf(a)};
window.instances=function(iso){
  const idx=dayIdx(iso),out=[];
  for(const a of state.activities){
    if(a.from&&iso<a.from||a.until&&iso>a.until)continue;
    if(a.repeat==='once'){if(a.date===iso)out.push(inst(a,iso,a.start,a.end))}
    else if(a.repeat==='monthly'){const jd=+toEn(jday(iso));if((a.mdays||[]).includes(jd))out.push(inst(a,iso,a.start,a.end))}
    else(a.slots||[]).filter(s=>+s.day===idx).forEach(s=>out.push(inst(a,iso,s.start,s.end)));
  }
  return out.sort((x,y)=>x.start.localeCompare(y.start)||x.end.localeCompare(y.end));
};
const _store=store;
window.store=function(){const r=_store();if(r!==false&&sess){setMeta({dirty:true});schedulePush()}return r};
window.openManage=function(){showPage('settings');setTimeout(()=>$('newActCard')?.scrollIntoView({behavior:'smooth',block:'start'}),120)};
const E=()=>{if(state)ensure()};
const _renderAll=renderAll;window.renderAll=function(){E();_renderAll();extraRender()};
window.renderCats=function(){catsTree()};
const _renderSettings=renderSettings;window.renderSettings=function(){E();_renderSettings();renderSettingsExtra()};
const _renderToday=renderToday;window.renderToday=function(){E();_renderToday();injectTestCount()};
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
      return `<div class="weekblock k-${a.type}" style="top:${top}px;height:${ht}px;width:calc(${w}% - 2px);right:${o.lane*w}%;opacity:${l?1:.14};${l&&MSEL!=='*'&&!a.fixed?'box-shadow:0 0 0 2px #0874df;z-index:2':''}" title="${esc(a.title)} ${a.start}-${a.end}"><b>${esc(a.title)}</b>${ht>30?`<small>${fa(a.start)}–${fa(a.end)}${a.progress?' · '+fa(a.progress)+'٪':''}</small>`:''}</div>`}).join('');
    const sc=items.find(o=>o.a.fixed&&nk(o.a.cat)==='مدرسه'),per=parseDay(state.school[di]);
    if(sc&&per.length){const seg=(sc.e-sc.s)/per.length;
      h+=per.map((nm,i)=>{const c=periodCat(nm),l=lit(c);if(c&&c===MSEL)zang++;
        return `<div class="schperiod ${l&&MSEL!=='*'?'lit':''}" style="top:${(sc.s-H0*60+i*seg)*H/60}px;height:${seg*H/60-1}px;opacity:${l?1:.16}"><b>${esc(nm)}</b></div>`}).join('')}
    h+='</div>';
  }
  host.innerHTML=h+'</div>';
  $('mxSum').textContent=MSEL==='*'?'همه فعالیت‌ها روشن‌اند. زنگ‌های مدرسه بر اساس جدول «کلاس‌های مدرسه» و به‌صورت تقسیم مساوی بازهٔ مدرسه (تقریبی) نشان داده می‌شوند.':`${MSEL}: ${fa(zang)} زنگ مدرسه · ${hr(pre)} ساعت پیش‌خوانی · ${hr(tst)} ساعت حل تمرین/تست در این هفته`;
}
function drawTrend(){
  const el=$('trendChart');if(!el)return;const end=shift(_today(),7*WOFF),vals=[];
  for(let i=6;i>=0;i--){const d=shift(end,-i),m=state.logs.filter(l=>l.date===d).reduce((s,l)=>s+(+l.minutes||0),0);vals.push({d,m})}
  const max=Math.max(60,...vals.map(x=>x.m));
  el.innerHTML=vals.map((x,i)=>{const hh=x.m/max*95,y=115-hh;return `<rect x="${15+i*43}" y="${y}" width="23" height="${Math.max(hh,0.5)}" rx="5" fill="${x.d===_today()?'#ff842d':'#1474d4'}"/><text x="${26+i*43}" y="${y-4}" font-size="8" text-anchor="middle" fill="#14243b">${x.m?fa(x.m):''}</text><text x="${26+i*43}" y="132" font-size="9" text-anchor="middle" fill="#738096">${jday(x.d)}</text>`}).join('');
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
  host.innerHTML=state.categories.map(c=>{
    const acts=state.activities.filter(a=>a.cat===c.name),m=schedMins(c.name),open=OPENC.has(c.name);
    const rows=acts.slice().sort((x,y)=>typeOf(x).localeCompare(typeOf(y))).map(a=>`<div class="arow"><div><span class="tagmini">${esc(typeOf(a))}</span> <b>${esc(a.title)}</b><div class="muted">${esc(schedText(a))}</div></div><div class="atools"><button type="button" class="btn sm" data-anew="${esc(a.id)}">New</button><button type="button" class="btn sm" data-aedit="${esc(a.id)}">Edit</button><button type="button" class="btn sm danger" data-arem="${esc(a.id)}">Remove</button></div></div>`).join('')||'<div class="muted">فعالیتی نیست.</div>';
    return `<div class="catbox ${open?'open':''}"><button class="cat" data-cat="${esc(c.name)}"><span class="ico">${esc(c.icon||'🗂️')}</span><strong>${esc(c.name)}</strong><small>${fa(acts.length)} فعالیت${m?' · '+hr(m)+' س':''}</small></button><div class="cattools"><button type="button" class="btn sm ghost" data-ctog="${esc(c.name)}" aria-label="${open?'جمع کردن':'باز کردن'}">${open?'−':'+'}</button><button type="button" class="btn sm" data-cnew="${esc(c.name)}">New</button></div>${open?`<div class="catacts">${rows}</div>`:''}</div>`}).join('');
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
  // ناوبری هفته: خانه، هفته، گزارش
  document.querySelector('#home .metricgrid').insertAdjacentHTML('beforebegin',NAV);
  document.querySelector('#weekly .sectionhead').insertAdjacentHTML('afterend',NAV);
  $('trendChart').closest('.card').querySelector('h3').insertAdjacentHTML('afterend',NAV);
  // خانه: ++ و −−
  const hh=document.querySelector('#home .sectionhead'),add=hh.querySelector('[data-open="manage"]');
  const w=document.createElement('div');w.className='actions';w.innerHTML='<button class="btn ghost" id="catExp" type="button" aria-label="باز کردن همه">++</button><button class="btn ghost" id="catCol" type="button" aria-label="جمع کردن همه">−−</button>';add.before(w);w.appendChild(add);
  const sec=document.querySelector('#weekly .sectionhead');const wm=document.createElement('p');wm.className='muted';wm.textContent='ماتریس روز × ساعت به تب تنظیمات منتقل شده است.';sec.after(wm);
}
function bindV3(){
  const on=(id,ev,fn)=>$(id).addEventListener(ev,fn);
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
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('matrixCard').classList.contains('mxfull'))$('mxFull').click()});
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
  const drill=mk('drillCard',`<div class="row"><h3 style="margin:0">ترند پیشرفت و Drill</h3><select id="drN" class="pct" style="width:92px"><option value="7">۷ روز</option><option value="14" selected>۱۴ روز</option><option value="30">۳۰ روز</option><option value="60">۶۰ روز</option></select></div><div class="actions"><button class="btn sm" id="drUp" aria-label="سطح بالاتر">⬆ Drill up</button><button class="btn sm primary" id="drDown" aria-label="سطح پایین‌تر">⬇ Drill down</button></div><p class="muted" id="drPath"></p><div id="drillBody"></div>`);
  const mazA=mk('mazAnCard',`<h3>تطبیق نمره/درصد آزمون با تحقق برنامه</h3><p class="muted" style="margin-top:0">برای هر آزمون یا امتحانِ دارای نمره، تحقق بلوک‌های ۱۴ روز قبل از آن مقایسه می‌شود.</p><div id="mazAn"></div>`);
  const nt=mk('notesCard',`<h3>تحلیل یادداشت‌های روز</h3><div id="notesAn"></div><div class="actions"><button class="btn" id="ntExport">خروجی یادداشت‌ها (CSV)</button><button class="btn" id="ntPrompt">کپی دستور برای AI</button></div>
  <label class="field">ورود Insightهای پیشنهادی AI (هر خط یک مورد، یا JSON آرایه‌ای از {title,text})<textarea id="ntImport" rows="4"></textarea></label><div class="actions"><button class="btn primary" id="ntAdd">افزودن به گزارش</button></div><div id="insightList"></div>`);
  rep.querySelector('.sectionhead').after(drill);drill.after(trend);trend.after(mazA);mazA.after(nt);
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
<h3>▦ امروز</h3><p>هر بلوک را با تیک (۱۰۰٪) یا درصد پیشرفت ثبت کن. برای بلوک‌های «تست» و «حل تمرین» کادر «تعداد تست» هست. «+یادداشت» برای هر بلوک و «یادداشت روز» برای کل روز است؛ مهم‌ترین ماده تحلیل همین یادداشت‌هاست، پس مبحث مبهم، تست غلط و دلیل خطا را بنویس. بلوک ناقص را در تب هفته «جبران» کن.</p>
<h3>◷ هفته</h3><p>ماتریس هفتگی (هر بلوک به اندازهٔ زمانش). <b>شاخص دقت برنامه‌ریزی</b>: برای هر زنگ درس تخصصی یک‌چهارم زنگ پیش‌مطالعه و به اندازهٔ زنگ حل تمرین/تست لازم است؛ همهٔ بلوک‌های هفته شمرده می‌شوند و مازاد حساب نمی‌شود. ستون تست، برنامهٔ تست را با «حداقل تست هفتهٔ ماز» می‌سنجد. جدول مقایسه با ماز ساعت هفتگی ما را با کارنما نشان می‌دهد.</p>
<h3>✎ امتحان</h3><p>تاریخ و درس امتحان را وارد کن؛ نوع (مدرسه/ماز) و نمره یا درصد را در همان ردیف بنویس. نمرهٔ مدرسه از ۲۰ و درصد ماز از ۱۰۰ است.</p>
<h3>↗ گزارش</h3><p><b>ترند و Drill:</b> ابتدا تاریخ‌ها؛ یک ردیف را انتخاب کن و ⬇ بزن تا دسته اصلی‌های همان روز (یا کل بازه) و سپس دسته‌های فرعی را ببینی؛ ⬆ برمی‌گردد. <b>تطبیق نمره:</b> درصد آزمون در برابر تحقق پیش‌خوانی، مرور، تست و… <b>تحلیل یادداشت‌ها:</b> موضوعات تکرارشونده. برای تحلیل دقیق‌تر خروجی CSV را بده به ابزار AI، دستور آماده را کپی کن و Insightها را برگردان.</p>
<h3>⚙ تنظیمات</h3><p><b>همگام‌سازی ابری:</b> آدرس و کلید Supabase، ساخت حساب/ورود، یک‌بار SQL را در SQL Editor اجرا کن. تغییرات خودکار ارسال می‌شود و اگر اینترنت نبود در صف می‌ماند. <b>پشتیبان JSON:</b> هفته‌ای یک بار. <b>فعالیت جدید:</b> دسته اصلی و فرعی، تکرار هفتگی/ماهانه/یک‌بار، تاریخ شروع (پیش‌فرض امروز) و پایان (پیش‌فرض ۱۴۰۶/۰۳/۳۱). <b>شاخص و ماز:</b> مدت زنگ، دروس تخصصی، ساعت و حداقل تست ماز.</p>
<h3>اصول مطالعه</h3><p>مرور فعال و تست فاصله‌دار بیش از خواندن مجدد اثر دارد. شب قبل از آزمون مطلب جدید نخوان و بخواب. آزمون ماز را بعد از برگزاری با پاسخنامه تحلیل کن.</p></div>`;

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
let DR={n:14,lvl:0,date:null,cat:null,sel:null};
function agg(dates,keyFn,filt){const m={};for(const d of dates)for(const x of instances(d)){if(x.fixed||(filt&&!filt(x)))continue;const k=keyFn(x,d),o=m[k]=m[k]||{s:0,d:0,t:0};o.s+=x.mins;o.d+=x.mins*x.progress/100;o.t+=+state.testCounts[x.instance]||0}return m}
function renderDrill(){
  const t=todayISO(),dates=rng(shift(t,-(DR.n-1)),t);let rows,path=['تاریخ'];
  const scope=DR.date==='*'?dates:[DR.date];
  if(DR.lvl===0){const m=agg(dates,(x,d)=>d);rows=dates.map(d=>({key:d,label:DAYS[dayIdx(d)]+' '+jshort(d),...(m[d]||{s:0,d:0,t:0})}));const tot=Object.values(m).reduce((a,b)=>({s:a.s+b.s,d:a.d+b.d,t:a.t+b.t}),{s:0,d:0,t:0});rows.push({key:'*',label:'همهٔ بازه',...tot})}
  else if(DR.lvl===1){const m=agg(scope,x=>x.cat);rows=Object.keys(m).map(k=>({key:k,label:(catOf(k)?.icon||'')+' '+k,...m[k]}));path.push(DR.date==='*'?'همهٔ بازه':jshort(DR.date))}
  else{const m=agg(scope,x=>x.type,x=>x.cat===DR.cat);rows=Object.keys(m).map(k=>({key:k,label:k,...m[k]}));path.push(DR.date==='*'?'همهٔ بازه':jshort(DR.date),DR.cat)}
  $('drPath').textContent='مسیر: '+path.join(' ‹ ')+(DR.lvl===0?' (سطح تاریخ)':DR.lvl===1?' (سطح دسته اصلی)':' (سطح دسته فرعی)');
  $('drUp').disabled=DR.lvl===0;$('drDown').disabled=DR.lvl===2||!DR.sel;
  $('drillBody').innerHTML=rows.length?rows.map(r=>{const p=r.s?Math.round(r.d/r.s*100):0;return `<div class="drow ${DR.sel===r.key?'sel':''}" data-k="${esc(r.key)}"><b>${esc(r.label)}</b><div class="bar"><i style="width:${p}%;background:${pctCol(p)}"></i></div><small>${fa(p)}٪ · ${hr(r.d)}/${hr(r.s)}س${r.t?' · '+fa(r.t)+' تست':''}</small></div>`}).join(''):'<div class="empty">داده‌ای نیست.</div>';
}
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
function extraRender(){if(!$('drillCard'))return;ensure();renderIndex();renderDrill();renderMazAn();renderNotes();renderMatrix();drawTrend();document.querySelectorAll('.wkLabel').forEach(e=>e.textContent=jalali(curStart())+' تا '+jalali(shift(curStart(),6)))}

/* ---------- همگام‌سازی ابری ---------- */
const CK='konkur-sabooha-cloud',MK='konkur-sabooha-cloud-meta',TB='konkur_sabooha_data';
function cfgC(){try{return JSON.parse(localStorage.getItem(CK)||'{}')}catch(_){return{}}}
function setC(p){localStorage.setItem(CK,JSON.stringify({...cfgC(),...p}))}
function meta(){try{return JSON.parse(localStorage.getItem(MK)||'{}')}catch(_){return{}}}
function setMeta(p){localStorage.setItem(MK,JSON.stringify({...meta(),...p}))}
let sess=cfgC().session||null,busy=false,ptimer=null;
const cst=s=>{const e=$('cloudStatus');if(e)e.textContent='وضعیت: '+s};
function mergeBy(l=[],r=[],f='id'){const m=new Map();for(const x of r||[])m.set(x[f],x);for(const x of l||[])m.set(x[f],x);return [...m.values()]}
function mergeState(l,r){const b={...(r||{}),...l};for(const k of ['activities','logs','exams','insights'])b[k]=mergeBy(l[k],r?.[k]);b.categories=mergeBy(l.categories,r?.categories,'name');for(const k of ['progress','notes','carried','testCounts'])b[k]={...(r?.[k]||{}),...(l[k]||{})};b.cfg={...(r?.cfg||{}),...(l.cfg||{})};b.subs=[...new Set([...(r?.subs||[]),...(l.subs||[])])];return b}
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
  // drill
  on('drN','change',()=>{DR={n:+$('drN').value,lvl:0,date:null,cat:null,sel:null};renderDrill()});
  $('drillBody').addEventListener('click',e=>{const r=e.target.closest('[data-k]');if(r){DR.sel=r.dataset.k;renderDrill()}});
  on('drDown','click',()=>{if(!DR.sel)return;if(DR.lvl===0)DR.date=DR.sel;else if(DR.lvl===1)DR.cat=DR.sel;else return;DR.lvl++;DR.sel=null;renderDrill()});
  on('drUp','click',()=>{if(DR.lvl===0)return;DR.lvl--;DR.sel=DR.lvl===0?DR.date:DR.cat;renderDrill()});
  // یادداشت‌ها
  on('ntExport','click',()=>{const q=s=>'"'+String(s).replace(/"/g,'""')+'"';dl('notes-'+todayISO()+'.csv','\ufeffتاریخ,درس,منبع,متن\n'+allNotes().sort((a,b)=>a.d.localeCompare(b.d)).map(n=>[jalali(n.d),n.cat,n.src,n.text].map(q).join(',')).join('\n'),'text/csv')});
  on('ntPrompt','click',()=>{const t='این فایل CSV یادداشت‌های روزانهٔ یک دانش‌آموز یازدهم تجربی است. موضوعات تکرارشونده، ضعف‌های مفهومی، الگوی خطا و روند را تحلیل کن و حداکثر ۸ Insight کاربردی بده. خروجی فقط JSON باشد: [{"title":"...","text":"...","course":"..."}]';navigator.clipboard?.writeText(t);toast('دستور کپی شد')});
  on('ntAdd','click',()=>{const v=$('ntImport').value.trim();if(!v)return;let items=[];try{const j=JSON.parse(v.replace(/^```json|```$/g,'').trim());items=(Array.isArray(j)?j:[j]).map(x=>({title:x.title||x.course||'Insight',text:x.text||String(x)}))}catch(_){items=v.split(/\n+/).filter(Boolean).map(t=>({title:'Insight',text:t}))}
    items.forEach(i=>state.insights.push({id:uid(),date:todayISO(),...i}));$('ntImport').value='';save();toast('Insight افزوده شد')});
  $('insightList').addEventListener('click',e=>{const d=e.target.closest('[data-insdel]');if(d){state.insights=state.insights.filter(i=>i.id!==d.dataset.insdel);save()}});
}

/* ---------- شروع ---------- */
function boot(){
try{addCss();ensure();buildStaticUI();buildV3();bind();bindV3();document.querySelector('#weekly .sectionhead h2')?.insertAdjacentText('beforeend','');
  if(sess)startPoll();renderAll();if(sess&&meta().dirty)setTimeout(push,2500)}catch(err){console.error(err);setTimeout(()=>{try{toast('خطا در بارگذاری افزونه: '+err.message,true)}catch(_){}},500)}

}
if(typeof state!=='undefined'&&state)boot();else document.addEventListener('DOMContentLoaded',()=>setTimeout(boot,0));
})();
