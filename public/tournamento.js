// ---------- Tournamento (تورنمنتو): our competitions platform, starting with beach tennis; introduced on the landing page and at /tournamento ----------
// A sample of the platform as pitched to a host club: two prize events, sponsor groups, our role as main sponsor,
// the host club's role and gains, the competition app's screens and a team sign-up form that shows a story card.
// Nothing here is saved yet. Loaded before app.js; uses its helpers (esc, toEn) only at call time.
const TOURN_PATH='/tournamento';
const TOURN_ICON={
  court:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 5v14M3 12h18"/></svg>',
  cup:'<svg viewBox="0 0 24 24"><path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M10 17h4"/></svg>',
  home:'<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  match:'<svg viewBox="0 0 24 24"><circle cx="12" cy="15" r="6"/><path d="M8.5 3h7l-2 7h-3zM12 12.5v5M10 15h4"/></svg>',
  rank:'<svg viewBox="0 0 24 24"><path d="M9 21V9h6v12M3 21v-7h6M15 21v-9h6v9M2 21h20"/></svg>',
  user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  pair:'<svg viewBox="0 0 24 24"><circle cx="8" cy="7" r="3"/><circle cx="16" cy="7" r="3"/><path d="M2 20c.6-3.4 3-5.5 6-5.5s5.4 2.1 6 5.5M14.5 14.6c.5-.1 1-.1 1.5-.1 3 0 5.4 2.1 6 5.5"/></svg>',
  gear:'<svg viewBox="0 0 24 24"><ellipse cx="9" cy="8" rx="5" ry="6"/><path d="M12.5 12.5l6 7M8 4.5v7M5 8h8"/></svg>',
  drop:'<svg viewBox="0 0 24 24"><path d="M12 3c3.5 4.5 6 7.8 6 11a6 6 0 0 1-12 0c0-3.2 2.5-6.5 6-11z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/></svg>',
  star:'<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  hand:'<svg viewBox="0 0 24 24"><path d="M3 12l4-4 4 3 3-3 4 1 3 3-6 6-3-2-2 2-3-2z"/></svg>',
};
const tournMark=(cls='')=>`<span class="s-mark ${cls}" aria-hidden="true"><i></i><b></b></span>`;
// The two main events, with their total prize pools.
const TOURN_EVENTS=[
  {k:'gp',t:'مسابقه جایزه بزرگ',p:'۵۰۰ تا ۷۰۰',u:'میلیون تومان',d:'مسابقه‌ای ارزشمند با جوایز قابل توجه، برای ورزشکارانی که دنبال هدف، رقابت و دیده شدن هستند.'},
  {k:'ngp',t:'مسابقه جایزه بزرگ کشوری',p:'۱ میلیارد',u:'تومان به بالا',d:'بزرگ‌ترین رویداد پروژه در سطح کشور، برای رشد تنیس ساحلی و شناخته شدن بهترین‌ها.',big:1},
];
// Sponsors come from sport and sport-lifestyle brands, in two groups.
const TOURN_GROUPS=[
  {ic:'gear',t:'برندهای ورزشی و تجهیزات تخصصی',items:['تجهیزات ورزشی','پوشاک تخصصی','لوازم تمرینی']},
  {ic:'drop',t:'برندهای تغذیه و محصولات ورزشی',items:['پروتئین بار','نوشیدنی‌های ورزشی','محصولات انرژی‌زا','مکمل‌ها','خوراکی‌های تخصصی مثل پاستیل کراتین']},
];
const TOURN_GAINS=['حضور بیشتر ورزشکاران در مجموعه','معرفی و تبلیغ مجموعه','جذب بازیکنان، مربیان و علاقه‌مندان بیشتر','فرصت تبلیغاتی برای برندهای ورزشی','برگزاری رویدادهای باکیفیت و شاخص','زمینهٔ همکاری‌های بلندمدت در تنیس ساحلی'];
const TOURN_APP=[
  ['home','خانه','دو رویداد اصلی، جوایز و ثبت‌نام تیم.'],
  ['match','مسابقه‌ها','جدول مسابقه و نتایج زندهٔ هر رویداد.'],
  ['rank','رنکینگ','جدول تیم‌ها و بازیکن‌ها.'],
  ['user','پروفایل','آمار بازیکن و کارت استوری اینستاگرام.'],
];
// Sample data, shown with a "نمونه" label.
const TOURN_RANK=[['موج جنوب','۲٬۴۸۰',92,'#1F8E98'],['آفتاب','۲٬۱۱۵',78,'#1E5FAF'],['ساحل آبی','۱٬۸۹۰',70,'#36A3B5'],['شن داغ','۱٬۶۰۵',59,'#E5304B']];
const TOURN_BRACKET={semis:[[['موج جنوب','6'],['نسیم','3']],[['آفتاب','4'],['ساحل آبی','6']]],final:[['موج جنوب',''],['ساحل آبی','']]};

