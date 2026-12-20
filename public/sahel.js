// ---------- Sahel Cup: our national beach tennis tournament platform, introduced on the landing page and at /sahelcup ----------
// A sample of the platform: what the tournament is, the year-long road to the final, the court and coach network,
// the academy, the app's screens and a team sign-up form that shows the player's story card. Nothing here is saved yet.
// Loaded before app.js; uses its helpers (esc, toEn) only at call time.
const SAHEL_PATH='/sahelcup';
// Sample final date until the real one is announced (Tehran time).
const SAHEL_FINAL=new Date('2027-09-17T17:00:00+03:30');
const SAHEL_CITIES=['کیش','بوشهر','بندرعباس','رامسر','چابهار','قشم','نوشهر','بندر انزلی','تهران','اصفهان','شیراز','مشهد','تبریز'];
const SAHEL_ICON={
  court:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 5v14M3 12h18"/></svg>',
  coach:'<svg viewBox="0 0 24 24"><circle cx="9" cy="7" r="3.5"/><path d="M3 20c.8-3.5 3-5.5 6-5.5s5.2 2 6 5.5M17 4l1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L14 6.3l2-.3z"/></svg>',
  academy:'<svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/></svg>',
  cup:'<svg viewBox="0 0 24 24"><path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M10 17h4"/></svg>',
  home:'<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  shop:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  match:'<svg viewBox="0 0 24 24"><circle cx="12" cy="15" r="6"/><path d="M8.5 3h7l-2 7h-3zM12 12.5v5M10 15h4"/></svg>',
  rank:'<svg viewBox="0 0 24 24"><path d="M9 21V9h6v12M3 21v-7h6M15 21v-9h6v9M2 21h20"/></svg>',
  user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  pair:'<svg viewBox="0 0 24 24"><circle cx="8" cy="7" r="3"/><circle cx="16" cy="7" r="3"/><path d="M2 20c.6-3.4 3-5.5 6-5.5s5.4 2.1 6 5.5M14.5 14.6c.5-.1 1-.1 1.5-.1 3 0 5.4 2.1 6 5.5"/></svg>',
};
const sahelMark=(cls='')=>`<span class="s-mark ${cls}" aria-hidden="true"><i></i><b></b></span>`;
const SAHEL_ROAD=[
  ['اعلام رسمی و ثبت‌نام','تورنمنت یک سال جلوتر اعلام می‌شود. هر تیم دونفره در بخش آقایان یا بانوان ثبت‌نام می‌کند.'],
  ['یک سال تمرین','بازیکن‌ها در شهر خودشان زمین و مربی همکار را با تخفیف ویژه رزرو می‌کنند و در آکادمی کلاس می‌گیرند.'],
  ['محتوا و رقابت شهرها','معرفی هفتگی بازیکن‌ها، چالش تمرینی، رأی‌گیری محبوب‌ترین بازیکن و جدول رقابت شهرها.'],
  ['فینال ملی','مرحلهٔ نهایی در مجموعهٔ میزبان، با داوری رسمی، نتایج زنده در اپ و جایزه برای سه تیم اول هر بخش.'],
];
const SAHEL_NET=[
  {ic:'court',t:'زمین‌های همکار',d:'زمین‌های تنیس ساحلی هر شهر روی نقشه، با ساعت‌های خالی و رزرو آنلاین. بازیکن‌های ثبت‌نامی تخفیف می‌گیرند.',tag:'رزرو با تخفیف'},
  {ic:'coach',t:'مربی‌های همکار',d:'پروفایل مربی‌ها با سابقه و امتیاز بازیکن‌ها؛ جلسهٔ خصوصی یا کلاس گروهی برای تیم.',tag:'کلاس و جلسهٔ خصوصی'},
  {ic:'academy',t:'آکادمی ساحل‌کاپ',d:'کلاس‌های طول سال در همان مجموعه‌ای که میزبان فینال است؛ دوره‌ها، برنامهٔ هفته و مربی‌ها در اپ.',tag:'در محل فینال'},
];
const SAHEL_APP=[
  ['home','خانه','شمارش معکوس تا فینال، ثبت‌نام تیم، زمین‌ها و مربی‌ها، محتوای هفته و رأی‌گیری.'],
  ['shop','فروشگاه','راکت، توپ و لباس تیم از برندهای همکار با کد تخفیف بازیکن‌ها.'],
  ['match','مسابقه‌ها','جدول حذفی و نتایج زندهٔ تورنمنت اصلی، و مسابقه‌های جانبی طول سال.'],
  ['rank','رنکینگ','رنک بازیکن‌ها، مربی‌ها، زمین‌ها و شهرها.'],
  ['user','پروفایل','کاور حرفه‌ای، آمار، مسیر تا فینال، ویدیوی تمرین و کارت استوری اینستاگرام.'],
];
// Sample data, shown with a "نمونه" label.
const SAHEL_RANK=[['کیش','۲٬۴۸۰',92,'#D6401B'],['بوشهر','۲٬۱۱۵',78,'#0B7A7C'],['رامسر','۱٬۸۹۰',70,'#0E2233'],['بندرعباس','۱٬۶۰۵',59,'#B7791F']];
const SAHEL_BRACKET={semis:[[['کیش','6'],['چابهار','3']],[['بوشهر','4'],['رامسر','6']]],final:[['کیش',''],['رامسر','']]};
// Host and sponsor tiers: empty slots until agreements are signed.
const SAHEL_SLOTS=[
  ['میزبان رسمی','۱ جایگاه','مرحلهٔ نهایی و آکادمی در مجموعهٔ میزبان','host'],
  ['اسپانسر اصلی','۱ جایگاه','نام کنار نام تورنمنت، لوگو روی همهٔ صفحه‌ها و زمین فینال','main'],
  ['اسپانسر طلایی','۲ تا ۳ جایگاه','لوگو در اپ و زمین فینال، اسپانسر یک سری محتوا',''],
  ['اسپانسر نقره‌ای','۴ تا ۶ جایگاه','لوگو در صفحهٔ اسپانسرها و کد تخفیف برای بازیکن‌ها',''],
  ['اسپانسر شهر','یکی در هر شهر','دیده شدن در رقابت شهرها و محتوای همان شهر',''],
  ['همکار تجهیزات','بدون محدودیت','توپ، راکت یا لباس رسمی؛ فروش در فروشگاه اپ',''],
];
let sahelDone=null;