// Hero photo of a beach tennis player jumping for a smash, background removed (public/tournamento-player.webp).
const TOURN_PLAYER=`<img class="s-player" src="/tournamento-player.webp" width="764" height="1111" alt="بازیکن تنیس ساحلی آماده‌ی ضربه‌ی اسمش">`;
let tournDone=null;
const tournFa=(n,p=0)=>String(n).padStart(p,'0').replace(/\d/g,c=>'۰۱۲۳۴۵۶۷۸۹'[c]);
const tournI=k=>`<span class="s-i">${TOURN_ICON[k]}</span>`;

const tournTile=()=>`<button class="tile s-tile" data-tourn="1"><span class="ti s-ti">${TOURN_ICON.cup}</span><span class="tile-b"><span class="row" style="justify-content:flex-start;gap:6px"><span class="t">تورنمنتو · مسابقات تنیس ساحلی</span><span class="pill s-pill">پلتفرم جدید</span></span><span class="m">دو رویداد با جوایز بزرگ: مسابقه جایزه بزرگ و جایزه بزرگ کشوری، با ثبت‌نام تیم، نتایج زنده و رنکینگ در اپ</span></span></button>`;

// Two phone-sized samples of the competition app, drawn in HTML: the home screen and one event's page.
const tournNav=on=>`<div class="s-ph-nav">${TOURN_APP.map(([k])=>`<span class="${k===on?'on':''}">${TOURN_ICON[k]}</span>`).join('')}</div>`;
function tournPhone(){
  return `<div class="s-phone" aria-label="نمونهٔ صفحهٔ خانهٔ اپ تورنمنتو" role="img"><div class="s-scr">
    <div class="s-ph-top">${tournMark('sm')}<div><b>تورنمنتو</b><small>مسابقات تنیس ساحلی</small></div></div>
    ${TOURN_EVENTS.map(e=>`<div class="s-ph-ev${e.big?' big':''}"><small>${e.t}</small><b>${e.p} <i>${e.u}</i></b><span>مجموع جوایز</span><span class="s-ph-btn">ثبت‌نام تیم</span></div>`).join('')}
    <div class="s-ph-sp"><small>اسپانسر اصلی</small><span>تورنمنتو</span></div>
    ${tournNav('home')}
  </div></div>`;
}
function tournPhoneEvent(){
  const e=TOURN_EVENTS[1];
  return `<div class="s-phone flat" aria-label="نمونهٔ صفحهٔ رویداد در اپ" role="img"><div class="s-scr">
    <div class="s-ph-top"><span class="s-ph-back">›</span><div><b>${e.t}</b><small>رویداد کشوری</small></div></div>
    <div class="s-ph-ev big"><small>مجموع جوایز</small><b>${e.p} <i>${e.u}</i></b><span>محل برگزاری: مجموعهٔ میزبان</span></div>
    <div class="s-ph-list"><b>رنکینگ تیم‌ها · نمونه</b>${TOURN_RANK.slice(0,3).map(([n,p,w,c],i)=>`<div><span>${tournFa(i+1)}</span><em>${n}<u><s style="width:${w}%;background:${c}"></s></u></em><span>${p}</span></div>`).join('')}</div>
    <div class="s-ph-ad"><small>جایگاه اسپانسر</small><span>برند تغذیهٔ ورزشی</span></div>
    <span class="s-ph-btn big">ثبت‌نام در این رویداد</span>
    ${tournNav('match')}
  </div></div>`;
}

function tournStory(r){
  return `<div class="s-story" role="img" aria-label="کارت استوری اینستاگرام">
    <div class="s-story-top">${tournMark('sm')}<span>تورنمنتو · تنیس ساحلی</span></div>
    <div class="s-story-mid"><small>من با تیم</small><b>${esc(r.team)}</b><small>در ${esc(r.ev)} بازی می‌کنم</small></div>
    <div class="s-story-p">${esc(r.p1)} و ${esc(r.p2)} · ${esc(r.city)}</div>
    <div class="s-story-ft">مجموع جوایز ${esc(TOURN_EVENTS.find(e=>e.t===r.ev)?.p||'')} ${esc(TOURN_EVENTS.find(e=>e.t===r.ev)?.u||'')}</div>
  </div>`;
}

function tournRegForm(){
  if(tournDone)return `<div class="s-done">
    <div><span class="eyebrow s-eb">کارت استوری تیم</span><h3>تیم «${esc(tournDone.team)}» آماده است</h3>
      <p class="muted">بعد از ثبت‌نام، هر بازیکن این کارت را برای استوری اینستاگرامش می‌گیرد. این فقط نمونه است و چیزی ثبت نشد.</p>
      <button class="btn ghost s-ghost2" data-tournagain="1">یک تیم دیگر امتحان کن</button></div>
    ${tournStory(tournDone)}</div>`;
  return `<form class="f s-form" data-form="tournreg" novalidate>
    <label class="full">نام تیم<input name="team" required maxlength="30" placeholder="مثلاً موج جنوب"></label>
    <label>رویداد<select name="ev">${TOURN_EVENTS.map(e=>`<option>${e.t}</option>`).join('')}</select></label>
    <label>شهر<input name="city" required maxlength="30" placeholder="شهر تیم"></label>
    <fieldset class="full s-pl"><legend>بازیکن اول</legend><label>نام و نام خانوادگی<input name="p1" required maxlength="40"></label><label>موبایل<input name="m1" required inputmode="numeric" dir="ltr" placeholder="09xxxxxxxxx"></label></fieldset>
    <fieldset class="full s-pl"><legend>بازیکن دوم</legend><label>نام و نام خانوادگی<input name="p2" required maxlength="40"></label><label>موبایل<input name="m2" required inputmode="numeric" dir="ltr" placeholder="09xxxxxxxxx"></label></fieldset>
    <p class="full small s-err" id="s-err" role="alert" hidden></p>
    <button class="btn big full s-btn">ثبت‌نام نمونه و ساخت کارت استوری</button>
    <p class="full small muted" style="margin:0">نمونه است: اطلاعات جایی ذخیره نمی‌شود.</p>
  </form>`;
}

function tournSubmit(f){
  const fd=new FormData(f),g=k=>String(fd.get(k)||'').trim(),r={team:g('team'),ev:g('ev'),city:g('city'),p1:g('p1'),p2:g('p2'),m1:toEn(g('m1')).replace(/\D/g,''),m2:toEn(g('m2')).replace(/\D/g,'')};
  const err=!r.team?'نام تیم را بنویس.':!r.city?'شهر تیم را بنویس.':!r.p1||!r.p2?'نام هر دو بازیکن را بنویس.':!/^09\d{9}$/.test(r.m1)||!/^09\d{9}$/.test(r.m2)?'موبایل هر دو بازیکن باید ۱۱ رقم و با ۰۹ شروع شود.':r.m1===r.m2?'دو بازیکن یک تیم نمی‌توانند یک شماره داشته باشند.':'';
  if(err){const e=document.getElementById('s-err');if(e){e.textContent=err;e.hidden=false}return}
  tournDone=r;render();const s=document.getElementById('s-reg');if(s)s.scrollIntoView({block:'start'});
}