function sahelLeft(){
  const ms=Math.max(0,SAHEL_FINAL-Date.now());
  return {d:Math.floor(ms/864e5),h:Math.floor(ms/36e5)%24,m:Math.floor(ms/6e4)%60,s:Math.floor(ms/1e3)%60};
}
const sahelFa=(n,p=0)=>String(n).padStart(p,'0').replace(/\d/g,c=>'۰۱۲۳۴۵۶۷۸۹'[c]);
function sahelCountdown(){
  const l=sahelLeft();
  return `<div class="s-cd" role="timer" aria-label="زمان مانده تا فینال">${[['d','روز',0],['h','ساعت',2],['m','دقیقه',2],['s','ثانیه',2]].map(([k,t,p])=>`<div class="s-cd-c${k==='s'?' hot':''}"><b data-scd="${k}">${sahelFa(l[k],p)}</b><span>${t}</span></div>`).join('')}</div>`;
}
// Ticks the countdown while the Sahel Cup page is open; stops by itself when the page is left.
let sahelTimer=null;
function sahelTick(){
  if(sahelTimer)return;
  sahelTimer=setInterval(()=>{
    const els=document.querySelectorAll('[data-scd]');
    if(!els.length){clearInterval(sahelTimer);sahelTimer=null;return}
    const l=sahelLeft(),pad={d:0,h:2,m:2,s:2};
    els.forEach(e=>{const v=sahelFa(l[e.dataset.scd],pad[e.dataset.scd]);if(e.textContent!==v)e.textContent=v});
  },1000);
}