function scrTourn(){
  const b=TOURN_BRACKET,team=([n,s],w)=>`<div class="s-team${w?' win':''}"><span>${n}</span><b>${s?tournFa(s):'–'}</b></div>`;
  return `<div class="row"><span class="small muted">مدیرت › تورنمنتو</span><button class="lnk" data-landing="1">بازگشت به صفحهٔ اول</button></div>
  <section class="s-hero3">
    <div class="s-h3-color">
      <nav class="s-h3-nav"><span class="s-h3-logo">${tournMark('sm')}تورنمنتو</span><a href="#s-events">رویدادها</a><a href="#s-spons">اسپانسرها</a><a href="#s-club">همکاری</a><button data-tournapp="1">اپ مسابقات</button></nav>
      <div class="s-h3-t"><h1>تنیس ساحلی<br>رقابت شروع شد</h1>
        <div class="s-h3-stats"><div><b>۰۲</b><span>رویداد اصلی</span></div><div><b>۱ میلیارد+</b><span>تومان جایزه</span></div></div>
        <div class="s-h3-cta"><a class="s-h3-btn" href="#s-reg">ثبت‌نام تیم</a><button class="s-h3-btn line" data-tournapp="1">ورود به اپ</button></div></div>
    </div>
    <div class="s-h3-white">
      <button class="s-h3-next" data-tournapp="1"><span class="s-h3-next-l">بعدی</span><span class="s-h3-next-c"><small>رویداد ۲</small><b>جایزه بزرگ کشوری</b></span></button>
      <div class="s-h3-more"><b>+۸</b><span>رویداد<br>در سال جدید</span></div>
    </div>
    ${TOURN_PLAYER}
  </section>
  <p class="s-h3-lead">مسابقاتی ارزشمند با جوایز قابل توجه، برای هدف، انگیزه و فرصت دیده شدن ورزشکاران و رشد تنیس ساحلی در کشور.</p>
  <div class="s-season">${tournMark()}<h2>فصل اول تورنمنتو</h2></div>
  <section class="lsec" id="s-events">
    <div class="s-events">${TOURN_EVENTS.map((e,i)=>`<div class="s-ev${e.big?' big':''}"><span class="s-ev-tag">رویداد ${tournFa(i+1)}</span><h3>${e.t}</h3><div class="s-ev-p"><small>مجموع جوایز</small><b>${e.p}</b><span>${e.u}</span></div><p>${e.d}</p><a class="s-ev-go" href="#s-reg">ثبت‌نام تیم ←</a></div>`).join('')}</div>
    <p class="muted small" style="text-align:center;margin:10px 0 0">پروژه روی یک اپلیکیشن تخصصی برگزاری مسابقات ورزشی اجرا می‌شود.</p></section>
  <section class="lsec" id="s-roles"><div class="sec-head"><span class="eyebrow s-eb">نقش‌ها</span><h2>چه کسی چه کاری می‌کند</h2></div>
    <div class="s-roles">
      <div class="s-role main">${tournI('star')}<div><small>ما</small><b>اسپانسر اصلی</b><span>حمایت مالی و پشتیبانی از پروژه و اسپانسری اصلی مسابقات.</span></div></div>
      <div class="s-role">${tournI('court')}<div><small>مجموعهٔ ورزشی</small><b>میزبان و همکار اجرایی</b><span>برگزاری مسابقات در زمین‌های مجموعه.</span></div></div>
      <div class="s-role">${tournI('hand')}<div><small>برندها</small><b>اسپانسرهای تخصصی</b><span>فضای تبلیغاتی تخصصی برای دسترسی مستقیم به جامعهٔ ورزشکاران.</span></div></div>
    </div></section>
  <section class="s-diag" id="s-spons"><div class="s-diag-in">
    <div class="s-diag-h"><span class="eyebrow s-h2-eb">اسپانسری</span><h2>برندهای ورزش و سبک زندگی ورزشی</h2><p>فضای تبلیغاتی تخصصی برای دسترسی مستقیم به جامعهٔ ورزشکاران. این دو گروه، گروه‌های هدف ما برای جذب اسپانسر هستند.</p></div>
    <div class="s-groups">${TOURN_GROUPS.map((g,i)=>`<div class="s-group">${tournI(g.ic)}<h3>${g.t}</h3><div class="s-chips">${g.items.map(x=>`<span>${x}</span>`).join('')}</div></div>`).join('')}</div>
  </div></section>
  <section class="lsec"><div class="sec-head"><span class="eyebrow s-eb">اپ مسابقات</span><h2>پنل مسابقه برای بازیکن‌ها</h2><p class="muted">ثبت‌نام، جدول، نتایج و رنکینگ هر دو رویداد در یک اپ، روی گوشی و کامپیوتر.</p><button class="btn s-btn" data-tournapp="1">دیدن اپ مسابقات</button></div>
    <div class="s-panel">${tournPhoneEvent()}<div class="s-app">${TOURN_APP.map(([ic,t,d],i)=>`<div class="s-app-i${i===1?' mid':''}">${tournI(ic)}<b>${t}</b><span>${d}</span></div>`).join('')}</div></div>
    <div class="s-live">
      <div class="card"><div class="row"><b>رنکینگ تیم‌ها</b><span class="pill p-mute">نمونه</span></div>
        ${TOURN_RANK.map(([n,p,w,c],i)=>`<div class="s-rank"><span class="n">${tournFa(i+1)}</span><span class="av" style="background:${c}">${n[0]}</span><div><b>${n}</b><u><s style="width:${w}%;background:${c}"></s></u></div><span class="p">${p}<small>امتیاز</small></span></div>`).join('')}</div>
      <div class="card"><div class="row"><b>نتایج زنده · جایزه بزرگ</b><span class="pill p-mute">نمونه</span></div>
        <div class="s-br"><div class="s-col"><small>نیمه‌نهایی</small>${b.semis.map(([x,y])=>`<div class="s-match">${team(x,+x[1]>+y[1])}${team(y,+y[1]>+x[1])}</div>`).join('')}</div>
          <div class="s-col"><small>فینال</small><div class="s-match fin"><span class="s-live-dot">زنده</span>${team(b.final[0])}${team(b.final[1])}</div></div></div></div>
    </div></section>
  <section class="lsec" id="s-club"><div class="sec-head"><h2>همکاری با مجموعهٔ ورزشی</h2></div>
    <div class="s-clubcard"><div class="s-club-t"><span class="eyebrow s-eb">برای مجموعهٔ میزبان</span><h3>مسابقات در زمین‌های مجموعهٔ شما</h3>
      <p class="muted">مجموعهٔ شما میزبان و همکار اجرایی است و ما حمایت مالی و اسپانسری اصلی مسابقات را بر عهده داریم.</p>
      <ol class="s-gains">${TOURN_GAINS.map(g=>`<li>${g}</li>`).join('')}</ol></div>
      <div class="s-club-map" aria-hidden="true"><svg viewBox="0 0 320 240"><rect width="320" height="240" fill="#ECEFEA"/><path d="M0 60h320M0 150h320M90 0v240M220 0v240M0 210l320-90" stroke="#fff" stroke-width="10"/>
        <rect x="112" y="78" width="88" height="60" rx="4" fill="#E9DCC0" stroke="#0d0f10" stroke-width="3"/><path d="M156 78v60M112 108h88" stroke="#0d0f10" stroke-width="2"/>
        <path d="M30 220 L70 170 L110 182 L150 122 L196 140 L232 88 L290 40" stroke="#0d0f10" stroke-width="4" fill="none" stroke-linejoin="round"/>
        <circle cx="30" cy="220" r="8" fill="#3FB0BA"/><circle cx="290" cy="40" r="9" fill="#3FB0BA" stroke="#0d0f10" stroke-width="3"/></svg>
        <span class="s-map-pin">مجموعهٔ میزبان</span></div></div></section>
  <section class="lsec" id="s-reg"><div class="sec-head"><span class="eyebrow s-eb">ثبت‌نام تیم</span><h2>تیمت را بساز</h2><p class="muted">ثبت‌نام را امتحان کن و کارت استوری تیمت را ببین.</p></div>
    <div class="card s-reg">${tournRegForm()}</div></section>
  <section class="s-band2"><div><h2>فقط دو مسابقه نیست</h2><p>بستری برای انگیزهٔ ورزشکاران، دسترسی مستقیم برندها به جامعهٔ ورزشی و بهره‌مندی مجموعه‌های ورزشی.</p></div><span class="s-soon">خوشحال می‌شویم این مسیر را با مجموعهٔ شما آغاز کنیم</span></section>
  <p class="small muted" style="text-align:center;margin:0">طراحی و ساخت: مدیرت</p>`;
}