const sahelTile=()=>`<button class="tile s-tile" data-sahel="1"><span class="ti s-ti">${SAHEL_ICON.cup}</span><span class="tile-b"><span class="row" style="justify-content:flex-start;gap:6px"><span class="t">ساحل‌کاپ · تورنمنت تنیس ساحلی</span><span class="pill s-pill">پلتفرم جدید</span></span><span class="m">تورنمنت ملی دونفره با جایزهٔ بزرگ: ثبت‌نام تیم، زمین و مربی همکار، آکادمی، نتایج زنده و رنکینگ</span></span></button>`;

// A phone-sized sample of the app's home screen, drawn in HTML.
function sahelPhone(){
  return `<div class="s-phone" aria-label="نمونهٔ صفحهٔ خانهٔ اپ ساحل‌کاپ" role="img"><div class="s-scr">
    <div class="s-ph-top">${sahelMark('sm')}<div><b>ساحل‌کاپ</b><small>فصل اول · تنیس ساحلی</small></div></div>
    <div class="s-ph-hero"><small>تا فینال ملی</small><b>بزرگ‌ترین جشن تنیس ساحلی</b>
      <div class="s-ph-cd"><span>${sahelFa(sahelLeft().d)}<i>روز</i></span><span>${sahelFa(sahelLeft().h,2)}<i>ساعت</i></span><span class="hot">${sahelFa(sahelLeft().m,2)}<i>دقیقه</i></span></div>
      <span class="s-ph-btn">ثبت‌نام تیم</span></div>
    <div class="s-ph-2"><span><i class="t">${SAHEL_ICON.court}</i>زمین‌ها</span><span><i class="c">${SAHEL_ICON.coach}</i>مربی‌ها</span></div>
    <div class="s-ph-list"><b>رقابت شهرها</b>${SAHEL_RANK.slice(0,3).map(([n,p,w,c],i)=>`<div><span>${sahelFa(i+1)}</span><em>تیم ${n}<u><s style="width:${w}%;background:${c}"></s></u></em><span>${p}</span></div>`).join('')}</div>
    <div class="s-ph-nav">${['home','shop','match','rank','user'].map((k,i)=>`<span class="${i===0?'on':''}">${SAHEL_ICON[k]}</span>`).join('')}</div>
  </div></div>`;
}

function sahelStory(r){
  return `<div class="s-story" role="img" aria-label="کارت استوری اینستاگرام">
    <div class="s-story-top">${sahelMark('sm')}<span>ساحل‌کاپ · فصل اول</span></div>
    <div class="s-story-mid"><small>من برای تیم</small><b>${esc(r.team)}</b><small>از ${esc(r.city)} بازی می‌کنم</small></div>
    <div class="s-story-p">${esc(r.p1)} و ${esc(r.p2)} · بخش ${esc(r.div)}</div>
    <div class="s-story-ft">تا فینال ملی ${sahelFa(sahelLeft().d)} روز مانده</div>
  </div>`;
}

function sahelRegForm(){
  if(sahelDone)return `<div class="s-done">
    <div><span class="eyebrow s-eb">کارت استوری تیم</span><h3>تیم «${esc(sahelDone.team)}» آماده است</h3>
      <p class="muted">بعد از ثبت‌نام، هر بازیکن این کارت را برای استوری اینستاگرامش می‌گیرد و دوست‌هایش را به اپ می‌آورد. این فقط نمونه است و چیزی ثبت نشد؛ ثبت‌نام واقعی با اعلام رسمی تورنمنت باز می‌شود.</p>
      <button class="btn ghost s-ghost2" data-sahelagain="1">یک تیم دیگر امتحان کن</button></div>
    ${sahelStory(sahelDone)}</div>`;
  return `<form class="f s-form" data-form="sahelreg" novalidate>
    <label class="full">نام تیم<input name="team" required maxlength="30" placeholder="مثلاً موج جنوب"></label>
    <label>بخش<select name="div"><option>آقایان</option><option>بانوان</option></select></label>
    <label>شهر<select name="city">${SAHEL_CITIES.map(c=>`<option>${c}</option>`).join('')}</select></label>
    <fieldset class="full s-pl"><legend>بازیکن اول</legend><label>نام و نام خانوادگی<input name="p1" required maxlength="40"></label><label>موبایل<input name="m1" required inputmode="numeric" dir="ltr" placeholder="09xxxxxxxxx"></label></fieldset>
    <fieldset class="full s-pl"><legend>بازیکن دوم</legend><label>نام و نام خانوادگی<input name="p2" required maxlength="40"></label><label>موبایل<input name="m2" required inputmode="numeric" dir="ltr" placeholder="09xxxxxxxxx"></label></fieldset>
    <p class="full small s-err" id="s-err" role="alert" hidden></p>
    <button class="btn big full s-btn">ثبت‌نام نمونه و ساخت کارت استوری</button>
    <p class="full small muted" style="margin:0">نمونه است: اطلاعات جایی ذخیره نمی‌شود. مبلغ ورودی و جایزه با اعلام رسمی گفته می‌شود.</p>
  </form>`;
}