// ---------- The competition app itself, at /tournamento/app: what players use to sign up, follow both events and see results ----------
// Full-screen, app-like shell (sidebar on desktop, bottom bar on phones). Every number in it is sample data.
const TOURN_TEAMS=[['موج جنوب','#1F8E98'],['آفتاب','#1E5FAF'],['ساحل آبی','#36A3B5'],['شن داغ','#E5304B'],['نسیم','#7B5CD6'],['صدف','#D9822B'],['طوفان','#0d0f10'],['مرجان','#C2417A']];
const TOURN_DRAW=[ // per event: quarter-finals, semi-finals, final; [teamA, teamB, scoreA, scoreB]
  {q:[[0,7,6,2],[3,4,4,6],[1,6,6,3],[2,5,6,4]],s:[[0,4,6,3],[1,2,'','']],f:[[0,null,'','']]},
  {q:[[1,5,6,1],[0,6,6,4],[2,7,3,6],[3,4,6,2]],s:[[1,0,'',''],[7,3,'','']],f:[[null,null,'','']]},
];
const TOURN_PLAN=[['۱۶:۰۰','زمین ۱','آفتاب','ساحل آبی','live'],['۱۷:۳۰','زمین ۲','موج جنوب','برندهٔ نیمه‌نهایی ۲','next'],['۱۴:۳۰','زمین ۱','موج جنوب','نسیم','done'],['۱۳:۰۰','زمین ۲','شن داغ','نسیم','done']];
const TOURN_TAB=[['home','خانه'],['events','مسابقه‌ها'],['rank','رنکینگ'],['team','تیم من'],['reg','ثبت‌نام']];
TOURN_ICON.plus='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>';
TOURN_ICON.bell='<svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>';
TOURN_ICON.share='<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>';
TOURN_ICON.team=TOURN_ICON.pair;TOURN_ICON.events=TOURN_ICON.match;TOURN_ICON.reg=TOURN_ICON.plus;
const sApp={tab:'home',ev:1,sub:'draw'};
const sT=i=>i==null?null:TOURN_TEAMS[i];
const sAv=(i,sz='')=>{const t=sT(i);return t?`<span class="sa-av ${sz}" style="background:${t[1]}">${t[0][0]}</span>`:`<span class="sa-av ${sz} empty">؟</span>`};
function tournAppAct(d){
  if(d.sapp==='tab')sApp.tab=d.v;else if(d.sapp==='ev'){sApp.ev=+d.v;sApp.tab='events'}else if(d.sapp==='sub')sApp.sub=d.v;else if(d.sapp==='site'){goPage('tourn');return}
  render();const m=document.querySelector('.sa-main');if(m)m.scrollTop=0;
}
const sBtn=(act,v,html,cls='')=>`<button class="${cls}" data-sapp="${act}" data-v="${v}">${html}</button>`;

function saHome(){
  return `<div class="sa-welcome"><div class="sa-w-t"><small>خوش آمدی، علی رضایی</small><h2>تنیس ساحلی<br>رقابت شروع شد</h2><p>ثبت‌نام فصل اول تورنمنتو باز است. رویدادت را انتخاب کن و تیمت را ثبت کن.</p>
    <div class="sa-w-stats"><div><b>۰۲</b><span>رویداد اصلی</span></div><div><b>۱ میلیارد+</b><span>تومان جایزه</span></div><div><b>+۸</b><span>رویداد در سال جدید</span></div></div>
    <div class="sa-w-cta">${sBtn('tab','reg','ثبت‌نام تیم','sa-btn white')}${sBtn('tab','events','جدول و نتایج','sa-btn line')}</div></div>${TOURN_PLAYER}</div>
  <div class="sa-evs">${TOURN_EVENTS.map((e,i)=>`<div class="sa-ev${e.big?' big':''}"><div class="sa-ev-top"><span class="sa-chip on">ثبت‌نام باز است</span><span class="sa-chip">${i?'کشوری':'جایزه بزرگ'}</span></div>
    <h3>${e.t}</h3><div class="sa-prize"><small>مجموع جوایز</small><b>${e.p}</b><span>${e.u}</span></div>
    <div class="sa-ev-meta"><span>${tournFa(i?64:48)} تیم ثبت‌نام کرده</span><span>محل: مجموعهٔ میزبان</span></div>
    <div class="sa-ev-act">${sBtn('ev',i,'جدول و نتایج','sa-btn ghost')}${sBtn('tab','reg','ثبت‌نام','sa-btn')}</div></div>`).join('')}</div>
  <div class="sa-grid2"><div class="sa-card"><div class="sa-h"><b>بازی‌های امروز</b><span class="sa-chip">نمونه</span></div>${TOURN_PLAN.slice(0,3).map(saPlanRow).join('')}</div>
    <div class="sa-card"><div class="sa-h"><b>تیم من</b>${sBtn('tab','team','همه','sa-lnk')}</div>
      <div class="sa-myteam">${sAv(0,'lg')}<div><b>موج جنوب</b><span>علی رضایی و محمد کریمی</span></div></div>
      <div class="sa-stats"><div><b>۶</b><span>بازی</span></div><div><b>۵</b><span>برد</span></div><div><b>۲٬۴۸۰</b><span>امتیاز</span></div><div><b>۱</b><span>رنک</span></div></div>
      <div class="sa-next"><small>بازی بعدی · ۱۷:۳۰ · زمین ۲</small><b>فینال مسابقه جایزه بزرگ کشوری</b></div></div></div>
  <div class="sa-spons"><div class="sa-sp main"><small>اسپانسر اصلی</small><b>تورنمنتو</b></div><div class="sa-sp"><small>جایگاه اسپانسر</small><b>برند تجهیزات ورزشی</b></div><div class="sa-sp"><small>جایگاه اسپانسر</small><b>برند تغذیهٔ ورزشی</b></div></div>`;
}
function saPlanRow([tm,ct,a,b,st]){
  const lab=st==='live'?'<span class="sa-live">زنده</span>':st==='next'?'<span class="sa-chip">بعدی</span>':'<span class="sa-chip mute">تمام شد</span>';
  return `<div class="sa-plan"><div class="sa-plan-t"><b>${tm}</b><span>${ct}</span></div><div class="sa-plan-m"><span>${a}</span><i>مقابل</i><span>${b}</span></div>${lab}</div>`;
}
function saMatch([a,b,x,y],fin){
  const w=x!==''&&y!==''?(+x>+y?0:1):-1,row=(i,s,win)=>`<div class="sa-m-t${win?' win':''}">${sAv(i,'sm')}<span>${sT(i)?sT(i)[0]:'منتظر نتیجه'}</span><b>${s===''?'–':tournFa(s)}</b></div>`;
  const live=!fin&&x===''&&a!=null&&b!=null;
  return `<div class="sa-m${fin?' fin':''}">${live?'<span class="sa-live abs">زنده</span>':''}${row(a,x,w===0)}${row(b,y,w===1)}</div>`;
}
function saEvents(){
  const e=TOURN_EVENTS[sApp.ev],d=TOURN_DRAW[sApp.ev];
  const subs=[['draw','جدول'],['plan','برنامه'],['teams','تیم‌ها']];
  return `<div class="sa-seg">${TOURN_EVENTS.map((x,i)=>sBtn('ev',i,x.t,i===sApp.ev?'on':'')).join('')}</div>
  <div class="sa-evhead${e.big?' big':''}"><div><span class="sa-chip on">در حال برگزاری</span><h2>${e.t}</h2><span>محل برگزاری: زمین‌های مجموعهٔ میزبان</span></div><div class="sa-prize"><small>مجموع جوایز</small><b>${e.p}</b><span>${e.u}</span></div></div>
  <div class="sa-tabs">${subs.map(([k,t])=>sBtn('sub',k,t,k===sApp.sub?'on':'')).join('')}</div>
  ${sApp.sub==='draw'?`<div class="sa-card sa-drawwrap"><div class="sa-draw"><div class="sa-col"><small>یک‌چهارم نهایی</small>${d.q.map(m=>saMatch(m)).join('')}</div><div class="sa-col"><small>نیمه‌نهایی</small>${d.s.map(m=>saMatch(m)).join('')}</div><div class="sa-col"><small>فینال</small>${d.f.map(m=>saMatch(m,1)).join('')}<div class="sa-cup">${TOURN_ICON.cup}<span>قهرمان</span></div></div></div><p class="sa-note">نمونه: جدول و نتایج با شروع رویداد به‌طور زنده پر می‌شود.</p></div>`
  :sApp.sub==='plan'?`<div class="sa-card">${TOURN_PLAN.map(saPlanRow).join('')}</div>`
  :`<div class="sa-teams">${TOURN_TEAMS.map((t,i)=>`<div class="sa-card sa-tm">${sAv(i,'lg')}<b>${t[0]}</b><span>${tournFa(2)} بازیکن</span></div>`).join('')}</div>`}`;
}
function saRank(){
  const pts=[2480,2115,1890,1605,1420,1310,1180,990],tr=['+۲','+۱','–','-۲','+۳','–','-۱','–'];
  return `<div class="sa-card"><div class="sa-h"><b>رنکینگ تیم‌ها · فصل اول</b><span class="sa-chip">نمونه</span></div>
  <div class="sa-table"><div class="sa-tr head"><span>#</span><span>تیم</span><span>بازی</span><span>برد</span><span>امتیاز</span><span>تغییر</span></div>
  ${TOURN_TEAMS.map((t,i)=>`<div class="sa-tr${i===0?' me':''}"><span>${tournFa(i+1)}</span><span class="sa-tn">${sAv(i,'sm')}${t[0]}</span><span>${tournFa(8-i%3)}</span><span>${tournFa(Math.max(1,6-i))}</span><b>${tournFa(pts[i].toLocaleString('en').replace(',','٬'))}</b><span class="${tr[i][0]==='+'?'up':tr[i][0]==='-'?'dn':''}">${tr[i]}</span></div>`).join('')}</div></div>`;
}
function saTeam(){
  return `<div class="sa-teamhead">${sAv(0,'xl')}<div><small>تیم من</small><h2>موج جنوب</h2><span>مسابقه جایزه بزرگ کشوری · رنک ۱</span></div></div>
  <div class="sa-grid2"><div class="sa-card"><div class="sa-h"><b>بازیکن‌ها</b></div>${[['علی رضایی','کاپیتان'],['محمد کریمی','بازیکن']].map(([n,r])=>`<div class="sa-pl"><span class="sa-av" style="background:#2A78B5">${n[0]}</span><div><b>${n}</b><span>${r}</span></div></div>`).join('')}
    <div class="sa-stats"><div><b>۶</b><span>بازی</span></div><div><b>۵</b><span>برد</span></div><div><b>۱</b><span>باخت</span></div><div><b>۲٬۴۸۰</b><span>امتیاز</span></div></div>
    <div class="sa-h" style="margin-top:6px"><b>بازی‌های اخیر</b></div>${TOURN_PLAN.slice(1,4).map(saPlanRow).join('')}</div>
    <div class="sa-card sa-storybox"><div class="sa-h"><b>کارت استوری تیم</b>${sBtn('tab','team',TOURN_ICON.share+' اشتراک','sa-lnk')}</div>${tournStory({team:'موج جنوب',ev:TOURN_EVENTS[1].t,city:'کیش',p1:'علی رضایی',p2:'محمد کریمی'})}</div></div>`;
}
function saReg(){
  return `<div class="sa-card"><div class="sa-h"><b>ثبت‌نام تیم</b><span class="sa-chip">نمونه</span></div>
  <ol class="sa-steps"><li class="on">رویداد</li><li class="on">تیم</li><li class="on">بازیکن‌ها</li><li>تأیید</li></ol><div id="s-reg">${tournRegForm()}</div></div>`;
}
function scrTournApp(){
  const t=sApp.tab,title=Object.fromEntries(TOURN_TAB)[t];
  const body=t==='events'?saEvents():t==='rank'?saRank():t==='team'?saTeam():t==='reg'?saReg():saHome();
  const nav=TOURN_TAB.map(([k,n])=>sBtn('tab',k,`${TOURN_ICON[k]||''}<span>${n}</span>`,k===t?'on':'')).join('');
  return `<div class="sa-shell">
    <aside class="sa-side"><div class="sa-logo">${tournMark()}<div><b>تورنمنتو</b><small>اپ مسابقات تنیس ساحلی</small></div></div>
      <nav class="sa-nav">${nav}</nav>
      <div class="sa-side-sp"><small>اسپانسر اصلی</small><b>تورنمنتو</b><span>جایگاه اسپانسرهای همکار</span></div>
      ${sBtn('site','1','معرفی تورنمنتو ←','sa-lnk side')}</aside>
    <div class="sa-main"><header class="sa-top"><div class="sa-logo m">${tournMark('sm')}<b>تورنمنتو</b></div><h1>${title}</h1><div class="sa-top-r"><span class="sa-ic">${TOURN_ICON.bell}<i></i></span><span class="sa-av" style="background:#2A78B5">ع</span></div></header>
      <div class="sa-body">${body}</div></div>
    <nav class="sa-bnav">${nav}</nav></div>`;
}