function sahelSubmit(f){
  const fd=new FormData(f),g=k=>String(fd.get(k)||'').trim(),r={team:g('team'),div:g('div'),city:g('city'),p1:g('p1'),p2:g('p2'),m1:toEn(g('m1')).replace(/\D/g,''),m2:toEn(g('m2')).replace(/\D/g,'')};
  const err=!r.team?'نام تیم را بنویس.':!r.p1||!r.p2?'نام هر دو بازیکن را بنویس.':!/^09\d{9}$/.test(r.m1)||!/^09\d{9}$/.test(r.m2)?'موبایل هر دو بازیکن باید ۱۱ رقم و با ۰۹ شروع شود.':r.m1===r.m2?'دو بازیکن یک تیم نمی‌توانند یک شماره داشته باشند.':'';
  if(err){const e=document.getElementById('s-err');if(e){e.textContent=err;e.hidden=false}return}
  sahelDone=r;render();const s=document.getElementById('s-reg');if(s)s.scrollIntoView({block:'start'});
}

function scrSahel(){
  setTimeout(sahelTick,0);
  const b=SAHEL_BRACKET,team=([n,s],w)=>`<div class="s-team${w?' win':''}"><span>${n}</span><b>${s?sahelFa(s):'–'}</b></div>`;
  return `<div class="row"><span class="small muted">مدیرت › ساحل‌کاپ</span><button class="lnk" data-landing="1">بازگشت به صفحهٔ اول</button></div>
  <section class="s-hero">
    <div class="s-hero-t"><span class="eyebrow">تورنمنت ملی تنیس ساحلی · فصل اول</span>
      <h1>یک سال تمرین، <em>یک فینال بزرگ</em></h1>
      <p>ساحل‌کاپ تورنمنت دونفرهٔ تنیس ساحلی با جایزهٔ بزرگ است که یک سال جلوتر اعلام می‌شود. تیمت را ثبت کن، در شهر خودت با زمین‌ها و مربی‌های همکار تمرین کن و برای فینال ملی آماده شو.</p>
      ${sahelCountdown()}<span class="s-note">تا فینال · تاریخ و شهر میزبان به‌زودی اعلام می‌شود</span>
      <div class="s-cta"><a class="btn big s-btn" href="#s-reg">ثبت‌نام تیم</a><a class="btn big s-ghost" href="#s-road">مسیر مسابقه</a></div></div>
    ${sahelPhone()}
  </section>
  <div class="s-facts">${[['pair','دونفره','هر تیم دو بازیکن'],['user','دو بخش','آقایان و بانوان'],['rank','حدود ۲۵۰ تیم','از شهرهای مختلف'],['cup','جایزهٔ بزرگ','برای سه تیم اول هر بخش']].map(([ic,t,d])=>`<div class="s-fact"><span class="s-i">${SAHEL_ICON[ic]}</span><div><b>${t}</b><span>${d}</span></div></div>`).join('')}</div>
  <section class="lsec" id="s-road"><div class="sec-head"><span class="eyebrow s-eb">مسیر یک‌ساله</span><h2>از ثبت‌نام تا فینال ملی</h2><p class="muted">ساحل‌کاپ فقط یک مسابقه نیست؛ یک سال بازیکن‌ها، مربی‌ها، زمین‌ها و برندها را کنار هم نگه می‌دارد.</p></div>
    <ol class="steps s-steps">${SAHEL_ROAD.map(([t,d])=>`<li><b>${t}</b><span>${d}</span></li>`).join('')}</ol></section>
  <section class="lsec"><div class="sec-head"><span class="eyebrow s-eb">شبکهٔ ساحل‌کاپ</span><h2>زمین، مربی و آکادمی در شهر خودت</h2></div>
    <div class="feats">${SAHEL_NET.map(n=>`<div class="feat s-feat"><span class="s-i">${SAHEL_ICON[n.ic]}</span><h3>${n.t}</h3><p>${n.d}</p><span class="pill s-tag">${n.tag}</span></div>`).join('')}</div></section>
  <section class="lsec"><div class="sec-head"><span class="eyebrow s-eb">اپ ساحل‌کاپ</span><h2>همه‌چیز تورنمنت در یک اپ</h2><p class="muted">روی گوشی و کامپیوتر، بدون نصب. پنج بخش اصلی:</p></div>
    <div class="s-app">${SAHEL_APP.map(([ic,t,d],i)=>`<div class="s-app-i${i===2?' mid':''}"><span class="s-i">${SAHEL_ICON[ic]}</span><b>${t}</b><span>${d}</span></div>`).join('')}</div>
    <div class="s-live">
      <div class="card"><div class="row"><b>رقابت شهرها</b><span class="pill p-mute">نمونه</span></div>
        ${SAHEL_RANK.map(([n,p,w,c],i)=>`<div class="s-rank"><span class="n">${sahelFa(i+1)}</span><span class="av" style="background:${c}">${n[0]}</span><div><b>تیم ${n}</b><u><s style="width:${w}%;background:${c}"></s></u></div><span class="p">${p}<small>امتیاز</small></span></div>`).join('')}
        <p class="small muted" style="margin:0">امتیاز از تمرین‌های ثبت‌شده، چالش‌ها و رأی هوادارها جمع می‌شود.</p></div>
      <div class="card"><div class="row"><b>نتایج زنده · بخش آقایان</b><span class="pill p-mute">نمونه</span></div>
        <div class="s-br"><div class="s-col"><small>نیمه‌نهایی</small>${b.semis.map(([x,y])=>`<div class="s-match">${team(x,+x[1]>+y[1])}${team(y,+y[1]>+x[1])}</div>`).join('')}</div>
          <div class="s-col"><small>فینال</small><div class="s-match fin"><span class="s-live-dot">زنده</span>${team(b.final[0])}${team(b.final[1])}</div></div></div></div>
    </div></section>
  <section class="lsec" id="s-reg"><div class="sec-head"><span class="eyebrow s-eb">ثبت‌نام تیم</span><h2>تیمت را بساز</h2><p class="muted">ثبت‌نام را امتحان کن و کارت استوری تیمت را ببین.</p></div>
    <div class="card s-reg">${sahelRegForm()}</div></section>
  <section class="lsec" id="s-spons"><div class="sec-head"><span class="eyebrow s-eb">میزبان و اسپانسرها</span><h2>کنار ساحل‌کاپ دیده شو</h2><p class="muted">نام و لوگوی میزبان و اسپانسرها در همهٔ صفحه‌های اپ، زمین فینال و محتوای طول سال دیده می‌شود. جایگاه‌ها هنوز خالی‌اند.</p></div>
    <div class="s-spons">${SAHEL_SLOTS.map(([t,n,d,cls])=>`<div class="s-slot ${cls}"><span class="s-slot-n">${n}</span><b>${t}</b><span>${d}</span></div>`).join('')}</div></section>
  <section class="cta-band s-band"><h2>زمین، باشگاه یا برند ورزشی هستی؟</h2><p>میزبان، همکار یا اسپانسر ساحل‌کاپ شو و یک سال کنار بازیکن‌ها دیده شو.</p><span class="s-soon">فرم همکاری به‌زودی همین‌جا باز می‌شود</span></section>
  <p class="small muted" style="text-align:center;margin:0">طراحی و ساخت: مدیرت</p>`;
}
