// ---------- constants ----------
const ROLES={owner:'مالک',gm:'مدیر کل',manager:'مدیر',team:'تیم',branch:'مالک شعبه',specialist:'متخصص'};
const ICON={
  home:'<svg viewBox="0 0 24 24"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>',
  tasks:'<svg viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/></svg>',
  money:'<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>',
  ideas:'<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z"/></svg>',
  branches:'<svg viewBox="0 0 24 24"><path d="M3 21V9l9-6 9 6v12"/><path d="M9 21v-6h6v6"/></svg>',
  content:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></svg>',
  report:'<svg viewBox="0 0 24 24"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h6M9 17h4"/></svg>',
  order:'<svg viewBox="0 0 24 24"><path d="M3 7h18l-2 12H5z"/><path d="M8 7a4 4 0 0 1 8 0"/></svg>',
  income:'<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
  appts:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/></svg>',
  myappts:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M9 15l2 2 4-4"/></svg>',
  clients:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c.8-3.5 3.6-5.5 7-5.5s6.2 2 7 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .7 3.4 2.6 4 5.5"/></svg>',
  earn:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5v11"/></svg>',
  stock:'<svg viewBox="0 0 24 24"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
  ship:'<svg viewBox="0 0 24 24"><path d="M2 6h12v10H2zM14 9h4l4 4v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
  ssales:'<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
  sorders:'<svg viewBox="0 0 24 24"><path d="M3 7h18l-2 12H5z"/><path d="M8 7a4 4 0 0 1 8 0"/></svg>',
  customers:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c.8-3.5 3.6-5.5 7-5.5s6.2 2 7 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .7 3.4 2.6 4 5.5"/></svg>',
  fsales:'<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
  rdash:'<svg viewBox="0 0 24 24"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>',
  rhome:'<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
  pos:'<svg viewBox="0 0 24 24"><path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>',
  rsell:'<svg viewBox="0 0 24 24"><path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>',
  kitchen:'<svg viewBox="0 0 24 24"><path d="M6 13h12v2a6 6 0 0 1-12 0zM4 13h16M9 4c0 2 2 2 2 4M14 4c0 2 2 2 2 4"/></svg>',
  menu:'<svg viewBox="0 0 24 24"><path d="M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M8 9h8M8 13h6"/></svg>',
  jobs:'<svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>',
  myjobs:'<svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>',
  parts:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>',
  nasieh:'<svg viewBox="0 0 24 24"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h4"/></svg>',
  checks:'<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 14h6M15 10h3"/></svg>',
  ghome:'<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
  gsell:'<svg viewBox="0 0 24 24"><path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>',
  gstock:'<svg viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M12 21 8 9l4-6 4 6z"/></svg>',
  edash:'<svg viewBox="0 0 24 24"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>',
  listings:'<svg viewBox="0 0 24 24"><path d="M3 21V10l9-7 9 7v11"/><path d="M9 21v-6h6v6"/></svg>',
  buyers:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c.8-3.5 3.6-5.5 7-5.5s6.2 2 7 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .7 3.4 2.6 4 5.5"/></svg>',
  visits:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M12 13v4M10 15h4"/></svg>',
  edeals:'<svg viewBox="0 0 24 24"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h6M9 17h4"/></svg>',
  plans:'<svg viewBox="0 0 24 24"><path d="M7 3c-2.5 0-4 2-4 4.5 0 2 1 3.5 1.5 6S5 21 7 21c1.5 0 1.7-4 3-5.5.6-.7 1.4-.7 2 0 1.3 1.5 1.5 5.5 3 5.5 2 0 2-5 2.5-7.5S21 9.5 21 7.5C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3Z"/></svg>',
  cdash:'<svg viewBox="0 0 24 24"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>',
  ccars:'<svg viewBox="0 0 24 24"><path d="M5 17h14M3 13l2-6h14l2 6v4h-2M5 17H3v-4"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/></svg>',
  leads:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c.8-3.5 3.6-5.5 7-5.5s6.2 2 7 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .7 3.4 2.6 4 5.5"/></svg>',
  cvisits:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 3v7M4.5 16l5.8-3M19.5 16l-5.8-3"/></svg>',
  cdeals:'<svg viewBox="0 0 24 24"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h6M9 17h4"/></svg>',
  pshare:'<svg viewBox="0 0 24 24"><path d="M12 3v9l7 4"/><circle cx="12" cy="12" r="9"/></svg>',
  cost:'<svg viewBox="0 0 24 24"><path d="M12 3v18M7 21h10M4 7h16M4 7l-3 7a3 3 0 0 0 6 0zM20 7l-3 7a3 3 0 0 0 6 0z"/></svg>',
  payments:'<svg viewBox="0 0 24 24"><path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
};
const NAV={
  owner:[['home','فروش'],['tasks','کارها'],['money','مالی'],['ideas','ایده‌ها']],
  gm:[['home','فروش'],['tasks','کارها'],['branches','شعبه‌ها'],['content','محتوا']],
  manager:[['tasks','کارها'],['report','ثبت فروش'],['order','سفارش کالا']],
  team:[['tasks','کارها'],['report','ثبت فروش'],['order','سفارش کالا']],
  branch:[['tasks','کارها'],['report','ثبت فروش'],['order','سفارش کالا'],['payments','پرداخت‌ها']],
};
const APPT_ROLES={salon:{owner:'مالک سالن',front:'پذیرش',staff:'آرایشگر',specialist:'متخصص'},clinic:{owner:'مدیر کلینیک',front:'منشی',staff:'پزشک',specialist:'متخصص'},dental:{owner:'مالک کلینیک',front:'منشی',staff:'دندانپزشک',specialist:'متخصص'}};
const isMed=()=>ws&&(ws.type==='clinic'||ws.type==='dental');
const SHOP_ROLES={owner:'مالک',manager:'مدیر فروش',warehouse:'انباردار',support:'پشتیبان',specialist:'متخصص'};
const SHOP_ST=['جدید','در انتظار پرداخت','پرداخت‌شده','بسته‌بندی','ارسال‌شده','تحویل‌شده','مرجوعی','لغو'];
const PAID_ST=['پرداخت‌شده','بسته‌بندی','ارسال‌شده','تحویل‌شده'];
const SHOP_CH=['اینستاگرام','سایت','دیجی‌کالا','باسلام','تلگرام'];
const SHIP=['پست','تیپاکس','پیک','حضوری'];
const CAFE_ROLES={owner:'مالک',manager:'مدیر کافه',cashier:'صندوقدار',waiter:'گارسون',kitchen:'باریستا و بار',specialist:'متخصص'};
const REST_ROLES={owner:'مالک',manager:'مدیر سالن',cashier:'صندوقدار',waiter:'گارسون',kitchen:'آشپزخانه',specialist:'متخصص'};
const REPAIR_ROLES={owner:'مالک',reception:'پذیرش',tech:'تعمیرکار',specialist:'متخصص'};
const RETAIL_ROLES={owner:'مالک',seller:'فروشنده',specialist:'متخصص'};
const GOLD_ROLES={owner:'مالک',seller:'فروشنده',specialist:'متخصص'};
const RE_ROLES={owner:'مدیر املاک',agent:'مشاور',specialist:'متخصص'};
const BLD_TYPES=['building','complex'];
const BLD_ROLES={owner:'مدیر ساختمان',board:'هیئت مدیره',accountant:'حسابدار',staff:'سرایدار و نگهبان',specialist:'متخصص'};
const BLD_COLS=['people','units','dues','tickets','notices','costs','tasks','ideas','salaries'];
const BLD_COST_CATS=['نظافت','آسانسور','آب و برق و گاز مشاع','نگهبانی و سرایداری','تعمیرات و نگهداری','باغبانی','بیمه و عوارض','سایر'];
const costCats=()=>ws&&BLD_TYPES.includes(ws.type)?BLD_COST_CATS:COST_CATS;
const CAR_ROLES={owner:'مدیر نمایشگاه',seller:'فروشنده',partner:'شریک',specialist:'کارشناس فنی'};
const PAY_TYPES=['حقوق ماهانه','درصدی','پروژه‌ای','ساعتی'];
const LBL={salon:{client:'مشتری',clients:'مشتریان',staff:'آرایشگر',note:'یادداشت (مثلاً فرمول رنگ)'},clinic:{client:'بیمار',clients:'بیماران',staff:'پزشک',note:'یادداشت ویزیت'},dental:{client:'بیمار',clients:'بیماران',staff:'دندانپزشک',note:'یادداشت درمان'}};
const srcPill=x=>x&&x.source==='سایت'?' <span class="pill p-info">از سایت</span>':'';
const APPT_ST=['رزرو','تأیید شده','انجام‌شده','لغو','نیامد'];
const TYPE_LABEL={store:'فروشگاه',shop:'فروشگاه آنلاین',cafe:'کافه',restaurant:'رستوران',repair:'تعمیرگاه',retail:'مغازه',dental:'کلینیک دندانپزشکی',gold:'طلافروشی',realestate:'املاک',cars:'نمایشگاه ماشین',salon:'سالن زیبایی',clinic:'کلینیک',building:'مجتمع مسکونی',complex:'مجتمع تجاری'};
const STORE_COLS=['people','products','sales','orders','payments','tasks','ideas','content','costs','salaries'];
const APPT_COLS=['people','services','clients','appointments','inventory','purchases','tasks','ideas','costs','salaries'];
const DENTAL_COLS=[...APPT_COLS,'plans'];
const CAR_COLS=['people','cars','clients','visits','cdeals','checks','tasks','ideas','costs','salaries'];
const SHOP_COLS=['people','products','sorders','tasks','ideas','costs','salaries'];
const FOOD_COLS=['people','menu','forders','inventory','purchases','tasks','ideas','costs','salaries','closings'];
const REPAIR_COLS=['people','jobs','parts','tasks','ideas','costs','salaries'];
const RETAIL_COLS=['people','products','rsales','ledger','checks','tasks','ideas','costs','salaries','closings'];
const GOLD_COLS=['people','products','gsales','ledger','checks','tasks','ideas','costs','salaries','closings'];
const RE_COLS=['people','listings','clients','visits','deals','tasks','ideas','costs','salaries'];
const colsFor=t=>[...new Set([...colsFor0(t),'ledger','members','smslog'])];
const colsFor0=t=>({store:STORE_COLS,shop:SHOP_COLS,cafe:FOOD_COLS,restaurant:FOOD_COLS,repair:REPAIR_COLS,retail:RETAIL_COLS,gold:GOLD_COLS,realestate:RE_COLS,dental:DENTAL_COLS,cars:CAR_COLS,building:BLD_COLS,complex:BLD_COLS}[t]||APPT_COLS);
let ws=null, workspaces=[], unsubs=[];
const L=k=>(ws&&ws.labels&&ws.labels[k])||(LBL[ws&&ws.type]||LBL.salon)[k];
const rolesOf=()=>({...baseRoles(ws.type),...(ws.roleLabels||{})});
const baseRoles=type=>({store:ROLES,shop:SHOP_ROLES,cafe:CAFE_ROLES,restaurant:REST_ROLES,repair:REPAIR_ROLES,retail:RETAIL_ROLES,gold:GOLD_ROLES,realestate:RE_ROLES,cars:CAR_ROLES,building:BLD_ROLES,complex:{...BLD_ROLES,owner:'مدیر مجتمع',staff:'نگهبان و خدمات'}}[type]||APPT_ROLES[type]||{});
const roleLabel=r=>rolesOf()[r]||r;
const DESK=['accountant','owner','gm','manager','front','reception','cashier','seller','agent','support'];
function navFor(r){const n=navBase(r);if(!DESK.includes(r))return n;return [...n,...(n.some(x=>x[0]==='debts')?[]:[['debts','',1]]),...(BLD_TYPES.includes(ws.type)?[]:[['club','',1]])]}
function navBase(r){if(r==='specialist')return [['tasks','کارها']];
  if(ws.type==='store')return NAV[r]||NAV.team;
  if(ws.type==='shop'){
    if(r==='owner')return [['ssales','فروش'],['sorders','سفارش‌ها'],['stock','انبار'],['money','مالی'],['tasks','کارها']];
    if(r==='manager')return [['ssales','فروش'],['sorders','سفارش‌ها'],['stock','انبار'],['tasks','کارها']];
    if(r==='warehouse')return [['ship','ارسال'],['stock','انبار'],['tasks','کارها']];
    return [['sorders','سفارش‌ها'],['customers','مشتریان'],['tasks','کارها']];}
  if(ws.type==='cafe'||ws.type==='restaurant'){const k=ws.type==='cafe'?'بار':'آشپزخانه';
    if(r==='owner')return [['fsales','فروش'],['pos','سفارش'],['menu','منو و انبار'],['cost','کاست'],['money','مالی'],['tasks','کارها']];
    if(r==='manager')return [['pos','سفارش'],['kitchen',k],['menu','منو و انبار'],['cost','کاست'],['fsales','فروش'],['tasks','کارها']];
    if(r==='kitchen')return [['kitchen',k],['menu','منو و انبار'],['tasks','کارها']];
    return [['pos','سفارش'],['kitchen',k],['tasks','کارها']];}
  if(ws.type==='repair'){
    if(r==='owner')return [['rdash','داشبورد'],['jobs','پذیرش'],['parts','قطعات'],['money','مالی'],['tasks','کارها']];
    if(r==='reception')return [['jobs','پذیرش'],['parts','قطعات'],['tasks','کارها']];
    return [['myjobs','کارهای من'],['parts','قطعات'],['tasks','کارها']];}
  if(ws.type==='retail'){
    if(r==='owner')return [['rhome','فروش'],['nasieh','نسیه'],['stock','انبار'],['money','مالی'],['tasks','کارها'],['rsell','',1],['checks','',1]];
    return [['rsell','فروش'],['nasieh','نسیه'],['stock','انبار'],['tasks','کارها']];}
  if(ws.type==='gold'){
    if(r==='owner')return [['ghome','فروش'],['gstock','ویترین'],['nasieh','نسیه'],['money','مالی'],['tasks','کارها'],['gsell','',1],['checks','',1],['gprofit','',1]];
    return [['gsell','فاکتور'],['gstock','ویترین'],['nasieh','نسیه'],['tasks','کارها']];}
  if(ws.type==='cars'){
    if(r==='owner')return [['cdash','داشبورد'],['ccars','ماشین‌ها'],['leads','مشتریان'],['cdeals','فروش'],['tasks','کارها'],['cvisits','',1],['checks','',1],['money','',1],['cprofit','',1]];
    if(r==='partner')return [['pshare','سهم من'],['ccars','ماشین‌ها'],['tasks','کارها']];
    return [['ccars','ماشین‌ها'],['leads','مشتریان'],['cvisits','تست‌درایو'],['cdeals','فروش'],['tasks','کارها']];}
  if(BLD_TYPES.includes(ws.type)){
    if(r==='owner'||r==='gm')return [['bdash','داشبورد'],['units','واحدها'],['dues','شارژ'],['tickets','درخواست‌ها'],['money','هزینه‌ها'],['tasks','کارها']];
    if(r==='board')return [['bdash','داشبورد'],['dues','شارژ'],['money','هزینه‌ها'],['tickets','درخواست‌ها'],['tasks','کارها']];
    if(r==='accountant')return [['dues','شارژ'],['money','هزینه‌ها'],['units','واحدها'],['tickets','درخواست‌ها'],['tasks','کارها']];
    return [['tickets','درخواست‌ها'],['tasks','کارها']];}
  if(ws.type==='realestate'){
    if(r==='owner')return [['edash','داشبورد'],['listings','فایل‌ها'],['buyers','مشتریان'],['visits','بازدید'],['tasks','کارها'],['edeals','',1],['money','',1]];
    return [['listings','فایل‌ها'],['buyers','مشتریان'],['visits','بازدید'],['edeals','قرارداد'],['tasks','کارها']];}
  if(ws.type==='dental'){
    if(r==='owner')return [['income','درآمد'],['appts','نوبت‌ها'],['plans','طرح درمان'],['clients','بیماران'],['money','مالی'],['tasks','کارها'],['cost','',1]];
    if(r==='front')return [['appts','نوبت‌ها'],['plans','طرح درمان'],['clients','بیماران'],['tasks','کارها']];
    return [['myappts','نوبت‌های من'],['plans','بیماران من'],['earn','درآمد من'],['tasks','کارها']];}
  if(r==='owner')return [['income','درآمد'],['appts','نوبت‌ها'],['clients',L('clients')],['money','مالی'],['tasks','کارها'],['cost','',1]];
  if(r==='front')return [['appts','نوبت‌ها'],['clients',L('clients')],['tasks','کارها']];
  return [['myappts','نوبت‌های من'],['earn','درآمد من'],['tasks','کارها']];}
const P=x=>'workspaces/'+ws.id+'/'+x;
const D=x=>db.doc(P(x)), C=x=>db.collection(P(x));
const catsFor=()=>BLD_TYPES.includes(ws.type)?['تعمیرات','نظافت','آسانسور','تأسیسات','مالی و شارژ','جلسه و ساکنین','سایر']:ws.type==='store'?CATS:ws.type==='shop'?['سفارش‌ها','ارسال','انبار','اینستاگرام','سایت','مالی','سایر']:ws.type==='cafe'||ws.type==='restaurant'?['سالن','آشپزخانه و بار','خرید و انبار','نظافت','اینستاگرام','مالی','سایر']:ws.type==='repair'?['پذیرش','تعمیر','قطعات','مشتریان','مالی','سایر']:ws.type==='retail'?['فروش','خرید و انبار','چک و بدهی','مالی','سایر']:ws.type==='gold'?['فروش','ویترین و ساخت','نسیه و چک','مالی','سایر']:ws.type==='cars'?['خرید ماشین','فروش','تعمیر و آماده‌سازی','انتقال سند','مالی','سایر']:ws.type==='realestate'?['فایل‌ها','مشتریان','بازدید','قرارداد','مالی','سایر']:['پذیرش و نوبت','خرید و انبار',L('clients'),'مالی','اینستاگرام','سایر'];
const CENTRAL='مرکزی';
const CHANNELS=['حضوری','سایت','اینستاگرام'];
const ORDER_ST=['ثبت‌شده','در حال آماده‌سازی','ارسال‌شده','تحویل‌شده'];
const CONTENT_ST=['ایده','در حال تولید','آماده انتشار','منتشرشده'];
Object.assign(ICON,{bdash:ICON.edash,units:ICON.listings,dues:ICON.nasieh,tickets:ICON.jobs});
const PLATFORMS=['پست اینستاگرام','ریلز','استوری','سایت'];
const CATS=['فروشگاه','شعبه‌ها','سایت','اینستاگرام','مالی','پرداخت','سایر'];
const REPEAT={none:'یک‌بار',daily:'روزانه',weekly:'هفتگی',monthly:'ماهانه'};
const COST_CATS=['خرید و تأمین','حمل‌ونقل','قبوض','اجاره','تبلیغات','پذیرایی','سایر'];
const JMONTHS=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];

const state={};const resetState=()=>[...new Set(['ledger','members','smslog','rsales','gsales','sorders','jobs','cdeals','deals','clients','appointments','forders','plans','checks','purchases','inventory',...STORE_COLS,...APPT_COLS,...SHOP_COLS,...FOOD_COLS,...REPAIR_COLS,...RETAIL_COLS,...GOLD_COLS,...RE_COLS,...DENTAL_COLS,...CAR_COLS,...BLD_COLS])].forEach(c=>state[c]=[]);resetState();
const ui={day:null,staffF:'همه',q:'',period:'today',source:'all',from:'',to:'',taskTab:'received',taskCat:'همه',moneyTab:'costs',salMonth:null,pnlMonth:null,contentSt:'همه'};
let db=null, me=null, armed=null, loaded=new Set();

// ---------- helpers ----------
const fmtN=n=>Math.round(+n||0).toLocaleString('fa-IR');
const fmtT=n=>{n=+n||0;const a=Math.abs(n);if(a>=1e9)return (n/1e9).toLocaleString('fa-IR',{maximumFractionDigits:2})+' میلیارد';if(a>=1e6)return (n/1e6).toLocaleString('fa-IR',{maximumFractionDigits:1})+' میلیون';return fmtN(n)};
const iso=d=>{const x=new Date(d);x.setMinutes(x.getMinutes()-x.getTimezoneOffset());return x.toISOString().slice(0,10)};
const TODAY=iso(new Date());
const addDays=(s,k)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+k);return iso(d)};
const addMonths=(s,k)=>{const d=new Date(s+'T12:00:00');d.setMonth(d.getMonth()+k);return iso(d)};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const opts=(arr,v)=>arr.map(o=>Array.isArray(o)?`<option value="${esc(o[0])}"${o[0]===v?' selected':''}>${esc(o[1])}</option>`:`<option${o===v?' selected':''}>${esc(o)}</option>`).join('');
const jfmt=new Intl.DateTimeFormat('en-US-u-ca-persian',{year:'numeric',month:'numeric',day:'numeric'});
const jcache={};
function jp(s){if(jcache[s])return jcache[s];const p={};try{jfmt.formatToParts(new Date(s+'T12:00:00')).forEach(x=>{if(x.type!=='literal')p[x.type]=parseInt(x.value,10)})}catch(e){}return jcache[s]={y:p.year,m:p.month,d:p.day}}
const jkey=s=>{const p=jp(s);return p.y+'-'+String(p.m).padStart(2,'0')};
const jd=(s,o={day:'numeric',month:'long'})=>{if(!s)return '';try{return new Intl.DateTimeFormat('fa-IR-u-ca-persian',o).format(new Date(s+'T12:00:00'))}catch(e){return s}};
const monthLabel=k=>{const [y,m]=k.split('-').map(Number);return JMONTHS[m-1]+' '+y.toLocaleString('fa-IR',{useGrouping:false})};
const rel=s=>{if(!s)return '';const diff=Math.round((new Date(s+'T12:00:00')-new Date(TODAY+'T12:00:00'))/864e5);if(diff===0)return 'امروز';if(diff===1)return 'فردا';if(diff===-1)return 'دیروز';return diff<0?fmtN(-diff)+' روز پیش':fmtN(diff)+' روز دیگر'};
function monthStart(s){let d=s;const k=jkey(s);while(jkey(addDays(d,-1))===k)d=addDays(d,-1);return d}
function yearStart(s){let d=monthStart(s);while(jp(addDays(d,-1)).y===jp(s).y)d=monthStart(addDays(d,-1));return d}
const person=id=>state.people.find(p=>p.id===id);
const pname=id=>{const p=person(id);return p?p.name:'—'};
const saleAmt=s=>(+s.qty||0)*(+s.price||0);
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>t.hidden=true,1800)}
const empty=t=>`<div class="empty">${t}</div>`;
// Opens a printable receipt with a link that can be sent to the customer.
const rcptBtn=(col,id,label='رسید')=>`<button class="lnk" data-receipt="${col}/${id}">${label}</button>`;
// Mirrors server/policy.js: only managers delete records that carry money; others cancel instead.
const MONEY_COLS=new Set(['sales','orders','payments','sorders','forders','rsales','gsales','ledger','checks','cdeals','deals','plans','dues','costs','purchases','salaries','jobs','appointments','products','menu','inventory','parts','services','cars','listings','units','members']);
const DELETERS={dues:['owner','gm','accountant'],costs:['owner','gm','manager','accountant'],salaries:['owner','gm']};
const canDel=col=>!me||!MONEY_COLS.has(col)||(DELETERS[col]||['owner','gm','manager']).includes(me.role);
const delBtn=(col,id,label='حذف')=>{if(!canDel(col))return '';const on=armed===col+'/'+id;return `<button class="lnk del ${on?'armed':''}" data-del="${col}/${id}">${on?'حذف شود؟':label}</button>`};
const myBranch=()=>me?.role==='branch'?(me.branch||me.name):CENTRAL;
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

document.getElementById('today').textContent=jd(TODAY,{weekday:'long',day:'numeric',month:'long',year:'numeric'});

// ---------- tasks logic ----------
const isLate=t=>!t.done&&t.due&&t.due<TODAY;
function myTasks(){
  if(!me) return {received:[],sent:[],mine:[]};
  const T=state.tasks;
  return {
    received:T.filter(t=>t.to===me.id&&t.from!==me.id),
    sent:T.filter(t=>t.from===me.id&&t.to!==me.id),
    mine:T.filter(t=>t.from===me.id&&t.to===me.id),
  };
}
function nextDue(t){const base=t.due&&t.due>TODAY?t.due:(t.due||TODAY);if(t.repeat==='daily')return addDays(base,1);if(t.repeat==='weekly')return addDays(base,7);if(t.repeat==='monthly')return addMonths(base,1);return null}
function canSendTo(p){if(!me||p.id===me.id)return false;const lead=['owner','gm','manager','front','reception'];if(lead.includes(me.role))return true;return lead.includes(p.role)}

// ---------- sales logic ----------
function inSource(s,src){const br=s.branch||CENTRAL;if(src==='central')return br===CENTRAL&&s.channel==='حضوری';if(src==='online')return s.channel==='سایت'||s.channel==='اینستاگرام';if(src==='city')return br!==CENTRAL;return true}
function range(){
  if(ui.period==='today') return [TODAY,TODAY];
  if(ui.period==='month') return [monthStart(TODAY),TODAY];
  if(ui.period==='year') return [yearStart(TODAY),TODAY];
  const f=ui.from||monthStart(TODAY), t=ui.to||TODAY; return f<=t?[f,t]:[t,f];
}
function buckets([f,t]){
  if(ui.period==='today'){const ds=[...Array(7)].map((_,i)=>addDays(TODAY,i-6));return {keyOf:s=>s.date,keys:ds,label:d=>jd(d,{day:'numeric'}),now:TODAY,range:[ds[0],TODAY]}}
  const days=Math.round((new Date(t)-new Date(f))/864e5)+1;
  if(ui.period==='year'||days>31){const keys=[];let d=f;while(d<=t){const k=jkey(d);if(!keys.includes(k))keys.push(k);d=addDays(d,1)}return {keyOf:s=>jkey(s.date),keys,label:k=>JMONTHS[+k.split('-')[1]-1].slice(0,3),now:jkey(TODAY),range:[f,t]}}
  const keys=[];let d=f;while(d<=t){keys.push(d);d=addDays(d,1)}return {keyOf:s=>s.date,keys,label:d=>jd(d,{day:'numeric'}),now:TODAY,range:[f,t]};
}

// ---------- screens ----------
function scrHome(){
  const [f,t]=range();
  const rows=state.sales.filter(s=>s.date>=f&&s.date<=t&&inSource(s,ui.source));
  const total=rows.reduce((a,s)=>a+saleAmt(s),0), pairs=rows.reduce((a,s)=>a+(+s.qty||0),0);
  const b=buckets([f,t]);
  const chartRows=state.sales.filter(s=>s.date>=b.range[0]&&s.date<=b.range[1]&&inSource(s,ui.source));
  const sums={};chartRows.forEach(s=>{const k=b.keyOf(s);sums[k]=(sums[k]||0)+saleAmt(s)});
  const max=Math.max(1,...b.keys.map(k=>sums[k]||0));
  const step=b.keys.length>16?Math.ceil(b.keys.length/8):1;
  const byProd={};rows.forEach(s=>{const p=byProd[s.product]||(byProd[s.product]={q:0,a:0});p.q+=+s.qty||0;p.a+=saleAmt(s)});
  const prod=Object.entries(byProd).sort((x,y)=>y[1].a-x[1].a);
  const byBr={};rows.forEach(s=>{const k=(s.branch||CENTRAL)===CENTRAL?(s.channel==='حضوری'?'شعبه مرکزی':'آنلاین ('+s.channel+')'):s.branch;byBr[k]=(byBr[k]||0)+saleAmt(s)});
  const br=Object.entries(byBr).sort((x,y)=>y[1]-x[1]);
  const mt=myTasks(), openRec=mt.received.filter(x=>!x.done), lateMine=[...mt.received,...mt.mine].filter(isLate);
  const periodLabel={today:'امروز',month:'این ماه ('+JMONTHS[jp(TODAY).m-1]+')',year:'امسال',custom:jd(f)+' تا '+jd(t)}[ui.period];
  return `
  ${openRec.length||lateMine.length?`<button class="card" data-go="tasks" style="text-align:start;cursor:pointer;border-color:${lateMine.length?'var(--bad)':'var(--line)'}"><div class="row"><span class="t">${fmtN(openRec.length)} کار دریافتی باز</span>${lateMine.length?`<span class="pill p-bad">${fmtN(lateMine.length)} عقب‌افتاده</span>`:''}</div></button>`:''}
  <div class="seg" role="group" aria-label="بازه">${[['today','روز'],['month','ماه'],['year','سال'],['custom','بازه دلخواه']].map(([k,l])=>`<button data-period="${k}" aria-pressed="${ui.period===k}">${l}</button>`).join('')}</div>
  ${ui.period==='custom'?`<div class="row" style="flex-wrap:nowrap"><label class="small muted" style="flex:1">از<input type="date" id="rf" value="${f}" style="width:100%;background:var(--surface);border:1px solid var(--line);border-radius:9px;padding:6px"></label><label class="small muted" style="flex:1">تا<input type="date" id="rt" value="${t}" style="width:100%;background:var(--surface);border:1px solid var(--line);border-radius:9px;padding:6px"></label></div>`:''}
  <div class="chips" role="group" aria-label="منبع فروش">${[['all','همه'],['central','شعبه مرکزی'],['online','آنلاین'],['city','شعبه‌های شهر']].map(([k,l])=>`<button class="chip" data-source="${k}" aria-pressed="${ui.source===k}">${l}</button>`).join('')}</div>
  <div class="kpis">
    <div class="kpi wide"><span class="lab">فروش ${periodLabel}</span><span class="val">${fmtT(total)} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">${fmtN(pairs)} جفت · ${fmtN(rows.length)} فاکتور</span></div>
  </div>
  <section class="card"><div class="row"><h3>${ui.period==='today'?'۷ روز اخیر':'روند فروش'}</h3><span class="small muted">میلیون تومان</span></div>
    ${chartRows.length?`<div class="bars" role="img" aria-label="نمودار فروش">${b.keys.map((k,i)=>`<div class="bar ${k===b.now?'now':''}" title="${fmtN(sums[k]||0)} تومان"><span>${sums[k]&&b.keys.length<=16?(sums[k]/1e6).toLocaleString('fa-IR',{maximumFractionDigits:0}):''}</span><i style="height:${Math.round((sums[k]||0)/max*90)}px"></i><span>${i%step===0||k===b.now?esc(b.label(k)):''}</span></div>`).join('')}</div>`:empty('در این بازه فروشی ثبت نشده است.')}
  </section>
  ${br.length>1?`<section class="card"><h3>به تفکیک شعبه و کانال</h3><ul class="list">${br.map(([k,v])=>`<li><span class="grow t">${esc(k)}</span><span class="num">${fmtT(v)}</span></li>`).join('')}</ul></section>`:''}
  <section class="card"><div class="row"><h3>گزارش محصولات</h3><span class="small muted">${periodLabel}</span></div>
    ${prod.length?`<div class="tbl-wrap"><table class="tbl"><thead><tr><th>محصول</th><th>تعداد</th><th>مبلغ (تومان)</th></tr></thead><tbody>${prod.map(([p,v])=>`<tr><td>${esc(p)}</td><td class="num">${fmtN(v.q)}</td><td class="num">${fmtT(v.a)}</td></tr>`).join('')}</tbody></table></div>`:empty('محصولی در این بازه فروخته نشده است.')}
  </section>`;
}

function taskItem(t){
  const other=ui.taskTab==='received'?'از '+pname(t.from):ui.taskTab==='sent'?'برای '+pname(t.to):'';
  return `<li class="${t.done?'done':''} ${isLate(t)?'late':''}">
    <input type="checkbox" class="chk" ${t.done?'checked':''} data-toggle="${t.id}" aria-label="انجام شد">
    <div class="grow"><div class="t">${esc(t.title)}</div>
      <div class="m">${[other,t.due?jd(t.due)+' · '+rel(t.due):'بدون موعد',t.category].filter(Boolean).map(esc).join(' · ')}</div>
      ${t.note?`<div class="m">${esc(t.note)}</div>`:''}</div>
    <div style="display:grid;gap:4px;justify-items:end">${isLate(t)?'<span class="pill p-bad">عقب‌افتاده</span>':''}${t.repeat&&t.repeat!=='none'?`<span class="pill p-info">${REPEAT[t.repeat]}</span>`:''}${t.from===me.id?delBtn('tasks',t.id):''}</div>
  </li>`;
}
function scrTasks(){
  const mt=myTasks();
  let list=mt[ui.taskTab]||[];
  if(ui.taskCat!=='همه') list=list.filter(t=>t.category===ui.taskCat);
  const open=list.filter(t=>!t.done).sort((a,b)=>isLate(b)-isLate(a)||(a.due||'9').localeCompare(b.due||'9'));
  const done=list.filter(t=>t.done).sort((a,b)=>(b.doneAt||0)-(a.doneAt||0)).slice(0,15);
  const targets=state.people.filter(canSendTo);
  const isLead=['owner','gm','manager','front','reception'].includes(me.role);
  const cnt=k=>mt[k].filter(t=>!t.done).length;
  const tabs=[['received','دریافتی'],['sent',isLead?'ارسالی':'درخواست‌های من'],['mine','کارهای خودم']];
  const catsUsed=['همه',...catsFor().filter(c=>[...mt.received,...mt.sent,...mt.mine].some(t=>t.category===c))];
  return `
  <details class="add"${state._openAdd==='task'?' open':''}><summary>${isLead?'کار جدید':'کار یا درخواست جدید'}</summary>
    <form class="f" data-form="task">
      <label class="full">عنوان<input id="tk-title" name="title" required placeholder="${me.role==='owner'?'مثلاً پیگیری چک تأمین‌کننده':me.role==='branch'?'مثلاً ارسال کاتالوگ جدید':'مثلاً یادآوری پرداخت قسط'}"></label>
      <label>برای<select id="tk-to" name="to"><option value="${me.id}">خودم</option>${targets.map(p=>`<option value="${p.id}">${esc(p.name)} · ${roleLabel(p.role)}</option>`).join('')}</select></label>
      <label>موعد<input type="date" id="tk-due" name="due" value="${TODAY}"></label>
      <label>تکرار<select id="tk-repeat" name="repeat">${opts(Object.entries(REPEAT))}</select></label>
      <label>دسته<select id="tk-cat" name="category">${opts(catsFor())}</select></label>
      <label class="full">توضیح<input id="tk-note" name="note" placeholder="اختیاری"></label>
      <button class="btn full">ثبت کار</button>
    </form></details>
  <div class="seg" role="group">${tabs.map(([k,l])=>`<button data-tasktab="${k}" aria-pressed="${ui.taskTab===k}">${l}${cnt(k)?' ('+fmtN(cnt(k))+')':''}</button>`).join('')}</div>
  ${catsUsed.length>2?`<div class="chips">${catsUsed.map(c=>`<button class="chip" data-taskcat="${c}" aria-pressed="${ui.taskCat===c}">${c}</button>`).join('')}</div>`:''}
  <section class="card">${open.length?`<ul class="list">${open.map(taskItem).join('')}</ul>`:empty(ui.taskTab==='received'?'کاری برایت فرستاده نشده است.':ui.taskTab==='sent'?'هنوز کاری برای کسی نفرستاده‌ای.':'کار شخصی بازی نداری. مسئولیت‌های تکراری‌ات را با «تکرار» ثبت کن.')}</section>
  ${done.length?`<section class="card"><h3 class="muted">انجام‌شده</h3><ul class="list">${done.map(taskItem).join('')}</ul></section>`:''}`;
}

// ---------- monthly profit & loss ----------
const PNL_ROLES=['owner','gm','accountant','board'];
function pnlMonths(n=12){const out=[];let f=monthStart(TODAY),t=addDays(monthStart(addDays(f,40)),-1);
  for(let i=0;i<n;i++){out.push({k:jkey(f),f,t});t=addDays(f,-1);f=monthStart(t)}return out}
function pnlData(f,t,k){
  const inR=d=>d&&d>=f&&d<=t, inc=[], exp=[], ty=ws.type;
  const line=(arr,label,rows)=>{rows=rows.filter(r=>+r.amount);if(rows.length)arr.push({label,amount:rows.reduce((a,r)=>a+r.amount,0),rows})};
  const S=c=>state[c]||[];
  if(ty==='cafe'||ty==='restaurant'){
    line(inc,'فروش سفارش‌ها',S('forders').filter(o=>fValid(o)&&inR(o.date)).map(o=>({date:o.date,title:(o.kind||'سفارش')+(o.table?' · میز '+o.table:''),amount:itemsTotal(o)})));
    line(exp,'خرید مواد اولیه',S('purchases').filter(x=>inR(x.date)).map(x=>({date:x.date,title:x.name||'خرید',amount:+x.total||0})));
  }else if(ty==='retail'){
    const rs=S('rsales').filter(s=>inR(s.date));
    line(inc,'فروش',rs.map(s=>({date:s.date,title:s.customer||'فروش',amount:+s.amount||0})));
    line(exp,'بهای تمام‌شده کالای فروخته‌شده',rs.map(s=>({date:s.date,title:s.customer||'فروش',amount:(s.items||[]).reduce((a,i)=>a+(+i.qty||0)*(+i.cost||0),0)})));
  }else if(ty==='shop'){
    line(inc,'فروش سفارش‌ها',S('sorders').filter(o=>isPaidO(o)&&inR(o.date)).map(o=>({date:o.date,title:(o.customer||'سفارش')+(o.channel?' · '+o.channel:''),amount:oTotal(o)})));
  }else if(ty==='store'){
    line(inc,'فروش',S('sales').filter(s=>inR(s.date)).map(s=>({date:s.date,title:s.product||'فروش',amount:saleAmt(s)})));
  }else if(ty==='gold'){
    line(inc,'فروش طلا',gSold().filter(s=>inR(s.date)).map(s=>({date:s.date,title:s.name||'فاکتور',amount:+s.amount||0})));
    line(exp,'خرید طلای کهنه',S('gsales').filter(s=>s.kind==='خرید'&&inR(s.date)).map(s=>({date:s.date,title:s.name||s.customer||'خرید',amount:+s.amount||0})));
  }else if(ty==='repair'){
    const del=S('jobs').filter(j=>j.status==='تحویل‌شده'&&inR(j.deliveredOn||j.date));
    line(inc,'تعمیرات تحویل‌شده',del.map(j=>({date:j.deliveredOn||j.date,title:(j.device||'تعمیر')+' · '+(j.code||''),amount:jAmt(j)})));
    line(exp,'قطعات مصرفی',del.map(j=>({date:j.deliveredOn||j.date,title:(j.device||'تعمیر')+' · '+(j.code||''),amount:+j.partsCost||0})));
  }else if(ty==='cars'){
    const ds=S('cdeals').filter(d=>inR(d.date));
    line(inc,'سود معاملات ماشین',ds.map(d=>({date:d.date,title:d.title||d.buyer||'معامله',amount:dealProfit(d)})));
    line(exp,'سهم فروشنده‌ها',ds.map(d=>({date:d.date,title:d.title||d.buyer||'معامله',amount:Math.round((+d.commission||0)*(+d.agentShare||0)/100)})));
  }else if(ty==='realestate'){
    line(inc,'کمیسیون قراردادها',S('deals').filter(d=>inR(d.date)).map(d=>({date:d.date,title:d.title||d.kind||'قرارداد',amount:+d.commission||0})));
  }else if(BLD_TYPES.includes(ty)){
    line(inc,'شارژ وصول‌شده',S('dues').filter(d=>d.paidOn?inR(d.paidOn):(d.paid&&d.month===k)).map(d=>({date:d.paidOn||f,title:'واحد '+(d.unitNo||''),amount:d.paid?+d.amount||0:+d.paidAmt||0})));
  }else{
    line(inc,'نوبت‌های انجام‌شده',S('appointments').filter(a=>isDone(a)&&inR(a.date)).map(a=>({date:a.date,title:(a.service||'نوبت')+(a.client?' · '+a.client:''),amount:+a.price||0})));
    if(ty==='dental'){const rows=[];S('plans').forEach(p=>(p.payments||[]).forEach(x=>{if(inR(x.date))rows.push({date:x.date,title:'طرح درمان '+(p.client||p.title||''),amount:+x.amount||0})}));line(inc,'پرداخت طرح درمان',rows)}
  }
  const byCat={};S('costs').filter(c=>inR(c.date)).forEach(c=>(byCat[c.category||'سایر']=byCat[c.category||'سایر']||[]).push({date:c.date,title:c.title||'',amount:+c.amount||0}));
  Object.entries(byCat).forEach(([c,rows])=>line(exp,'هزینه · '+c,rows));
  line(exp,'حقوق تیم',S('salaries').filter(s=>s.month===k).map(s=>({date:f,title:s.person||'',amount:+s.amount||0})));
  const ti=inc.reduce((a,x)=>a+x.amount,0), te=exp.reduce((a,x)=>a+x.amount,0);
  return {inc,exp,ti,te,net:ti-te};
}
function pnlBody(tabs){
  const months=pnlMonths(), m=months.find(x=>x.k===ui.pnlMonth)||months[0], d=pnlData(m.f,m.t,m.k);
  const six=months.slice(0,6).map(x=>({x,net:pnlData(x.f,x.t,x.k).net}));
  const max=Math.max(1,...six.map(y=>Math.abs(y.net)));
  const lines=(arr)=>arr.length?`<ul class="list">${arr.map(x=>`<li><div class="grow"><div class="t">${esc(x.label)}</div><div class="m">${fmtN(x.rows.length)} ردیف</div></div><span class="num">${fmtN(x.amount)}</span></li>`).join('')}</ul>`:'<p class="small muted">موردی ثبت نشده است.</p>';
  return `${tabs}
  <div class="chips">${months.map(x=>`<button class="chip" data-pnlmonth="${x.k}" aria-pressed="${x.k===m.k}">${monthLabel(x.k)}</button>`).join('')}</div>
  <div class="kpis">
    <div class="kpi wide ${d.net<0?'alert':''}"><span class="lab">${d.net<0?'زیان':'سود'} ${monthLabel(m.k)}</span><span class="val">${fmtT(Math.abs(d.net))} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">درآمد منهای هزینه‌های ثبت‌شده</span></div>
    <div class="kpi"><span class="lab">درآمد</span><span class="val">${fmtT(d.ti)}</span><span class="hint">تومان</span></div>
    <div class="kpi"><span class="lab">هزینه</span><span class="val">${fmtT(d.te)}</span><span class="hint">تومان</span></div>
  </div>
  <section class="card"><div class="row"><h3>درآمد</h3><span class="num small">${fmtN(d.ti)}</span></div>${lines(d.inc)}</section>
  <section class="card"><div class="row"><h3>هزینه</h3><span class="num small">${fmtN(d.te)}</span></div>${lines(d.exp)}</section>
  <section class="card"><h3>شش ماه اخیر</h3><ul class="list">${six.map(({x,net})=>`<li><span class="grow t">${monthLabel(x.k)}</span><span class="small muted" style="flex:0 0 35%"><span style="display:inline-block;height:6px;border-radius:3px;background:${net<0?'var(--bad,#c0392b)':'var(--ok,#2e8b57)'};width:${Math.round(Math.abs(net)/max*100)}%"></span></span><span class="num">${net<0?'−':''}${fmtN(Math.abs(net))}</span></li>`).join('')}</ul></section>
  <button class="btn" data-pnlcsv="${m.k}" style="width:100%">دانلود فایل اکسل برای حسابدار (CSV)</button>
  <p class="small muted">فایل شامل خلاصه سود و زیان و ریز همه ردیف‌های درآمد و هزینه همین ماه است و در اکسل با فارسی درست باز می‌شود. درآمد بر اساس فروش و پرداخت‌های ثبت‌شده در پنل حساب شده است.</p>`;
}
function pnlCsv(k){
  const m=pnlMonths().find(x=>x.k===k);if(!m)return;
  const d=pnlData(m.f,m.t,m.k), q=v=>{v=String(v??'');return /[",\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
  const jn=x=>{const p=jp(x);return p.y+'/'+String(p.m).padStart(2,'0')+'/'+String(p.d).padStart(2,'0')};
  const out=[['گزارش سود و زیان',ws.name||'',monthLabel(k)],['از',jn(m.f),'تا',jn(m.t)],[],['بخش','شرح','مبلغ (تومان)']];
  d.inc.forEach(x=>out.push(['درآمد',x.label,x.amount]));out.push(['','جمع درآمد',d.ti]);
  d.exp.forEach(x=>out.push(['هزینه',x.label,x.amount]));out.push(['','جمع هزینه',d.te]);
  out.push(['',d.net<0?'زیان':'سود',d.net],[],['بخش','دسته','تاریخ','تاریخ میلادی','شرح','مبلغ (تومان)']);
  [['درآمد',d.inc],['هزینه',d.exp]].forEach(([s,arr])=>arr.forEach(x=>x.rows.slice().sort((a,b)=>String(a.date).localeCompare(String(b.date))).forEach(r=>out.push([s,x.label,jn(r.date),r.date,r.title,r.amount]))));
  const blob=new Blob(['﻿'+out.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='smarto-pnl-'+k+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
}

function scrMoney(){
  const tabs=`<div class="seg">${[['costs','هزینه‌ها'],['debts','بدهکاران'],['salaries','حقوق تیم'],...(PNL_ROLES.includes(me.role)?[['pnl','سود و زیان']]:[])].map(([k,l])=>`<button data-moneytab="${k}" aria-pressed="${ui.moneyTab===k}">${l}</button>`).join('')}</div>`;
  if(ui.moneyTab==='debts')return tabs+debtsBody();
  if(ui.moneyTab==='pnl'&&PNL_ROLES.includes(me.role))return pnlBody(tabs);
  if(ui.moneyTab==='costs'){
    const ms=monthStart(TODAY);
    const today=state.costs.filter(c=>c.date===TODAY).reduce((a,c)=>a+(+c.amount||0),0);
    const month=state.costs.filter(c=>c.date>=ms&&c.date<=TODAY).reduce((a,c)=>a+(+c.amount||0),0);
    const rows=[...state.costs].sort((a,b)=>b.date.localeCompare(a.date)||(b.createdAt||0)-(a.createdAt||0)).slice(0,40);
    const groups={};rows.forEach(c=>(groups[c.date]=groups[c.date]||[]).push(c));
    return `${tabs}
    <div class="kpis"><div class="kpi"><span class="lab">هزینه امروز</span><span class="val">${fmtT(today)}</span><span class="hint">تومان</span></div><div class="kpi"><span class="lab">هزینه ${JMONTHS[jp(TODAY).m-1]}</span><span class="val">${fmtT(month)}</span><span class="hint">تومان</span></div></div>
    <details class="add"><summary>ثبت هزینه</summary><form class="f" data-form="cost">
      <label class="full">شرح<input id="co-title" name="title" required placeholder="مثلاً کرایه پیک"></label>
      <label>مبلغ (تومان)<input id="co-amount" name="amount" type="number" min="0" step="1000" required></label>
      <label>دسته<select id="co-cat" name="category">${opts(costCats())}</select></label>
      <label class="full">تاریخ<input type="date" id="co-date" name="date" value="${TODAY}"></label>
      <button class="btn full">ثبت هزینه</button></form></details>
    ${rows.length?Object.entries(groups).map(([d,cs])=>`<section class="card"><div class="row"><h3>${jd(d,{weekday:'long',day:'numeric',month:'long'})}</h3><span class="num small">${fmtT(cs.reduce((a,c)=>a+(+c.amount||0),0))}</span></div><ul class="list">${cs.map(c=>`<li><div class="grow"><div class="t">${esc(c.title)}</div><div class="m">${esc(c.category)}</div></div><span class="num">${fmtN(c.amount)}</span>${delBtn('costs',c.id)}</li>`).join('')}</ul></section>`).join(''):empty('هزینه‌های روزانه مثل کرایه پیک و قبوض را این‌جا ثبت کن.')}`;
  }
  const months=[...new Set([jkey(TODAY),...state.salaries.map(s=>s.month)])].sort().reverse();
  const m=ui.salMonth||months[0];
  const rows=state.salaries.filter(s=>s.month===m);
  const total=rows.reduce((a,s)=>a+(+s.amount||0),0), paid=rows.filter(s=>s.paid).reduce((a,s)=>a+(+s.amount||0),0);
  const named=new Set(rows.map(s=>s.person));
  const missing=state.people.filter(p=>p.payType==='حقوق ماهانه'&&+p.pay>0&&!named.has(p.name));
  return `${tabs}
  ${missing.length?`<button class="btn" data-fillsal="${m}" style="justify-self:start">ثبت حقوق ${fmtN(missing.length)} نفر از روی قرارداد تیم</button>`:''}
  <div class="chips">${months.map(k=>`<button class="chip" data-salmonth="${k}" aria-pressed="${k===m}">${monthLabel(k)}</button>`).join('')}</div>
  <div class="kpis"><div class="kpi"><span class="lab">جمع حقوق ${JMONTHS[+m.split('-')[1]-1]}</span><span class="val">${fmtT(total)}</span><span class="hint">تومان</span></div><div class="kpi ${total-paid>0?'alert':''}"><span class="lab">پرداخت‌نشده</span><span class="val">${fmtT(total-paid)}</span><span class="hint">تومان</span></div></div>
  <details class="add"><summary>افزودن حقوق</summary><form class="f" data-form="salary">
    <label class="full">نام<input id="sa-person" name="person" required list="peopleNames" placeholder="نام عضو تیم"></label>
    <label>مبلغ (تومان)<input id="sa-amount" name="amount" type="number" min="0" step="10000" required></label>
    <label>ماه<select id="sa-month" name="month">${opts(months.map(k=>[k,monthLabel(k)]),m)}</select></label>
    <button class="btn full">ثبت</button></form>
    <datalist id="peopleNames">${state.people.filter(p=>p.role!=='owner'&&p.role!=='branch').map(p=>`<option value="${esc(p.name)}">`).join('')}</datalist></details>
  <section class="card">${rows.length?`<ul class="list">${rows.map(s=>`<li class="${s.paid?'done':''}"><input type="checkbox" class="chk" ${s.paid?'checked':''} data-paid="salaries/${s.id}" aria-label="پرداخت شد"><div class="grow"><div class="t">${esc(s.person)}</div><div class="m">${s.paid?'پرداخت شد':'پرداخت نشده'}</div></div><span class="num">${fmtN(s.amount)}</span>${delBtn('salaries',s.id)}</li>`).join('')}</ul>`:empty('برای این ماه حقوقی ثبت نشده است.')}</section>
  <p class="small muted" style="margin:0">این بخش فقط برای نقش مالک نمایش داده می‌شود.</p>`;
}

function scrIdeas(){
  const rows=[...state.ideas].filter(i=>!i.converted).sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));
  const conv=state.ideas.filter(i=>i.converted).length;
  return `<details class="add" open><summary>ایده جدید</summary><form class="f" data-form="idea"><label class="full">ایده<textarea id="id-text" name="text" required placeholder="مثلاً باشگاه مشتریان با تخفیف خرید دوم"></textarea></label><button class="btn full">ثبت ایده</button></form></details>
  <section class="card">${rows.length?`<ul class="list">${rows.map(i=>`<li><div class="grow"><div class="t">${esc(i.text)}</div><div class="m">${esc(pname(i.by))} · ${jd(iso(new Date(i.createdAt||Date.now())))}</div></div><div style="display:grid;justify-items:end"><button class="lnk" data-convert="${i.id}">تبدیل به کار</button>${delBtn('ideas',i.id)}</div></li>`).join('')}</ul>`:empty('ایده‌هایی که به ذهنت می‌رسد این‌جا بنویس تا گم نشوند.')}</section>
  ${conv?`<p class="small muted" style="margin:0">${fmtN(conv)} ایده به کار تبدیل شده است.</p>`:''}`;
}

function balances(){
  const brs=[...new Set([...state.people.filter(p=>p.role==='branch').map(p=>p.branch||p.name),...state.orders.map(o=>o.branch).filter(b=>b&&b!==CENTRAL)])];
  return brs.map(b=>{const ord=state.orders.filter(o=>o.branch===b).reduce((a,o)=>a+(+o.amount||0),0);const pay=state.payments.filter(p=>p.branch===b&&p.confirmed).reduce((a,p)=>a+(+p.amount||0),0);const pend=state.payments.filter(p=>p.branch===b&&!p.confirmed).length;return {b,bal:ord-pay,pend}});
}
const orderPill=o=>{const m={'ثبت‌شده':'p-mute','در حال آماده‌سازی':'p-warn','ارسال‌شده':'p-info','تحویل‌شده':'p-ok'};return `<span class="pill ${m[o.status]||'p-mute'}">${esc(o.status)}</span>`+srcPill(o)};
function scrBranches(){
  const bal=balances();
  const open=state.orders.filter(o=>o.status!=='تحویل‌شده').sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  const done=state.orders.filter(o=>o.status==='تحویل‌شده').sort((a,b)=>(b.date||'').localeCompare(a.date||'')).slice(0,8);
  const pend=state.payments.filter(p=>!p.confirmed);
  const brTasks=state.tasks.filter(t=>!t.done&&(t.category==='شعبه‌ها'||person(t.to)?.role==='branch'||person(t.from)?.role==='branch'));
  const ord=o=>`<li><div class="grow"><div class="t">${esc(o.items)}</div><div class="m">${esc(o.branch)} · ${esc(pname(o.by))} · ${jd(o.date)}</div>
      <div class="row" style="justify-content:flex-start;margin-top:4px"><select class="inline" data-set="orders/${o.id}" data-field="status" aria-label="وضعیت">${opts(ORDER_ST,o.status)}</select>${o.branch!==CENTRAL?`<input class="inline" type="number" min="0" step="10000" placeholder="مبلغ فاکتور" value="${o.amount||''}" data-set="orders/${o.id}" data-field="amount" aria-label="مبلغ فاکتور">`:''}</div></div>${orderPill(o)}</li>`;
  return `
  ${bal.length?`<div class="kpis">${bal.map(x=>`<div class="kpi balance ${x.bal<=0?'zero':''}"><span class="lab">${esc(x.b)}</span><span class="val">${fmtT(Math.abs(x.bal))}</span><span class="hint">${x.bal>0?'بدهکار':x.bal<0?'بستانکار':'تسویه'}${x.pend?' · '+fmtN(x.pend)+' پرداخت منتظر تأیید':''}</span></div>`).join('')}</div>`:''}
  ${pend.length?`<section class="card"><h3>پرداخت‌های منتظر تأیید</h3><ul class="list">${pend.map(p=>`<li><div class="grow"><div class="t">${esc(p.branch)} · ${fmtN(p.amount)} تومان</div><div class="m">${jd(p.date)}${p.note?' · '+esc(p.note):''}</div></div><button class="lnk" data-confirm="${p.id}">تأیید</button></li>`).join('')}</ul></section>`:''}
  <section class="card"><div class="row"><h3>سفارش‌های کالا</h3><span class="small muted">${fmtN(open.length)} باز</span></div>${open.length?`<ul class="list">${open.map(ord).join('')}</ul>`:empty('سفارش بازی وجود ندارد.')}</section>
  <section class="card"><div class="row"><h3>کارهای شعبه‌ها</h3><button class="lnk" data-go="tasks" data-cat="شعبه‌ها">همه کارها</button></div>${brTasks.length?`<ul class="list">${brTasks.map(t=>`<li class="${isLate(t)?'late':''}"><div class="grow"><div class="t">${esc(t.title)}</div><div class="m">${esc(pname(t.from))} ← ${esc(pname(t.to))} · ${rel(t.due)}</div></div>${isLate(t)?'<span class="pill p-bad">عقب‌افتاده</span>':''}</li>`).join('')}</ul>`:empty('کار بازی برای شعبه‌ها نیست.')}</section>
  ${done.length?`<section class="card"><h3 class="muted">تحویل‌شده‌های اخیر</h3><ul class="list">${done.map(ord).join('')}</ul></section>`:''}`;
}

function scrContent(){
  const st=ui.contentSt;
  const rows=state.content.filter(c=>st==='همه'?c.status!=='منتشرشده':c.status===st).sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  const webTasks=state.tasks.filter(t=>!t.done&&(t.category==='سایت'||t.category==='اینستاگرام')).sort((a,b)=>(a.due||'').localeCompare(b.due||''));
  const cpill=s=>{const m={'ایده':'p-mute','در حال تولید':'p-warn','آماده انتشار':'p-info','منتشرشده':'p-ok'};return `<span class="pill ${m[s]}">${esc(s)}</span>`};
  return `
  <details class="add"><summary>برنامه محتوای جدید</summary><form class="f" data-form="content">
    <label class="full">موضوع<input id="ct-title" name="title" required placeholder="مثلاً ریلز معرفی جیبیتزهای جدید"></label>
    <label>قالب<select id="ct-platform" name="platform">${opts(PLATFORMS)}</select></label>
    <label>تاریخ انتشار<input type="date" id="ct-date" name="date" value="${addDays(TODAY,1)}"></label>
    <label class="full">وضعیت<select id="ct-status" name="status">${opts(CONTENT_ST)}</select></label>
    <button class="btn full">افزودن</button></form></details>
  <div class="chips">${['همه',...CONTENT_ST].map(s=>`<button class="chip" data-contentst="${s}" aria-pressed="${st===s}">${s==='همه'?'منتشرنشده‌ها':s} (${fmtN(s==='همه'?state.content.filter(c=>c.status!=='منتشرشده').length:state.content.filter(c=>c.status===s).length)})</button>`).join('')}</div>
  <section class="card">${rows.length?`<ul class="list">${rows.map(c=>{const late=c.status!=='منتشرشده'&&c.date&&c.date<TODAY;return `<li class="${late?'late':''}"><div class="grow"><div class="t">${esc(c.title)}</div><div class="m">${esc(c.platform)} · ${c.date?jd(c.date,{weekday:'short',day:'numeric',month:'long'}):'بدون تاریخ'}${late?' · عقب‌افتاده':''}</div><div style="margin-top:4px"><select class="inline" data-set="content/${c.id}" data-field="status" aria-label="وضعیت">${opts(CONTENT_ST,c.status)}</select></div></div><div style="display:grid;justify-items:end;gap:4px">${cpill(c.status)}${delBtn('content',c.id)}</div></li>`}).join('')}</ul>`:empty('محتوایی در این وضعیت نیست.')}</section>
  <section class="card"><div class="row"><h3>کارهای سایت و اینستاگرام</h3><span class="small muted">${fmtN(webTasks.length)} باز</span></div>${webTasks.length?`<ul class="list">${webTasks.map(t=>`<li class="${isLate(t)?'late':''}"><input type="checkbox" class="chk" data-toggle="${t.id}" aria-label="انجام شد"><div class="grow"><div class="t">${esc(t.title)}</div><div class="m">${esc(t.category)} · ${esc(pname(t.to))} · ${rel(t.due)}</div></div></li>`).join('')}</ul>`:empty('در بخش کارها، دسته «سایت» یا «اینستاگرام» را انتخاب کن تا این‌جا نمایش داده شود.')}</section>`;
}

function scrReport(){
  const mine=state.sales.filter(s=>s.by===me.id).sort((a,b)=>b.date.localeCompare(a.date)||(b.createdAt||0)-(a.createdAt||0));
  const today=mine.filter(s=>s.date===TODAY);
  const prods=state.products.map(p=>p.name);
  return `
  <div class="kpis"><div class="kpi"><span class="lab">فروش امروز من</span><span class="val">${fmtT(today.reduce((a,s)=>a+saleAmt(s),0))}</span><span class="hint">${fmtN(today.reduce((a,s)=>a+(+s.qty||0),0))} جفت</span></div><div class="kpi"><span class="lab">شعبه</span><span class="val" style="font-size:1.1rem">${esc(myBranch()==='مرکزی'?'شعبه مرکزی':myBranch())}</span></div></div>
  <section class="card"><h3>ثبت فروش</h3>
    <form class="f" data-form="sale" style="padding:0">
      <label class="full">محصول<input id="sl-product" name="product" required list="prodList" placeholder="انتخاب از لیست"></label>
      <label>رنگ<input id="sl-color" name="color" placeholder="مشکی"></label>
      <label>سایز<input id="sl-size" name="size" inputmode="numeric" placeholder="۴۲"></label>
      <label>تعداد<input id="sl-qty" name="qty" type="number" min="1" value="1" required></label>
      <label>قیمت واحد (تومان)<input id="sl-price" name="price" type="number" min="0" step="1000" required></label>
      <label>کانال<select id="sl-channel" name="channel">${opts(me.role==='branch'?['حضوری']:CHANNELS)}</select></label>
      <label>تاریخ<input type="date" id="sl-date" name="date" value="${TODAY}"></label>
      <button class="btn full">ثبت فروش</button>
    </form>
    <datalist id="prodList">${prods.map(p=>`<option value="${esc(p)}">`).join('')}</datalist>
  </section>
  <section class="card"><h3>فروش‌های ثبت‌شده من</h3>${mine.length?`<ul class="list">${mine.slice(0,25).map(s=>`<li><div class="grow"><div class="t">${esc(s.product)} ${s.color?'· '+esc(s.color):''} ${s.size?'· '+esc(s.size):''}</div><div class="m">${jd(s.date)} · ${fmtN(s.qty)} جفت · ${esc(s.channel)}</div></div><span class="num">${fmtN(saleAmt(s))}</span>${delBtn('sales',s.id)}</li>`).join('')}</ul>`:empty('هنوز فروشی ثبت نکرده‌ای.')}</section>`;
}

function scrOrder(){
  const mine=state.orders.filter(o=>o.by===me.id||(me.role==='branch'&&o.branch===myBranch())).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  return `
  <details class="add" open><summary>سفارش کالای جدید</summary><form class="f" data-form="order">
    <label class="full">اقلام<textarea id="or-items" name="items" required placeholder="مثلاً ۱۰ جفت کلاسیک مشکی سایز ۴۰ تا ۴۴"></textarea></label>
    <label class="full">توضیح<input id="or-note" name="note" placeholder="اختیاری، مثلاً فوری"></label>
    <button class="btn full">ارسال سفارش</button></form></details>
  <section class="card"><h3>سفارش‌های من</h3>${mine.length?`<ul class="list">${mine.map(o=>`<li><div class="grow"><div class="t">${esc(o.items)}</div><div class="m">${jd(o.date)}${o.note?' · '+esc(o.note):''}${o.amount?' · فاکتور '+fmtN(o.amount)+' تومان':''}</div></div>${orderPill(o)}</li>`).join('')}</ul>`:empty('سفارشی ثبت نکرده‌ای.')}</section>`;
}

function scrPayments(){
  const b=myBranch();
  const x=balances().find(z=>z.b===b)||{bal:0};
  const rows=state.payments.filter(p=>p.branch===b).sort((a,c)=>(c.date||'').localeCompare(a.date||''));
  const inv=state.orders.filter(o=>o.branch===b&&o.amount).sort((a,c)=>(c.date||'').localeCompare(a.date||''));
  return `
  <div class="kpis"><div class="kpi wide balance ${x.bal<=0?'zero':''}"><span class="lab">مانده حساب ${esc(b)}</span><span class="val">${fmtT(Math.abs(x.bal))} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">${x.bal>0?'بدهکار به فروشگاه مرکزی':x.bal<0?'بستانکار':'حساب تسویه است'}</span></div></div>
  <details class="add"><summary>ثبت پرداخت</summary><form class="f" data-form="payment">
    <label>مبلغ (تومان)<input id="py-amount" name="amount" type="number" min="0" step="10000" required></label>
    <label>تاریخ<input type="date" id="py-date" name="date" value="${TODAY}"></label>
    <label class="full">توضیح<input id="py-note" name="note" placeholder="مثلاً کارت‌به‌کارت، شماره پیگیری"></label>
    <button class="btn full">ثبت پرداخت</button></form></details>
  <section class="card"><h3>پرداخت‌ها</h3>${rows.length?`<ul class="list">${rows.map(p=>`<li><div class="grow"><div class="t num">${fmtN(p.amount)} تومان</div><div class="m">${jd(p.date)}${p.note?' · '+esc(p.note):''}</div></div><span class="pill ${p.confirmed?'p-ok':'p-warn'}">${p.confirmed?'تأیید شد':'منتظر تأیید'}</span></li>`).join('')}</ul>`:empty('پرداختی ثبت نشده است.')}</section>
  <section class="card"><h3>فاکتورهای سفارش</h3>${inv.length?`<ul class="list">${inv.map(o=>`<li><div class="grow"><div class="t">${esc(o.items)}</div><div class="m">${jd(o.date)} · ${esc(o.status)}</div></div><span class="num">${fmtN(o.amount)}</span></li>`).join('')}</ul>`:empty('هنوز فاکتوری برای سفارش‌هایت ثبت نشده است.')}</section>`;
}

// ---------- appointment businesses (salon, clinic) ----------
const svc=id=>state.services.find(x=>x.id===id);
const client=id=>state.clients.find(x=>x.id===id);
const staffList=()=>state.people.filter(p=>p.role==='staff');
const isDone=a=>a.status==='انجام‌شده';
const apptPill=a=>{const m={'رزرو':'p-mute','تأیید شده':'p-info','انجام‌شده':'p-ok','لغو':'p-bad','نیامد':'p-warn'};return `<span class="pill ${m[a.status]||'p-mute'}">${esc(a.status)}</span>`+srcPill(a)};
const tm=t=>(t||'').replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
function clientStats(id){const as=state.appointments.filter(a=>a.clientId===id);const done=as.filter(isDone).sort((a,b)=>b.date.localeCompare(a.date));return {as,done,last:done[0]?.date||null,total:done.reduce((x,a)=>x+(+a.price||0),0),next:as.filter(a=>a.date>=TODAY&&!['لغو','نیامد','انجام‌شده'].includes(a.status)).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))[0]}}

function dayNav(){const d=ui.day||TODAY;return `<div class="row" style="flex-wrap:nowrap;gap:6px">
  <button class="chip" data-day="-1" aria-label="روز قبل">‹ قبل</button>
  <label style="flex:1;text-align:center"><span class="t">${d===TODAY?'امروز · ':''}${jd(d,{weekday:'long',day:'numeric',month:'long'})}</span>
  <input type="date" id="dayPick" value="${d}" style="display:block;margin:2px auto 0;background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:2px 6px;font-size:.8rem;color:var(--fg)"></label>
  <button class="chip" data-day="1" aria-label="روز بعد">بعد ›</button></div>
  ${d!==TODAY?'<div style="text-align:center"><button class="lnk" data-day="0">برگشت به امروز</button></div>':''}`}

function apptRow(a,mode){
  const late=a.date<TODAY&&['رزرو','تأیید شده'].includes(a.status);
  const c=client(a.clientId);
  return `<li class="${late?'late':''} ${['لغو','نیامد'].includes(a.status)?'done':''}">
    <div class="num" style="font-weight:800;min-width:3.2em;font-size:1.05rem">${tm(a.time)}</div>
    <div class="grow"><div class="t">${esc(a.clientName||c?.name||'—')}</div>
      <div class="m">${esc(a.serviceName||svc(a.serviceId)?.name||'')}${mode==='mine'?'':' · '+esc(pname(a.staff))} · ${fmtN(a.price)} تومان</div>
      ${mode==='mine'&&c?.phone?`<div class="m">تلفن: <span style="user-select:all">${esc(c.phone)}</span></div>`:''}
      ${a.note&&mode!=='mine'?`<div class="m">${esc(a.note)}</div>`:''}
      <div class="row" style="justify-content:flex-start;margin-top:4px;gap:10px">
        <select class="inline" data-set="appointments/${a.id}" data-field="status" aria-label="وضعیت">${opts(APPT_ST,a.status)}</select>
        ${mode!=='mine'?`<label class="small muted" style="display:flex;align-items:center;gap:4px"><input type="checkbox" class="chk" style="width:18px;height:18px;margin:0" data-paid="appointments/${a.id}" ${a.paid?'checked':''}>پرداخت شد</label>`:''}
      </div>
      ${mode==='mine'?`<div style="display:grid;gap:6px;margin-top:6px">
        <input class="inline" style="width:100%" placeholder="${esc(L('note'))}" value="${esc(a.note||'')}" data-set="appointments/${a.id}" data-field="note" aria-label="${esc(L('note'))}">
        ${isMed()&&a.clientId?`<label class="small muted" style="display:flex;align-items:center;gap:6px">ویزیت بعدی<input class="inline" type="date" value="${esc(c?.followUp||'')}" data-set="clients/${a.clientId}" data-field="followUp"></label>`:''}
      </div>`:''}
    </div>
    <div style="display:grid;justify-items:end;gap:4px">${late?'<span class="pill p-warn">وضعیت ثبت نشده</span>':apptPill(a)}${mode!=='mine'?delBtn('appointments',a.id):''}</div>
  </li>`;
}

const clientByPhone=ph=>{const n=normPh(ph);return n?state.clients.find(c=>normPh(c.phone)===n):null};
// Fills the other half of the new-appointment form when a known client's phone or name is typed.
function apptLookup(id){
  const ph=document.getElementById('ap-phone'), nm=document.getElementById('ap-client'), hint=document.getElementById('ap-hint');if(!ph||!nm||!hint)return;
  const c=id==='ap-phone'?clientByPhone(ph.value):state.clients.find(x=>x.name===nm.value.trim());
  if(c&&id==='ap-phone'){nm.value=c.name}
  if(c&&id==='ap-client'&&!ph.value&&c.phone){ph.value=c.phone}
  const n=c?state.appointments.filter(a=>a.clientId===c.id&&a.status==='انجام‌شده').length:0;
  const last=c?state.appointments.filter(a=>a.clientId===c.id&&a.date<=TODAY).map(a=>a.date).sort().pop():'';
  hint.textContent=c?`${L('client')} قبلی: ${c.name}${n?' · '+fmtN(n)+' مراجعه':''}${last?' · آخرین بار '+jd(last):''}`:'';
}
function scrAppts(){
  const d=ui.day||TODAY, st=staffList();
  let rows=state.appointments.filter(a=>a.date===d);
  if(ui.staffF!=='همه') rows=rows.filter(a=>a.staff===ui.staffF);
  rows.sort((a,b)=>(a.time||'').localeCompare(b.time||''));
  const active=rows.filter(a=>!['لغو','نیامد'].includes(a.status));
  const expected=active.reduce((x,a)=>x+(+a.price||0),0);
  const unpaid=rows.filter(a=>isDone(a)&&!a.paid).length;
  const svcs=state.services;
  return `
  <details class="add"><summary>نوبت جدید</summary><form class="f" data-form="appt">
    <label class="full">${L('client')}<input id="ap-client" name="client" required list="clientList" placeholder="نام ${L('client')} (جدید یا از لیست)"></label>
    <label>تلفن<input id="ap-phone" name="phone" inputmode="tel" placeholder="۰۹…"></label>
    <p class="small muted full" id="ap-hint" style="margin:0"></p>
    <label>خدمت<select id="ap-service" name="service" required><option value="">انتخاب</option>${svcs.map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select></label>
    <label>${L('staff')}<select id="ap-staff" name="staff">${st.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select></label>
    <label>مبلغ (تومان)<input id="ap-price" name="price" type="number" min="0" step="10000"></label>
    <label>تاریخ<input type="date" id="ap-date" name="date" value="${d}" required></label>
    <label>ساعت<input type="time" id="ap-time" name="time" value="10:00" required></label>
    ${ui.apptClash?`<p class="small full" style="margin:0;color:var(--bad)">این ${L('staff')} ساعت ${esc(ui.apptClash.time||'')}${ui.apptClash.client?' با '+esc(ui.apptClash.client):''} نوبت دارد. ساعت یا ${L('staff')} را عوض کن، یا اگر عمداً هم‌زمان است تیک بزن.</p><label class="full" style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="force" id="ap-force"> با وجود تداخل ثبت شود</label>`:''}
    <button class="btn full">ثبت نوبت</button></form>
    <datalist id="clientList">${state.clients.map(c=>`<option value="${esc(c.name)}">`).join('')}</datalist></details>
  ${dayNav()}
  ${st.length>1?`<div class="chips">${[['همه','همه'],...st.map(p=>[p.id,p.name])].map(([k,l])=>`<button class="chip" data-stafff="${k}" aria-pressed="${ui.staffF===k}">${esc(l)}</button>`).join('')}</div>`:''}
  <div class="kpis"><div class="kpi"><span class="lab">نوبت‌ها</span><span class="val">${fmtN(active.length)}</span><span class="hint">${fmtN(rows.length-active.length)} لغو یا غیبت</span></div><div class="kpi ${unpaid?'alert':''}"><span class="lab">درآمد پیش‌بینی</span><span class="val">${fmtT(expected)}</span><span class="hint">${unpaid?fmtN(unpaid)+' نوبت انجام‌شده پرداخت نشده':'تومان'}</span></div></div>
  <section class="card">${rows.length?`<ul class="list">${rows.map(a=>apptRow(a,'all')).join('')}</ul>`:empty('برای این روز نوبتی ثبت نشده است.')}</section>`;
}

function scrMyAppts(){
  const d=ui.day||TODAY;
  const rows=state.appointments.filter(a=>a.date===d&&a.staff===me.id).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
  const left=rows.filter(a=>['رزرو','تأیید شده'].includes(a.status)).length;
  return `${dayNav()}
  <div class="kpis"><div class="kpi"><span class="lab">نوبت‌های ${d===TODAY?'امروز':'این روز'}</span><span class="val">${fmtN(rows.length)}</span><span class="hint">${fmtN(left)} باقی‌مانده</span></div><div class="kpi"><span class="lab">نوبت بعدی</span><span class="val" style="font-size:1.1rem">${(()=>{const n=rows.find(a=>['رزرو','تأیید شده'].includes(a.status));return n?tm(n.time)+' · '+esc(n.clientName):'—'})()}</span></div></div>
  <section class="card">${rows.length?`<ul class="list">${rows.map(a=>apptRow(a,'mine')).join('')}</ul>`:empty('برای این روز نوبتی نداری.')}</section>`;
}

function scrClients(){
  const q=ui.q.trim();
  const all=state.clients.map(c=>({c,s:clientStats(c.id)}));
  let follow=[],followTitle='';
  if(isMed()){follow=all.filter(x=>x.c.followUp&&x.c.followUp<=addDays(TODAY,7)&&!(x.s.next&&x.s.next.date<=x.c.followUp)).sort((a,b)=>a.c.followUp.localeCompare(b.c.followUp));followTitle='پیگیری ویزیت بعدی (۷ روز آینده و عقب‌افتاده)'}
  else{follow=all.filter(x=>x.s.last&&x.s.last<addDays(TODAY,-45)&&!x.s.next).sort((a,b)=>a.s.last.localeCompare(b.s.last));followTitle='بیش از ۴۵ روز است نیامده‌اند'}
  const list=all.filter(x=>!q||x.c.name.includes(q)||(x.c.phone||'').includes(q)||(x.c.fileNo||'').includes(q)).sort((a,b)=>(b.s.last||'').localeCompare(a.s.last||''));
  const item=({c,s})=>`<li style="display:block"><details><summary style="cursor:pointer;list-style:none;display:flex;gap:10px;justify-content:space-between;align-items:flex-start">
      <div class="grow"><div class="t">${esc(c.name)}${c.fileNo?` <span class="small muted">· پرونده ${esc(c.fileNo)}</span>`:''}</div>
      <div class="m">${s.last?'آخرین مراجعه '+jd(s.last)+' ('+rel(s.last)+')':'هنوز مراجعه نداشته'} · ${fmtN(s.done.length)} مراجعه${s.next?' · نوبت بعدی '+jd(s.next.date):''}</div></div>
      <span class="num small">${fmtT(s.total)}</span></summary>
    <div style="display:grid;gap:6px;margin-top:8px;padding:10px;background:var(--surface-2);border-radius:10px">
      ${c.phone?`<div class="small">تلفن: <span style="user-select:all">${esc(c.phone)}</span></div>`:''}
      <label class="small muted">یادداشت<input class="inline" style="width:100%" value="${esc(c.note||'')}" data-set="clients/${c.id}" data-field="note"></label>
      ${isMed()?`<label class="small muted" style="display:flex;gap:6px;align-items:center">ویزیت بعدی<input class="inline" type="date" value="${esc(c.followUp||'')}" data-set="clients/${c.id}" data-field="followUp"></label>`:''}
      ${s.as.length?`<ul class="list">${[...s.as].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,8).map(a=>`<li><div class="grow"><div class="small">${jd(a.date)} · ${esc(a.serviceName)} · ${esc(pname(a.staff))}</div>${a.note?`<div class="m">${esc(a.note)}</div>`:''}</div>${apptPill(a)}</li>`).join('')}</ul>`:''}
    </div></details></li>`;
  return `
  <details class="add"><summary>${L('client')} جدید</summary><form class="f" data-form="client">
    <label class="full">نام<input id="cl-name" name="name" required></label>
    <label>تلفن<input id="cl-phone" name="phone" inputmode="tel"></label>
    <label>یادداشت<input id="cl-note" name="note" placeholder="${isMed()?'مثلاً حساسیت دارویی':'مثلاً رنگ مو ۷.۱'}"></label>
    <button class="btn full">ثبت</button></form></details>
  ${follow.length?`<section class="card" style="border-color:var(--warn)"><div class="row"><h3>${followTitle}</h3><span class="pill p-warn">${fmtN(follow.length)}</span></div><ul class="list">${follow.slice(0,10).map(({c,s})=>`<li><div class="grow"><div class="t">${esc(c.name)}</div><div class="m">${isMed()?'موعد ویزیت '+jd(c.followUp)+' · '+rel(c.followUp):'آخرین مراجعه '+rel(s.last)}${c.phone?' · '+esc(c.phone):''}</div></div></li>`).join('')}</ul></section>`:''}
  <input id="q" type="search" value="${esc(ui.q)}" placeholder="جستجوی نام، تلفن${isMed()?' یا شماره پرونده':''}" style="background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:9px 12px;color:var(--fg);width:100%" aria-label="جستجو">
  <section class="card"><div class="row"><h3>${L('clients')}</h3><span class="small muted">${fmtN(list.length)} نفر</span></div>${list.length?`<ul class="list">${list.slice(0,60).map(item).join('')}</ul>`:empty(q?'کسی با این مشخصات پیدا نشد.':`هنوز ${L('client')}ی ثبت نشده است.`)}</section>`;
}

function scrIncome(){
  const [f,t]=range();
  const rows=state.appointments.filter(a=>a.date>=f&&a.date<=t);
  const done=rows.filter(isDone), total=done.reduce((x,a)=>x+(+a.price||0),0);
  const missed=rows.filter(a=>a.status==='لغو'||a.status==='نیامد').length;
  const unpaid=state.appointments.filter(a=>isDone(a)&&!a.paid).reduce((x,a)=>x+(+a.price||0),0);
  const b=buckets([f,t]);
  const cr=state.appointments.filter(a=>isDone(a)&&a.date>=b.range[0]&&a.date<=b.range[1]);
  const sums={};cr.forEach(a=>{const k=b.keyOf(a);sums[k]=(sums[k]||0)+(+a.price||0)});
  const max=Math.max(1,...b.keys.map(k=>sums[k]||0)), step=b.keys.length>16?Math.ceil(b.keys.length/8):1;
  const byS={};done.forEach(a=>{const k=a.staff;(byS[k]=byS[k]||{n:0,a:0}).n++;byS[k].a+=+a.price||0});
  const bySv={};done.forEach(a=>{const k=a.serviceName||'—';(bySv[k]=bySv[k]||{n:0,a:0}).n++;bySv[k].a+=+a.price||0});
  const todayAppts=state.appointments.filter(a=>a.date===TODAY&&!['لغو','نیامد'].includes(a.status)).length;
  const periodLabel={today:'امروز',month:'این ماه ('+JMONTHS[jp(TODAY).m-1]+')',year:'امسال',custom:jd(f)+' تا '+jd(t)}[ui.period];
  const tbl=(obj,name)=>{const e=Object.entries(obj).sort((x,y)=>y[1].a-x[1].a);return e.length?`<div class="tbl-wrap"><table class="tbl"><thead><tr><th>${name}</th><th>تعداد</th><th>مبلغ</th></tr></thead><tbody>${e.map(([k,v])=>`<tr><td>${esc(name===L('staff')?pname(k):k)}</td><td class="num">${fmtN(v.n)}</td><td class="num">${fmtT(v.a)}</td></tr>`).join('')}</tbody></table></div>`:empty('در این بازه نوبت انجام‌شده‌ای نیست.')};
  return `
  <button class="card" data-go="appts" style="text-align:start;cursor:pointer"><div class="row"><span class="t">${fmtN(todayAppts)} نوبت برای امروز</span><span class="lnk">نوبت‌ها</span></div></button>
  <div class="seg" role="group" aria-label="بازه">${[['today','روز'],['month','ماه'],['year','سال'],['custom','بازه دلخواه']].map(([k,l])=>`<button data-period="${k}" aria-pressed="${ui.period===k}">${l}</button>`).join('')}</div>
  ${ui.period==='custom'?`<div class="row" style="flex-wrap:nowrap"><label class="small muted" style="flex:1">از<input type="date" id="rf" value="${f}" style="width:100%;background:var(--surface);border:1px solid var(--line);border-radius:9px;padding:6px"></label><label class="small muted" style="flex:1">تا<input type="date" id="rt" value="${t}" style="width:100%;background:var(--surface);border:1px solid var(--line);border-radius:9px;padding:6px"></label></div>`:''}
  <div class="kpis">
    <div class="kpi wide"><span class="lab">درآمد ${periodLabel}</span><span class="val">${fmtT(total)} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">${fmtN(done.length)} نوبت انجام‌شده</span></div>
    <div class="kpi ${missed?'alert':''}"><span class="lab">لغو و غیبت</span><span class="val">${fmtN(missed)}</span><span class="hint">در ${periodLabel}</span></div>
    <button class="kpi ${unpaid?'alert':''}" data-go="debts" style="text-align:start;cursor:pointer"><span class="lab">طلب از ${L('clients')}</span><span class="val">${fmtT(unpaid)}</span><span class="hint">نوبت انجام‌شده، پرداخت‌نشده</span></button>
  </div>
  <section class="card"><div class="row"><h3>${ui.period==='today'?'۷ روز اخیر':'روند درآمد'}</h3><span class="small muted">میلیون تومان</span></div>
    ${cr.length?`<div class="bars" role="img" aria-label="نمودار درآمد">${b.keys.map((k,i)=>`<div class="bar ${k===b.now?'now':''}" title="${fmtN(sums[k]||0)} تومان"><span>${sums[k]&&b.keys.length<=16?(sums[k]/1e6).toLocaleString('fa-IR',{maximumFractionDigits:0}):''}</span><i style="height:${Math.round((sums[k]||0)/max*90)}px"></i><span>${i%step===0||k===b.now?esc(b.label(k)):''}</span></div>`).join('')}</div>`:empty('در این بازه درآمدی ثبت نشده است.')}
  </section>
  <section class="card"><h3>به تفکیک ${L('staff')}</h3>${tbl(byS,L('staff'))}</section>
  <section class="card"><h3>به تفکیک خدمت</h3>${tbl(bySv,'خدمت')}</section>
  ${me.role==='owner'?`<button class="card" data-go="cost" style="text-align:start;cursor:pointer"><div class="row"><span class="t">مواد مصرفی و هزینه هر خدمت</span>${isPaid()?(lowInv().length?`<span class="pill p-bad">${fmtN(lowInv().length)} ماده رو به اتمام</span>`:'<span class="lnk">باز کن</span>'):'<span class="pill p-info">Pro</span>'}</div></button>`:''}`;
}

function scrEarn(){
  const ms=monthStart(TODAY);
  const mine=state.appointments.filter(a=>a.staff===me.id&&isDone(a));
  const month=mine.filter(a=>a.date>=ms&&a.date<=TODAY), today=mine.filter(a=>a.date===TODAY);
  const sum=r=>r.reduce((x,a)=>x+(+a.price||0),0);
  const pct=+me.commission||0;
  return `
  <div class="kpis">
    <div class="kpi wide"><span class="lab">سهم من در ${JMONTHS[jp(TODAY).m-1]}${pct?' ('+fmtN(pct)+'٪)':''}</span><span class="val">${fmtT(sum(month)*pct/100)} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">از ${fmtT(sum(month))} تومان درآمد ${fmtN(month.length)} نوبت</span></div>
    <div class="kpi"><span class="lab">امروز</span><span class="val">${fmtN(today.length)}</span><span class="hint">نوبت انجام‌شده</span></div>
    <div class="kpi"><span class="lab">سهم امروز</span><span class="val">${fmtT(sum(today)*pct/100)}</span><span class="hint">تومان</span></div>
  </div>
  <section class="card"><h3>نوبت‌های انجام‌شده این ماه</h3>${month.length?`<ul class="list">${[...month].sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time)).slice(0,30).map(a=>`<li><div class="grow"><div class="t">${esc(a.clientName)}</div><div class="m">${jd(a.date)} · ${esc(a.serviceName)}</div></div><span class="num">${fmtN((+a.price||0)*pct/100)}</span></li>`).join('')}</ul>`:empty('این ماه هنوز نوبت انجام‌شده‌ای نداری.')}</section>
  ${pct?'':'<p class="small muted" style="margin:0">درصد سهم تو هنوز تعیین نشده است.</p>'}`;
}


// ---------- online shop ----------
const oTotal=o=>(o.items||[]).reduce((a,i)=>a+(+i.qty||0)*(+i.price||0),0);
const isPaidO=o=>PAID_ST.includes(o.status);
const oPill=o=>{const m={'جدید':'p-mute','در انتظار پرداخت':'p-warn','پرداخت‌شده':'p-info','بسته‌بندی':'p-warn','ارسال‌شده':'p-info','تحویل‌شده':'p-ok','مرجوعی':'p-bad','لغو':'p-bad'};return `<span class="pill ${m[o.status]||'p-mute'}">${esc(o.status)}</span>`};
const oItems=o=>(o.items||[]).map(i=>i.name+(+i.qty>1?' ×'+fmtN(i.qty):'')).join('، ');
const lowStock=()=>state.products.filter(p=>(+p.stock||0)<=(+p.min||0));
const periodSeg=()=>`<div class="seg" role="group" aria-label="بازه">${[['today','روز'],['month','ماه'],['year','سال'],['custom','بازه دلخواه']].map(([k,l])=>`<button data-period="${k}" aria-pressed="${ui.period===k}">${l}</button>`).join('')}</div>
  ${ui.period==='custom'?`<div class="row" style="flex-wrap:nowrap"><label class="small muted" style="flex:1">از<input type="date" id="rf" value="${range()[0]}" style="width:100%;background:var(--surface);border:1px solid var(--line);border-radius:9px;padding:6px"></label><label class="small muted" style="flex:1">تا<input type="date" id="rt" value="${range()[1]}" style="width:100%;background:var(--surface);border:1px solid var(--line);border-radius:9px;padding:6px"></label></div>`:''}`;
function scrSSales(){
  const [f,t]=range(), ch=ui.source==='all'?null:ui.source;
  const inCh=o=>!ch||o.channel===ch;
  const all=state.sorders.filter(o=>o.date>=f&&o.date<=t&&inCh(o));
  const rows=all.filter(isPaidO), total=rows.reduce((a,o)=>a+oTotal(o),0);
  const ret=all.filter(o=>o.status==='مرجوعی').length, unpaid=all.filter(o=>o.status==='جدید'||o.status==='در انتظار پرداخت').length;
  const b=buckets([f,t]);
  const cr=state.sorders.filter(o=>isPaidO(o)&&inCh(o)&&o.date>=b.range[0]&&o.date<=b.range[1]);
  const sums={};cr.forEach(o=>{const k=b.keyOf(o);sums[k]=(sums[k]||0)+oTotal(o)});
  const max=Math.max(1,...b.keys.map(k=>sums[k]||0)), step=b.keys.length>16?Math.ceil(b.keys.length/8):1;
  const byCh={};rows.forEach(o=>{const k=o.channel||'—';(byCh[k]=byCh[k]||{n:0,a:0}).n++;byCh[k].a+=oTotal(o)});
  const byP={};rows.forEach(o=>(o.items||[]).forEach(i=>{const k=i.name;(byP[k]=byP[k]||{n:0,a:0}).n+=+i.qty||0;byP[k].a+=(+i.qty||0)*(+i.price||0)}));
  const toShip=state.sorders.filter(o=>o.status==='پرداخت‌شده'||o.status==='بسته‌بندی').length, low=lowStock().length;
  const mt=myTasks(), lateMine=[...mt.received,...mt.mine].filter(isLate);
  const periodLabel={today:'امروز',month:'این ماه ('+JMONTHS[jp(TODAY).m-1]+')',year:'امسال',custom:jd(f)+' تا '+jd(t)}[ui.period];
  const tbl=(obj,name,u)=>{const e=Object.entries(obj).sort((x,y)=>y[1].a-x[1].a);return e.length?`<div class="tbl-wrap"><table class="tbl"><thead><tr><th>${name}</th><th>${u}</th><th>مبلغ</th></tr></thead><tbody>${e.map(([k,v])=>`<tr><td>${esc(k)}</td><td class="num">${fmtN(v.n)}</td><td class="num">${fmtT(v.a)}</td></tr>`).join('')}</tbody></table></div>`:empty('در این بازه فروشی ثبت نشده است.')};
  return `
  ${toShip||low||lateMine.length?`<div class="kpis">
    ${toShip?`<button class="kpi alert" data-go="${me.role==='warehouse'?'ship':'sorders'}" data-ost="ارسال‌نشده" style="text-align:start;cursor:pointer"><span class="lab">منتظر ارسال</span><span class="val">${fmtN(toShip)}</span><span class="hint">سفارش پرداخت‌شده</span></button>`:''}
    ${low?`<button class="kpi alert" data-go="stock" style="text-align:start;cursor:pointer"><span class="lab">موجودی کم</span><span class="val">${fmtN(low)}</span><span class="hint">محصول نیاز به شارژ</span></button>`:''}
    ${lateMine.length?`<button class="kpi alert" data-go="tasks" style="text-align:start;cursor:pointer"><span class="lab">کار عقب‌افتاده</span><span class="val">${fmtN(lateMine.length)}</span><span class="hint">برای تو</span></button>`:''}
  </div>`:''}
  ${periodSeg()}
  <div class="chips" role="group" aria-label="کانال فروش">${[['all','همه کانال‌ها'],...SHOP_CH.map(c=>[c,c])].map(([k,l])=>`<button class="chip" data-source="${k}" aria-pressed="${ui.source===k}">${l}</button>`).join('')}</div>
  <div class="kpis">
    <div class="kpi wide"><span class="lab">فروش ${periodLabel}</span><span class="val">${fmtT(total)} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">${fmtN(rows.length)} سفارش پرداخت‌شده</span></div>
    <div class="kpi"><span class="lab">میانگین هر سفارش</span><span class="val">${fmtT(rows.length?total/rows.length:0)}</span><span class="hint">تومان</span></div>
    <div class="kpi ${ret?'alert':''}"><span class="lab">مرجوعی</span><span class="val">${fmtN(ret)}</span><span class="hint">${unpaid?fmtN(unpaid)+' سفارش منتظر پرداخت':'سفارش'}</span></div>
  </div>
  <section class="card"><div class="row"><h3>${ui.period==='today'?'۷ روز اخیر':'روند فروش'}</h3><span class="small muted">میلیون تومان</span></div>
    ${cr.length?`<div class="bars" role="img" aria-label="نمودار فروش">${b.keys.map((k,i)=>`<div class="bar ${k===b.now?'now':''}" title="${fmtN(sums[k]||0)} تومان"><span>${sums[k]&&b.keys.length<=16?(sums[k]/1e6).toLocaleString('fa-IR',{maximumFractionDigits:0}):''}</span><i style="height:${Math.round((sums[k]||0)/max*90)}px"></i><span>${i%step===0||k===b.now?esc(b.label(k)):''}</span></div>`).join('')}</div>`:empty('در این بازه فروشی ثبت نشده است.')}
  </section>
  ${ch?'':`<section class="card"><h3>به تفکیک کانال</h3>${tbl(byCh,'کانال','سفارش')}</section>`}
  <section class="card"><div class="row"><h3>پرفروش‌ترین محصولات</h3><span class="small muted">${periodLabel}</span></div>${tbl(byP,'محصول','تعداد')}</section>`;
}
function orderForm(){
  const ps=state.products.map(p=>[p.id,p.name+' · '+fmtT(p.price)+((+p.stock||0)<=0?' (ناموجود)':'')]);
  const line=n=>`<label>محصول ${fmtN(n)}<select id="so-p${n}" name="p${n}">${n>1?'<option value="">—</option>':''}${opts(ps,'')}</select></label><label>تعداد<input id="so-q${n}" name="q${n}" type="number" min="1" value="1"></label>`;
  return `<details class="add"${state._openAdd==='sorder'?' open':''}><summary>ثبت سفارش جدید</summary><form class="f" data-form="sorder">
    <label>نام مشتری<input id="so-name" name="customer" required></label>
    <label>موبایل<input id="so-phone" name="phone" inputmode="tel"></label>
    <label>شهر<input id="so-city" name="city"></label>
    <label>کانال<select id="so-ch" name="channel">${opts(SHOP_CH,'اینستاگرام')}</select></label>
    ${line(1)}${line(2)}${line(3)}
    <label>روش ارسال<select id="so-ship" name="ship">${opts(SHIP,'پست')}</select></label>
    <label>هزینه ارسال<input id="so-fee" name="fee" type="number" min="0" step="1000" value="70000"></label>
    <label class="full">وضعیت<select id="so-st" name="status">${opts(['جدید','در انتظار پرداخت','پرداخت‌شده'],'پرداخت‌شده')}</select></label>
    <button class="btn full">ثبت سفارش</button>
    <p class="small muted full" style="margin:0">با ثبت سفارش، موجودی محصولات خودکار کم می‌شود.</p></form></details>`;
}
function orderLi(o,full){
  return `<li><div class="grow"><div class="t">${esc(o.customer)} <span class="small muted">${esc(o.city||'')}</span></div>
    <div class="m">${jd(o.date)} · ${esc(o.channel||'')} · ${esc(oItems(o))}</div>
    <div class="m">${esc(o.ship||'')}${o.tracking?' · کد رهگیری '+esc(o.tracking):''}${o.phone?' · '+esc(o.phone):''}</div>
    ${full?`<div class="row" style="justify-content:flex-start;gap:6px;margin-top:4px"><select class="inline" data-set="sorders/${o.id}" data-field="status" aria-label="وضعیت">${opts(SHOP_ST,o.status)}</select><input class="inline" placeholder="کد رهگیری" value="${esc(o.tracking||'')}" data-set="sorders/${o.id}" data-field="tracking"></div>`:''}</div>
    <div style="display:grid;justify-items:end;gap:4px"><span class="num">${fmtT(oTotal(o))}</span>${oPill(o)}${full&&me.role!=='support'?delBtn('sorders',o.id):''}</div></li>`;
}
function scrSOrders(){
  const st=ui.ost||'همه', q=(ui.q||'').trim();
  const cnt=k=>state.sorders.filter(o=>k==='ارسال‌نشده'?(o.status==='پرداخت‌شده'||o.status==='بسته‌بندی'):o.status===k).length;
  let list=[...state.sorders];
  if(st==='ارسال‌نشده')list=list.filter(o=>o.status==='پرداخت‌شده'||o.status==='بسته‌بندی');else if(st!=='همه')list=list.filter(o=>o.status===st);
  if(q)list=list.filter(o=>[o.customer,o.phone,o.city,o.tracking].some(x=>String(x||'').includes(q)));
  list.sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.createdAt||0)-(a.createdAt||0));
  const chips=['همه','جدید','در انتظار پرداخت','ارسال‌نشده','ارسال‌شده','مرجوعی'];
  return `${orderForm()}
  <div class="chips">${chips.map(k=>`<button class="chip" data-ost="${k}" aria-pressed="${st===k}">${k}${k!=='همه'&&cnt(k)?' '+fmtN(cnt(k)):''}</button>`).join('')}</div>
  <input id="q" type="search" value="${esc(ui.q)}" placeholder="جستجوی نام، موبایل، شهر یا کد رهگیری" style="background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:9px 12px;color:var(--fg);width:100%" aria-label="جستجو">
  <section class="card"><div class="row"><h3>سفارش‌ها</h3><span class="small muted">${fmtN(list.length)} سفارش</span></div>${list.length?`<ul class="list">${list.slice(0,50).map(o=>orderLi(o,true)).join('')}</ul>`:empty('سفارشی با این فیلتر پیدا نشد.')}</section>`;
}
function scrShip(){
  const wait=state.sorders.filter(o=>o.status==='پرداخت‌شده').sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  const pack=state.sorders.filter(o=>o.status==='بسته‌بندی').sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  const sent=state.sorders.filter(o=>o.status==='ارسال‌شده').sort((a,b)=>(b.date||'').localeCompare(a.date||'')).slice(0,15);
  const li=(o,next,label)=>`<li><div class="grow"><div class="t">${esc(o.customer)} <span class="small muted">${esc(o.city||'')}</span></div><div class="m">${esc(oItems(o))}</div><div class="m">${jd(o.date)} · ${rel(o.date)} · ${esc(o.ship||'')}</div>
    ${next==='ارسال‌شده'?`<input class="inline" style="margin-top:4px" placeholder="کد رهگیری" value="${esc(o.tracking||'')}" data-set="sorders/${o.id}" data-field="tracking">`:''}${o.tracking&&next!=='ارسال‌شده'?`<div class="m">کد رهگیری ${esc(o.tracking)}</div>`:''}</div>
    <button class="btn" style="padding:6px 10px;font-size:.8rem" data-ostatus="${o.id}|${next}">${label}</button></li>`;
  return `
  <div class="kpis"><div class="kpi ${wait.length?'alert':''}"><span class="lab">منتظر بسته‌بندی</span><span class="val">${fmtN(wait.length)}</span></div><div class="kpi"><span class="lab">آماده ارسال</span><span class="val">${fmtN(pack.length)}</span></div></div>
  <section class="card"><h3>منتظر بسته‌بندی</h3>${wait.length?`<ul class="list">${wait.map(o=>li(o,'بسته‌بندی','بسته شد')).join('')}</ul>`:empty('سفارشی منتظر بسته‌بندی نیست.')}</section>
  <section class="card"><h3>بسته‌بندی‌شده، آماده ارسال</h3>${pack.length?`<ul class="list">${pack.map(o=>li(o,'ارسال‌شده','ارسال شد')).join('')}</ul>`:empty('بسته‌ای آماده ارسال نیست.')}</section>
  <section class="card"><h3>ارسال‌شده‌های اخیر</h3>${sent.length?`<ul class="list">${sent.map(o=>li(o,'تحویل‌شده','تحویل شد')).join('')}</ul>`:empty('هنوز چیزی ارسال نشده است.')}</section>`;
}
function scrStock(){
  const low=lowStock(), value=state.products.reduce((a,p)=>a+(+p.stock||0)*(+p.price||0),0), units=state.products.reduce((a,p)=>a+(+p.stock||0),0);
  const canEdit=me.role!=='support';
  const ps=[...state.products].sort((a,b)=>((+a.stock||0)-(+a.min||0))-((+b.stock||0)-(+b.min||0)));
  return `
  <div class="kpis"><div class="kpi"><span class="lab">موجودی انبار</span><span class="val">${fmtN(units)}</span><span class="hint">عدد کالا</span></div><div class="kpi"><span class="lab">ارزش موجودی</span><span class="val">${fmtT(value)}</span><span class="hint">تومان، به قیمت فروش</span></div></div>
  ${low.length?`<section class="card" style="border-color:var(--bad)"><div class="row"><h3>نیاز به شارژ</h3><span class="pill p-bad">${fmtN(low.length)}</span></div><ul class="list">${low.map(p=>`<li><span class="grow t">${esc(p.name)}</span><span class="small muted">حداقل ${fmtN(p.min)}</span><span class="pill ${(+p.stock||0)<=0?'p-bad':'p-warn'}">${(+p.stock||0)<=0?'ناموجود':fmtN(p.stock)+' عدد'}</span></li>`).join('')}</ul></section>`:''}
  <section class="card"><div class="row"><h3>محصولات</h3><span class="small muted">${fmtN(ps.length)} محصول</span></div>
    ${ps.length?`<ul class="list">${ps.map(p=>`<li><div class="grow"><div class="t">${esc(p.name)}</div><div class="m">${fmtN(p.price)} تومان</div></div>
      ${canEdit?`<label class="small muted" style="display:grid;gap:2px">موجودی<input class="inline" style="width:64px" type="number" min="0" value="${+p.stock||0}" data-set="products/${p.id}" data-field="stock"></label><label class="small muted" style="display:grid;gap:2px">حداقل<input class="inline" style="width:52px" type="number" min="0" value="${+p.min||0}" data-set="products/${p.id}" data-field="min"></label>`:`<span class="num">${fmtN(p.stock)}</span>`}</li>`).join('')}</ul>`:empty('هنوز محصولی ثبت نشده است.')}
    ${canEdit?`<details class="add"><summary>افزودن محصول</summary><form class="f" data-form="item">
      <label class="full">نام<input id="st-name" name="name" required></label>
      <label>قیمت (تومان)<input id="st-price" name="price" type="number" min="0" step="10000"></label>
      <label>موجودی<input id="st-stock" name="stock" type="number" min="0" value="10"></label>
      <label>حداقل موجودی<input id="st-min" name="min" type="number" min="0" value="3"></label>
      <button class="btn full">افزودن</button></form></details>`:''}
  </section>`;
}
function scrCustomers(){
  const g={};state.sorders.forEach(o=>{const k=o.phone||o.customer;const c=g[k]||(g[k]={name:o.customer,phone:o.phone,city:o.city,n:0,a:0,last:''});c.n++;if(isPaidO(o))c.a+=oTotal(o);if((o.date||'')>c.last){c.last=o.date;c.city=o.city||c.city}});
  const q=(ui.q||'').trim();
  let list=Object.values(g).sort((a,b)=>b.a-a.a);
  const repeat=list.filter(c=>c.n>1).length;
  if(q)list=list.filter(c=>[c.name,c.phone,c.city].some(x=>String(x||'').includes(q)));
  return `
  <div class="kpis"><div class="kpi"><span class="lab">مشتریان</span><span class="val">${fmtN(Object.keys(g).length)}</span></div><div class="kpi"><span class="lab">مشتری تکراری</span><span class="val">${fmtN(repeat)}</span><span class="hint">بیش از یک خرید</span></div></div>
  <input id="q" type="search" value="${esc(ui.q)}" placeholder="جستجوی نام، موبایل یا شهر" style="background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:9px 12px;color:var(--fg);width:100%" aria-label="جستجو">
  <section class="card"><h3>به ترتیب مبلغ خرید</h3>${list.length?`<ul class="list">${list.slice(0,60).map(c=>`<li><div class="grow"><div class="t">${esc(c.name)}${c.n>1?' <span class="pill p-ok">'+fmtN(c.n)+' خرید</span>':''}</div><div class="m">${esc(c.city||'')}${c.phone?' · '+esc(c.phone):''} · آخرین خرید ${rel(c.last)}</div></div><span class="num">${fmtT(c.a)}</span></li>`).join('')}</ul>`:empty(q?'کسی با این مشخصات پیدا نشد.':'هنوز سفارشی ثبت نشده است.')}</section>`;
}


// ---------- shared small helpers ----------
const pLabel=()=>{const [f,t]=range();return {today:'امروز',month:'این ماه ('+JMONTHS[jp(TODAY).m-1]+')',year:'امسال',custom:jd(f)+' تا '+jd(t)}[ui.period]};
const nowTime=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
function trendCard(rows,amt,title='روند فروش'){
  const b=buckets(range());
  const cr=rows.filter(x=>x.date>=b.range[0]&&x.date<=b.range[1]);
  const sums={};cr.forEach(x=>{const k=b.keyOf(x);sums[k]=(sums[k]||0)+amt(x)});
  const max=Math.max(1,...b.keys.map(k=>sums[k]||0)), step=b.keys.length>16?Math.ceil(b.keys.length/8):1;
  return `<section class="card"><div class="row"><h3>${ui.period==='today'?'۷ روز اخیر':title}</h3><span class="small muted">میلیون تومان</span></div>
    ${cr.length?`<div class="bars" role="img" aria-label="${title}">${b.keys.map((k,i)=>`<div class="bar ${k===b.now?'now':''}" title="${fmtN(sums[k]||0)} تومان"><span>${sums[k]&&b.keys.length<=16?(sums[k]/1e6).toLocaleString('fa-IR',{maximumFractionDigits:1}):''}</span><i style="height:${Math.round((sums[k]||0)/max*90)}px"></i><span>${i%step===0||k===b.now?esc(b.label(k)):''}</span></div>`).join('')}</div>`:empty('در این بازه چیزی ثبت نشده است.')}</section>`;
}
const sumTbl=(obj,name,u='تعداد')=>{const e=Object.entries(obj).sort((x,y)=>y[1].a-x[1].a);return e.length?`<div class="tbl-wrap"><table class="tbl"><thead><tr><th>${name}</th><th>${u}</th><th>مبلغ</th></tr></thead><tbody>${e.map(([k,v])=>`<tr><td>${esc(k)}</td><td class="num">${fmtN(v.n)}</td><td class="num">${fmtT(v.a)}</td></tr>`).join('')}</tbody></table></div>`:empty('در این بازه چیزی ثبت نشده است.')};
const groupSum=(rows,key,amt,n=()=>1)=>{const o={};rows.forEach(x=>{const k=key(x)||'—';(o[k]=o[k]||{n:0,a:0}).n+=n(x);o[k].a+=amt(x)});return o};
const alertKpi=(go,lab,val,hint,extra='')=>`<button class="kpi alert" data-go="${go}"${extra} style="text-align:start;cursor:pointer"><span class="lab">${lab}</span><span class="val">${val}</span><span class="hint">${hint}</span></button>`;
const searchBox=ph=>`<input id="q" type="search" value="${esc(ui.q)}" placeholder="${ph}" style="background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:9px 12px;color:var(--fg);width:100%" aria-label="جستجو">`;
const itemsTotal=x=>(x.items||[]).reduce((a,i)=>a+(+i.qty||0)*(+i.price||0),0);
const itemsTxt=x=>(x.items||[]).map(i=>i.name+(+i.qty>1?' ×'+fmtN(i.qty):'')).join('، ');
function cartBox(src,label){
  const ids=Object.keys(ui.cart).filter(k=>ui.cart[k]>0);
  const rows=ids.map(id=>{const m=src.find(x=>x.id===id);return m?{m,q:ui.cart[id]}:null}).filter(Boolean);
  const total=rows.reduce((a,r)=>a+r.q*(+r.m.price||0),0);
  return {rows,total,html:rows.length?`<ul class="list">${rows.map(r=>`<li><span class="grow t">${esc(r.m.name)}</span><button type="button" class="chip" data-cartdec="${r.m.id}" aria-label="کم کن">−</button><span class="num">${fmtN(r.q)}</span><button type="button" class="chip" data-cartinc="${r.m.id}" aria-label="زیاد کن">+</button><span class="num" style="min-width:70px;text-align:end">${fmtN(r.q*(+r.m.price||0))}</span></li>`).join('')}</ul><div class="row"><span class="t">جمع</span><span class="num t">${fmtN(total)} تومان</span></div>`:`<p class="small muted" style="margin:0">${label}</p>`};
}

// ---------- cafe & restaurant ----------
const FOOD_ST=['ثبت‌شده','در حال آماده‌سازی','آماده','تحویل‌شده','لغو'];
const FOOD_KIND=['سالن','بیرون‌بر','دلیوری'];
const PAY_M=['کارت','نقد','آنلاین'];
const fPill=o=>{const m={'ثبت‌شده':'p-mute','در حال آماده‌سازی':'p-warn','آماده':'p-info','تحویل‌شده':'p-ok','لغو':'p-bad'};return `<span class="pill ${m[o.status]||'p-mute'}">${esc(o.status)}</span>`};
const fValid=o=>o.status!=='لغو';
function scrFSales(){
  const [f,t]=range();
  const rows=state.forders.filter(o=>o.date>=f&&o.date<=t&&fValid(o));
  const total=rows.reduce((a,o)=>a+itemsTotal(o),0);
  const unpaid=state.forders.filter(o=>fValid(o)&&!o.paid&&o.pay!=='نسیه'&&o.date===TODAY);
  const byKind=groupSum(rows,o=>o.kind,itemsTotal), byPay=groupSum(rows.filter(o=>o.paid),o=>o.pay,itemsTotal);
  const byItem={};rows.forEach(o=>(o.items||[]).forEach(i=>{(byItem[i.name]=byItem[i.name]||{n:0,a:0}).n+=+i.qty||0;byItem[i.name].a+=(+i.qty||0)*(+i.price||0)}));
  const hours={};rows.forEach(o=>{const h=+(o.time||'0').split(':')[0];hours[h]=(hours[h]||0)+1});
  const hk=Object.keys(hours).map(Number).sort((a,b)=>a-b), hmax=Math.max(1,...Object.values(hours));
  const low=state.inventory.filter(x=>(+x.stock||0)<=(+x.min||0)).length;
  const off=state.menu.filter(m=>m.available===false).length;
  const over=isPaid()?overTarget().length:0;
  return `
  ${unpaid.length||low||over?`<div class="kpis">${unpaid.length?alertKpi('pos','تسویه‌نشده امروز',fmtN(unpaid.length),fmtT(unpaid.reduce((a,o)=>a+itemsTotal(o),0))+' تومان'):''}${low?alertKpi(isPaid()?'cost':'menu','مواد اولیه رو به اتمام',fmtN(low),'قلم',isPaid()?' data-ctab="stock"':''):''}${over?alertKpi('cost','بالای سقف فود کاست',fmtN(over),'آیتم منو',' data-ctab="items"'):''}</div>`:''}
  ${periodSeg()}
  <div class="kpis">
    <div class="kpi wide"><span class="lab">فروش ${pLabel()}</span><span class="val">${fmtT(total)} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">${fmtN(rows.length)} سفارش${off?' · '+fmtN(off)+' آیتم منو ناموجود':''}</span></div>
    <div class="kpi"><span class="lab">میانگین هر سفارش</span><span class="val">${fmtT(rows.length?total/rows.length:0)}</span><span class="hint">تومان</span></div>
    <div class="kpi"><span class="lab">شلوغ‌ترین ساعت</span><span class="val">${hk.length?fmtN(hk.reduce((a,b)=>hours[b]>hours[a]?b:a,hk[0])):'—'}</span><span class="hint">ساعت</span></div>
  </div>
  ${trendCard(state.forders.filter(fValid),itemsTotal)}
  ${hk.length>1?`<section class="card"><h3>سفارش‌ها در ساعت‌های روز</h3><div class="bars" role="img" aria-label="سفارش بر حسب ساعت">${hk.map(h=>`<div class="bar"><span>${fmtN(hours[h])}</span><i style="height:${Math.round(hours[h]/hmax*80)}px"></i><span>${fmtN(h)}</span></div>`).join('')}</div></section>`:''}
  <section class="card"><h3>سالن، بیرون‌بر، دلیوری</h3>${sumTbl(byKind,'نوع','سفارش')}</section>
  <section class="card"><h3>روش پرداخت</h3>${sumTbl(byPay,'روش','سفارش')}</section>
  <section class="card"><div class="row"><h3>پرفروش‌های منو</h3><span class="small muted">${pLabel()}</span></div>${sumTbl(byItem,'آیتم')}</section>`;
}
function scrPos(){
  const cats=[...new Set(state.menu.map(m=>m.cat||'سایر'))];
  const cat=cats.includes(ui.mcat)?ui.mcat:cats[0];
  const items=state.menu.filter(m=>(m.cat||'سایر')===cat);
  const cb=cartBox(state.menu,'از منو آیتم‌ها را لمس کن تا به سفارش اضافه شوند.');
  const open=state.forders.filter(o=>o.date===TODAY&&o.status!=='لغو'&&(o.status!=='تحویل‌شده'||(!o.paid&&o.pay!=='نسیه'))).sort((a,b)=>(b.time||'').localeCompare(a.time||''));
  const done=state.forders.filter(o=>o.date===TODAY&&o.status==='تحویل‌شده'&&o.paid);
  return `
  <div class="chips">${cats.map(c=>`<button class="chip" data-mcat="${esc(c)}" aria-pressed="${c===cat}">${esc(c)}</button>`).join('')}</div>
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:8px">${items.map(m=>`<button type="button" class="card" data-addm="${m.id}" ${m.available===false?'disabled':''} style="padding:10px;text-align:start;cursor:pointer;opacity:${m.available===false?.45:1}"><span class="t" style="display:block">${esc(m.name)}</span><span class="small muted">${m.available===false?'ناموجود':fmtN(m.price)}</span>${ui.cart[m.id]?`<span class="pill p-info">${fmtN(ui.cart[m.id])}</span>`:''}</button>`).join('')||empty('منو خالی است.')}</div>
  <section class="card"><h3>سفارش جدید</h3>${cb.html}
    ${cb.rows.length?`<form class="f" data-form="forder">
      <label>نوع<select id="fo-kind" name="kind">${opts(FOOD_KIND,'سالن')}</select></label>
      <label>میز یا آدرس<input id="fo-table" name="table" placeholder="مثلاً میز ۴"></label>
      <label>پرداخت<select id="fo-pay" name="pay">${opts([['','بعداً'],...PAY_M.map(x=>[x,x]),['نسیه','نسیه (حساب مشتری)']],'')}</select></label>
      <label>مشتری (برای نسیه)<input id="fo-cust" name="customer" list="foCust" placeholder="نام"><datalist id="foCust">${[...new Set(state.forders.filter(o=>o.customer).map(o=>o.customer))].map(n=>`<option value="${esc(n)}">`).join('')}</datalist></label>
      <label>موبایل مشتری<input id="fo-phone" name="phone" inputmode="tel" placeholder="اختیاری"></label>
      <label>توضیح<input id="fo-note" name="note" placeholder="مثلاً بدون شکر"></label>
      <button class="btn full">ثبت و ارسال به ${ws.type==='cafe'?'بار':'آشپزخانه'}</button>
      <button type="button" class="lnk full" data-cartclear="1">خالی کردن</button></form>`:''}</section>
  <section class="card"><div class="row"><h3>سفارش‌های باز امروز</h3><span class="small muted">${fmtN(done.length)} سفارش بسته شد</span></div>
    ${open.length?`<ul class="list">${open.map(o=>`<li><div class="grow"><div class="t">${esc(o.kind)}${o.table?' · '+esc(o.table):''} <span class="small muted">${esc(o.time||'')}</span></div><div class="m">${esc(itemsTxt(o))}${o.note?' · '+esc(o.note):''}</div>
      <div class="row" style="justify-content:flex-start;gap:6px;margin-top:4px">${o.status==='آماده'?`<button class="btn" style="padding:4px 10px;font-size:.8rem" data-fstatus="${o.id}|تحویل‌شده">تحویل شد</button>`:''}
      <select class="inline" data-set="forders/${o.id}" data-field="pay" aria-label="روش پرداخت">${opts([['','پرداخت‌نشده'],...PAY_M.map(x=>[x,x]),['نسیه','نسیه']],o.paid||o.pay==='نسیه'?o.pay:'')}</select>${o.customer?`<span class="small muted">${esc(o.customer)}</span>`:''}</div></div>
      <div style="display:grid;justify-items:end;gap:4px"><span class="num">${fmtN(itemsTotal(o))}</span>${fPill(o)}${o.paid?'<span class="pill p-ok">پرداخت شد</span>':''}${rcptBtn('forders',o.id)}${canDel('forders')?delBtn('forders',o.id,'لغو'):!fValid(o)?'':o.status==='ثبت‌شده'&&!o.paid?`<button class="lnk del ${armed==='fc/'+o.id?'armed':''}" data-fcancel="${o.id}">${armed==='fc/'+o.id?'لغو شود؟':'لغو'}</button>`:reqBtn('forders',o,'cancel')}${canDel('forders')?reqPill(o):''}</div></li>`).join('')}</ul>`:empty('سفارش بازی نیست.')}</section>`;
}
function scrKitchen(){
  const q=state.forders.filter(o=>o.date===TODAY&&(o.status==='ثبت‌شده'||o.status==='در حال آماده‌سازی')).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
  const ready=state.forders.filter(o=>o.date===TODAY&&o.status==='آماده');
  const li=o=>`<li><div class="grow"><div class="t">${esc(o.kind)}${o.table?' · '+esc(o.table):''} <span class="small muted">${esc(o.time||'')}</span></div>
    <div style="font-size:1rem;margin-top:2px">${(o.items||[]).map(i=>`<div><b class="num">${fmtN(i.qty)}×</b> ${esc(i.name)}</div>`).join('')}</div>${o.note?`<div class="m" style="color:var(--warn)">${esc(o.note)}</div>`:''}</div>
    ${o.status==='ثبت‌شده'?`<button class="btn" style="padding:6px 10px;font-size:.8rem" data-fstatus="${o.id}|در حال آماده‌سازی">شروع</button>`:o.status==='در حال آماده‌سازی'?`<button class="btn" style="padding:6px 10px;font-size:.8rem" data-fstatus="${o.id}|آماده">آماده شد</button>`:fPill(o)}</li>`;
  return `
  <div class="kpis"><div class="kpi ${q.length?'alert':''}"><span class="lab">در صف</span><span class="val">${fmtN(q.length)}</span><span class="hint">سفارش</span></div><div class="kpi"><span class="lab">آماده، منتظر تحویل</span><span class="val">${fmtN(ready.length)}</span></div></div>
  <section class="card"><h3>صف ${ws.type==='cafe'?'بار':'آشپزخانه'}</h3>${q.length?`<ul class="list">${q.map(li).join('')}</ul>`:empty('سفارشی در صف نیست.')}</section>
  ${ready.length?`<section class="card"><h3>آماده</h3><ul class="list">${ready.map(li).join('')}</ul></section>`:''}`;
}
function invSection(col,title,withPrice,withCost){
  const list=[...state[col]].sort((a,b)=>((+a.stock||0)-(+a.min||0))-((+b.stock||0)-(+b.min||0)));
  const low=list.filter(x=>(+x.stock||0)<=(+x.min||0));
  return `${low.length?`<section class="card" style="border-color:var(--bad)"><div class="row"><h3>نیاز به خرید</h3><span class="pill p-bad">${fmtN(low.length)}</span></div><p class="small muted" style="margin:0">${low.map(x=>esc(x.name)+' ('+fmtN(x.stock)+' '+esc(x.unit||'عدد')+')').join('، ')}</p></section>`:''}
  <section class="card"><div class="row"><h3>${title}</h3><span class="small muted">${fmtN(list.length)} قلم</span></div>
    ${list.length?`<ul class="list">${list.map(x=>`<li class="${(+x.stock||0)<=(+x.min||0)?'late':''}"><div class="grow"><div class="t">${esc(x.name)}</div><div class="m">${withPrice?fmtN(x.price)+' تومان · ':''}حداقل ${fmtN(x.min)} ${esc(x.unit||'عدد')}</div></div>
      <label class="small muted" style="display:grid;gap:2px">موجودی<input class="inline" style="width:64px" type="number" step="any" value="${+x.stock||0}" data-set="${col}/${x.id}" data-field="stock"></label>${withCost?`<label class="small muted" style="display:grid;gap:2px">قیمت هر ${esc(x.unit||'عدد')}<input class="inline" style="width:84px" type="number" min="0" step="any" value="${+x.cost||0}" data-set="${col}/${x.id}" data-field="cost"></label>`:''}${delBtn(col,x.id)}</li>`).join('')}</ul>`:empty('هنوز چیزی ثبت نشده است.')}
    <details class="add"><summary>افزودن قلم</summary><form class="f" data-form="inv"><input type="hidden" name="col" value="${col}">
      <label class="full">نام<input id="iv-name" name="name" required></label>
      <label>موجودی<input id="iv-stock" name="stock" type="number" min="0" step="any" value="0"></label>
      <label>حداقل<input id="iv-min" name="min" type="number" min="0" step="any" value="1"></label>
      <label>واحد<input id="iv-unit" name="unit" placeholder="کیلو، بسته، عدد"></label>
      ${withPrice?'<label>قیمت (تومان)<input id="iv-price" name="price" type="number" min="0" step="1000"></label>':''}
      ${withCost?'<label>قیمت هر واحد (تومان)<input id="iv-cost" name="cost" type="number" min="0" step="any"></label>':''}
      <button class="btn full">افزودن</button></form></details></section>`;
}
function scrMenu(){
  const cats=[...new Set(state.menu.map(m=>m.cat||'سایر'))];
  const canEdit=['owner','manager'].includes(me.role);
  return `
  ${cats.map(c=>`<section class="card"><h3>${esc(c)}</h3><ul class="list">${state.menu.filter(m=>(m.cat||'سایر')===c).map(m=>`<li class="${m.available===false?'done':''}"><input type="checkbox" class="chk" data-avail="${m.id}" ${m.available===false?'':'checked'} aria-label="موجود است"><span class="grow t">${esc(m.name)}</span>${canEdit?`<input class="inline" style="width:90px" type="number" min="0" step="1000" value="${+m.price||0}" data-set="menu/${m.id}" data-field="price" aria-label="قیمت">${delBtn('menu',m.id)}`:`<span class="num">${fmtN(m.price)}</span>`}</li>`).join('')}</ul></section>`).join('')||empty('منو خالی است.')}
  <p class="small muted" style="margin:0">تیک را بردار تا آیتم در صفحه سفارش «ناموجود» شود.</p>
  ${canEdit?`<details class="add"><summary>افزودن به منو</summary><form class="f" data-form="menuitem">
    <label class="full">نام<input id="mn-name" name="name" required></label>
    <label>قیمت<input id="mn-price" name="price" type="number" min="0" step="1000" required></label>
    <label>دسته<input id="mn-cat" name="cat" list="menuCats" placeholder="مثلاً نوشیدنی گرم"><datalist id="menuCats">${cats.map(c=>`<option value="${esc(c)}">`).join('')}</datalist></label>
    <button class="btn full">افزودن</button></form></details>`:''}
  ${invSection('inventory','مواد اولیه و انبار',false)}`;
}

// ---------- cost control (Pro/VIP plans of café & restaurant) ----------
const PLANS={basic:'پایه',pro:'Pro',vip:'VIP'};
// Monthly subscription: the first month is free; afterwards the panel is read-only until extended.
const LAUNCH=Date.parse('2026-11-21T00:00:00Z'), TRIAL_DAYS=30;
const wsUntil=w=>{if(!w||w.example)return null;if(/^\d{4}-\d{2}-\d{2}$/.test(w.paidUntil||''))return w.paidUntil;return iso(Math.max(+w.createdAt||LAUNCH,LAUNCH)+TRIAL_DAYS*864e5)};
const daysLeft=w=>{const u=wsUntil(w);return u===null?null:Math.round((new Date(u+'T12:00:00')-new Date(TODAY+'T12:00:00'))/864e5)};
const inTrial=w=>w&&'trial' in w?!!w.trial:!/^\d{4}-\d{2}-\d{2}$/.test((w&&w.paidUntil)||'');
function subBanner(){
  const n=daysLeft(ws);if(n===null||n>7)return '';
  const pending=needReqs.find(r=>r.kind==='upgrade'&&r.wsId===ws.id&&!['تأیید شد','رد شد'].includes(r.status));
  const btn=me&&me.role==='owner'&&!amOwner?(pending?'<span class="small">درخواست تمدید فرستاده شد</span>':'<button class="chip" data-renew="1">تمدید</button>'):'';
  const what=inTrial(ws)?'ماه رایگان':'اشتراک';
  return n<0?`<div class="note" style="display:flex;gap:8px;align-items:center;justify-content:space-between;background:var(--bad-soft,#fde8e8);color:var(--bad)"><span>${what} این پنل تمام شده و پنل فقط‌خواندنی است. برای ثبت دوباره، اشتراک را تمدید کن.</span>${btn}</div>`
    :`<div class="note" style="display:flex;gap:8px;align-items:center;justify-content:space-between"><span>${n===0?'امروز آخرین روز':fmtN(n)+' روز تا پایان'} ${what} پنل.</span>${btn}</div>`;
}
const planOf=w=>w&&PLANS[w.plan]&&w.plan!=='basic'?w.plan:'basic';
const isPaid=()=>planOf(ws)!=='basic';
// More than one business per account is a Pro feature: the first own panel is free to make, and
// another one needs one of the user's own panels on an active Pro or VIP plan (server/access.js).
const myPanels=()=>workspaces.filter(w=>w._access==='owner'&&!w.example);
const canAddPanel=()=>{if(amOwner||!myUid)return true;const m=myPanels();return !m.length||m.some(w=>planOf(w)!=='basic'&&(daysLeft(w)??0)>=0)};
const planPill=w=>{const p=planOf(w);return `<span class="pill ${p==='basic'?'p-mute':p==='vip'?'p-warn':'p-info'}">${p==='basic'?'پلن پایه':PLANS[p]}</span>`};
// Ingredients bought by the kilo or litre are measured in grams and millilitres inside a recipe.
const SUBU={'کیلو':['گرم',1000],'کیلوگرم':['گرم',1000],'لیتر':['میلی‌لیتر',1000]};
const subU=u=>SUBU[String(u||'').trim()]||[String(u||'').trim()||'عدد',1];
const invItem=id=>state.inventory.find(x=>x.id===id);
const lineCost=l=>{const i=invItem(l.iid);return i?(+l.qty||0)*(+i.cost||0):0};
const recipeCost=m=>(m.recipe||[]).reduce((a,l)=>a+lineCost(l),0);
const isFood=()=>ws&&(ws.type==='cafe'||ws.type==='restaurant');
// Cafés and restaurants cost their menu items; salons and clinics cost each service's supplies.
const costSrc=()=>isFood()?{col:'menu',items:state.menu,word:'آیتم',list:'منو',title:'کاست کنترل',pct:'فود کاست',def:30}
  :{col:'services',items:state.services,word:'خدمت',list:'خدمات',title:'مواد مصرفی',pct:'سهم مواد',def:15};
const costTarget=()=>+ws.costTarget||costSrc().def;
// What was sold in a period, as lines of {mid, qty, price}.
const soldLines=(f,t)=>isFood()?state.forders.filter(o=>o.date>=f&&o.date<=t&&fValid(o)).flatMap(o=>o.items||[])
  :state.appointments.filter(a=>a.date>=f&&a.date<=t&&a.status==='انجام‌شده').map(a=>({mid:a.serviceId,qty:1,price:+a.price||0}));
const fcPct=m=>+m.price>0&&(m.recipe||[]).length?recipeCost(m)/m.price*100:null;
const overTarget=()=>costSrc().items.filter(m=>{const p=fcPct(m);return p!==null&&p>costTarget()});
const lowInv=()=>state.inventory.filter(x=>(+x.stock||0)<=(+x.min||0));
const fmtQ=n=>(+n||0).toLocaleString('fa-IR',{maximumFractionDigits:2});
const pctPill=m=>{const p=fcPct(m);if(p===null)return '<span class="pill p-mute">بدون دستور</span>';return `<span class="pill ${p>costTarget()?'p-bad':'p-ok'}">${fmtQ(p)}٪</span>`};
const SUP_FEATS=[
  ['مواد مصرفی هر خدمت','مثلاً رنگ مو = ۶۰ گرم رنگ + ۹۰ میلی‌لیتر اکسیدان + دستکش؛ هزینه مواد هر خدمت خودش حساب می‌شود.'],
  ['سهم مواد و هشدار','سهم مواد از قیمت هر خدمت، با هشدار وقتی از سقف بالاتر برود و قیمت پیشنهادی.'],
  ['خرید و انبار خودکار','خرید مواد را ثبت کن؛ با هر نوبت «انجام‌شده» موجودی خودش کم می‌شود و کمبودها هشدار می‌دهند.'],
];
const COST_FEATS=[
  ['دستور تهیه هر آیتم','مثلاً لاته = ۱۸ گرم قهوه + ۲۰۰ میلی‌لیتر شیر + لیوان؛ بهای تمام‌شده هر آیتم خودش حساب می‌شود.'],
  ['درصد فود کاست و هشدار','سهم مواد از قیمت فروش هر آیتم، با هشدار وقتی از سقف (مثلاً ۳۰٪) بالاتر برود و قیمت پیشنهادی.'],
  ['خرید و انبار خودکار','خرید مواد اولیه را ثبت کن؛ با هر فروش موجودی خودش کم می‌شود و کمبودها هشدار می‌دهند.'],
];
const costLocked=()=>isFood()?proLocked('کاست کنترل','بدان هر فنجان و هر پرس واقعاً چقدر برایت تمام می‌شود و سودت کجا گم می‌شود.',COST_FEATS)
  :proLocked('مواد مصرفی','بدان هر خدمت واقعاً چقدر مواد می‌برد و کدام خدمت کم‌سود است.',SUP_FEATS);
function proLocked(title,lead,feats){
  const pending=needReqs.find(r=>r.kind==='upgrade'&&r.wsId===ws.id&&!['تأیید شد','رد شد'].includes(r.status));
  const owner=me.role==='owner';
  return `<section class="card" style="border-color:var(--accent)"><div class="row"><h3>${title}</h3><span class="pill p-info">Pro و VIP</span></div>
    <p class="small muted" style="margin:0">${lead}</p>
    <ul class="list">${feats.map(([t,d])=>`<li><div class="grow"><div class="t">🔒 ${t}</div><div class="m">${d}</div></div></li>`).join('')}</ul>
    ${pending?`<div class="note">درخواست ارتقا به ${PLANS[pending.plan]||'Pro'} فرستاده شد و به‌زودی فعال می‌شود.</div>`
      :owner?`<div class="row" style="justify-content:flex-start;gap:8px"><button class="btn" data-upgrade="pro">ارتقا به Pro</button><button class="chip" data-upgrade="vip">ارتقا به VIP</button></div>`
      :'<div class="note">این بخش در پلن Pro و VIP است. برای فعال شدن به مالک بگو.</div>'}
    <p class="small muted" style="margin:0">پلن فعلی این پنل: ${planPill(ws)}</p></section>`;
}
function scrCost(){
  if(!isPaid())return costLocked();
  const canEdit=['owner','gm','manager'].includes(me.role);
  const tab=['items','buy','stock'].includes(ui.costTab)?ui.costTab:'items';
  const [f,t]=range(), src=costSrc();
  const lines=soldLines(f,t);
  const sales=lines.reduce((a,i)=>a+(+i.qty||0)*(+i.price||0),0);
  const byId=Object.fromEntries(src.items.map(m=>[m.id,m]));
  const cogs=lines.reduce((a,i)=>{const m=byId[i.mid];return a+(m?recipeCost(m)*(+i.qty||0):0)},0);
  const over=overTarget(), low=lowInv(), noRecipe=src.items.filter(m=>!(m.recipe||[]).length).length;
  const value=state.inventory.reduce((a,x)=>a+Math.max(0,+x.stock||0)*(+x.cost||0),0);
  const pct=sales?cogs/sales*100:0;
  return `
  ${over.length||low.length?`<div class="kpis">${over.length?alertKpi('cost','بالای سقف '+src.pct,fmtN(over.length),src.word+' '+src.list,' data-ctab="items"'):''}${low.length?alertKpi('cost','مواد رو به اتمام',fmtN(low.length),'قلم، نیاز به خرید',' data-ctab="stock"'):''}</div>`:''}
  ${periodSeg()}
  <div class="kpis">
    <div class="kpi wide ${pct>costTarget()?'alert':''}"><span class="lab">${src.pct} ${pLabel()}</span><span class="val">${sales?fmtQ(pct)+'٪':'—'}</span><span class="hint">${fmtT(cogs)} تومان مواد از ${fmtT(sales)} تومان ${isFood()?'فروش':'درآمد'} · سقف ${fmtN(costTarget())}٪</span></div>
    <div class="kpi"><span class="lab">سود ناخالص</span><span class="val">${fmtT(sales-cogs)}</span><span class="hint">تومان، بعد از مواد</span></div>
    <div class="kpi"><span class="lab">ارزش انبار</span><span class="val">${fmtT(value)}</span><span class="hint">تومان</span></div>
  </div>
  <div class="seg" role="group">${[['items',isFood()?'بهای منو':'هزینه خدمات'],['buy','خرید مواد'],['stock','انبار و قیمت']].map(([k,l])=>`<button data-ctab="${k}" aria-pressed="${tab===k}">${l}</button>`).join('')}</div>
  ${tab==='items'?costItems(canEdit,noRecipe):tab==='buy'?costBuy(canEdit):invSection('inventory',isFood()?'مواد اولیه، موجودی و قیمت واحد':'مواد مصرفی، موجودی و قیمت واحد',false,true)}`;
}
function costItems(canEdit,noRecipe){
  const T=costTarget(), src=costSrc(), inv=[...state.inventory].sort((a,b)=>String(a.name).localeCompare(String(b.name),'fa'));
  const list=[...src.items].sort((a,b)=>(fcPct(b)??-1)-(fcPct(a)??-1));
  return `<section class="card"><div class="row"><h3>سقف ${src.pct}</h3>${canEdit?`<label class="small muted" style="display:flex;gap:6px;align-items:center">درصد<input class="inline" style="width:64px" type="number" min="1" max="100" value="${T}" data-wscost="1" aria-label="سقف"></label>`:`<span class="num">${fmtN(T)}٪</span>`}</div>
    <p class="small muted" style="margin:0">${isFood()?'اگر سهم مواد اولیه از قیمت فروش آیتمی بیشتر از این شود، قرمز می‌شود. برای کافه معمولاً ۲۵ تا ۳۰ و برای رستوران ۲۸ تا ۳۵ درصد است.':'اگر سهم مواد مصرفی از قیمت خدمتی بیشتر از این شود، قرمز می‌شود. برای بیشتر خدمات سالن و کلینیک ۱۰ تا ۲۰ درصد معمول است.'}${noRecipe?` ${fmtN(noRecipe)} ${src.word} هنوز ${isFood()?'دستور تهیه':'فهرست مواد'} ندارد.`:''}</p></section>
  ${!inv.length?`<div class="note">اول مواد را در «انبار و قیمت» یا با «خرید مواد» ثبت کن تا بتوانی ${isFood()?'دستور تهیه':'مواد هر خدمت'} را بنویسی.</div>`:''}
  ${list.map(m=>{const c=recipeCost(m),p=fcPct(m),rc=m.recipe||[];
    return `<details class="card"${ui.openRecipe===m.id?' open':''} data-recipebox="${m.id}"><summary class="row" style="cursor:pointer"><div><div class="t">${esc(m.name)}</div><div class="m">فروش ${fmtN(m.price)}${rc.length?' · مواد '+fmtN(c)+' · '+(isFood()?'سود ':'بعد از مواد ')+fmtN((+m.price||0)-c):''}</div></div>${pctPill(m)}</summary>
      ${rc.length?`<ul class="list">${rc.map((l,k)=>{const i=invItem(l.iid),[su,f]=subU(i&&i.unit);return `<li><span class="grow">${i?esc(i.name):'<span class="muted">قلم حذف‌شده</span>'}</span><span class="small muted">${fmtQ((+l.qty||0)*f)} ${esc(su)}</span><span class="num small">${fmtN(lineCost(l))}</span>${canEdit?`<button class="lnk del" data-rcdel="${m.id}|${k}">حذف</button>`:''}</li>`}).join('')}</ul>`:empty(isFood()?'دستور تهیه ثبت نشده است.':'مواد این خدمت ثبت نشده است.')}
      ${p!==null&&p>T?`<div class="small" style="color:var(--bad)">برای رسیدن به ${fmtN(T)}٪ قیمت فروش باید حدود ${fmtN(Math.ceil(c/(T/100)/1000)*1000)} تومان باشد، یا مقدار مواد کمتر شود.</div>`:''}
      ${rc.some(l=>{const i=invItem(l.iid);return i&&!(+i.cost)})?'<div class="small muted">قیمت واحد بعضی مواد ثبت نشده؛ با «خرید مواد» یا در «انبار و قیمت» واردش کن.</div>':''}
      ${canEdit&&inv.length?`<form class="f" data-form="recipe" style="margin-top:6px"><input type="hidden" name="mid" value="${m.id}">
        <label>ماده<select id="rc-i-${m.id}" name="iid">${inv.map(i=>`<option value="${i.id}">${esc(i.name)} (${esc(subU(i.unit)[0])})</option>`).join('')}</select></label>
        <label>مقدار در هر ${src.word}<input id="rc-q-${m.id}" name="qty" type="number" min="0" step="any" required placeholder="مثلاً ۱۸"></label>
        <button class="btn full">${isFood()?'افزودن به دستور':'افزودن به مواد خدمت'}</button></form>`:''}
    </details>`}).join('')||empty(src.list+' خالی است.')}`;
}
function costBuy(canEdit){
  const inv=[...state.inventory].sort((a,b)=>String(a.name).localeCompare(String(b.name),'fa'));
  const list=[...state.purchases].sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.createdAt||0)-(a.createdAt||0));
  const ms=monthStart(TODAY), month=list.filter(x=>x.date>=ms).reduce((a,x)=>a+(+x.total||0),0);
  return `${canEdit?`<details class="add"${state._openAdd==='buy'||!list.length?' open':''}><summary>ثبت خرید مواد اولیه</summary><form class="f" data-form="purchase">
      <label class="full">ماده<select id="pu-iid" name="iid">${inv.map(i=>`<option value="${i.id}">${esc(i.name)} (${esc(i.unit||'عدد')})</option>`).join('')}<option value="__new">+ قلم جدید</option></select></label>
      <label>نام قلم جدید<input id="pu-name" name="name" placeholder="فقط برای قلم جدید"></label>
      <label>واحد قلم جدید<input id="pu-unit" name="unit" placeholder="کیلو، لیتر، عدد"></label>
      <label>مقدار خرید<input id="pu-qty" name="qty" type="number" min="0" step="any" required placeholder="به واحد همان قلم"></label>
      <label>مبلغ کل (تومان)<input id="pu-total" name="total" type="number" min="0" step="1000" required></label>
      <label>فروشنده<input id="pu-sup" name="supplier" placeholder="اختیاری"></label>
      <label>تاریخ<input id="pu-date" name="date" type="date" value="${TODAY}"></label>
      <label class="full" style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="toCosts" value="1" checked style="width:auto"> در هزینه‌ها هم ثبت شود</label>
      <button class="btn full">ثبت خرید</button></form>
    <p class="small muted" style="margin:0">با هر خرید موجودی بالا می‌رود و قیمت واحد میانگین وزنی خریدها می‌شود. با هر فروش، مواد دستور تهیه از انبار کم می‌شود.</p></details>`:''}
  <section class="card"><div class="row"><h3>خریدهای اخیر</h3><span class="small muted">این ماه ${fmtT(month)} تومان</span></div>
    ${list.length?`<ul class="list">${list.slice(0,40).map(x=>{const i=invItem(x.iid);return `<li><div class="grow"><div class="t">${esc(i?i.name:x.name||'—')} <span class="small muted">${fmtQ(x.qty)} ${esc(i?i.unit||'':x.unit||'')}</span></div><div class="m">${jd(x.date)}${x.supplier?' · '+esc(x.supplier):''} · واحدی ${fmtN(x.unitCost)}</div></div><span class="num">${fmtN(x.total)}</span>${canEdit?delBtn('purchases',x.id):''}</li>`}).join('')}</ul>`:empty('هنوز خریدی ثبت نشده است.')}</section>`;
}
// One more month from the later of today and the current end date.
const extendMonth=w=>{const u=wsUntil(w)||TODAY;return addMonths(u>TODAY?u:TODAY,1)};
function upgradeInbox(){
  const list=needReqs.filter(r=>r.kind==='upgrade').sort((a,b)=>((a.status==='تأیید شد'||a.status==='رد شد')-(b.status==='تأیید شد'||b.status==='رد شد'))||(b.createdAt||0)-(a.createdAt||0));
  if(!amOwner||!list.length)return '';
  const open=r=>!['تأیید شد','رد شد'].includes(r.status);
  return `<div class="row"><h3>درخواست‌های ارتقای پلن</h3>${list.some(open)?`<span class="pill p-warn">${fmtN(list.filter(open).length)} منتظر تو</span>`:''}</div>
  ${list.slice(0,20).map(r=>`<section class="card"><div class="row"><span class="t">${esc(r.name||'')} · ${r.renew?'تمدید ':''}${PLANS[r.plan]||r.plan}</span><span class="pill ${REQ_PILL[r.status]||'p-warn'}">${esc(r.status||'در انتظار بررسی')}</span></div>
    <div class="small muted">${[r.owner,r.userPhone,r.createdAt?jd(iso(r.createdAt)):''].filter(Boolean).map(esc).join(' · ')}</div>
    ${open(r)?`<div class="row" style="justify-content:flex-start;gap:8px"><button class="btn" data-upgok="${r.id}">${r.renew?'تمدید یک ماه':'فعال‌سازی '+(PLANS[r.plan]||'')+' (یک ماه)'}</button><button class="lnk del" data-upgno="${r.id}">رد</button></div>`:''}</section>`).join('')}`;
}

// ---------- repair shop ----------
const JOB_ST=['پذیرش‌شده','در حال بررسی','منتظر تأیید مشتری','منتظر قطعه','در حال تعمیر','آماده تحویل','تحویل‌شده','لغو'];
const jobOpen=j=>!['تحویل‌شده','لغو'].includes(j.status);
const jobLate=j=>jobOpen(j)&&j.status!=='آماده تحویل'&&j.due&&j.due<TODAY;
const jPill=j=>{const m={'پذیرش‌شده':'p-mute','در حال بررسی':'p-info','منتظر تأیید مشتری':'p-warn','منتظر قطعه':'p-warn','در حال تعمیر':'p-info','آماده تحویل':'p-ok','تحویل‌شده':'p-mute','لغو':'p-bad'};return `<span class="pill ${m[j.status]||'p-mute'}">${esc(j.status)}</span>`};
const jAmt=j=>+j.price||+j.estimate||0;
function scrRDash(){
  const [f,t]=range();
  const del=state.jobs.filter(j=>j.status==='تحویل‌شده'&&(j.deliveredOn||j.date)>=f&&(j.deliveredOn||j.date)<=t);
  const income=del.reduce((a,j)=>a+jAmt(j),0), parts=del.reduce((a,j)=>a+(+j.partsCost||0),0);
  const open=state.jobs.filter(jobOpen), late=open.filter(jobLate), ready=open.filter(j=>j.status==='آماده تحویل');
  const unpaid=state.jobs.filter(j=>j.status==='تحویل‌شده'&&!j.paid);
  const byTech=groupSum(del,j=>pname(j.tech),jAmt);
  const lowParts=state.parts.filter(x=>(+x.stock||0)<=(+x.min||0)).length;
  const cnt={};open.forEach(j=>cnt[j.status]=(cnt[j.status]||0)+1);
  return `
  ${late.length||unpaid.length||lowParts?`<div class="kpis">${late.length?alertKpi('jobs','عقب از موعد',fmtN(late.length),'کار باز',' data-jst="عقب‌افتاده"'):''}${unpaid.length?alertKpi('jobs','تحویل‌شده بدون تسویه',fmtN(unpaid.length),fmtT(unpaid.reduce((a,j)=>a+jAmt(j)-(+j.deposit||0),0))+' تومان طلب',' data-jst="تسویه‌نشده"'):''}${lowParts?alertKpi('parts','قطعه رو به اتمام',fmtN(lowParts),'قلم'):''}</div>`:''}
  <section class="card"><div class="row"><h3>کارهای باز</h3><span class="small muted">${fmtN(open.length)} دستگاه در تعمیرگاه</span></div>
    <div class="chips" style="flex-wrap:wrap">${JOB_ST.filter(s=>cnt[s]).map(s=>`<button class="chip" data-go="jobs" data-jst="${s}">${esc(s)} ${fmtN(cnt[s])}</button>`).join('')||'<span class="small muted">کار بازی نیست.</span>'}</div>
    ${ready.length?`<p class="small muted" style="margin:0">${fmtN(ready.length)} دستگاه آماده تحویل است؛ به مشتری خبر بده.</p>`:''}</section>
  ${periodSeg()}
  <div class="kpis">
    <div class="kpi wide"><span class="lab">درآمد ${pLabel()}</span><span class="val">${fmtT(income)} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">${fmtN(del.length)} کار تحویل‌شده</span></div>
    <div class="kpi"><span class="lab">هزینه قطعات</span><span class="val">${fmtT(parts)}</span><span class="hint">تومان</span></div>
    <div class="kpi"><span class="lab">دستمزد خالص</span><span class="val">${fmtT(income-parts)}</span><span class="hint">تومان</span></div>
  </div>
  ${trendCard(state.jobs.filter(j=>j.status==='تحویل‌شده').map(j=>({...j,date:j.deliveredOn||j.date})),jAmt,'روند درآمد')}
  <section class="card"><h3>به تفکیک تعمیرکار</h3>${sumTbl(byTech,'تعمیرکار','کار')}</section>`;
}
function jobLi(j,mode){
  const techs=state.people.filter(p=>p.role==='tech'||p.role==='owner');
  return `<li class="${jobLate(j)?'late':''}"><div class="grow"><div class="t">${esc(j.device)} <span class="small muted">#${esc(j.code||'')}</span></div>
    <div class="m">${esc(j.customer)}${j.phone?` · <a href="tel:${esc(j.phone)}" style="color:inherit">${esc(j.phone)}</a>`:''} · پذیرش ${jd(j.date)}${j.due?' · موعد '+rel(j.due):''}</div>
    <div class="m">${esc(j.problem||'')}</div>
    <div class="row" style="justify-content:flex-start;gap:6px;margin-top:4px">
      <select class="inline" data-set="jobs/${j.id}" data-field="status" aria-label="وضعیت">${opts(JOB_ST,j.status)}</select>
      ${mode==='desk'?`<select class="inline" data-set="jobs/${j.id}" data-field="tech" aria-label="تعمیرکار">${opts(techs.map(p=>[p.id,p.name]),j.tech)}</select>`:''}
      <label class="small muted" style="display:flex;gap:3px;align-items:center">مبلغ<input class="inline" style="width:86px" type="number" min="0" step="10000" value="${+j.price||0}" data-set="jobs/${j.id}" data-field="price"></label>
      <label class="small muted" style="display:flex;gap:3px;align-items:center">قطعه<input class="inline" style="width:80px" type="number" min="0" step="10000" value="${+j.partsCost||0}" data-set="jobs/${j.id}" data-field="partsCost"></label>
      ${mode==='desk'?`<label class="small muted" style="display:flex;align-items:center;gap:4px"><input type="checkbox" class="chk" style="width:18px;height:18px;margin:0" data-paid="jobs/${j.id}" ${j.paid?'checked':''}>تسویه شد</label>`:''}
    </div>
    ${mode==='tech'?`<input class="inline" style="width:100%;margin-top:4px" placeholder="یادداشت تعمیر (مثلاً قطعه تعویض‌شده)" value="${esc(j.note||'')}" data-set="jobs/${j.id}" data-field="note">`:j.note?`<div class="m">یادداشت: ${esc(j.note)}</div>`:''}</div>
    <div style="display:grid;justify-items:end;gap:4px">${jPill(j)}${j.estimate&&!j.price?`<span class="small muted">برآورد ${fmtT(j.estimate)}</span>`:''}${+j.deposit?`<span class="small muted">بیعانه ${fmtT(j.deposit)}</span>`:''}${mode==='desk'?rcptBtn('jobs',j.id,'قبض')+delBtn('jobs',j.id):''}</div></li>`;
}
function scrJobs(){
  const st=ui.jst||'باز', q=(ui.q||'').trim();
  let list=[...state.jobs];
  if(st==='باز')list=list.filter(jobOpen);else if(st==='عقب‌افتاده')list=list.filter(jobLate);else if(st==='تسویه‌نشده')list=list.filter(j=>j.status==='تحویل‌شده'&&!j.paid);else if(st!=='همه')list=list.filter(j=>j.status===st);
  if(q)list=list.filter(j=>[j.customer,j.phone,j.device,j.code].some(x=>String(x||'').includes(q)));
  list.sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.createdAt||0)-(a.createdAt||0));
  const techs=state.people.filter(p=>p.role==='tech'||p.role==='owner');
  return `
  <details class="add"><summary>پذیرش دستگاه جدید</summary><form class="f" data-form="job">
    <label>نام مشتری<input id="jb-name" name="customer" required></label>
    <label>موبایل<input id="jb-phone" name="phone" inputmode="tel"></label>
    <label class="full">${esc(TEMPLATES[ws.type].deviceLabel||'دستگاه')}<input id="jb-dev" name="device" required placeholder="${esc(TEMPLATES[ws.type].devicePh||'')}"></label>
    <label class="full">ایراد اعلام‌شده<input id="jb-prob" name="problem"></label>
    <label>تعمیرکار<select id="jb-tech" name="tech">${opts(techs.map(p=>[p.id,p.name]),techs.find(p=>p.role==='tech')?.id)}</select></label>
    <label>موعد تحویل<input id="jb-due" name="due" type="date" value="${addDays(TODAY,3)}"></label>
    <label>برآورد هزینه<input id="jb-est" name="estimate" type="number" min="0" step="10000"></label>
    <label>بیعانه<input id="jb-dep" name="deposit" type="number" min="0" step="10000"></label>
    <button class="btn full">ثبت پذیرش</button></form></details>
  <div class="chips">${['باز','عقب‌افتاده','آماده تحویل','منتظر قطعه','تسویه‌نشده','تحویل‌شده','همه'].map(k=>`<button class="chip" data-jst="${k}" aria-pressed="${st===k}">${k}</button>`).join('')}</div>
  ${searchBox('جستجوی مشتری، موبایل، دستگاه یا شماره قبض')}
  <section class="card"><div class="row"><h3>کارها</h3><span class="small muted">${fmtN(list.length)} مورد</span></div>${list.length?`<ul class="list">${list.slice(0,50).map(j=>jobLi(j,'desk')).join('')}</ul>`:empty('موردی با این فیلتر نیست.')}</section>`;
}
function scrMyJobs(){
  const mine=state.jobs.filter(j=>j.tech===me.id&&jobOpen(j)).sort((a,b)=>jobLate(b)-jobLate(a)||(a.due||'9').localeCompare(b.due||'9'));
  const ms=monthStart(TODAY), doneM=state.jobs.filter(j=>j.tech===me.id&&j.status==='تحویل‌شده'&&(j.deliveredOn||j.date)>=ms);
  return `
  <div class="kpis"><div class="kpi ${mine.some(jobLate)?'alert':''}"><span class="lab">کارهای باز من</span><span class="val">${fmtN(mine.length)}</span><span class="hint">${fmtN(mine.filter(jobLate).length)} عقب از موعد</span></div><div class="kpi"><span class="lab">تحویل‌شده این ماه</span><span class="val">${fmtN(doneM.length)}</span><span class="hint">${fmtT(doneM.reduce((a,j)=>a+jAmt(j)-(+j.partsCost||0),0))} دستمزد</span></div></div>
  <section class="card"><h3>روی میز من</h3>${mine.length?`<ul class="list">${mine.map(j=>jobLi(j,'tech')).join('')}</ul>`:empty('کار بازی برایت ثبت نشده است.')}</section>`;
}
function scrParts(){return invSection('parts','قطعات و لوازم',true)}

// ---------- local store (retail) ----------
const RPAY=['نقد','کارت','کارت‌به‌کارت','نسیه'];
function ledgerBalances(){const o={};state.ledger.forEach(l=>{const k=l.name;const c=o[k]||(o[k]={name:k,phone:'',bal:0,last:''});c.bal+=+l.amount||0;if(l.phone)c.phone=l.phone;if((l.date||'')>c.last)c.last=l.date});return Object.values(o)}
function scrRHome(){
  const [f,t]=range();
  const rows=state.rsales.filter(s=>s.date>=f&&s.date<=t), total=rows.reduce((a,s)=>a+(+s.amount||0),0);
  const cost=rows.reduce((a,s)=>a+(s.items||[]).reduce((x,i)=>x+(+i.qty||0)*(+i.cost||0),0),0);
  const hasCost=rows.some(s=>(s.items||[]).some(i=>+i.cost));
  const byM=groupSum(rows,s=>s.method,s=>+s.amount||0);
  const byP={};rows.forEach(s=>(s.items||[]).forEach(i=>{(byP[i.name]=byP[i.name]||{n:0,a:0}).n+=+i.qty||0;byP[i.name].a+=(+i.qty||0)*(+i.price||0)}));
  const credit=ledgerBalances().filter(c=>c.bal>0).reduce((a,c)=>a+c.bal,0);
  const soon=state.checks.filter(c=>!c.paid&&c.kind!=='دریافتنی'&&c.due<=addDays(TODAY,7));
  const low=lowStock().length;
  return `
  <button class="btn" data-go="rsell" style="width:100%">ثبت فروش</button>
  ${soon.length||low?`<div class="kpis">${soon.length?alertKpi('checks','چک و بدهی تا ۷ روز',fmtN(soon.length),fmtT(soon.reduce((a,c)=>a+(+c.amount||0),0))+' تومان'):''}${low?alertKpi('stock','کالای رو به اتمام',fmtN(low),'نیاز به سفارش'):''}</div>`:''}
  ${periodSeg()}
  <div class="kpis">
    <div class="kpi wide"><span class="lab">فروش ${pLabel()}</span><span class="val">${fmtT(total)} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">${fmtN(rows.length)} فاکتور</span></div>
    ${hasCost?`<div class="kpi"><span class="lab">سود ناخالص</span><span class="val">${fmtT(total-cost)}</span><span class="hint">فروش منهای قیمت خرید</span></div>`:''}
    <button class="kpi" data-go="nasieh" style="text-align:start;cursor:pointer"><span class="lab">طلب نسیه</span><span class="val">${fmtT(credit)}</span><span class="hint">از همه مشتری‌ها</span></button>
  </div>
  ${trendCard(state.rsales,s=>+s.amount||0)}
  <section class="card"><h3>نقد، کارت و نسیه</h3>${sumTbl(byM,'روش','فاکتور')}</section>
  ${Object.keys(byP).length?`<section class="card"><div class="row"><h3>پرفروش‌ها</h3><span class="small muted">${pLabel()}</span></div>${sumTbl(byP,'کالا')}</section>`:''}`;
}
const discMax=()=>ws.discountMax===undefined||ws.discountMax===''?10:+ws.discountMax||0;
function scrRSell(){
  const q=(ui.q||'').trim();
  const ps=state.products.filter(p=>!q||p.name.includes(q)).slice(0,24);
  const cb=cartBox(state.products,'کالاها را لمس کن، یا فقط مبلغ را بنویس.');
  const today=state.rsales.filter(s=>s.date===TODAY).sort((a,b)=>(b.time||'').localeCompare(a.time||''));
  const byM=groupSum(today,s=>s.method,s=>+s.amount||0);
  return `
  ${searchBox('جستجوی کالا')}
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:8px">${ps.map(p=>`<button type="button" class="card" data-addm="${p.id}" style="padding:10px;text-align:start;cursor:pointer"><span class="t" style="display:block">${esc(p.name)}</span><span class="small muted">${fmtN(p.price)}${(+p.stock||0)<=(+p.min||0)?' · کم':''}</span>${ui.cart[p.id]?`<span class="pill p-info">${fmtN(ui.cart[p.id])}</span>`:''}</button>`).join('')}</div>
  <section class="card"><h3>فاکتور</h3>${cb.html}
    <form class="f" data-form="rsale">
      ${cb.rows.length?'':'<label class="full">مبلغ (تومان)<input id="rs-amt" name="amount" type="number" min="0" step="1000" required></label>'}
      <label>تخفیف (تومان)<input id="rs-d" name="discount" type="number" min="0" step="1000" placeholder="${isMgr()?'':'تا '+fmtN(discMax())+'٪'}"></label>
      <label>روش پرداخت<select id="rs-m" name="method">${opts(RPAY,'کارت')}</select></label>
      <label>مشتری (برای نسیه)<input id="rs-c" name="customer" list="ledgerNames"><datalist id="ledgerNames">${ledgerBalances().map(c=>`<option value="${esc(c.name)}">`).join('')}</datalist></label>
      <button class="btn full">ثبت فروش</button>
      ${cb.rows.length?'<button type="button" class="lnk full" data-cartclear="1">خالی کردن</button>':''}</form>
    ${isMgr()&&me.role!=='manager'?`<label class="small muted" style="display:flex;gap:6px;align-items:center">سقف تخفیف فروشنده بدون تأیید مدیر (٪)<input class="inline" style="width:64px" type="number" min="0" max="100" value="${discMax()}" data-wsnum="discountMax"></label>`:''}</section>
  <section class="card"><div class="row"><h3>فروش امروز</h3><span class="num t">${fmtN(today.reduce((a,s)=>a+(+s.amount||0),0))}</span></div>
    ${today.length?`<p class="small muted" style="margin:0">${Object.entries(byM).map(([k,v])=>esc(k)+': '+fmtN(v.a)).join(' · ')}</p><ul class="list">${today.slice(0,30).map(s=>`<li><div class="grow"><div class="t num">${fmtN(s.amount)}</div><div class="m">${esc(s.time||'')} · ${esc(s.method)}${s.customer?' · '+esc(s.customer):''}${s.items&&s.items.length?' · '+esc(itemsTxt(s)):''}</div></div>${s.discount?`<span class="small muted">تخفیف ${fmtN(s.discount)}</span>`:''}${rcptBtn('rsales',s.id)}${canDel('rsales')?reqPill(s)+delBtn('rsales',s.id):reqBtn('rsales',s,'return')}</li>`).join('')}</ul>`:empty('امروز هنوز فروشی ثبت نشده است.')}</section>`;
}
function scrNasieh(){
  const q=(ui.q||'').trim();
  let list=ledgerBalances().filter(c=>Math.abs(c.bal)>0).sort((a,b)=>b.bal-a.bal);
  const total=list.filter(c=>c.bal>0).reduce((a,c)=>a+c.bal,0);
  if(q)list=list.filter(c=>c.name.includes(q)||String(c.phone).includes(q));
  return `
  <div class="kpis"><div class="kpi wide"><span class="lab">جمع طلب نسیه</span><span class="val">${fmtT(total)} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">${fmtN(list.filter(c=>c.bal>0).length)} مشتری بدهکار</span></div></div>
  <details class="add"><summary>ثبت نسیه یا دریافت</summary><form class="f" data-form="ledger">
    <label>نام مشتری<input id="lg-name" name="name" required list="ledgerNames2"><datalist id="ledgerNames2">${ledgerBalances().map(c=>`<option value="${esc(c.name)}">`).join('')}</datalist></label>
    <label>موبایل<input id="lg-phone" name="phone" inputmode="tel"></label>
    <label>نوع<select id="lg-type" name="type">${opts([['debt','خرید نسیه'],['pay','دریافت پول']],'debt')}</select></label>
    <label>مبلغ<input id="lg-amt" name="amount" type="number" min="0" step="1000" required></label>
    <label class="full">توضیح<input id="lg-note" name="note"></label>
    <button class="btn full">ثبت</button></form></details>
  ${searchBox('جستجوی نام یا موبایل')}
  <section class="card"><h3>دفتر نسیه</h3>${list.length?`<ul class="list">${list.map(c=>`<li><div class="grow"><div class="t">${esc(c.name)}</div><div class="m">${c.phone?`<a href="tel:${esc(c.phone)}" style="color:inherit">${esc(c.phone)}</a> · `:''}آخرین ثبت ${rel(c.last)}</div></div><span class="num ${c.bal>0?'':'muted'}">${fmtN(Math.abs(c.bal))}${c.bal<0?' بستانکار':''}</span>${c.bal>0?`<button class="lnk" data-settle="${esc(c.name)}">تسویه</button>`:''}</li>`).join('')}</ul>`:empty('دفتر نسیه خالی است.')}</section>`;
}
function scrChecks(){
  const list=[...state.checks].sort((a,b)=>a.paid-b.paid||(a.due||'').localeCompare(b.due||''));
  const pay=state.checks.filter(c=>!c.paid&&c.kind!=='دریافتنی'), rec=state.checks.filter(c=>!c.paid&&c.kind==='دریافتنی');
  const s=a=>a.reduce((x,c)=>x+(+c.amount||0),0);
  return `
  <div class="kpis"><div class="kpi ${pay.some(c=>c.due<=addDays(TODAY,7))?'alert':''}"><span class="lab">پرداختنی</span><span class="val">${fmtT(s(pay))}</span><span class="hint">${fmtN(pay.length)} چک و بدهی</span></div><div class="kpi"><span class="lab">دریافتنی</span><span class="val">${fmtT(s(rec))}</span><span class="hint">${fmtN(rec.length)} مورد</span></div></div>
  <details class="add"><summary>ثبت چک یا بدهی</summary><form class="f" data-form="check">
    <label>طرف حساب<input id="ck-party" name="party" required placeholder="مثلاً پخش البرز"></label>
    <label>مبلغ<input id="ck-amt" name="amount" type="number" min="0" step="10000" required></label>
    <label>سررسید<input id="ck-due" name="due" type="date" value="${addDays(TODAY,30)}"></label>
    <label>نوع<select id="ck-kind" name="kind">${opts(['پرداختنی','دریافتنی'],'پرداختنی')}</select></label>
    <label class="full">توضیح<input id="ck-note" name="note" placeholder="مثلاً چک شماره ۱۲۳"></label>
    <button class="btn full">ثبت</button></form></details>
  <section class="card"><h3>به ترتیب سررسید</h3>${list.length?`<ul class="list">${list.map(c=>`<li class="${c.paid?'done':''} ${!c.paid&&c.due<TODAY?'late':''}"><input type="checkbox" class="chk" ${c.paid?'checked':''} data-paid="checks/${c.id}" aria-label="پاس شد"><div class="grow"><div class="t">${esc(c.party)}</div><div class="m">${jd(c.due)} · ${rel(c.due)}${c.note?' · '+esc(c.note):''}</div></div><div style="display:grid;justify-items:end;gap:4px"><span class="num">${fmtN(c.amount)}</span><span class="pill ${c.kind==='دریافتنی'?'p-ok':'p-warn'}">${esc(c.kind||'پرداختنی')}</span>${delBtn('checks',c.id)}</div></li>`).join('')}</ul>`:empty('چک یا بدهی ثبت نشده است.')}</section>`;
}

// ---------- gold shop ----------
const KARATS=[['750','۱۸ عیار'],['900','۲۱ عیار'],['999','۲۴ عیار']];
const karatLbl=k=>(KARATS.find(x=>x[0]===String(k))||[0,String(k||'')])[1];
const fmtG=n=>(+n||0).toLocaleString('fa-IR',{maximumFractionDigits:3});
const toNum=s=>parseFloat(toEn(s).replace(/[٫\/]/g,'.').replace(/[^\d.]/g,''))||0;
const goldRate=()=>+ws.goldRate||0;
// Invoice price: gold value (by weight, karat and the 18k rate) + making charge + seller profit + VAT on charge and profit.
function goldCalc(o){
  const base=toNum(o.weight)*(+o.rate||0)*((+o.karat||750)/750);
  const wageAmt=base*(toNum(o.wage)/100), profitAmt=(base+wageAmt)*(toNum(o.profit)/100), taxAmt=(wageAmt+profitAmt)*(toNum(o.tax)/100);
  const r=x=>Math.round(x/1000)*1000;
  return {base:r(base),wageAmt:r(wageAmt),profitAmt:r(profitAmt),taxAmt:r(taxAmt),amount:r(base)+r(wageAmt)+r(profitAmt)+r(taxAmt)};
}
const gSold=()=>state.gsales.filter(s=>s.kind!=='خرید');
function scrGHome(){
  const [f,t]=range();
  const rows=gSold().filter(s=>s.date>=f&&s.date<=t), bought=state.gsales.filter(s=>s.kind==='خرید'&&s.date>=f&&s.date<=t);
  const total=rows.reduce((a,s)=>a+(+s.amount||0),0), grams=rows.reduce((a,s)=>a+(+s.weight||0),0);
  const margin=rows.reduce((a,s)=>a+(+s.wageAmt||0)+(+s.profitAmt||0),0);
  const credit=ledgerBalances().filter(c=>c.bal>0).reduce((a,c)=>a+c.bal,0);
  const soon=state.checks.filter(c=>!c.paid&&c.kind!=='دریافتنی'&&c.due<=addDays(TODAY,7));
  const byItem=groupSum(rows,s=>s.name||'بدون نام',s=>+s.amount||0);
  const canRate=['owner','gm'].includes(me.role);
  return `
  <button class="btn" data-go="gsell" style="width:100%">صدور فاکتور یا خرید طلای کهنه</button>
  <section class="card"><div class="row"><h3>نرخ هر گرم طلای ۱۸ عیار</h3><span class="small muted">${ws.goldRateDate?'به‌روز شده '+rel(ws.goldRateDate):''}</span></div>
    ${canRate?`<label class="small muted">تومان<input class="inline" style="width:100%;font-size:1.1rem;padding:8px" type="number" min="0" step="1000" value="${goldRate()}" data-wsrate="1" aria-label="نرخ طلا"></label>`:`<div class="val num">${fmtN(goldRate())} تومان</div>`}</section>
  ${soon.length?`<div class="kpis">${alertKpi('checks','چک و بدهی تا ۷ روز',fmtN(soon.length),fmtT(soon.reduce((a,c)=>a+(+c.amount||0),0))+' تومان')}</div>`:''}
  ${periodSeg()}
  <div class="kpis">
    <div class="kpi wide"><span class="lab">فروش ${pLabel()}</span><span class="val">${fmtT(total)} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">${fmtN(rows.length)} فاکتور · ${fmtG(grams)} گرم</span></div>
    <div class="kpi"><span class="lab">اجرت و سود</span><span class="val">${fmtT(margin)}</span><span class="hint">درآمد مغازه از فروش</span></div>
    <div class="kpi"><span class="lab">خرید طلای کهنه</span><span class="val">${fmtG(bought.reduce((a,s)=>a+(+s.weight||0),0))} گرم</span><span class="hint">${fmtT(bought.reduce((a,s)=>a+(+s.amount||0),0))} تومان</span></div>
    <button class="kpi" data-go="nasieh" style="text-align:start;cursor:pointer"><span class="lab">طلب نسیه</span><span class="val">${fmtT(credit)}</span><span class="hint">از همه مشتری‌ها</span></button>
  </div>
  ${trendCard(gSold(),s=>+s.amount||0)}
  ${Object.keys(byItem).length?`<section class="card"><div class="row"><h3>فروش به تفکیک جنس</h3><span class="small muted">${pLabel()}</span></div>${sumTbl(byItem,'جنس','فاکتور')}</section>`:''}
  ${me.role==='owner'||me.role==='gm'?`<button class="card" data-go="gprofit" style="text-align:start;cursor:pointer"><div class="row"><span class="t">سود واقعی فاکتورها و نوسان نرخ</span>${isPaid()?'<span class="lnk">باز کن</span>':'<span class="pill p-info">Pro</span>'}</div></button>`:''}
  <div class="row" style="justify-content:flex-start;gap:8px"><button class="chip" data-go="checks">چک‌ها و بدهی‌ها</button></div>`;
}
function scrGSell(){
  const ps=state.products.filter(p=>(+p.stock||0)>0).sort((a,b)=>a.name.localeCompare(b.name,'fa'));
  const today=state.gsales.filter(s=>s.date===TODAY).sort((a,b)=>(b.time||'').localeCompare(a.time||''));
  return `
  <section class="card"><h3>فاکتور فروش</h3><form class="f" data-form="gsale">
    <label class="full">جنس از ویترین<select id="gs-p" name="pid"><option value="">وارد کردن دستی</option>${ps.map(p=>`<option value="${p.id}">${esc(p.name)} · ${fmtG(p.weight)} گرم</option>`).join('')}</select></label>
    <label class="full">نام جنس<input id="gs-name" name="name" placeholder="مثلاً انگشتر زنانه"></label>
    <label>وزن (گرم)<input id="gs-w" name="weight" inputmode="decimal" required></label>
    <label>عیار<select id="gs-k" name="karat">${opts(KARATS,'750')}</select></label>
    <label>نرخ هر گرم ۱۸ عیار<input id="gs-rate" name="rate" data-keep="1" type="number" min="0" step="1000" value="${goldRate()||''}" required></label>
    <label>اجرت ساخت ٪<input id="gs-wage" name="wage" data-keep="1" inputmode="decimal" value="15"></label>
    <label>سود فروشنده ٪<input id="gs-profit" name="profit" data-keep="1" inputmode="decimal" value="7"></label>
    <label>مالیات بر ارزش افزوده ٪<input id="gs-tax" name="tax" data-keep="1" inputmode="decimal" value="10"></label>
    <label>روش پرداخت<select id="gs-m" name="method">${opts(RPAY,'کارت')}</select></label>
    <label>مشتری<input id="gs-c" name="customer" list="ledgerNames"><datalist id="ledgerNames">${ledgerBalances().map(c=>`<option value="${esc(c.name)}">`).join('')}</datalist></label>
    <div class="full card" id="gs-sum" style="background:var(--bg)">${goldSumHtml()}</div>
    <button class="btn full">ثبت فاکتور</button></form></section>
  <details class="add"><summary>خرید طلای کهنه از مشتری</summary><form class="f" data-form="gbuy">
    <label>وزن (گرم)<input id="gb-w" name="weight" inputmode="decimal" required></label>
    <label>عیار<select id="gb-k" name="karat">${opts(KARATS,'750')}</select></label>
    <label>نرخ هر گرم ۱۸ عیار<input id="gb-rate" name="rate" data-keep="1" type="number" min="0" step="1000" value="${goldRate()||''}" required></label>
    <label>فروشنده طلا<input id="gb-c" name="customer"></label>
    <label class="full">توضیح<input id="gb-note" name="note" placeholder="مثلاً النگو شکسته"></label>
    <button class="btn full">ثبت خرید</button></form></details>
  <section class="card"><div class="row"><h3>امروز</h3><span class="num t">${fmtN(today.filter(s=>s.kind!=='خرید').reduce((a,s)=>a+(+s.amount||0),0))}</span></div>
    ${today.length?`<ul class="list">${today.map(s=>`<li><div class="grow"><div class="t">${s.kind==='خرید'?'<span class="pill p-warn">خرید</span> ':''}${esc(s.name||'طلای کهنه')} · ${fmtG(s.weight)} گرم ${esc(karatLbl(s.karat))}</div><div class="m">${esc(s.time||'')}${s.method?' · '+esc(s.method):''}${s.customer?' · '+esc(s.customer):''}</div></div><span class="num">${fmtN(s.amount)}</span>${rcptBtn('gsales',s.id,s.kind==='خرید'?'رسید':'فاکتور')}${canDel('gsales')?reqPill(s)+delBtn('gsales',s.id):reqBtn('gsales',s,'return')}</li>`).join('')}</ul>`:empty('امروز هنوز فاکتوری ثبت نشده است.')}</section>`;
}
function goldSumHtml(v){
  v=v||{weight:0,karat:750,rate:goldRate(),wage:15,profit:7,tax:10};
  const c=goldCalc(v);
  const r=(k,x)=>`<div class="row"><span class="small muted">${k}</span><span class="num">${fmtN(x)}</span></div>`;
  return r('ارزش طلا',c.base)+r('اجرت ساخت',c.wageAmt)+r('سود فروشنده',c.profitAmt)+r('مالیات',c.taxAmt)+`<div class="row"><span class="t">مبلغ فاکتور</span><span class="num t">${fmtN(c.amount)} تومان</span></div>`;
}
function readGoldForm(){const g=id=>(document.getElementById(id)||{}).value||'';return {weight:g('gs-w'),karat:g('gs-k'),rate:g('gs-rate'),wage:g('gs-wage'),profit:g('gs-profit'),tax:g('gs-tax')}}
function scrGStock(){
  const ps=[...state.products].sort((a,b)=>a.name.localeCompare(b.name,'fa'));
  const pieces=ps.reduce((a,p)=>a+(+p.stock||0),0), grams=ps.reduce((a,p)=>a+(+p.stock||0)*(+p.weight||0),0);
  const value=ps.reduce((a,p)=>a+(+p.stock||0)*(+p.weight||0)*goldRate()*((+p.karat||750)/750),0);
  return `
  <div class="kpis"><div class="kpi"><span class="lab">اجناس ویترین</span><span class="val">${fmtN(pieces)}</span><span class="hint">عدد</span></div><div class="kpi"><span class="lab">وزن کل</span><span class="val">${fmtG(grams)}</span><span class="hint">گرم</span></div><div class="kpi wide"><span class="lab">ارزش طلای ویترین با نرخ امروز</span><span class="val">${fmtT(value)} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">بدون اجرت</span></div></div>
  <details class="add"><summary>افزودن جنس</summary><form class="f" data-form="gitem">
    <label class="full">نام<input id="gi-name" name="name" required placeholder="مثلاً گردنبند ونیزی"></label>
    <label>وزن (گرم)<input id="gi-w" name="weight" inputmode="decimal" required></label>
    <label>عیار<select id="gi-k" name="karat">${opts(KARATS,'750')}</select></label>
    <label>اجرت ساخت ٪<input id="gi-wage" name="wage" inputmode="decimal" value="15"></label>
    <label>تعداد<input id="gi-stock" name="stock" type="number" min="0" value="1"></label>
    ${isPaid()?`<label>نرخ خرید هر گرم ۱۸ عیار<input id="gi-br" name="buyRate" type="number" min="0" step="1000" value="${goldRate()||''}"></label><label>اجرت پرداختی به سازنده ٪<input id="gi-bw" name="buyWage" inputmode="decimal" value="${makerWage()}"></label>`:''}
    <button class="btn full">افزودن</button></form></details>
  <section class="card"><div class="row"><h3>ویترین و انبار</h3><span class="small muted">${fmtN(ps.length)} قلم</span></div>
    ${ps.length?`<ul class="list">${ps.map(p=>`<li class="${(+p.stock||0)?'':'done'}"><div class="grow"><div class="t">${esc(p.name)}</div><div class="m">${fmtG(p.weight)} گرم · ${esc(karatLbl(p.karat||750))} · اجرت ${fmtN(p.wage)}٪${isPaid()&&+p.buyRate?' · خرید '+fmtN(p.buyRate)+(p.buyWage!==undefined?' با اجرت '+fmtQ(p.buyWage)+'٪':''):''}</div></div>
      <label class="small muted" style="display:grid;gap:2px">تعداد<input class="inline" style="width:56px" type="number" min="0" value="${+p.stock||0}" data-set="products/${p.id}" data-field="stock"></label>${delBtn('products',p.id)}</li>`).join('')}</ul>`:empty('هنوز جنسی ثبت نشده است.')}</section>`;
}

// ---------- real estate ----------
const RE_DEAL=['فروش','رهن و اجاره','پیش‌فروش'];
const RE_KIND=['آپارتمان','ویلایی','زمین','مغازه','اداری','باغ'];
const RE_ST=['فعال','در حال مذاکره','قرارداد شد','خارج شد'];
const CL_ST=['فعال','به نتیجه رسید','منصرف شد'];
const VIS_ST=['برنامه‌ریزی‌شده','انجام شد، پسندید','انجام شد، نپسندید','لغو'];
const isRent=x=>x.deal==='رهن و اجاره'||x.want==='رهن و اجاره';
const lTitle=l=>[l.kind,l.area?fmtN(l.area)+' متری':'',l.region].filter(Boolean).join(' · ');
const lPrice=l=>isRent(l)?'رهن '+fmtT(l.deposit)+(+l.rent?' · اجاره '+fmtT(l.rent):''):fmtT(l.price)+' تومان';
const reAgents=()=>state.people.filter(p=>p.role==='agent'||p.role==='owner');
const mineOnly=()=>me.role==='agent';
function matchListings(c){
  return state.listings.filter(l=>l.status==='فعال'&&(isRent(c)?isRent(l):!isRent(l))&&(!c.kind||l.kind===c.kind)&&(!c.region||!l.region||l.region.includes(c.region)||c.region.includes(l.region))
    &&(isRent(c)?(!+c.deposit||(+l.deposit||0)<=+c.deposit*1.1)&&(!+c.rent||(+l.rent||0)<=+c.rent*1.1):(!+c.budget||(+l.price||0)<=+c.budget*1.1)));
}
function matchClients(l){return state.clients.filter(c=>c.status==='فعال'&&matchListings(c).some(x=>x.id===l.id))}
function scrEDash(){
  const [f,t]=range();
  const deals=state.deals.filter(d=>d.date>=f&&d.date<=t);
  const comm=deals.reduce((a,d)=>a+(+d.commission||0),0);
  const unpaid=state.deals.filter(d=>!d.paid&&+d.commission);
  const active=state.listings.filter(l=>l.status==='فعال');
  const ending=state.deals.filter(d=>d.endDate&&d.endDate>=TODAY&&d.endDate<=addDays(TODAY,45));
  const visToday=state.visits.filter(v=>v.date===TODAY&&v.result!=='لغو');
  const byAgent=groupSum(deals,d=>pname(d.agent),d=>+d.commission||0);
  const byType=groupSum(active,l=>l.deal+' · '+l.kind,l=>isRent(l)?+l.deposit||0:+l.price||0);
  return `
  ${visToday.length||ending.length||unpaid.length?`<div class="kpis">${visToday.length?alertKpi('visits','بازدید امروز',fmtN(visToday.length),'از فایل‌ها'):''}${ending.length?alertKpi('edeals','قرارداد اجاره رو به پایان',fmtN(ending.length),'تا ۴۵ روز آینده'):''}${unpaid.length?alertKpi('edeals','کمیسیون دریافت‌نشده',fmtT(unpaid.reduce((a,d)=>a+(+d.commission||0),0)),fmtN(unpaid.length)+' قرارداد'):''}</div>`:''}
  ${periodSeg()}
  <div class="kpis">
    <div class="kpi wide"><span class="lab">کمیسیون ${pLabel()}</span><span class="val">${fmtT(comm)} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">${fmtN(deals.length)} قرارداد</span></div>
    <button class="kpi" data-go="listings" style="text-align:start;cursor:pointer"><span class="lab">فایل فعال</span><span class="val">${fmtN(active.length)}</span><span class="hint">${fmtN(active.filter(l=>!isRent(l)).length)} فروش · ${fmtN(active.filter(isRent).length)} اجاره</span></button>
    <button class="kpi" data-go="buyers" style="text-align:start;cursor:pointer"><span class="lab">مشتری فعال</span><span class="val">${fmtN(state.clients.filter(c=>c.status==='فعال').length)}</span><span class="hint">دنبال ملک</span></button>
  </div>
  ${trendCard(state.deals,d=>+d.commission||0,'روند کمیسیون')}
  ${Object.keys(byAgent).length?`<section class="card"><div class="row"><h3>کمیسیون هر مشاور</h3><span class="small muted">${pLabel()}</span></div>${sumTbl(byAgent,'مشاور','قرارداد')}</section>`:''}
  <section class="card"><h3>فایل‌های فعال</h3>${sumTbl(byType,'نوع','فایل')}</section>
  <div class="row" style="justify-content:flex-start;gap:8px"><button class="chip" data-go="edeals">قراردادها</button><button class="chip" data-go="money">هزینه‌ها و حقوق</button></div>`;
}
function agentSel(id,name,v){return `<select id="${id}" name="${name}">${opts(reAgents().map(p=>[p.id,p.name]),v||(me.role==='agent'?me.id:''))}</select>`}
function scrListings(){
  const q=(ui.q||'').trim(), dl=ui.ldeal||'همه', st=ui.lst||'فعال';
  let list=state.listings.filter(l=>(dl==='همه'||l.deal===dl)&&(st==='همه'||l.status===st)&&(!ui.lmine||l.agent===me.id));
  if(q)list=list.filter(l=>[l.code,l.region,l.address,l.owner,l.ownerPhone,l.kind].some(x=>String(x||'').includes(q)));
  list.sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.createdAt||0)-(a.createdAt||0));
  return `
  <details class="add"><summary>ثبت فایل جدید</summary><form class="f" data-form="listing">
    <label>نوع معامله<select id="ls-deal" name="deal">${opts(RE_DEAL,'فروش')}</select></label>
    <label>نوع ملک<select id="ls-kind" name="kind">${opts(RE_KIND,'آپارتمان')}</select></label>
    <label>محله<input id="ls-region" name="region" required placeholder="مثلاً سعادت‌آباد"></label>
    <label>متراژ<input id="ls-area" name="area" type="number" min="0"></label>
    <label>اتاق<input id="ls-rooms" name="rooms" type="number" min="0"></label>
    <label>قیمت کل (فروش)<input id="ls-price" name="price" type="number" min="0" step="1000000"></label>
    <label>رهن<input id="ls-dep" name="deposit" type="number" min="0" step="1000000"></label>
    <label>اجاره ماهانه<input id="ls-rent" name="rent" type="number" min="0" step="100000"></label>
    <label>نام مالک<input id="ls-owner" name="owner"></label>
    <label>موبایل مالک<input id="ls-ophone" name="ownerPhone" inputmode="tel"></label>
    <label>مشاور${agentSel('ls-agent','agent')}</label>
    <label class="full">آدرس و توضیح<input id="ls-note" name="note" placeholder="مثلاً طبقه ۳، پارکینگ و انباری"></label>
    <button class="btn full">ثبت فایل</button></form></details>
  <div class="chips">${['همه',...RE_DEAL].map(k=>`<button class="chip" data-ldeal="${k}" aria-pressed="${dl===k}">${k}</button>`).join('')}<button class="chip" data-lmine="1" aria-pressed="${!!ui.lmine}">فایل‌های من</button></div>
  <div class="chips">${['فعال','در حال مذاکره','قرارداد شد','همه'].map(k=>`<button class="chip" data-lst="${k}" aria-pressed="${st===k}">${k}</button>`).join('')}</div>
  ${searchBox('جستجوی کد، محله یا مالک')}
  <section class="card"><div class="row"><h3>فایل‌ها</h3><span class="small muted">${fmtN(list.length)} فایل</span></div>
    ${list.length?`<ul class="list">${list.slice(0,80).map(l=>{const m=l.status==='فعال'?matchClients(l).length:0;return `<li><div class="grow"><div class="t"><span class="small muted">${fmtN(l.code)}</span> ${esc(lTitle(l))}${m?` <span class="pill p-ok">${fmtN(m)} مشتری مناسب</span>`:''}</div>
      <div class="m">${esc(l.deal)} · ${lPrice(l)}${+l.rooms?' · '+fmtN(l.rooms)+' خواب':''}</div>
      <div class="m">${l.owner?esc(l.owner)+' ':''}${l.ownerPhone?`<a href="tel:${esc(l.ownerPhone)}" style="color:inherit">${esc(l.ownerPhone)}</a> · `:''}${esc(pname(l.agent))} · ${rel(l.date)}</div>${l.note?`<div class="m">${esc(l.note)}</div>`:''}</div>
      <div style="display:grid;gap:4px;justify-items:end"><select class="inline" data-set="listings/${l.id}" data-field="status" aria-label="وضعیت">${opts(RE_ST,l.status)}</select>${['owner','gm'].includes(me.role)||l.agent===me.id?delBtn('listings',l.id):''}</div></li>`}).join('')}</ul>`:empty('فایلی با این شرایط نیست.')}</section>`;
}
function scrBuyers(){
  const q=(ui.q||'').trim(), st=ui.cst||'فعال';
  let list=state.clients.filter(c=>(st==='همه'||c.status===st)&&(!mineOnly()||c.agent===me.id));
  if(q)list=list.filter(c=>[c.name,c.phone,c.region].some(x=>String(x||'').includes(q)));
  list.sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  return `
  <details class="add"><summary>ثبت مشتری</summary><form class="f" data-form="buyer">
    <label>نام<input id="by-name" name="name" required></label>
    <label>موبایل<input id="by-phone" name="phone" inputmode="tel"></label>
    <label>دنبال<select id="by-want" name="want">${opts(['خرید','رهن و اجاره'],'خرید')}</select></label>
    <label>نوع ملک<select id="by-kind" name="kind"><option value="">فرقی نمی‌کند</option>${opts(RE_KIND)}</select></label>
    <label>محله<input id="by-region" name="region"></label>
    <label>بودجه خرید<input id="by-budget" name="budget" type="number" min="0" step="1000000"></label>
    <label>حداکثر رهن<input id="by-dep" name="deposit" type="number" min="0" step="1000000"></label>
    <label>حداکثر اجاره<input id="by-rent" name="rent" type="number" min="0" step="100000"></label>
    <label>مشاور${agentSel('by-agent','agent')}</label>
    <label class="full">توضیح<input id="by-note" name="note" placeholder="مثلاً آسانسور لازم دارد"></label>
    <button class="btn full">ثبت مشتری</button></form></details>
  <div class="chips">${['فعال','به نتیجه رسید','منصرف شد','همه'].map(k=>`<button class="chip" data-cst="${k}" aria-pressed="${st===k}">${k}</button>`).join('')}</div>
  ${searchBox('جستجوی نام، موبایل یا محله')}
  <section class="card"><div class="row"><h3>مشتریان</h3><span class="small muted">${fmtN(list.length)} نفر</span></div>
    ${list.length?`<ul class="list">${list.slice(0,80).map(c=>{const m=c.status==='فعال'?matchListings(c):[];return `<li><div class="grow"><div class="t">${esc(c.name)} <span class="small muted">${esc(c.want)}${c.kind?' · '+esc(c.kind):''}${c.region?' · '+esc(c.region):''}</span></div>
      <div class="m">${c.phone?`<a href="tel:${esc(c.phone)}" style="color:inherit">${esc(c.phone)}</a> · `:''}${isRent(c)?'رهن تا '+fmtT(c.deposit)+(+c.rent?' · اجاره تا '+fmtT(c.rent):''):'بودجه '+fmtT(c.budget)} · ${esc(pname(c.agent))}</div>
      ${c.note?`<div class="m">${esc(c.note)}</div>`:''}
      ${m.length?`<div class="m">فایل‌های مناسب: ${m.slice(0,4).map(l=>`<span class="pill p-info">${fmtN(l.code)} · ${esc(l.region||l.kind)}</span>`).join(' ')}</div>`:''}</div>
      <div style="display:grid;gap:4px;justify-items:end"><select class="inline" data-set="clients/${c.id}" data-field="status" aria-label="وضعیت">${opts(CL_ST,c.status)}</select>${delBtn('clients',c.id)}</div></li>`}).join('')}</ul>`:empty('مشتری‌ای با این شرایط نیست.')}</section>`;
}
function scrVisits(){
  const d=ui.day||TODAY;
  const mine=v=>!mineOnly()||v.agent===me.id;
  const list=state.visits.filter(v=>v.date===d&&mine(v)).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
  const next=state.visits.filter(v=>v.date>TODAY&&mine(v)&&v.result==='برنامه‌ریزی‌شده').length;
  const ls=state.listings.filter(l=>l.status==='فعال'||l.status==='در حال مذاکره');
  return `
  <details class="add"><summary>ثبت بازدید</summary><form class="f" data-form="visit">
    <label class="full">فایل<select id="vi-l" name="listing" required>${ls.map(l=>`<option value="${l.id}">${fmtN(l.code)} · ${esc(lTitle(l))}</option>`).join('')}</select></label>
    <label>مشتری<input id="vi-c" name="client" required list="reClients"><datalist id="reClients">${state.clients.filter(c=>c.status==='فعال').map(c=>`<option value="${esc(c.name)}">`).join('')}</datalist></label>
    <label>مشاور${agentSel('vi-agent','agent')}</label>
    <label>تاریخ<input type="date" id="vi-date" name="date" value="${d}"></label>
    <label>ساعت<input type="time" id="vi-time" name="time" value="17:00"></label>
    <label class="full">توضیح<input id="vi-note" name="note"></label>
    <button class="btn full">ثبت بازدید</button></form></details>
  <div class="row" style="justify-content:center;gap:10px"><button class="chip" data-day="-1" aria-label="روز قبل">‹ قبل</button><span class="t">${jd(d,{weekday:'long',day:'numeric',month:'long'})}</span><button class="chip" data-day="1" aria-label="روز بعد">بعد ›</button></div>
  ${d!==TODAY?'<div style="text-align:center"><button class="lnk" data-day="0">برگشت به امروز</button></div>':''}
  <section class="card"><div class="row"><h3>بازدیدها</h3><span class="small muted">${next?fmtN(next)+' بازدید در روزهای بعد':''}</span></div>
    ${list.length?`<ul class="list">${list.map(v=>{const l=state.listings.find(x=>x.id===v.listing);const c=state.clients.find(x=>x.name===v.client);return `<li><span class="num t">${esc(v.time||'')}</span><div class="grow"><div class="t">${esc(v.client)}${c&&c.phone?` <a class="small" href="tel:${esc(c.phone)}">${esc(c.phone)}</a>`:''}</div><div class="m">${l?fmtN(l.code)+' · '+esc(lTitle(l)):esc(v.listingTitle||'')} · ${esc(pname(v.agent))}</div>${v.note?`<div class="m">${esc(v.note)}</div>`:''}</div>
      <div style="display:grid;gap:4px;justify-items:end"><select class="inline" data-set="visits/${v.id}" data-field="result" aria-label="نتیجه">${opts(VIS_ST,v.result)}</select>${delBtn('visits',v.id)}</div></li>`}).join('')}</ul>`:empty('بازدیدی برای این روز ثبت نشده است.')}</section>`;
}
function scrEDeals(){
  const list=state.deals.filter(d=>!mineOnly()||d.agent===me.id).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const share=d=>Math.round((+d.commission||0)*(+d.agentShare||0)/100);
  const ms=monthStart(TODAY), month=list.filter(d=>d.date>=ms);
  const ending=list.filter(d=>d.endDate&&d.endDate>=TODAY&&d.endDate<=addDays(TODAY,45)).sort((a,b)=>a.endDate.localeCompare(b.endDate));
  const ls=state.listings.filter(l=>l.status!=='خارج شد'&&l.status!=='قرارداد شد');
  const agent=mineOnly();
  return `
  <div class="kpis">${agent?`<div class="kpi wide"><span class="lab">سهم من از کمیسیون ${JMONTHS[jp(TODAY).m-1]}</span><span class="val">${fmtT(month.reduce((a,d)=>a+share(d),0))} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">${fmtN(month.length)} قرارداد</span></div>`
    :`<div class="kpi"><span class="lab">کمیسیون ${JMONTHS[jp(TODAY).m-1]}</span><span class="val">${fmtT(month.reduce((a,d)=>a+(+d.commission||0),0))}</span><span class="hint">${fmtN(month.length)} قرارداد</span></div><div class="kpi ${list.some(d=>!d.paid)?'alert':''}"><span class="lab">دریافت‌نشده</span><span class="val">${fmtT(list.filter(d=>!d.paid).reduce((a,d)=>a+(+d.commission||0),0))}</span><span class="hint">کمیسیون</span></div>`}</div>
  <details class="add"><summary>ثبت قرارداد</summary><form class="f" data-form="deal">
    <label class="full">فایل<select id="dl-l" name="listing" required>${ls.map(l=>`<option value="${l.id}">${fmtN(l.code)} · ${esc(l.deal)} · ${esc(lTitle(l))}</option>`).join('')}</select></label>
    <label>طرف قرارداد (خریدار یا مستأجر)<input id="dl-c" name="client" required list="reClients2"><datalist id="reClients2">${state.clients.filter(c=>c.status==='فعال').map(c=>`<option value="${esc(c.name)}">`).join('')}</datalist></label>
    <label>مبلغ معامله یا رهن<input id="dl-amt" name="amount" type="number" min="0" step="1000000"></label>
    <label>اجاره ماهانه<input id="dl-rent" name="rent" type="number" min="0" step="100000"></label>
    <label>کمیسیون کل (تومان)<input id="dl-com" name="commission" type="number" min="0" step="100000" required></label>
    <label>مشاور${agentSel('dl-agent','agent')}</label>
    <label>سهم مشاور ٪<input id="dl-share" name="agentShare" type="number" min="0" max="100" value="40"></label>
    <label>تاریخ قرارداد<input type="date" id="dl-date" name="date" value="${TODAY}"></label>
    <label>پایان قرارداد (اجاره)<input type="date" id="dl-end" name="endDate"></label>
    <button class="btn full">ثبت قرارداد</button></form></details>
  ${ending.length?`<section class="card" style="border-color:var(--warn)"><h3>اجاره‌های رو به پایان</h3><ul class="list">${ending.map(d=>`<li><div class="grow"><div class="t">${esc(d.client)}</div><div class="m">${esc(d.title)}</div></div><span class="small">${jd(d.endDate)} · ${rel(d.endDate)}</span></li>`).join('')}</ul><p class="small muted" style="margin:0">برای تمدید یا فایل جدید با مستأجر و مالک تماس بگیر.</p></section>`:''}
  <section class="card"><h3>قراردادها</h3>${list.length?`<ul class="list">${list.slice(0,60).map(d=>`<li class="${d.paid?'':'late'}">${agent?'':`<input type="checkbox" class="chk" ${d.paid?'checked':''} data-paid="deals/${d.id}" aria-label="کمیسیون دریافت شد">`}<div class="grow"><div class="t">${esc(d.client)} <span class="small muted">${esc(d.kind)}</span></div><div class="m">${esc(d.title)} · ${jd(d.date)}</div><div class="m">${d.kind==='رهن و اجاره'?'رهن '+fmtT(d.amount)+(+d.rent?' · اجاره '+fmtT(d.rent):''):fmtT(d.amount)+' تومان'} · ${esc(pname(d.agent))}</div></div>
    <div style="display:grid;gap:4px;justify-items:end"><span class="num">${fmtN(agent?share(d):d.commission)}</span><span class="pill ${d.paid?'p-ok':'p-warn'}">${d.paid?'کمیسیون دریافت شد':'دریافت‌نشده'}</span>${agent?'':delBtn('deals',d.id)}</div></li>`).join('')}</ul>`:empty('هنوز قراردادی ثبت نشده است.')}</section>`;
}


// ---------- dental clinic: treatment plans ----------
const PLAN_ST=['در حال درمان','تمام‌شده','لغو'];
const planPaid=p=>(p.payments||[]).reduce((a,x)=>a+(+x.amount||0),0);
const planTotal=p=>(p.items||[]).reduce((a,i)=>a+(+i.price||0),0)-(+p.discount||0);
const planDue=p=>p.status==='لغو'?0:Math.max(0,planTotal(p)-planPaid(p));
// "36 - root canal - 4500000" per line; the tooth number is optional.
function parsePlanItems(txt){return String(txt||'').split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.split(/\s+[-–]\s+|،|,/).map(x=>x.trim());
  const price=parseInt(toEn(m[m.length-1]||'').replace(/[^\d]/g,''),10)||0;const hasTooth=m.length>2||(m.length===2&&!price);
  const tooth=m.length>2?toEn(m[0]).replace(/[^\d]/g,''):'';const service=m.length>2?m.slice(1,-1).join(' - '):m[0];
  return {tooth,service,price,done:false}}).filter(x=>x.service)}
function scrPlans(){
  const f=ui.pst||'در حال درمان', ms=monthStart(TODAY);
  const mine=p=>me.role!=='staff'||p.dentist===me.id;
  const all=state.plans.filter(mine);
  let list=all.filter(p=>f==='همه'||(f==='بدهکار'?planDue(p)>0:p.status===f));
  const q=(ui.q||'').trim();if(q)list=list.filter(p=>[p.clientName,p.phone].some(x=>String(x||'').includes(q)));
  list.sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const due=all.reduce((a,p)=>a+planDue(p),0);
  const got=all.reduce((a,p)=>a+(p.payments||[]).filter(x=>x.date>=ms).reduce((s,x)=>s+(+x.amount||0),0),0);
  const docs=state.people.filter(p=>p.role==='staff');
  return `
  <div class="kpis">
    <div class="kpi"><span class="lab">در حال درمان</span><span class="val">${fmtN(all.filter(p=>p.status==='در حال درمان').length)}</span><span class="hint">طرح درمان</span></div>
    <div class="kpi ${due?'alert':''}"><span class="lab">مانده بیماران</span><span class="val">${fmtT(due)}</span><span class="hint">تومان</span></div>
    <div class="kpi wide"><span class="lab">دریافتی ${JMONTHS[jp(TODAY).m-1]} از طرح‌ها</span><span class="val">${fmtT(got)} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">پیش‌پرداخت و قسط‌ها</span></div>
  </div>
  <details class="add"><summary>طرح درمان جدید</summary><form class="f" data-form="plan">
    <label>بیمار<input id="pl-c" name="client" required list="plClients"><datalist id="plClients">${state.clients.map(c=>`<option value="${esc(c.name)}">`).join('')}</datalist></label>
    <label>موبایل<input id="pl-phone" name="phone" inputmode="tel"></label>
    <label>دندانپزشک<select id="pl-doc" name="dentist">${opts(docs.map(p=>[p.id,p.name]),me.role==='staff'?me.id:'')}</select></label>
    <label>تخفیف (تومان)<input id="pl-disc" name="discount" type="number" min="0" step="100000"></label>
    <label class="full">درمان‌ها (هر کدام در یک خط: شماره دندان - درمان - مبلغ)<textarea id="pl-items" name="items" required placeholder="36 - عصب‌کشی - 4500000&#10;36 - روکش زیرکونیا - 9000000&#10;جرم‌گیری - 1200000"></textarea></label>
    <label>پیش‌پرداخت<input id="pl-pre" name="prepay" type="number" min="0" step="100000"></label>
    <label>یادداشت<input id="pl-note" name="note" placeholder="مثلاً حساسیت به پنی‌سیلین"></label>
    <button class="btn full">ثبت طرح درمان</button></form></details>
  <div class="chips">${['در حال درمان','بدهکار','تمام‌شده','همه'].map(k=>`<button class="chip" data-pst="${k}" aria-pressed="${f===k}">${k}</button>`).join('')}</div>
  ${searchBox('جستجوی نام یا موبایل بیمار')}
  ${list.length?list.slice(0,40).map(p=>{const tot=planTotal(p),paid=planPaid(p),d=planDue(p),items=p.items||[],done=items.filter(i=>i.done).length;
    return `<section class="card"><div class="row"><div><div class="t">${esc(p.clientName)}</div><div class="m">${esc(pname(p.dentist))} · ${jd(p.date)}${p.phone?` · <a href="tel:${esc(p.phone)}" style="color:inherit">${esc(p.phone)}</a>`:''}</div></div><select class="inline" data-set="plans/${p.id}" data-field="status" aria-label="وضعیت">${opts(PLAN_ST,p.status)}</select></div>
      <ul class="list">${items.map((i,k)=>`<li class="${i.done?'done':''}"><input type="checkbox" class="chk" ${i.done?'checked':''} data-planitem="${p.id}|${k}" aria-label="انجام شد">${i.tooth?`<span class="pill p-info">دندان ${fmtN(i.tooth)}</span>`:''}<span class="grow">${esc(i.service)}</span><span class="num small">${fmtN(i.price)}</span></li>`).join('')}</ul>
      <div class="meter" aria-label="پرداخت‌شده"><i style="width:${tot?Math.min(100,Math.round(paid/tot*100)):0}%"></i></div>
      <div class="row small"><span class="muted">${fmtN(done)} از ${fmtN(items.length)} درمان انجام شد</span><span>پرداخت ${fmtT(paid)} از ${fmtT(tot)}${d?` · <b style="color:var(--bad)">مانده ${fmtT(d)}</b>`:''}</span></div>
      ${d&&me.role!=='staff'?`<div class="row" style="justify-content:flex-start;gap:6px"><input class="inline" id="pay-${p.id}" type="number" min="0" step="100000" placeholder="مبلغ قسط" style="flex:1"><button class="chip" data-planpay="${p.id}">ثبت پرداخت</button></div>`:''}
      ${p.note?`<div class="m">${esc(p.note)}</div>`:''}
      <div class="row" style="justify-content:flex-end;gap:8px">${rcptBtn('plans',p.id,'صورت‌حساب بیمار')}${['owner','gm'].includes(me.role)?delBtn('plans',p.id):''}</div></section>`}).join(''):empty('طرح درمانی با این شرایط نیست.')}`;
}

// ---------- car dealership ----------
const CAR_ST=['موجود','رزرو','فروخته شد','خارج شد'];
const CAR_BODY=['بدون رنگ','یک لکه رنگ','چند لکه رنگ','دور رنگ','تصادفی','تعویض قطعه'];
const CAR_OWN=['خرید نمایشگاه','امانی'];
const CAR_PAY=['نقد','چک','اقساط','نقد و چک'];
const CAR_DOCS=[['fines','خلافی'],['insurance','بیمه'],['plate','تعویض پلاک'],['transfer','انتقال سند']];
const LONG_DAYS=45;
const carTitle=c=>[c.make,c.model,c.year?fmtN(c.year).replace(/٬/g,''):'',c.color].filter(Boolean).join(' · ');
const carExp=c=>(c.expenses||[]).reduce((a,x)=>a+(+x.amount||0),0);
const carCost=c=>c.own==='امانی'?carExp(c):(+c.buyPrice||0)+carExp(c);
const daysOn=c=>Math.max(0,Math.round((new Date(TODAY)-new Date(c.date||TODAY))/864e5));
const seesMoney=()=>['owner','gm','partner'].includes(me.role);
const myShare=c=>{const p=(c.partners||[]).find(x=>x.id===me.id);return p?(+p.share||0)/100:0};
const dealProfit=d=>+d.profit||0;
function carMatches(l){const words=String(l.want||'').split(/\s+/).filter(w=>w.length>1);
  return state.cars.filter(c=>c.status==='موجود'&&(!words.length||words.some(w=>(c.make+' '+c.model).includes(w)))&&(!+l.budget||(+c.price||0)<=+l.budget*1.1)&&(!+l.yearMin||(+c.year||0)>=+l.yearMin))}
function carLeads(c){return state.clients.filter(l=>l.status==='فعال'&&carMatches(l).some(x=>x.id===c.id))}
function scrCDash(){
  const [f,t]=range();
  const deals=state.cdeals.filter(d=>d.date>=f&&d.date<=t);
  const lot=state.cars.filter(c=>c.status==='موجود'||c.status==='رزرو');
  const capital=lot.filter(c=>c.own!=='امانی').reduce((a,c)=>a+carCost(c),0);
  const old=lot.filter(c=>daysOn(c)>LONG_DAYS);
  const avgDays=lot.length?Math.round(lot.reduce((a,c)=>a+daysOn(c),0)/lot.length):0;
  const soon=state.checks.filter(c=>!c.paid&&c.due<=addDays(TODAY,7));
  const openDocs=state.cdeals.filter(d=>CAR_DOCS.some(([k])=>!(d.docs||{})[k]));
  const byAgent=groupSum(deals,d=>pname(d.agent),dealProfit);
  return `
  ${old.length||soon.length||openDocs.length?`<div class="kpis">${old.length?alertKpi('ccars','ماشین خوابیده',fmtN(old.length),'بیش از '+fmtN(LONG_DAYS)+' روز در نمایشگاه'):''}${soon.length?alertKpi('checks','چک تا ۷ روز',fmtN(soon.length),fmtT(soon.reduce((a,c)=>a+(+c.amount||0),0))+' تومان'):''}${openDocs.length?alertKpi('cdeals','انتقال ناتمام',fmtN(openDocs.length),'خلافی، بیمه، پلاک یا سند'):''}</div>`:''}
  ${periodSeg()}
  <div class="kpis">
    <div class="kpi wide"><span class="lab">سود ${pLabel()}</span><span class="val">${fmtT(deals.reduce((a,d)=>a+dealProfit(d),0))} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">${fmtN(deals.length)} ماشین فروخته شد · ${fmtT(deals.reduce((a,d)=>a+(+d.price||0),0))} فروش</span></div>
    <button class="kpi" data-go="ccars" style="text-align:start;cursor:pointer"><span class="lab">ماشین در نمایشگاه</span><span class="val">${fmtN(lot.length)}</span><span class="hint">${fmtN(lot.filter(c=>c.own==='امانی').length)} امانی · میانگین ${fmtN(avgDays)} روز</span></button>
    <div class="kpi"><span class="lab">سرمایه در ماشین‌ها</span><span class="val">${fmtT(capital)}</span><span class="hint">خرید و هزینه‌ها</span></div>
  </div>
  ${trendCard(state.cdeals,dealProfit,'روند سود')}
  ${Object.keys(byAgent).length?`<section class="card"><div class="row"><h3>فروش هر فروشنده</h3><span class="small muted">${pLabel()}</span></div>${sumTbl(byAgent,'فروشنده','ماشین')}</section>`:''}
  <button class="card" data-go="cprofit" style="text-align:start;cursor:pointer"><div class="row"><span class="t">سود واقعی هر ماشین و خواب سرمایه</span>${isPaid()?'<span class="lnk">باز کن</span>':'<span class="pill p-info">Pro</span>'}</div></button>
  <div class="row" style="justify-content:flex-start;gap:8px"><button class="chip" data-go="cvisits">تست‌درایوها</button><button class="chip" data-go="checks">چک‌ها</button><button class="chip" data-go="money">هزینه‌ها و حقوق</button></div>`;
}
function partnerFields(){const ps=state.people.filter(p=>p.role==='partner');if(!ps.length)return '';
  return [1,2].map(n=>`<label>شریک ${fmtN(n)}<select id="ca-p${n}" name="p${n}"><option value="">—</option>${opts(ps.map(p=>[p.id,p.name]))}</select></label><label>سهم شریک ${fmtN(n)} ٪<input id="ca-s${n}" name="s${n}" type="number" min="0" max="100"></label>`).join('')}
function scrCCars(){
  const st=ui.cst2||'موجود', q=(ui.q||'').trim(), money=seesMoney();
  let list=state.cars.filter(c=>(st==='همه'||c.status===st||(st==='موجود'&&c.status==='رزرو'))&&(me.role!=='partner'||myShare(c)));
  if(q)list=list.filter(c=>[c.code,c.make,c.model,c.color,c.plate,c.consignor].some(x=>String(x||'').includes(q)));
  list.sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  return `
  ${me.role!=='partner'?`<details class="add"><summary>ورود ماشین جدید</summary><form class="f" data-form="car">
    <label>برند<input id="ca-make" name="make" required placeholder="مثلاً پژو"></label>
    <label>مدل<input id="ca-model" name="model" required placeholder="مثلاً ۲۰۷ دنده‌ای"></label>
    <label>سال ساخت<input id="ca-year" name="year" type="number" min="1300" max="2100" placeholder="1401"></label>
    <label>کارکرد (کیلومتر)<input id="ca-km" name="km" type="number" min="0" step="1000"></label>
    <label>رنگ<input id="ca-color" name="color"></label>
    <label>بدنه<select id="ca-body" name="body">${opts(CAR_BODY,'بدون رنگ')}</select></label>
    <label>نوع<select id="ca-own" name="own">${opts(CAR_OWN,'خرید نمایشگاه')}</select></label>
    <label>قیمت خرید<input id="ca-buy" name="buyPrice" type="number" min="0" step="1000000"></label>
    <label>قیمت فروش (آگهی)<input id="ca-price" name="price" type="number" min="0" step="1000000" required></label>
    <label>صاحب ماشین امانی<input id="ca-cons" name="consignor"></label>
    <label>موبایل صاحب<input id="ca-cphone" name="consignorPhone" inputmode="tel"></label>
    <label>پلاک<input id="ca-plate" name="plate"></label>
    ${partnerFields()}
    <label class="full">توضیح<input id="ca-note" name="note" placeholder="مثلاً لاستیک نو، بیمه تا اسفند"></label>
    <button class="btn full">ثبت ماشین</button></form></details>`:''}
  <div class="chips">${['موجود','فروخته شد','خارج شد','همه'].map(k=>`<button class="chip" data-cst2="${k}" aria-pressed="${st===k}">${k}</button>`).join('')}</div>
  ${searchBox('جستجوی مدل، رنگ، پلاک یا کد')}
  ${list.length?list.slice(0,60).map(c=>{const d=daysOn(c),m=c.status==='موجود'?carLeads(c).length:0,exp=c.expenses||[];
    return `<section class="card"><div class="row"><div><div class="t"><span class="small muted">${fmtN(c.code)}</span> ${esc(carTitle(c))}</div><div class="m">${c.km?fmtN(c.km)+' کیلومتر · ':''}${esc(c.body||'')}${c.plate?' · '+esc(c.plate):''}</div></div>
      <div style="display:grid;gap:4px;justify-items:end"><select class="inline" data-set="cars/${c.id}" data-field="status" aria-label="وضعیت"${me.role==='partner'?' disabled':''}>${opts(CAR_ST,c.status)}</select>${c.status==='موجود'||c.status==='رزرو'?`<span class="pill ${d>LONG_DAYS?'p-bad':'p-mute'}">${fmtN(d)} روز</span>`:''}</div></div>
      <div class="row small"><span>قیمت فروش <b class="num">${fmtT(c.price)}</b></span>${money&&c.own!=='امانی'?`<span class="muted">تمام‌شده ${fmtT(carCost(c))}</span>`:''}${c.own==='امانی'?`<span class="pill p-info">امانی${c.consignor?' · '+esc(c.consignor):''}</span>`:''}${m?`<span class="pill p-ok">${fmtN(m)} مشتری مناسب</span>`:''}</div>
      ${(c.partners||[]).length&&money?`<div class="m">شریک‌ها: ${c.partners.map(p=>esc(pname(p.id))+' '+fmtN(p.share)+'٪').join('، ')}</div>`:''}
      ${money&&exp.length?`<div class="m">هزینه‌ها: ${exp.map(x=>esc(x.title)+' '+fmtT(x.amount)).join('، ')}</div>`:''}
      ${c.note?`<div class="m">${esc(c.note)}</div>`:''}
      ${me.role!=='partner'&&c.status!=='فروخته شد'?`<div class="row" style="justify-content:flex-start;gap:6px"><input class="inline" id="cx-t-${c.id}" placeholder="هزینه (مثلاً صافکاری)" style="flex:2"><input class="inline" id="cx-a-${c.id}" type="number" min="0" step="100000" placeholder="مبلغ" style="flex:1"><button class="chip" data-cexp="${c.id}">ثبت هزینه</button></div>
      <div class="row" style="justify-content:space-between"><button class="btn" style="padding:6px 14px" data-sellcar="${c.id}">ثبت فروش</button>${['owner','gm'].includes(me.role)?delBtn('cars',c.id):''}</div>`:''}</section>`}).join(''):empty('ماشینی با این شرایط نیست.')}`;
}
function scrLeads(){
  const q=(ui.q||'').trim(), st=ui.cst||'فعال';
  let list=state.clients.filter(c=>(st==='همه'||c.status===st)&&(me.role!=='seller'||c.agent===me.id));
  if(q)list=list.filter(c=>[c.name,c.phone,c.want].some(x=>String(x||'').includes(q)));
  list.sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  return `
  <details class="add"><summary>ثبت مشتری</summary><form class="f" data-form="lead">
    <label>نام<input id="ld-name" name="name" required></label>
    <label>موبایل<input id="ld-phone" name="phone" inputmode="tel"></label>
    <label>دنبال چه ماشینی<input id="ld-want" name="want" placeholder="مثلاً تارا یا دنا"></label>
    <label>بودجه<input id="ld-budget" name="budget" type="number" min="0" step="10000000"></label>
    <label>حداقل سال<input id="ld-year" name="yearMin" type="number" min="1300" max="2100"></label>
    <label>فروشنده<select id="ld-agent" name="agent">${opts(state.people.filter(p=>['owner','seller'].includes(p.role)).map(p=>[p.id,p.name]),me.role==='seller'?me.id:'')}</select></label>
    <label class="full">توضیح<input id="ld-note" name="note" placeholder="مثلاً ماشین خودش را هم معاوضه می‌کند"></label>
    <button class="btn full">ثبت مشتری</button></form></details>
  <div class="chips">${['فعال','خرید کرد','منصرف شد','همه'].map(k=>`<button class="chip" data-cst="${k}" aria-pressed="${st===k}">${k}</button>`).join('')}</div>
  ${searchBox('جستجوی نام، موبایل یا ماشین')}
  <section class="card"><div class="row"><h3>مشتریان</h3><span class="small muted">${fmtN(list.length)} نفر</span></div>
    ${list.length?`<ul class="list">${list.slice(0,80).map(l=>{const m=l.status==='فعال'?carMatches(l):[];return `<li><div class="grow"><div class="t">${esc(l.name)} <span class="small muted">${esc(l.want||'هر ماشینی')}</span></div>
      <div class="m">${l.phone?`<a href="tel:${esc(l.phone)}" style="color:inherit">${esc(l.phone)}</a> · `:''}${+l.budget?'تا '+fmtT(l.budget):'بودجه نامشخص'}${+l.yearMin?' · از سال '+String(l.yearMin):''} · ${esc(pname(l.agent))}</div>
      ${l.note?`<div class="m">${esc(l.note)}</div>`:''}
      ${m.length?`<div class="m">ماشین‌های مناسب: ${m.slice(0,4).map(c=>`<span class="pill p-info">${fmtN(c.code)} · ${esc(c.model)}</span>`).join(' ')}</div>`:''}</div>
      <div style="display:grid;gap:4px;justify-items:end"><select class="inline" data-set="clients/${l.id}" data-field="status" aria-label="وضعیت">${opts(['فعال','خرید کرد','منصرف شد'],l.status)}</select>${delBtn('clients',l.id)}</div></li>`}).join('')}</ul>`:empty('مشتری‌ای با این شرایط نیست.')}</section>`;
}
function scrCVisits(){
  const d=ui.day||TODAY, mine=v=>me.role!=='seller'||v.agent===me.id;
  const list=state.visits.filter(v=>v.date===d&&mine(v)).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
  const cars=state.cars.filter(c=>c.status==='موجود'||c.status==='رزرو');
  return `
  <details class="add"><summary>ثبت بازدید یا تست‌درایو</summary><form class="f" data-form="cvisit">
    <label class="full">ماشین<select id="cv-car" name="car" required>${cars.map(c=>`<option value="${c.id}">${fmtN(c.code)} · ${esc(carTitle(c))}</option>`).join('')}</select></label>
    <label>مشتری<input id="cv-c" name="client" required list="cvClients"><datalist id="cvClients">${state.clients.filter(c=>c.status==='فعال').map(c=>`<option value="${esc(c.name)}">`).join('')}</datalist></label>
    <label>تاریخ<input type="date" id="cv-date" name="date" value="${d}"></label>
    <label>ساعت<input type="time" id="cv-time" name="time" value="17:00"></label>
    <label class="full">توضیح<input id="cv-note" name="note"></label>
    <button class="btn full">ثبت</button></form></details>
  <div class="row" style="justify-content:center;gap:10px"><button class="chip" data-day="-1" aria-label="روز قبل">‹ قبل</button><span class="t">${jd(d,{weekday:'long',day:'numeric',month:'long'})}</span><button class="chip" data-day="1" aria-label="روز بعد">بعد ›</button></div>
  ${d!==TODAY?'<div style="text-align:center"><button class="lnk" data-day="0">برگشت به امروز</button></div>':''}
  <section class="card"><h3>بازدید و تست‌درایو</h3>${list.length?`<ul class="list">${list.map(v=>{const c=state.cars.find(x=>x.id===v.car);return `<li><span class="num t">${esc(v.time||'')}</span><div class="grow"><div class="t">${esc(v.client)}</div><div class="m">${c?fmtN(c.code)+' · '+esc(carTitle(c)):esc(v.carTitle||'')} · ${esc(pname(v.agent))}</div>${v.note?`<div class="m">${esc(v.note)}</div>`:''}</div>
    <div style="display:grid;gap:4px;justify-items:end"><select class="inline" data-set="visits/${v.id}" data-field="result" aria-label="نتیجه">${opts(['برنامه‌ریزی‌شده','پسندید','نپسندید','لغو'],v.result)}</select>${delBtn('visits',v.id)}</div></li>`}).join('')}</ul>`:empty('بازدیدی برای این روز ثبت نشده است.')}</section>`;
}
function scrCDeals(){
  const seller=me.role==='seller', money=seesMoney();
  const list=state.cdeals.filter(d=>!seller||d.agent===me.id).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const cars=state.cars.filter(c=>c.status==='موجود'||c.status==='رزرو');
  const pre=cars.find(c=>c.id===ui.sellCar)||cars[0];
  const ms=monthStart(TODAY), month=list.filter(d=>d.date>=ms);
  const share=d=>Math.round((+d.commission||0)*(+d.agentShare||0)/100);
  return `
  <div class="kpis">${seller?`<div class="kpi wide"><span class="lab">سهم من در ${JMONTHS[jp(TODAY).m-1]}</span><span class="val">${fmtT(month.reduce((a,d)=>a+share(d),0))} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">${fmtN(month.length)} فروش</span></div>`
    :`<div class="kpi"><span class="lab">فروش ${JMONTHS[jp(TODAY).m-1]}</span><span class="val">${fmtN(month.length)}</span><span class="hint">ماشین</span></div><div class="kpi"><span class="lab">سود ${JMONTHS[jp(TODAY).m-1]}</span><span class="val">${fmtT(month.reduce((a,d)=>a+dealProfit(d),0))}</span><span class="hint">تومان</span></div>`}</div>
  <details class="add"${ui.sellCar?' open':''}><summary>ثبت فروش</summary><form class="f" data-form="cdeal">
    <label class="full">ماشین<select id="cd-car" name="car" required>${cars.map(c=>`<option value="${c.id}"${pre&&c.id===pre.id?' selected':''}>${fmtN(c.code)} · ${esc(carTitle(c))} · ${fmtT(c.price)}</option>`).join('')}</select></label>
    <label>خریدار<input id="cd-buyer" name="buyer" required list="cdClients"><datalist id="cdClients">${state.clients.filter(c=>c.status==='فعال').map(c=>`<option value="${esc(c.name)}">`).join('')}</datalist></label>
    <label>موبایل خریدار<input id="cd-phone" name="phone" inputmode="tel"></label>
    <label>قیمت فروش<input id="cd-price" name="price" type="number" min="0" step="1000000" value="${pre?+pre.price||'':''}"></label>
    <label>نحوه پرداخت<select id="cd-pay" name="method">${opts(CAR_PAY,'نقد')}</select></label>
    <label>کمیسیون (از هر دو طرف)<input id="cd-com" name="commission" type="number" min="0" step="100000"></label>
    <label>فروشنده<select id="cd-agent" name="agent">${opts(state.people.filter(p=>['owner','seller'].includes(p.role)).map(p=>[p.id,p.name]),seller?me.id:'')}</select></label>
    <label>سهم فروشنده از کمیسیون ٪<input id="cd-share" name="agentShare" type="number" min="0" max="100" value="30"></label>
    <label>تاریخ<input type="date" id="cd-date" name="date" value="${TODAY}"></label>
    <p class="small muted full" style="margin:0">اگر بخشی از پول چک است، چک‌ها را در بخش «چک‌ها» با نوع دریافتنی ثبت کن تا سررسیدشان یادآوری شود.</p>
    <button class="btn full">ثبت فروش</button></form></details>
  <section class="card"><h3>فروش‌ها</h3>${list.length?`<ul class="list">${list.slice(0,60).map(d=>{const docs=d.docs||{},left=CAR_DOCS.filter(([k])=>!docs[k]);return `<li style="align-items:flex-start"><div class="grow"><div class="t">${esc(d.title)}</div>
    <div class="m">${esc(d.buyer)}${d.phone?' · '+esc(d.phone):''} · ${jd(d.date)} · ${esc(d.method||'')}</div>
    <div class="m">${fmtT(d.price)} تومان${money?` · <b>سود ${fmtT(dealProfit(d))}</b>`:''} · ${esc(pname(d.agent))}${seller?' · سهم من '+fmtT(share(d)):''}</div>
    <div class="row" style="justify-content:flex-start;gap:4px;margin-top:4px">${CAR_DOCS.map(([k,l])=>`<label class="chip" style="display:flex;gap:4px;align-items:center"><input type="checkbox" style="width:auto;margin:0" ${docs[k]?'checked':''} data-cdoc="${d.id}|${k}">${l}</label>`).join('')}</div>
    ${left.length?`<div class="m" style="color:var(--warn)">مانده: ${left.map(x=>x[1]).join('، ')}</div>`:''}</div>${['owner','gm'].includes(me.role)?delBtn('cdeals',d.id):''}</li>`}).join('')}</ul>`:empty('هنوز فروشی ثبت نشده است.')}</section>`;
}
function scrPShare(){
  const mine=state.cars.filter(c=>myShare(c));
  const lot=mine.filter(c=>c.status==='موجود'||c.status==='رزرو');
  const capital=lot.reduce((a,c)=>a+carCost(c)*myShare(c),0);
  const sold=state.cdeals.map(d=>({d,c:state.cars.find(c=>c.id===d.car)})).filter(x=>x.c&&myShare(x.c));
  const profit=sold.reduce((a,x)=>a+dealProfit(x.d)*myShare(x.c),0);
  return `
  <div class="kpis"><div class="kpi"><span class="lab">سرمایه من در ماشین‌ها</span><span class="val">${fmtT(capital)}</span><span class="hint">${fmtN(lot.length)} ماشین</span></div><div class="kpi"><span class="lab">سود من</span><span class="val">${fmtT(profit)}</span><span class="hint">${fmtN(sold.length)} ماشین فروخته شد</span></div></div>
  <section class="card"><h3>ماشین‌های شراکتی</h3>${mine.length?`<ul class="list">${mine.map(c=>{const s=sold.find(x=>x.c.id===c.id);return `<li><div class="grow"><div class="t">${esc(carTitle(c))}</div><div class="m">سهم من ${fmtN(Math.round(myShare(c)*100))}٪ · ${esc(c.status)}${s?' · سود من '+fmtT(dealProfit(s.d)*myShare(c)):' · '+fmtN(daysOn(c))+' روز در نمایشگاه'}</div></div><span class="num">${fmtT(carCost(c)*myShare(c))}</span></li>`}).join('')}</ul>`:empty('در ماشینی شریک نیستی.')}</section>`;
}

// ---------- real profit (Pro/VIP): car dealership and gold shop ----------
const CAR_FEATS=[
  ['سود واقعی هر ماشین','سود بعد از سهم فروشنده و هزینه خواب سرمایه، نه فقط قیمت فروش منهای خرید.'],
  ['هزینه خواب سرمایه','هر روز که ماشین در نمایشگاه می‌ماند، با نرخ ماهانه‌ای که خودت می‌گذاری از سودت کم می‌شود.'],
  ['کف قیمت ماشین‌های موجود','کمترین قیمتی که امروز زیانده نیست، و هشدار ماشین‌هایی که خواب سرمایه سودشان را خورده.'],
];
const GOLD_FEATS=[
  ['سود واقعی هر فاکتور','فروش منهای قیمت خرید طلا و اجرتی که به سازنده داده‌ای؛ مالیات جدا می‌شود.'],
  ['سود فروش و سود نوسان','جدا می‌شود چقدر از اجرت و سود فروش آمده و چقدر از بالا رفتن نرخ طلا بعد از خرید.'],
  ['ارزش واقعی ویترین','سود یا زیان طلای ویترین با نرخ امروز نسبت به نرخ خریدش.'],
];
const capRate=()=>ws.capRate===undefined||ws.capRate===''?3:+ws.capRate||0;
const daysBetween=(a,b)=>Math.max(0,Math.round((new Date((b||TODAY)+'T12:00:00')-new Date((a||b||TODAY)+'T12:00:00'))/864e5));
const capCost=(c,days)=>c.own==='امانی'?0:Math.round(carCost(c)*capRate()/100*days/30);
function dealReal(d){const c=state.cars.find(x=>x.id===d.car);const days=c?daysBetween(c.date,d.date):0;
  const agent=Math.round((+d.commission||0)*(+d.agentShare||0)/100), cap=c?capCost(c,days):0;
  return {c,days,agent,cap,gross:dealProfit(d),real:dealProfit(d)-agent-cap}}
function scrCProfit(){
  if(!isPaid())return proLocked('سود واقعی ماشین‌ها','ببین هر ماشین بعد از سهم فروشنده و خواب سرمایه واقعاً چقدر سود داده.',CAR_FEATS);
  const [f,t]=range(), canEdit=['owner','gm'].includes(me.role);
  const deals=state.cdeals.filter(d=>d.date>=f&&d.date<=t).map(d=>({d,...dealReal(d)})).sort((a,b)=>a.real-b.real);
  const lot=state.cars.filter(c=>(c.status==='موجود'||c.status==='رزرو')&&c.own!=='امانی').map(c=>{const days=daysOn(c),cap=capCost(c,days),floor=carCost(c)+cap;return {c,days,cap,floor,exp:(+c.price||0)-floor}}).sort((a,b)=>a.exp-b.exp);
  const sum=(a,k)=>a.reduce((x,y)=>x+y[k],0), losing=lot.filter(x=>x.exp<=0);
  const avgDays=deals.length?Math.round(sum(deals,'days')/deals.length):0;
  return `
  ${losing.length?`<div class="kpis"><div class="kpi alert wide"><span class="lab">ماشین زیانده با قیمت فعلی</span><span class="val">${fmtN(losing.length)}</span><span class="hint">خواب سرمایه سودشان را خورده؛ قیمت را بازبینی کن</span></div></div>`:''}
  ${periodSeg()}
  <div class="kpis">
    <div class="kpi wide"><span class="lab">سود واقعی ${pLabel()}</span><span class="val">${fmtT(sum(deals,'real'))} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">سود ظاهری ${fmtT(sum(deals,'gross'))} · ${fmtN(deals.length)} ماشین</span></div>
    <div class="kpi"><span class="lab">خواب سرمایه</span><span class="val">${fmtT(sum(deals,'cap'))}</span><span class="hint">میانگین ${fmtN(avgDays)} روز تا فروش</span></div>
    <div class="kpi"><span class="lab">سهم فروشنده‌ها</span><span class="val">${fmtT(sum(deals,'agent'))}</span><span class="hint">از کمیسیون</span></div>
  </div>
  <section class="card"><div class="row"><h3>هزینه خواب سرمایه</h3>${canEdit?`<label class="small muted" style="display:flex;gap:6px;align-items:center">درصد در ماه<input class="inline" style="width:64px" type="number" min="0" max="20" step="0.1" value="${capRate()}" data-wsnum="capRate" aria-label="نرخ ماهانه"></label>`:`<span class="num">${fmtQ(capRate())}٪ در ماه</span>`}</div>
    <p class="small muted" style="margin:0">پولی که در ماشین خوابیده اگر جای دیگری بود سود می‌داد. با سود سپرده یا بازار، معمولاً ۲ تا ۳ درصد در ماه است.</p></section>
  <section class="card"><div class="row"><h3>فروش‌ها، از کم‌سودترین</h3><span class="small muted">${pLabel()}</span></div>
    ${deals.length?`<ul class="list">${deals.map(x=>`<li><div class="grow"><div class="t">${esc(x.d.title)}</div><div class="m">${fmtN(x.days)} روز در نمایشگاه · سود ظاهری ${fmtT(x.gross)}${x.agent?' · فروشنده '+fmtT(x.agent):''}${x.cap?' · خواب سرمایه '+fmtT(x.cap):''}</div></div><div style="display:grid;justify-items:end;gap:2px"><span class="num" style="color:${x.real<0?'var(--bad)':'inherit'}">${fmtT(x.real)}</span>${x.days?`<span class="small muted">${fmtT(x.real/Math.max(1,x.days))} در روز</span>`:''}</div></li>`).join('')}</ul>`:empty('در این بازه فروشی نیست.')}</section>
  <section class="card"><div class="row"><h3>ماشین‌های موجود</h3><span class="small muted">کف قیمت امروز</span></div>
    ${lot.length?`<ul class="list">${lot.map(x=>`<li class="${x.exp<=0?'late':''}"><div class="grow"><div class="t"><span class="small muted">${fmtN(x.c.code)}</span> ${esc(carTitle(x.c))}</div><div class="m">${fmtN(x.days)} روز · تمام‌شده ${fmtT(carCost(x.c))} + خواب سرمایه ${fmtT(x.cap)} · آگهی ${fmtT(x.c.price)}</div></div><div style="display:grid;justify-items:end;gap:2px"><span class="num">${fmtT(x.floor)}</span><span class="small" style="color:${x.exp<=0?'var(--bad)':'var(--muted)'}">${x.exp<=0?'زیان '+fmtT(-x.exp):'سود '+fmtT(x.exp)}</span></div></li>`).join('')}</ul>`:empty('ماشین خرید نمایشگاهی در نمایشگاه نیست.')}</section>`;
}
const makerWage=()=>ws.goldMakerWage===undefined||ws.goldMakerWage===''?7:+ws.goldMakerWage||0;
// A sale's real profit: what the customer paid without tax, minus the gold at its buying rate and the maker's charge.
function goldReal(s){const k=(+s.karat||750)/750, w=+s.weight||0, sold=+s.rate||0, bought=+s.buyRate||sold;
  const gold=w*k*bought, maker=gold*((s.buyWage===undefined||s.buyWage===''?makerWage():+s.buyWage)/100);
  const margin=(+s.wageAmt||0)+(+s.profitAmt||0)-maker, swing=w*k*(sold-bought);
  return {margin:Math.round(margin),swing:Math.round(swing),real:Math.round(margin+swing),known:!!+s.buyRate}}
function scrGProfit(){
  if(!isPaid())return proLocked('سود واقعی طلافروشی','ببین از هر فاکتور بعد از قیمت خرید طلا و اجرت سازنده واقعاً چقدر می‌ماند.',GOLD_FEATS);
  const [f,t]=range(), canEdit=['owner','gm'].includes(me.role);
  const rows=gSold().filter(s=>s.date>=f&&s.date<=t).map(s=>({s,...goldReal(s)})).sort((a,b)=>(b.s.date||'').localeCompare(a.s.date||'')||(b.s.time||'').localeCompare(a.s.time||''));
  const sum=k=>rows.reduce((a,x)=>a+x[k],0), unknown=rows.filter(x=>!x.known).length;
  const showcase=state.products.filter(p=>+p.buyRate&&(+p.stock||0)>0);
  const unreal=showcase.reduce((a,p)=>a+(+p.stock||0)*(+p.weight||0)*((+p.karat||750)/750)*(goldRate()-(+p.buyRate||0)),0);
  return `
  ${periodSeg()}
  <div class="kpis">
    <div class="kpi wide"><span class="lab">سود واقعی ${pLabel()}</span><span class="val">${fmtT(sum('real'))} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">${fmtN(rows.length)} فاکتور · بدون مالیات</span></div>
    <div class="kpi"><span class="lab">از اجرت و سود فروش</span><span class="val">${fmtT(sum('margin'))}</span><span class="hint">بعد از اجرت سازنده</span></div>
    <div class="kpi ${sum('swing')<0?'alert':''}"><span class="lab">از نوسان نرخ</span><span class="val">${fmtT(sum('swing'))}</span><span class="hint">نرخ فروش نسبت به خرید</span></div>
    ${showcase.length?`<div class="kpi"><span class="lab">سود ویترین با نرخ امروز</span><span class="val">${fmtT(unreal)}</span><span class="hint">${fmtN(showcase.length)} جنس با نرخ خرید</span></div>`:''}
  </div>
  <section class="card"><div class="row"><h3>اجرت پرداختی به سازنده</h3>${canEdit?`<label class="small muted" style="display:flex;gap:6px;align-items:center">درصد<input class="inline" style="width:64px" type="number" min="0" max="50" step="0.5" value="${makerWage()}" data-wsnum="goldMakerWage" aria-label="اجرت سازنده"></label>`:`<span class="num">${fmtQ(makerWage())}٪</span>`}</div>
    <p class="small muted" style="margin:0">برای اجناسی که نرخ خرید و اجرت سازنده‌شان را در «ویترین» ننوشته‌ای، همین درصد و نرخ روز فروش حساب می‌شود.${unknown?` ${fmtN(unknown)} فاکتور این بازه این‌طور حساب شده.`:''}</p></section>
  <section class="card"><div class="row"><h3>فاکتورها</h3><span class="small muted">${pLabel()}</span></div>
    ${rows.length?`<ul class="list">${rows.slice(0,60).map(x=>`<li><div class="grow"><div class="t">${esc(x.s.name||'—')} · ${fmtG(x.s.weight)} گرم</div><div class="m">${jd(x.s.date)} · فروش ${fmtN(x.margin)}${x.swing?' · نوسان '+fmtN(x.swing):''}${x.known?'':' · <span class="muted">نرخ خرید ثبت نشده</span>'}</div></div><span class="num" style="color:${x.real<0?'var(--bad)':'inherit'}">${fmtN(x.real)}</span></li>`).join('')}</ul>`:empty('در این بازه فاکتوری نیست.')}</section>`;
}

// ---------- platform admin panel ----------
let adm=null, admBusy=false, admMet=null, admMetBusy=false;
let admInv=null, admInvBusy=false;
async function loadAdmInv(){if(!amOwner||admInvBusy)return;admInvBusy=true;try{admInv=(await smarto.admin.invites()).invites}catch(e){toast('کدها خوانده نشدند')}admInvBusy=false;if(uiView==='admin'&&!ws)render()}
let admLog=null, admLogBusy=false;
async function loadAdmLog(){if(!amOwner||admLogBusy)return;admLogBusy=true;try{admLog=(await smarto.admin.log()).items}catch(e){toast('گزارش خوانده نشد');admLog=[]}admLogBusy=false;if(uiView==='admin'&&!ws)render()}
async function loadMetrics(){if(admMetBusy)return;admMetBusy=true;try{admMet=await smarto.admin.metrics(ui.admDays||30)}catch(e){toast('آمار خوانده نشد')}admMetBusy=false;if(uiView==='admin'&&!ws)render()}
// Private demos: a copy of a sample under a prospect's name and logo, opened only from its link.
function demoCard(){
  const samples=adm.workspaces.filter(w=>w.example&&(!w.unlisted||w.template)&&!w.deleted).sort((a,b)=>String(a.typeLabel||a.name).localeCompare(String(b.typeLabel||b.name),'fa'));
  const demos=adm.workspaces.filter(w=>w.unlisted&&!w.template).sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));
  const made=ui.admDemo;
  return `<section class="card"><h3>دموی خصوصی برای مشتری</h3>
    <p class="small muted" style="margin:0">یک کپی از نمونه با نام و لوگوی کسب‌وکار مشتری. در سایت دیده نمی‌شود و فقط با لینکش باز می‌شود. مشتری همه بخش‌ها را می‌بیند، ولی نمی‌تواند چیزی ثبت کند.</p>
    <form class="f" data-form="admdemo" style="padding:0">
      <label>از روی نمونه<select name="from" required>${samples.map(w=>`<option value="${w.id}">${esc(w.typeLabel||TYPE_LABEL[w.type]||'')} · ${esc(w.name)}</option>`).join('')}</select></label>
      <label>نام کسب‌وکار مشتری<input name="name" required maxlength="80" placeholder="مثلاً املاک مرکزی کیش"></label>
      <label class="full">لوگو (اختیاری)<input type="file" name="logo" accept="image/png,image/jpeg,image/webp"></label>
      <button class="btn full">ساخت دمو</button></form>
    ${made?`<div class="note" style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap"><span>دموی ${esc(made.name)} ساخته شد.</span><span class="row" style="gap:6px"><a class="chip" href="/d/${made.id}" target="_blank" rel="noopener" style="text-decoration:none">باز کن</a><button class="chip" data-democopy="${made.id}">کپی لینک</button></span></div>`:''}
    ${demos.length?`<ul class="list">${demos.map(w=>`<li><div class="grow"><div class="t">${esc(w.name)}</div><div class="m">${esc(w.typeLabel||TYPE_LABEL[w.type]||'')} · ساخته‌شده ${jd(tsDay(w.createdAt))}</div></div>
      <a class="chip" href="/d/${w.id}" target="_blank" rel="noopener" style="text-decoration:none">باز کن</a><button class="chip" data-democopy="${w.id}">کپی لینک</button><button class="lnk del ${armed==='demodel/'+w.id?'armed':''}" data-demodel="${w.id}">${armed==='demodel/'+w.id?'حذف شود؟':'حذف'}</button></li>`).join('')}</ul>`:''}
  </section>`;
}
async function loadAdmin(){if(!amOwner||admBusy)return;admBusy=true;try{adm=await smarto.admin.overview()}catch(e){toast('اطلاعات مدیریت خوانده نشد')}admBusy=false;if(uiView==='admin'&&!ws)render()}
const tsDay=t=>t?iso(t):'';
const ago=t=>t?rel(iso(t)):'هرگز';
function scrAdmin(){
  if(!amOwner)return empty('این بخش فقط برای مدیر سامانه است.');
  if(!adm){loadAdmin();return `<div class="row"><h2>مدیریت سامانه</h2><button class="lnk" data-landing="1">بازگشت</button></div>${empty('در حال بارگذاری…')}`}
  const tab=ui.admTab||'home', q=(ui.admQ||'').trim();
  const real=adm.workspaces.filter(w=>!w.example&&!w.deleted), gone=adm.workspaces.filter(w=>w.deleted), wsById=Object.fromEntries(adm.workspaces.map(w=>[w.id,w]));
  const week=Date.now()-7*864e5;
  const pending=needReqs.filter(r=>!['تأیید شد','رد شد'].includes(r.status)).length;
  const head=`<div class="row"><h2>مدیریت سامانه</h2><div class="row" style="gap:8px"><button class="chip" data-admreload="1">به‌روزرسانی</button><button class="lnk" data-landing="1">بازگشت</button></div></div>
  <div class="seg" role="group">${[['home','خلاصه'],['users','کاربران'],['panels','پنل‌ها'],['codes','کد دعوت'],['reqs','درخواست‌ها'+(pending?' ('+fmtN(pending)+')':'')],['sec','امنیت'],['metrics','سنجش']].map(([k,l])=>`<button data-admtab="${k}" aria-pressed="${tab===k}">${l}</button>`).join('')}</div>`;
  const search=ph=>`<input id="admq" type="search" value="${esc(ui.admQ||'')}" placeholder="${ph}" style="background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:9px 12px;color:var(--fg);width:100%" aria-label="جستجو">`;
  if(tab==='home'){
    const byType={};real.forEach(w=>{const k=w.typeLabel||TYPE_LABEL[w.type]||w.type;(byType[k]=byType[k]||{n:0,a:0}).n++;if(w.lastActive>week)byType[k].a++});
    const paid=real.filter(w=>w.plan==='pro'||w.plan==='vip');
    return head+`<div class="kpis">
      <button class="kpi" data-admtab="users" style="text-align:start;cursor:pointer"><span class="lab">کاربران</span><span class="val">${fmtN(adm.users.length)}</span><span class="hint">${fmtN(adm.users.filter(u=>u.createdAt>week).length)} نفر در ۷ روز اخیر</span></button>
      <button class="kpi" data-admtab="panels" style="text-align:start;cursor:pointer"><span class="lab">پنل‌ها</span><span class="val">${fmtN(real.length)}</span><span class="hint">${fmtN(real.filter(w=>w.lastActive>week).length)} فعال در ۷ روز اخیر</span></button>
      ${(()=>{const ex=real.filter(w=>{const n=daysLeft(w);return n!==null&&n<=7});return ex.length?alertKpi('','اشتراک رو به پایان',fmtN(ex.length),'۷ روز آینده یا تمام‌شده',' data-admtab="panels"'):''})()}
      <div class="kpi"><span class="lab">Pro و VIP</span><span class="val">${fmtN(paid.length)}</span><span class="hint">${fmtN(paid.filter(w=>w.plan==='vip').length)} VIP</span></div>
      ${pending?alertKpi('','درخواست منتظر',fmtN(pending),'شغل جدید یا ارتقا',' data-admtab="reqs"'):''}
    </div>
    <section class="card"><h3>پنل‌ها به تفکیک شغل</h3>${Object.keys(byType).length?`<div class="tbl-wrap"><table class="tbl"><thead><tr><th>شغل</th><th>پنل</th><th>فعال ۷ روز</th></tr></thead><tbody>${Object.entries(byType).sort((a,b)=>b[1].n-a[1].n).map(([k,v])=>`<tr><td>${esc(k)}</td><td class="num">${fmtN(v.n)}</td><td class="num">${fmtN(v.a)}</td></tr>`).join('')}</tbody></table></div>`:empty('هنوز پنلی ساخته نشده است.')}</section>
    <section class="card"><h3>تازه‌ترین پنل‌ها</h3>${real.length?`<ul class="list">${[...real].sort((a,b)=>(b.createdAt||0)-(a.createdAt||0)).slice(0,8).map(admWsRow).join('')}</ul>`:empty('پنلی نیست.')}</section>`;
  }
  if(tab==='users'){
    const list=adm.users.filter(u=>!q||toEn(u.phone).includes(toEn(q))||u.panels.some(p=>String(wsById[p.ws]?.name||'').includes(q)));
    return head+search('جستجوی شماره یا نام کسب‌وکار')+`<section class="card"><div class="row"><h3>کاربران</h3><span class="small muted">${fmtN(list.length)} نفر${adm.users.some(u=>u.blocked)?' · '+fmtN(adm.users.filter(u=>u.blocked).length)+' مسدود':''}</span></div>
      ${list.length?`<ul class="list">${list.slice(0,150).map(u=>`<li class="${u.blocked?'done':''}"><div class="grow"><div class="t"><span class="num">${esc(u.phone)}</span> ${u.admin?'<span class="pill p-info">مدیر سامانه</span>':''}${u.blocked?'<span class="pill p-bad">مسدود</span>':''}${u.admin||u.hasPassword?'':'<span class="pill p-mute">بدون رمز</span>'}</div>${ui.admTemp&&ui.admTemp.id===u.id?`<div class="m">رمز موقت: <b class="num" dir="ltr">${esc(ui.admTemp.pw)}</b> · این را تلفنی به کاربر بده تا وارد شود و رمزش را عوض کند.</div>`:''}
        <div class="m">عضو از ${jd(tsDay(u.createdAt))} · آخرین ورود ${ago(u.lastLogin)}</div>
        ${u.panels.length?`<div class="m">${u.panels.map(p=>{const w=wsById[p.ws];return w?`<button class="pill p-mute" data-open="${w.id}" style="border:0;cursor:pointer">${esc(w.name)} · ${esc(p.role==='owner'?'مالک':p.role||'')}</button>`:''}).join(' ')}</div>`:'<div class="m muted">هنوز پنلی ندارد</div>'}</div>
        ${u.admin?'':`<button class="lnk ${armed==='admpw/'+u.id?'armed':''}" data-admpw="${u.id}">${armed==='admpw/'+u.id?'رمز موقت ساخته شود؟':'رمز موقت'}</button>`}${u.admin?'':`<button class="lnk ${u.blocked?'':'del'} ${armed==='blk/'+u.id?'armed':''}" data-admblock="${u.id}">${u.blocked?'رفع مسدودی':armed==='blk/'+u.id?'مسدود شود؟':'مسدود کردن'}</button>`}</li>`).join('')}</ul>`:empty('کاربری پیدا نشد.')}</section>
      <p class="small muted" style="margin:0">حساب مسدود از همه دستگاه‌ها خارج می‌شود و دیگر نمی‌تواند وارد شود. پنل‌ها و داده‌هایش پاک نمی‌شوند.</p>`;
  }
  if(tab==='codes'){
    if(!admInv){loadAdmInv();return head+empty('در حال بارگذاری…')}
    const c=ui.admCode, now=Date.now();
    const stOf=x=>x.expiresAt<now?'exp':x.shared?(x.maxUses&&x.uses>=x.maxUses?'full':'open'):(x.usedAt?'used':'open');
    const open=admInv.filter(x=>stOf(x)==='open');
    const sh=ui.admShared!==false;
    return head+`<section class="card"><h3>ساخت کد ثبت‌نام</h3><p class="small muted" style="margin:0">ثبت‌نام فعلاً فقط با کد دعوت است. <b>کد مشترک</b> را به همه کسانی می‌دهی که در این مدت ثبت‌نام می‌کنند؛ <b>کد یک‌نفره</b> فقط یک بار کار می‌کند. کارمندها کدشان را از صاحب کسب‌وکار می‌گیرند.</p>
      <div class="seg" role="group"><button type="button" data-admshared="1" aria-pressed="${sh}">کد مشترک</button><button type="button" data-admshared="0" aria-pressed="${!sh}">کد یک‌نفره</button></div>
      <form class="f" data-form="admcode" style="padding:0"><label class="full">${sh?'یادداشت (اختیاری)':'برای چه کسی؟ (اختیاری)'}<input id="ac-note" name="note" maxlength="100" placeholder="${sh?'مثلاً پایلوت دی‌ماه':'مثلاً کافه نارنج، آقای احمدی'}"></label>
        <label>اعتبار (روز)<input id="ac-days" name="days" type="number" min="1" max="365" value="30" data-keep="1"></label>
        ${sh?'<label>سقف تعداد نفر (اختیاری)<input id="ac-max" name="maxUses" type="number" min="1" placeholder="مثلاً ۲۰"></label>':''}
        <button class="btn full">ساخت ${sh?'کد مشترک':'کد'}</button></form>
      ${c?`<div class="m">${c.shared?'کد مشترک':'کد'}${c.note?' «'+esc(c.note)+'»':''}: <b class="num" dir="ltr">${esc(fmtInv(c.code))}</b> · این کد فقط همین حالا نمایش داده می‌شود؛ یادداشتش کن. <button class="chip" data-copyadmcode="1">کپی پیام</button></div>`:''}</section>
      <section class="card"><div class="row"><h3>کدهای ساخته‌شده</h3><span class="small muted">${fmtN(open.length)} کد فعال</span></div>
      ${admInv.length?`<ul class="list">${admInv.map(x=>{const st=stOf(x);return `<li class="${st==='open'?'':'done'}"><div class="grow"><div class="t">${esc(x.note||'بدون یادداشت')} <span class="pill p-mute">${x.shared?'مشترک':'یک‌نفره'}</span> ${st==='used'?'<span class="pill p-ok">استفاده شد</span>':st==='full'?'<span class="pill p-ok">تکمیل شد</span>':st==='exp'?'<span class="pill p-mute">منقضی یا باطل</span>':'<span class="pill p-info">فعال</span>'}</div>
        <div class="m">ساخته ${jd(tsDay(x.createdAt))}${st==='open'?' · معتبر تا '+jd(tsDay(x.expiresAt)):''}${x.shared?' · '+fmtN(x.uses)+(x.maxUses?' از '+fmtN(x.maxUses):'')+' نفر ثبت‌نام کرده‌اند':''}</div>
        ${x.phones.length?`<div class="m">${x.phones.slice(0,30).map(ph=>'<span class="num">'+esc(ph)+'</span>').join(' · ')}${x.phones.length>30?' …':''}</div>`:''}</div>
        ${st==='open'?`<button class="lnk del ${armed==='rev/'+x.id?'armed':''}" data-admrevoke="${x.id}">${armed==='rev/'+x.id?'باطل شود؟':'باطل کردن'}</button>`:''}</li>`}).join('')}</ul>`:empty('هنوز کدی ساخته نشده است.')}</section>`;
  }
  if(tab==='sec'){
    if(!admLog){loadAdmLog();return head+empty('در حال بارگذاری…')}
    const st=ui.totpSetup;
    const ACT={add:'افزودن',update:'تغییر',set:'تغییر',delete:'حذف',block_user:'مسدود کردن',unblock_user:'رفع مسدودی',temp_password:'رمز موقت',totp_login:'ورود دومرحله‌ای',totp_failed:'کد دومرحله‌ای اشتباه',totp_enabled:'روشن کردن ورود دومرحله‌ای',totp_disabled:'خاموش کردن ورود دومرحله‌ای'};
    return head+`<section class="card"><h3>ورود دومرحله‌ای</h3>
      ${adminTotp?`<p class="small muted" style="margin:0"><span class="pill p-ok">روشن</span> هر ورود به پنل مدیریت، علاوه بر رمز یا کد ورود، کد برنامه احراز هویت را هم می‌خواهد.</p>
        <details class="add"><summary>خاموش کردن</summary><form class="f" data-form="totpoff" style="padding:0"><label class="full">کد ۶ رقمی فعلی<input id="to-code" name="code" inputmode="numeric" maxlength="7" dir="ltr" required></label><button class="btn full" style="background:var(--bad)">خاموش شود</button></form></details>`
      :st?`<p class="small muted" style="margin:0">۱. در برنامه Google Authenticator یا Microsoft Authenticator «افزودن حساب › وارد کردن کلید» را بزن و این کلید را وارد کن (نوع: بر اساس زمان):</p>
        <div class="m"><b class="num" dir="ltr" style="word-break:break-all;user-select:all">${esc(st.secret.replace(/(.{4})/g,'$1 ').trim())}</b> <button class="chip" data-copytotp="1">کپی کلید</button></div>
        <p class="small muted" style="margin:0">روی گوشی، این لینک هم برنامه را مستقیم باز می‌کند: <a href="${esc(st.url)}">افزودن به برنامه</a></p>
        <form class="f" data-form="totpon" style="padding:0"><label class="full">۲. کد ۶ رقمی‌ای که برنامه نشان می‌دهد<input id="ton-code" name="code" inputmode="numeric" maxlength="7" dir="ltr" required></label><button class="btn full">روشن کردن</button></form>`
      :`<p class="small muted" style="margin:0"><span class="pill p-warn">خاموش</span> هر کس شماره و رمز تو را داشته باشد به همه کسب‌وکارها دسترسی دارد. با ورود دومرحله‌ای، کد برنامه احراز هویت گوشی‌ات هم لازم می‌شود.</p><button class="btn" data-totpsetup="1" style="justify-self:start">راه‌اندازی ورود دومرحله‌ای</button>`}</section>
      <section class="card"><div class="row"><h3>گزارش کارهای مدیر سامانه</h3><span class="small muted">${fmtN(admLog.length)} مورد اخیر</span></div>
      ${admLog.length?`<ul class="list">${admLog.map(x=>`<li><div class="grow"><div class="t">${esc(ACT[x.action]||x.action)} <span class="small muted num" dir="ltr">${esc(x.target)}</span></div>${x.detail&&Object.keys(x.detail).length?`<div class="m num" dir="ltr" style="text-align:right">${esc(JSON.stringify(x.detail).slice(0,160))}</div>`:''}<div class="m muted">${jd(tsDay(x.at))} · ${new Date(x.at).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})}${x.phone?' · <span class="num">'+esc(x.phone)+'</span>':''}</div></div></li>`).join('')}</ul>`:empty('هنوز کاری ثبت نشده است.')}</section>`;
  }
  if(tab==='panels'){
    const pf=ui.admPlan||'همه';
    const list=real.filter(w=>(pf==='همه'||w.plan===pf)&&(!q||String(w.name||'').includes(q)||toEn(w.ownerPhone).includes(toEn(q)))).sort((a,b)=>(b.lastActive||0)-(a.lastActive||0));
    return head+search('جستجوی نام کسب‌وکار یا شماره مالک')+`<div class="chips">${[['همه','همه'],['basic','پایه'],['pro','Pro'],['vip','VIP']].map(([k,l])=>`<button class="chip" data-admplan="${k}" aria-pressed="${pf===k}">${l} (${fmtN(k==='همه'?real.length:real.filter(w=>w.plan===k).length)})</button>`).join('')}</div>
      ${demoCard()}
      <section class="card"><div class="row"><h3>پنل‌ها</h3><span class="small muted">${fmtN(list.length)} پنل · به ترتیب آخرین فعالیت</span></div>${list.length?`<ul class="list">${list.slice(0,150).map(admWsRow).join('')}</ul>`:empty('پنلی پیدا نشد.')}</section>
      ${gone.length?`<section class="card"><div class="row"><h3>پنل‌های حذف‌شده</h3><span class="small muted">${fmtN(gone.length)} پنل</span></div><p class="small muted" style="margin:0">داده‌های پنل حذف‌شده نگه داشته می‌شود و فقط تو آن را می‌بینی.</p><ul class="list">${gone.map(w=>`<li class="done"><div class="grow"><div class="t">${esc(w.name||'بی‌نام')} <span class="small muted">${esc(w.typeLabel||TYPE_LABEL[w.type]||w.type||'')}</span></div><div class="m">${w.ownerPhone?'<span class="num">'+esc(w.ownerPhone)+'</span> · ':''}حذف ${ago(w.deletedAt)}</div></div><button class="chip" data-admundel="${w.id}">بازگرداندن</button></li>`).join('')}</ul></section>`:''}`;
  }
  if(tab==='metrics')return head+admMetrics();
  return head+(upgradeInbox()+needInbox()||empty('درخواستی نیست.'));
}
// Pilot numbers: how many sign-ups get to a first real record and come back, and weekly use.
function admMetrics(){
  if(!admMet){loadMetrics();return empty('در حال بارگذاری…')}
  const m=admMet, f=m.funnel, pct=n=>f.signups?' ('+fmtN(Math.round(n/f.signups*100))+'٪)':'';
  const steps=[['ثبت‌نام',f.signups,'حساب تازه در این بازه'],['ساخت کسب‌وکار',f.madeBusiness,'دست‌کم یک پنل ساخته'],['اولین ثبت واقعی',f.firstRecord,'فروش، سفارش، نوبت، شارژ و مانند این‌ها'],['برگشت در هفته دوم',f.secondWeek,'هفت روز بعد از ساخت پنل دوباره کار کرده']];
  const st=m.staff;
  return `<div class="chips">${[30,90,365].map(d=>`<button class="chip" data-admdays="${d}" aria-pressed="${m.days===d}">${fmtN(d)} روز</button>`).join('')}</div>
  <section class="card"><div class="row"><h3>از ثبت‌نام تا استفاده</h3><span class="small muted">${fmtN(m.days)} روز اخیر</span></div>
    <ul class="list">${steps.map(([l,n,h])=>`<li><div class="grow"><div class="t">${l}</div><div class="m">${h}</div></div><span class="num">${fmtN(n)}${l==='ثبت‌نام'?'':pct(n)}</span></li>`).join('')}</ul></section>
  <section class="card"><div class="row"><h3>استفاده هفتگی</h3><span class="small muted">کسب‌وکارهای نمونه و کارهای خود مدیر سامانه حساب نمی‌شوند</span></div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>هفته</th><th>کسب‌وکار فعال</th><th>۳ روز یا بیشتر</th><th>افراد فعال</th></tr></thead><tbody>${m.weeks.map((w,i)=>`<tr><td>${i?jd(tsDay(w.from))+' تا '+jd(tsDay(w.to)):'۷ روز اخیر'}</td><td class="num">${fmtN(w.businesses)}</td><td class="num">${fmtN(w.regular)}</td><td class="num">${fmtN(w.people)}</td></tr>`).join('')}</tbody></table></div></section>
  <section class="card"><h3>کارمندها</h3><div class="kpis">
    <div class="kpi"><span class="lab">اضافه‌شده با شماره</span><span class="val">${fmtN(st.added)}</span></div>
    <div class="kpi"><span class="lab">وارد شده و وصل شده</span><span class="val">${fmtN(st.joined)}</span><span class="hint">${st.added?fmtN(Math.round(st.joined/st.added*100))+'٪':''}</span></div>
    <div class="kpi"><span class="lab">فعال در ۷ روز اخیر</span><span class="val">${fmtN(st.activeWeek)}</span></div></div></section>
  <section class="card"><div class="row"><h3>هر کسب‌وکار</h3><span class="small muted">روزهای کار در ۷ و ۲۸ روز اخیر</span></div>
    ${m.businesses.length?`<div class="tbl-wrap"><table class="tbl"><thead><tr><th>کسب‌وکار</th><th>۷ روز</th><th>۲۸ روز</th><th>افراد</th><th>ثبت‌ها</th><th>آخرین کار</th></tr></thead><tbody>${m.businesses.slice(0,200).map(b=>`<tr><td><button class="lnk" data-open="${b.id}">${esc(b.name||'بی‌نام')}</button> <span class="small muted">${esc(b.typeLabel||TYPE_LABEL[b.type]||b.type||'')}</span>${b.used?'':' <span class="pill p-mute">هنوز ثبت واقعی ندارد</span>'}</td><td class="num">${fmtN(b.days7)}</td><td class="num">${fmtN(b.days28)}</td><td class="num">${fmtN(b.people28)}</td><td class="num">${fmtN(b.writes28)}</td><td>${b.lastActive?jd(tsDay(b.lastActive)):'—'}</td></tr>`).join('')}</tbody></table></div>`:empty('هنوز کسب‌وکاری نیست.')}</section>
  <p class="small muted" style="margin:0">این آمار از روز نصب این نسخه جمع می‌شود. فقط تعداد و زمان کارها نگه داشته می‌شود، نه محتوای آن‌ها.</p>`;
}
function admWsRow(w){
  return `<li><div class="grow"><div class="t">${esc(w.name||'بی‌نام')} <span class="small muted">${esc(w.typeLabel||TYPE_LABEL[w.type]||w.type||'')}</span></div>
    <div class="m">${w.ownerPhone?'<span class="num">'+esc(w.ownerPhone)+'</span> · ':''}${fmtN(w.people)} نفر · ساخته ${jd(tsDay(w.createdAt))} · فعالیت ${ago(w.lastActive)}</div>
    ${(()=>{const n=daysLeft(w);return `<div class="row" style="justify-content:flex-start;gap:6px"><span class="pill ${n<0?'p-bad':n<=7?'p-warn':'p-ok'}">${n<0?'تمام شده':inTrial(w)?'ماه رایگان':'اشتراک'} تا ${jd(wsUntil(w))}</span><button class="chip" data-admext="${w.id}">+۱ ماه</button><input class="inline" type="date" value="${wsUntil(w)}" data-admuntil="${w.id}" aria-label="اعتبار تا"></div>`})()}
    <div class="row" style="justify-content:flex-start;gap:6px;margin-top:4px"><select class="inline" data-admsetplan="${w.id}" aria-label="پلن">${opts(Object.entries(PLANS),w.plan==='pro'||w.plan==='vip'?w.plan:'basic')}</select><button class="chip" data-open="${w.id}">باز کردن</button>
    <button class="lnk del ${armed==='admdel/'+w.id?'armed':''}" data-admdel="${w.id}">${armed==='admdel/'+w.id?'پنل حذف شود؟ (قابل بازگشت)':'حذف پنل'}</button></div></div></li>`;
}


// ---------- building management: residential (building) and commercial (complex) complexes ----------
// Units with owner and resident, a monthly charge per unit, collection and debtors, building costs,
// the fund balance, residents' requests, announcements, and a monthly report to share with residents.
const isBld=()=>ws&&BLD_TYPES.includes(ws.type);
const isMall=()=>ws&&ws.type==='complex';
const UNIT_OCC=()=>isMall()?['بهره‌بردار مالک','مستأجر','خالی']:['مالک ساکن','مستأجر','خالی'];
const TICKET_ST=['جدید','در حال انجام','انجام شد'];
const chargeCfg=()=>({base:0,perM:0,perPerson:0,dueDay:10,fund0:0,...(ws.charge||{})});
const uName=u=>(isMall()?'واحد ':'واحد ')+(u.no||'—');
// Who pays the charge: the resident or tenant when there is one, otherwise the owner.
const payer=u=>u.occ!=='خالی'&&u.resident?{name:u.resident,phone:u.residentPhone||''}:{name:u.owner||uName(u),phone:u.ownerPhone||''};
const unitCharge=u=>{if(+u.fixed>0)return +u.fixed;const c=chargeCfg();const v=(+c.base||0)+(+u.area||0)*(+c.perM||0)+(isMall()?0:(u.occ==='خالی'?0:(+u.people||0))*(+c.perPerson||0));return Math.round(v/1000)*1000};
const unitById=id=>state.units.find(u=>u.id===id);
const dueLeft=d=>Math.max(0,(+d.amount||0)-(d.paid?(+d.amount||0):(+d.paidAmt||0)));
const sortUnits=a=>[...a].sort((x,y)=>String(x.no).localeCompare(String(y.no),'fa',{numeric:true}));
const fundIn=()=>state.dues.reduce((a,d)=>a+(d.paid?(+d.amount||0):(+d.paidAmt||0)),0);
const fundOut=()=>state.costs.reduce((a,c)=>a+(+c.amount||0),0);
const fundBal=()=>(+chargeCfg().fund0||0)+fundIn()-fundOut();
function monthDues(k){return state.dues.filter(d=>d.month===k)}
function bldDebts(){
  const o={};
  state.dues.filter(d=>dueLeft(d)>0).forEach(d=>{const u=unitById(d.unit)||{no:d.unitNo};const k=d.unit||d.unitNo;
    const x=o[k]||(o[k]={u,amount:0,months:[],dues:[]});x.amount+=dueLeft(d);x.months.push(d.month);x.dues.push(d)});
  return Object.values(o).sort((a,b)=>b.amount-a.amount);
}
function scrBDash(){
  const k=jkey(TODAY), md=monthDues(k), cfg=chargeCfg();
  const billed=md.reduce((a,d)=>a+(+d.amount||0),0), got=md.reduce((a,d)=>a+(+d.amount||0)-dueLeft(d),0);
  const debts=bldDebts(), owed=debts.reduce((a,d)=>a+d.amount,0);
  const ms=monthStart(TODAY), mCosts=state.costs.filter(c=>c.date>=ms&&c.date<=TODAY);
  const byCat=groupSum(mCosts,c=>c.category||'سایر',c=>+c.amount||0);
  const open=state.tickets.filter(t=>t.status!=='انجام شد');
  const occ={};state.units.forEach(u=>{occ[u.occ||'—']=(occ[u.occ||'—']||0)+1});
  const issued=md.length>0, pct=billed?Math.round(got/billed*100):0;
  return `
  <div class="kpis">
    <div class="kpi wide"><span class="lab">موجودی صندوق ساختمان</span><span class="val" style="color:${fundBal()<0?'var(--bad)':'inherit'}">${fmtT(fundBal())} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">همه شارژهای وصول‌شده${+cfg.fund0?' و موجودی اول':''} منهای همه هزینه‌ها</span></div>
    <button class="kpi" data-go="dues" style="text-align:start;cursor:pointer"><span class="lab">شارژ ${JMONTHS[jp(TODAY).m-1]}</span><span class="val">${issued?fmtN(pct)+'٪':'—'}</span><span class="hint">${issued?fmtT(got)+' از '+fmtT(billed)+' وصول شد':'هنوز صادر نشده'}</span></button>
    ${owed?alertKpi('dues','بدهی شارژ',fmtT(owed),fmtN(debts.length)+' واحد بدهکار'):`<div class="kpi"><span class="lab">بدهی شارژ</span><span class="val">۰</span><span class="hint">همه واحدها تسویه‌اند</span></div>`}
    <div class="kpi"><span class="lab">هزینه ${JMONTHS[jp(TODAY).m-1]}</span><span class="val">${fmtT(mCosts.reduce((a,c)=>a+(+c.amount||0),0))}</span><span class="hint">تومان</span></div>
    ${open.length?alertKpi('tickets','درخواست باز',fmtN(open.length),fmtN(open.filter(t=>t.status==='جدید').length)+' جدید'):''}
  </div>
  ${!issued&&state.units.length?`<button class="btn" data-issuedues="${k}" style="justify-self:start">صدور شارژ ${monthLabel(k)} برای ${fmtN(state.units.length)} واحد</button>`:''}
  ${!state.units.length?`<section class="card"><h3>شروع</h3><p class="small muted" style="margin:0">اول واحدها را با متراژ و تعداد نفرات ثبت کن، بعد در «شارژ» روش محاسبه را بگذار و شارژ ماه را صادر کن.</p><button class="chip" data-go="units" style="justify-self:start">ثبت واحدها</button></section>`:''}
  ${Object.keys(byCat).length?`<section class="card"><div class="row"><h3>هزینه‌های این ماه</h3><button class="lnk" data-go="money">همه هزینه‌ها</button></div>${sumTbl(byCat,'دسته','مورد')}</section>`:''}
  <section class="card"><div class="row"><h3>واحدها</h3><span class="small muted">${fmtN(state.units.length)} واحد</span></div>
    ${state.units.length?`<div class="chips">${Object.entries(occ).map(([k,n])=>`<span class="pill p-mute">${esc(k)}: ${fmtN(n)}</span>`).join(' ')}</div>`:empty('واحدی ثبت نشده است.')}</section>
  <section class="card"><h3>گزارش برای ساکنین</h3><p class="small muted" style="margin:0">خلاصه دخل‌وخرج ماه و موجودی صندوق را کپی کن و در گروه ساختمان بفرست.</p><button class="chip" data-copybreport="1" style="justify-self:start">کپی گزارش ${JMONTHS[jp(TODAY).m-1]}</button></section>`;
}
function bldReport(){
  const k=jkey(TODAY), md=monthDues(k), ms=monthStart(TODAY), mCosts=state.costs.filter(c=>c.date>=ms&&c.date<=TODAY);
  const billed=md.reduce((a,d)=>a+(+d.amount||0),0), got=md.reduce((a,d)=>a+(+d.amount||0)-dueLeft(d),0);
  const byCat=groupSum(mCosts,c=>c.category||'سایر',c=>+c.amount||0);
  const late=bldDebts();
  return [`گزارش ${ws.name} · ${monthLabel(k)}`,
    `شارژ صادرشده: ${fmtN(billed)} تومان · وصول‌شده: ${fmtN(got)} تومان`,
    `هزینه‌های ماه: ${fmtN(mCosts.reduce((a,c)=>a+(+c.amount||0),0))} تومان`,
    ...Object.entries(byCat).sort((a,b)=>b[1].a-a[1].a).map(([c,v])=>`  - ${c}: ${fmtN(v.a)}`),
    `موجودی صندوق: ${fmtN(fundBal())} تومان`,
    late.length?`واحدهای دارای بدهی: ${late.map(d=>String(d.u.no||'')).join('، ')}`:'همه واحدها شارژ را پرداخت کرده‌اند.',
  ].join('\n');
}
function scrUnits(){
  const q=(ui.q||'').trim(), canEdit=['owner','gm','accountant'].includes(me.role);
  let list=sortUnits(state.units);
  if(q)list=list.filter(u=>[u.no,u.owner,u.ownerPhone,u.resident,u.residentPhone].some(x=>String(x||'').includes(q)));
  const debt=Object.fromEntries(bldDebts().map(d=>[d.u.id,d.amount]));
  const lbl=isMall()?{res:'بهره‌بردار',people:'تعداد کارکنان'}:{res:'ساکن یا مستأجر',people:'تعداد نفرات'};
  return `
  ${canEdit?`<details class="add"><summary>ثبت واحد</summary><form class="f" data-form="unit">
    <label>شماره واحد<input id="un-no" name="no" required placeholder="مثلاً ۱۲"></label>
    <label>طبقه<input id="un-floor" name="floor" placeholder="مثلاً ۳"></label>
    <label>متراژ<input id="un-area" name="area" type="number" min="0" step="0.1"></label>
    <label>وضعیت<select id="un-occ" name="occ">${opts(UNIT_OCC(),UNIT_OCC()[0])}</select></label>
    <label>نام مالک<input id="un-owner" name="owner"></label>
    <label>موبایل مالک<input id="un-ophone" name="ownerPhone" inputmode="tel"></label>
    <label>${lbl.res}<input id="un-res" name="resident" placeholder="اگر مالک ساکن است خالی بگذار"></label>
    <label>موبایل ${lbl.res}<input id="un-rphone" name="residentPhone" inputmode="tel"></label>
    ${isMall()?'<label>نام کسب‌وکار<input id="un-biz" name="biz" placeholder="مثلاً لوازم‌التحریر"></label>':''}
    <label>${lbl.people}<input id="un-people" name="people" type="number" min="0" value="${isMall()?'':'2'}"></label>
    <label>پارکینگ<input id="un-park" name="parking" type="number" min="0" value="1"></label>
    <label>شارژ ثابت (اختیاری)<input id="un-fixed" name="fixed" type="number" min="0" step="1000" placeholder="جای محاسبه خودکار"></label>
    <button class="btn full">ثبت واحد</button></form></details>`:''}
  ${state.units.length>8?searchBox('جستجوی شماره واحد، نام یا موبایل'):''}
  <section class="card"><div class="row"><h3>واحدها</h3><span class="small muted">${fmtN(list.length)} واحد · ${fmtN(state.units.reduce((a,u)=>a+(+u.area||0),0))} متر</span></div>
    ${list.length?`<ul class="list">${list.map(u=>{const p=payer(u);return `<li><div class="grow"><div class="t">${esc(uName(u))}${u.floor?` <span class="small muted">طبقه ${esc(u.floor)}</span>`:''}${u.biz?` <span class="small muted">${esc(u.biz)}</span>`:''} <span class="pill ${u.occ==='خالی'?'p-mute':u.occ==='مستأجر'?'p-info':'p-ok'}">${esc(u.occ||'—')}</span>${debt[u.id]?` <span class="pill p-bad">بدهی ${fmtT(debt[u.id])}</span>`:''}</div>
      <div class="m">${+u.area?fmtN(u.area)+' متر · ':''}${+u.people?fmtN(u.people)+' نفر · ':''}${+u.parking?fmtN(u.parking)+' پارکینگ · ':''}شارژ ${fmtN(unitCharge(u))}${+u.fixed>0?' (ثابت)':''}</div>
      <div class="m">مالک: ${esc(u.owner||'—')}${u.ownerPhone?` <a href="tel:${esc(u.ownerPhone)}" style="color:inherit">${esc(u.ownerPhone)}</a>`:''}</div>
      ${u.resident?`<div class="m">${lbl.res}: ${esc(u.resident)}${u.residentPhone?` <a href="tel:${esc(u.residentPhone)}" style="color:inherit">${esc(u.residentPhone)}</a>`:''}</div>`:''}
      <div class="m small">پرداخت‌کننده شارژ: ${esc(p.name)}</div></div>
      ${canEdit?`<div style="display:grid;gap:4px;justify-items:end"><select class="inline" data-set="units/${u.id}" data-field="occ" aria-label="وضعیت">${opts(UNIT_OCC(),u.occ)}</select>${delBtn('units',u.id)}</div>`:''}</li>`}).join('')}</ul>`:empty('واحدها را با متراژ، مالک و ساکن ثبت کن تا شارژ هر واحد خودکار حساب شود.')}</section>`;
}
function scrDues(){
  const cfg=chargeCfg(), canEdit=['owner','gm','accountant'].includes(me.role);
  const months=[...new Set([jkey(TODAY),...state.dues.map(d=>d.month)])].sort().reverse();
  const k=ui.dueMonth&&months.includes(ui.dueMonth)?ui.dueMonth:months[0];
  const md=monthDues(k), byUnit=Object.fromEntries(md.map(d=>[d.unit,d]));
  const missing=sortUnits(state.units).filter(u=>!byUnit[u.id]);
  const billed=md.reduce((a,d)=>a+(+d.amount||0),0), left=md.reduce((a,d)=>a+dueLeft(d),0);
  const debts=bldDebts(), late=debts.filter(d=>d.months.some(m=>m<jkey(TODAY))||(jp(TODAY).d>(+cfg.dueDay||10)));
  const rows=[...md].sort((a,b)=>(dueLeft(b)>0)-(dueLeft(a)>0)||String(a.unitNo).localeCompare(String(b.unitNo),'fa',{numeric:true}));
  const sms=isPaid()?(late.filter(d=>payer(d.u).phone).length?`<button class="chip" data-duesms="1">${armed==='duesms'?'پیامک برود؟':'پیامک یادآوری به '+fmtN(late.filter(d=>payer(d.u).phone).length)+' بدهکار'}</button>`:''):'<span class="small muted">پیامک یادآوری بدهی با پلن Pro</span>';
  return `
  <div class="chips">${months.map(m=>`<button class="chip" data-duemonth="${m}" aria-pressed="${m===k}">${monthLabel(m)}</button>`).join('')}</div>
  <div class="kpis"><div class="kpi"><span class="lab">شارژ ${monthLabel(k)}</span><span class="val">${fmtT(billed)}</span><span class="hint">${fmtN(md.length)} واحد</span></div>
    <div class="kpi ${left>0?'alert':''}"><span class="lab">مانده این ماه</span><span class="val">${fmtT(left)}</span><span class="hint">${fmtN(md.filter(d=>dueLeft(d)>0).length)} واحد پرداخت نکرده</span></div>
    <div class="kpi wide ${debts.length?'alert':''}"><span class="lab">کل بدهی شارژ</span><span class="val">${fmtT(debts.reduce((a,d)=>a+d.amount,0))}</span><span class="hint">${fmtN(debts.length)} واحد · مهلت پرداخت تا ${fmtN(cfg.dueDay||10)}ام هر ماه</span></div></div>
  ${canEdit&&missing.length?`<button class="btn" data-issuedues="${k}" style="justify-self:start">صدور شارژ ${monthLabel(k)} برای ${fmtN(missing.length)} واحد</button>`:''}
  ${debts.length?`<div class="row" style="justify-content:flex-start;gap:8px">${sms}</div>`:''}
  <section class="card"><div class="row"><h3>شارژ ${monthLabel(k)}</h3><span class="small muted">${fmtN(md.length)} از ${fmtN(state.units.length)} واحد</span></div>
    ${rows.length?`<ul class="list">${rows.map(d=>{const u=unitById(d.unit)||{no:d.unitNo};const p=payer(u);const l=dueLeft(d);return `<li class="${l>0?'':'done'}">${canEdit?`<input type="checkbox" class="chk" ${l>0?'':'checked'} data-duepaid="${d.id}" aria-label="پرداخت شد">`:''}<div class="grow"><div class="t">${esc(uName(u))} · ${esc(p.name)}</div>
      <div class="m">${l>0?(+d.paidAmt?'علی‌الحساب '+fmtN(d.paidAmt)+' · مانده '+fmtN(l):'پرداخت نشده'):'پرداخت شد'+(d.paidOn?' · '+jd(d.paidOn):'')}</div>
      ${l>0||canEdit?`<div class="row" style="justify-content:flex-start;gap:10px">${p.phone&&l>0?`<a class="lnk" href="tel:${esc(p.phone)}">تماس</a>`:''}${canEdit&&l>0?`<button class="lnk" data-duepart="${d.id}">علی‌الحساب</button>`:''}${canEdit?delBtn('dues',d.id):''}</div>`:''}</div>
      <span class="num">${fmtN(d.amount)}</span></li>`}).join('')}</ul>`:empty(state.units.length?'شارژ این ماه هنوز صادر نشده است.':'اول واحدها را ثبت کن.')}</section>
  ${ui.duePart?`<section class="card"><h3>پرداخت علی‌الحساب</h3><form class="f" data-form="duepart" style="padding:0"><input type="hidden" name="id" value="${esc(ui.duePart)}"><label>مبلغ پرداختی (تومان)<input id="dp-amt" name="amount" type="number" min="0" step="1000" required></label><button class="btn full">ثبت</button></form></section>`:''}
  ${debts.length?`<section class="card"><h3>بدهکاران شارژ</h3><ul class="list">${debts.map(d=>{const p=payer(d.u);return `<li><div class="grow"><div class="t">${esc(uName(d.u))} · ${esc(p.name)}</div><div class="m">${d.months.sort().map(monthLabel).join('، ')}</div></div><span class="num">${fmtN(d.amount)}</span></li>`}).join('')}</ul></section>`:''}
  ${['owner','gm'].includes(me.role)?`<section class="card"><h3>روش محاسبه شارژ</h3>
    <p class="small muted" style="margin:0">شارژ هر واحد = مبلغ پایه + متراژ × نرخ هر متر${isMall()?'':' + نفرات × سهم هر نفر'}. برای واحدی که شارژ ثابت دارد همان عدد حساب می‌شود. تغییر این‌ها فقط روی شارژهای بعدی اثر دارد.</p>
    <div class="f" style="padding:0">
      <label>مبلغ پایه هر واحد<input class="inline" style="width:100%" type="number" min="0" step="1000" value="${+cfg.base||0}" data-chargecfg="base"></label>
      <label>نرخ هر متر<input class="inline" style="width:100%" type="number" min="0" step="100" value="${+cfg.perM||0}" data-chargecfg="perM"></label>
      ${isMall()?'':`<label>سهم هر نفر<input class="inline" style="width:100%" type="number" min="0" step="1000" value="${+cfg.perPerson||0}" data-chargecfg="perPerson"></label>`}
      <label>مهلت پرداخت (روز ماه)<input class="inline" style="width:100%" type="number" min="1" max="29" value="${+cfg.dueDay||10}" data-chargecfg="dueDay"></label>
      <label>موجودی اول صندوق<input class="inline" style="width:100%" type="number" step="1000" value="${+cfg.fund0||0}" data-chargecfg="fund0"></label>
    </div></section>`:''}`;
}
function scrTickets(){
  const tab=ui.tTab||'open', canEdit=me.role!=='board';
  const list=state.tickets.filter(t=>tab==='open'?t.status!=='انجام شد':t.status==='انجام شد').sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.createdAt||0)-(a.createdAt||0));
  const notices=[...state.notices].sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const staff=state.people.filter(p=>p.role==='staff'||p.role==='owner'||p.role==='specialist');
  const unitOpts=[['','مشاعات'],...sortUnits(state.units).map(u=>[u.id,uName(u)])];
  const head=`<div class="seg">${[['open','درخواست‌های باز'],['done','انجام‌شده'],['notices','اطلاعیه‌ها']].map(([k,l])=>`<button data-ttab="${k}" aria-pressed="${tab===k}">${l}</button>`).join('')}</div>`;
  if(tab==='notices'){
    const phones=[...new Set(state.units.map(u=>normPh(payer(u).phone)).filter(Boolean))];
    return head+(['owner','gm','accountant'].includes(me.role)?`<details class="add"><summary>اطلاعیه جدید</summary><form class="f" data-form="notice">
      <label class="full">عنوان<input id="nt-title" name="title" required placeholder="مثلاً قطعی آب پنجشنبه"></label>
      <label class="full">متن<textarea id="nt-text" name="text" required></textarea></label>
      ${isPaid()&&phones.length?`<label class="full" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="nt-sms" name="sms" style="width:auto;flex:none"> پیامک به ${fmtN(phones.length)} ${isMall()?'واحد':'ساکن'} هم برود</label>`:''}
      <button class="btn full">انتشار</button></form></details>`:'')+
      `<section class="card"><h3>اطلاعیه‌ها</h3>${notices.length?`<ul class="list">${notices.map(n=>`<li><div class="grow"><div class="t">${esc(n.title)}</div><div class="m" style="white-space:pre-line">${esc(n.text)}</div><div class="m">${jd(n.date)}${n.sms?' · با پیامک':''}</div></div>${['owner','gm'].includes(me.role)?delBtn('notices',n.id):''}</li>`).join('')}</ul>`:empty('اطلاعیه‌ای منتشر نشده است.')}</section>
      ${isPaid()?'':'<p class="small muted" style="margin:0">با پلن Pro اطلاعیه‌ها با پیامک هم به ساکنین می‌رسند.</p>'}`;
  }
  return head+(canEdit?`<details class="add"><summary>ثبت درخواست یا خرابی</summary><form class="f" data-form="ticket">
    <label class="full">موضوع<input id="tk-title" name="title" required placeholder="مثلاً چکه لوله پارکینگ"></label>
    <label>واحد<select id="tk-unit" name="unit">${opts(unitOpts,'')}</select></label>
    <label>مسئول<select id="tk-to" name="to">${opts([['','—'],...staff.map(p=>[p.id,p.name])],'')}</select></label>
    <label class="full">توضیح<input id="tk-note" name="note"></label>
    <button class="btn full">ثبت</button></form></details>`:'')+
  `<section class="card"><div class="row"><h3>${tab==='open'?'درخواست‌های باز':'انجام‌شده'}</h3><span class="small muted">${fmtN(list.length)} مورد</span></div>
    ${list.length?`<ul class="list">${list.slice(0,80).map(t=>{const u=unitById(t.unit);return `<li class="${t.status==='جدید'&&t.date<addDays(TODAY,-3)?'late':''}"><div class="grow"><div class="t">${esc(t.title)}</div>
      <div class="m">${u?esc(uName(u)):'مشاعات'} · ${rel(t.date)}${t.to?' · '+esc(pname(t.to)):''}${+t.cost?' · هزینه '+fmtN(t.cost):''}</div>${t.note?`<div class="m">${esc(t.note)}</div>`:''}</div>
      ${canEdit?`<div style="display:grid;gap:4px;justify-items:end"><select class="inline" data-set="tickets/${t.id}" data-field="status" aria-label="وضعیت">${opts(TICKET_ST,t.status)}</select>${['owner','gm'].includes(me.role)?delBtn('tickets',t.id):''}</div>`:`<span class="pill p-mute">${esc(t.status)}</span>`}</li>`}).join('')}</ul>`:empty(tab==='open'?'درخواست بازی نیست.':'هنوز چیزی انجام نشده است.')}</section>`;
}
async function issueDues(k){
  const have=new Set(monthDues(k).map(d=>d.unit)), now=Date.now();
  const todo=state.units.filter(u=>!have.has(u.id)&&unitCharge(u)>0);
  if(!todo.length){toast(state.units.length?'مبلغ شارژ صفر است؛ روش محاسبه را تنظیم کن':'اول واحدها را ثبت کن');return}
  await write(async()=>{for(const u of todo)await C('dues').add({unit:u.id,unitNo:String(u.no||''),month:k,amount:unitCharge(u),paid:false,paidAmt:0,by:me.id,createdAt:now})},'شارژ '+monthLabel(k)+' برای '+fmtN(todo.length)+' واحد صادر شد');
}
async function duesSms(){
  const cfg=chargeCfg(), to=bldDebts().map(d=>({...payer(d.u),amount:d.amount,no:d.u.no})).filter(p=>normPh(p.phone));
  let sent=0;
  for(const p of to){
    const text=`${p.name} عزیز، بدهی شارژ ${uName({no:p.no})} ${ws.name}: ${fmtN(p.amount)} تومان. لطفاً تا ${fmtN(cfg.dueDay||10)}ام ماه پرداخت کنید.`;
    try{await smarto.sms.send({ws:ws.id,to:[{phone:normPh(p.phone),name:p.name}],text,kind:'service',segment:'بدهی شارژ'});sent++}catch(e){toast(e.code==='quota'?'سهمیه پیامک این ماه تمام شده':'پیامک فرستاده نشد');break}
  }
  if(sent)toast('یادآوری برای '+fmtN(sent)+' واحد فرستاده شد');
}

// ---------- debtors: one list of who owes the business, from every place money is left unpaid ----------
const nameKey=s=>String(s||'').trim().replace(/\s+/g,' ')||'بدون نام';
function debtors(){
  const o={}, add=(name,phone,it)=>{if(!(it.amount>0))return;const k=nameKey(name);const d=o[k]||(o[k]={name:k,phone:'',amount:0,since:it.date||TODAY,items:[]});
    d.amount+=it.amount;if(phone&&!d.phone)d.phone=phone;if(it.date&&it.date<d.since)d.since=it.date;d.items.push(it)};
  const clientPhone=id=>(state.clients.find(c=>c.id===id)||{}).phone||'';
  // Credit book (nasieh and manual debts): one balance per person.
  ledgerBalances().forEach(c=>{if(c.bal>0){const first=state.ledger.filter(l=>nameKey(l.name)===nameKey(c.name)&&+l.amount>0).map(l=>l.date).sort()[0];
    add(c.name,c.phone,{src:'ledger',id:c.name,label:'دفتر نسیه',amount:c.bal,date:first||c.last})}});
  state.appointments.filter(a=>a.status==='انجام‌شده'&&!a.paid&&+a.price>0).forEach(a=>add(a.clientName,a.phone||clientPhone(a.clientId),{src:'appt',id:a.id,label:(a.serviceName||'نوبت')+' · '+jd(a.date),amount:+a.price,date:a.date}));
  state.plans.filter(p=>planDue(p)>0).forEach(p=>add(p.clientName,p.phone,{src:'plan',id:p.id,label:'طرح درمان',amount:planDue(p),date:p.date}));
  state.jobs.filter(j=>j.status==='تحویل‌شده'&&!j.paid).forEach(j=>add(j.customer,j.phone,{src:'job',id:j.id,label:'تعمیر '+(j.device||'')+' · '+fmtN(j.code),amount:jAmt(j)-(+j.deposit||0),date:j.deliveredOn||j.date}));
  state.forders.filter(x=>fValid(x)&&!x.paid&&(x.pay==='نسیه'||x.date<TODAY)).forEach(x=>add(x.customer||'سفارش‌های بی‌نام تسویه‌نشده',x.phone,{src:'forder',id:x.id,label:itemsTxt(x)+' · '+jd(x.date)+(x.customer?'':' · '+(x.table||x.kind||'')),amount:itemsTotal(x),date:x.date}));
  state.sorders.filter(x=>x.status==='در انتظار پرداخت').forEach(x=>add(x.customer,x.phone,{src:'sorder',id:x.id,label:'سفارش '+jd(x.date),amount:itemsTotal(x)+(+x.fee||0),date:x.date}));
  state.dues.filter(d=>dueLeft(d)>0).forEach(d=>{const u=unitById(d.unit)||{no:d.unitNo};const p=payer(u);add(p.name,p.phone,{src:'due',id:d.id,label:'شارژ '+monthLabel(d.month)+' · '+uName(u),amount:dueLeft(d),date:d.createdAt?iso(d.createdAt):TODAY})});
  state.checks.filter(c=>c.kind==='دریافتنی'&&!c.paid).forEach(c=>add(c.party,'',{src:'check',id:c.id,label:'چک · سررسید '+jd(c.due),amount:+c.amount||0,date:c.due}));
  return Object.values(o).sort((a,b)=>b.amount-a.amount);
}
async function ensureMember(c){const ex=state.members.find(m=>c.phone?normPh(m.phone)===c.phone:nameKey(m.name)===nameKey(c.name));if(ex)return ex;
  const data={name:c.name||'',phone:c.phone||'',birthday:'',note:'',redeemed:0,wallet:0,joinedAt:TODAY,createdAt:Date.now()};const r=await C('members').add(data);return {id:r.id,...data}}
async function settleItem(it){
  const now=Date.now();
  if(it.src==='ledger'){const c=ledgerBalances().find(x=>x.name===it.id);if(c&&c.bal>0)await C('ledger').add({name:c.name,phone:c.phone||'',amount:-c.bal,date:TODAY,note:'تسویه',by:me.id,createdAt:now});return}
  if(it.src==='plan'){const p=state.plans.find(x=>x.id===it.id);if(p)await D('plans/'+p.id).update({payments:[...(p.payments||[]),{date:TODAY,amount:planDue(p),by:me.id}],updatedAt:now});return}
  if(it.src==='due'){await D('dues/'+it.id).update({paid:true,paidOn:TODAY,updatedAt:now});return}
  const col={appt:'appointments',job:'jobs',forder:'forders',sorder:'sorders',check:'checks'}[it.src];
  const data=it.src==='sorder'?{status:'پرداخت‌شده'}:it.src==='forder'?{paid:true,pay:'نقد'}:{paid:true};
  await D(col+'/'+it.id).update({...data,updatedAt:now});
}
function debtsBody(){
  const q=(ui.q||'').trim(), all=debtors();
  const list=q?all.filter(d=>d.name.includes(q)||String(d.phone).includes(q)):all;
  const total=all.reduce((a,d)=>a+d.amount,0), old=all.filter(d=>d.since<addDays(TODAY,-30));
  return `<div class="kpis"><div class="kpi wide"><span class="lab">طلب از مشتری‌ها</span><span class="val">${fmtT(total)} <span class="small muted" style="font-weight:400">تومان</span></span><span class="hint">${fmtN(all.length)} بدهکار</span></div>
    ${old.length?`<div class="kpi alert"><span class="lab">بیش از ۳۰ روز</span><span class="val">${fmtT(old.reduce((a,d)=>a+d.amount,0))}</span><span class="hint">${fmtN(old.length)} نفر</span></div>`:''}</div>
  <details class="add"><summary>ثبت بدهی یا دریافت دستی</summary><form class="f" data-form="ledger">
    <label>نام مشتری<input id="db-name" name="name" required list="debtNames"><datalist id="debtNames">${all.map(d=>`<option value="${esc(d.name)}">`).join('')}</datalist></label>
    <label>موبایل<input id="db-phone" name="phone" inputmode="tel"></label>
    <label>نوع<select id="db-type" name="type">${opts([['debt','بدهی جدید'],['pay','دریافت پول']],'debt')}</select></label>
    <label>مبلغ<input id="db-amt" name="amount" type="number" min="0" step="1000" required></label>
    <label class="full">توضیح<input id="db-note" name="note" placeholder="مثلاً باقی پول خرید"></label>
    <button class="btn full">ثبت</button></form></details>
  ${all.length>6?searchBox('جستجوی نام یا موبایل'):''}
  ${list.length?list.map(d=>{const k='debt/'+d.name;return `<details class="card"${ui.openDebt===d.name?' open':''} data-debtbox="${esc(d.name)}"><summary class="row" style="cursor:pointer"><div><div class="t">${esc(d.name)}</div><div class="m">${d.phone?esc(d.phone)+' · ':''}از ${rel(d.since)} · ${fmtN(d.items.length)} مورد</div></div><span class="num t" style="color:${d.since<addDays(TODAY,-30)?'var(--bad)':'inherit'}">${fmtN(d.amount)}</span></summary>
    <ul class="list">${d.items.map((it,i)=>`<li><span class="grow small">${esc(it.label)}</span><span class="num small">${fmtN(it.amount)}</span><button class="lnk" data-settle1="${esc(d.name)}|${i}">تسویه</button></li>`).join('')}</ul>
    <div class="row" style="justify-content:flex-start;gap:8px">${d.phone?`<a class="chip" href="tel:${esc(d.phone)}">تماس</a>`:''}<button class="btn" style="padding:6px 14px" data-settleall="${esc(d.name)}">${armed===k?'مطمئنی؟ همه تسویه شود':'تسویه همه ('+fmtN(d.amount)+')'}</button></div></details>`}).join('')
    :empty(all.length?'کسی با این نام پیدا نشد.':'هیچ‌کس به کسب‌وکار بدهکار نیست.')}`;
}
const scrDebts=()=>`<div class="row"><h2>بدهکاران</h2><button class="lnk" data-go="money" data-mtab="costs">مالی</button></div>`+debtsBody();

// ---------- customer club: basic for every plan, tiers, wallet, report and SMS on Pro/VIP ----------
const normPh=s=>{let x=toEn(s).replace(/[^\d]/g,'');if(x.startsWith('98')&&x.length===12)x='0'+x.slice(2);if(x.length===10&&x.startsWith('9'))x='0'+x;return /^09\d{9}$/.test(x)?x:''};
const clubCfg=()=>({stampGoal:10,reward:'یک خرید رایگان',inactive:45,silver:5000000,gold:20000000,silverOff:5,goldOff:10,...(ws.club||{})});
// Every customer the business has seen, keyed by mobile number (or by name when there is none),
// with each visit's date and amount, merged with the club's own record (birthday, note, stamps, wallet).
function clubCustomers(){
  const o={}, byName={};
  state.ledger.forEach(l=>{const p=normPh(l.phone);if(p&&l.name)byName[nameKey(l.name)]=p});
  state.clients.forEach(c=>{const p=normPh(c.phone);if(p)byName[nameKey(c.name)]=p});
  const get=(name,phone)=>{const p=normPh(phone)||byName[nameKey(name)]||'';const k=p||('n:'+nameKey(name));if(!p&&!String(name||'').trim())return null;
    const c=o[k]||(o[k]={key:k,name:String(name||'').trim(),phone:p,visits:[],total:0,last:'',first:''});if(!c.name&&name)c.name=String(name).trim();return c};
  const visit=(name,phone,date,amount)=>{const c=get(name,phone);if(!c)return;c.visits.push({date,amount});c.total+=amount;if(!c.last||date>c.last)c.last=date;if(!c.first||date<c.first)c.first=date};
  const cById=Object.fromEntries(state.clients.map(c=>[c.id,c]));
  state.clients.forEach(c=>get(c.name,c.phone));
  state.appointments.filter(a=>a.status==='انجام‌شده').forEach(a=>{const c=cById[a.clientId]||{};visit(c.name||a.clientName,c.phone,a.date,+a.price||0)});
  state.forders.filter(x=>fValid(x)&&(x.customer||x.phone)).forEach(x=>visit(x.customer,x.phone,x.date,itemsTotal(x)));
  state.sorders.filter(x=>!['لغو','مرجوعی'].includes(x.status)).forEach(x=>visit(x.customer,x.phone,x.date,itemsTotal(x)+(+x.fee||0)));
  state.jobs.filter(j=>j.status==='تحویل‌شده').forEach(j=>visit(j.customer,j.phone,j.deliveredOn||j.date,jAmt(j)));
  state.rsales.filter(x=>x.customer).forEach(x=>visit(x.customer,'',x.date,+x.amount||0));
  state.gsales.filter(x=>x.customer&&x.kind!=='خرید').forEach(x=>visit(x.customer,'',x.date,+x.amount||0));
  state.cdeals.forEach(x=>visit(x.buyer,x.phone,x.date,+x.price||0));
  state.deals.forEach(x=>visit(x.client,'',x.date,+x.commission||0));
  state.members.forEach(m=>{const c=get(m.name,m.phone);if(c){c.member=m;if(m.name)c.name=m.name}});
  const cfg=clubCfg(), yr=addDays(TODAY,-365);
  return Object.values(o).map(c=>{const y=c.visits.filter(v=>v.date>=yr).reduce((a,v)=>a+v.amount,0);
    c.year=y;c.tier=y>=cfg.gold?'gold':y>=cfg.silver?'silver':'bronze';
    c.stamps=Math.max(0,c.visits.length-(+(c.member&&c.member.redeemed)||0)*cfg.stampGoal);
    c.wallet=+(c.member&&c.member.wallet)||0;c.birthday=(c.member&&c.member.birthday)||'';return c});
}
const TIERS={bronze:['برنزی','p-mute'],silver:['نقره‌ای','p-info'],gold:['طلایی','p-warn']};
const tierPill=c=>`<span class="pill ${TIERS[c.tier][1]}">${TIERS[c.tier][0]}</span>`;
// Birthday "MM-DD" falls within the next n days (by the Persian calendar the business enters it in).
const bdaySoon=(b,n=7)=>{if(!/^\d{1,2}-\d{1,2}$/.test(b||''))return false;const [m,d]=b.split('-').map(Number);for(let i=0;i<=n;i++){const p=jp(addDays(TODAY,i));if(p.m===m&&p.d===d)return true}return false};
const bdayLbl=b=>{if(!/^\d{1,2}-\d{1,2}$/.test(b||''))return '';const [m,d]=b.split('-').map(Number);return fmtN(d)+' '+JMONTHS[m-1]};
let smsInfo=null;
async function loadSms(){if(!ws||!isPaid())return;try{smsInfo=await smarto.sms.status(ws.id)}catch(e){smsInfo={quota:0,used:0,live:false}}if(ui.screen==='club')render()}
function clubSegments(all){const cfg=clubCfg();return {
  all:['همه مشتری‌های دارای موبایل',all.filter(c=>c.phone)],
  inactive:['بیش از '+fmtN(cfg.inactive)+' روز نیامده‌اند',all.filter(c=>c.phone&&c.last&&c.last<addDays(TODAY,-cfg.inactive))],
  bday:['تولدشان در ۷ روز آینده است',all.filter(c=>c.phone&&bdaySoon(c.birthday))],
  gold:['مشتری‌های طلایی',all.filter(c=>c.phone&&c.tier==='gold')],
  silver:['مشتری‌های نقره‌ای و طلایی',all.filter(c=>c.phone&&c.tier!=='bronze')],
  new:['اولین خریدشان در ۳۰ روز اخیر',all.filter(c=>c.phone&&c.first&&c.first>=addDays(TODAY,-30))],
}}
function scrClub(){
  const all=clubCustomers(), cfg=clubCfg(), paid=isPaid(), canEdit=['owner','gm','manager'].includes(me.role);
  const tab=['list','sms','report','settings'].includes(ui.clubTab)?ui.clubTab:'list';
  const tabs=[['list','مشتری‌ها'],['sms','پیامک'+(paid?'':' 🔒')],['report','گزارش'+(paid?'':' 🔒')],...(canEdit?[['settings','تنظیمات']]:[])];
  const head=`<div class="row"><h2>باشگاه مشتری</h2>${planPill(ws)}</div><div class="seg" role="group">${tabs.map(([k,l])=>`<button data-clubtab="${k}" aria-pressed="${tab===k}">${l}</button>`).join('')}</div>`;
  if(tab==='sms')return head+(paid?clubSms(all):proLocked('پیامک به مشتری‌ها','تبریک تولد، دعوت دوباره غایب‌ها و پیامک گروهی به هر دسته از مشتری‌ها، با اعتبار پیامک ماهانه.',CLUB_PRO));
  if(tab==='report')return head+(paid?clubReport(all):proLocked('گزارش وفاداری','ببین چند درصد مشتری‌ها برمی‌گردند، هر مشتری چقدر می‌ارزد و بهترین مشتری‌هایت چه کسانی‌اند.',CLUB_PRO));
  if(tab==='settings')return head+clubSettings(cfg,paid);
  const q=(ui.q||'').trim();
  const inactive=all.filter(c=>c.last&&c.last<addDays(TODAY,-cfg.inactive)).sort((a,b)=>b.total-a.total);
  const bdays=all.filter(c=>bdaySoon(c.birthday));
  const rewards=all.filter(c=>c.stamps>=cfg.stampGoal);
  let list=all.filter(c=>!q||c.name.includes(q)||c.phone.includes(toEn(q)));
  list.sort((a,b)=>(b.last||'').localeCompare(a.last||'')||b.total-a.total);
  const f=ui.clubF||'همه';
  if(f==='غایب')list=inactive;else if(f==='تولد')list=bdays;else if(f==='جایزه')list=rewards;else if(f==='طلایی'&&paid)list=list.filter(c=>c.tier==='gold');
  return head+`
  <div class="kpis"><div class="kpi"><span class="lab">مشتری‌ها</span><span class="val">${fmtN(all.length)}</span><span class="hint">${fmtN(all.filter(c=>c.phone).length)} با موبایل</span></div>
    <button class="kpi ${inactive.length?'alert':''}" data-clubf="غایب" style="text-align:start;cursor:pointer"><span class="lab">مدتی نیامده‌اند</span><span class="val">${fmtN(inactive.length)}</span><span class="hint">بیش از ${fmtN(cfg.inactive)} روز</span></button>
    ${bdays.length?`<button class="kpi" data-clubf="تولد" style="text-align:start;cursor:pointer"><span class="lab">تولد این هفته</span><span class="val">${fmtN(bdays.length)}</span><span class="hint">تبریک بگو</span></button>`:''}
    ${rewards.length?`<button class="kpi" data-clubf="جایزه" style="text-align:start;cursor:pointer"><span class="lab">جایزه گرفته‌اند</span><span class="val">${fmtN(rewards.length)}</span><span class="hint">${esc(cfg.reward)}</span></button>`:''}</div>
  <details class="add"><summary>عضو جدید</summary><form class="f" data-form="member">
    <label>نام<input id="mb-name" name="name" required></label>
    <label>موبایل<input id="mb-phone" name="phone" inputmode="tel" required></label>
    <label>تولد (ماه)<select id="mb-bm" name="bm"><option value="">—</option>${JMONTHS.map((m,i)=>`<option value="${i+1}">${m}</option>`).join('')}</select></label>
    <label>تولد (روز)<input id="mb-bd" name="bd" type="number" min="1" max="31"></label>
    <label class="full">یادداشت<input id="mb-note" name="note" placeholder="مثلاً قهوه بدون شکر"></label>
    <button class="btn full">ثبت در باشگاه</button></form></details>
  <div class="chips">${['همه','غایب','تولد','جایزه',...(paid?['طلایی']:[])].map(k=>`<button class="chip" data-clubf="${k}" aria-pressed="${f===k}">${k==='غایب'?'غایب‌ها':k==='جایزه'?'آماده جایزه':k}</button>`).join('')}</div>
  ${searchBox('جستجوی نام یا موبایل')}
  <section class="card"><div class="row"><h3>${f==='همه'?'مشتری‌ها':f}</h3><span class="small muted">${fmtN(list.length)} نفر</span></div>
    ${list.length?`<ul class="list">${list.slice(0,80).map(c=>clubRow(c,cfg,paid)).join('')}</ul>`:empty(all.length?'کسی با این شرایط نیست.':'هنوز مشتری‌ای ثبت نشده. با گرفتن شماره موبایل در سفارش و نوبت، باشگاه خودش پر می‌شود.')}</section>
  <p class="small muted" style="margin:0">مشتری‌ها از روی نام و موبایل در سفارش‌ها، نوبت‌ها، فاکتورها و نسیه خودشان اضافه می‌شوند.</p>`;
}
function clubRow(c,cfg,paid){
  const open=ui.openMember===c.key, m=c.member;
  return `<li style="display:block"><details${open?' open':''} data-memberbox="${esc(c.key)}"><summary style="cursor:pointer;list-style:none;display:flex;gap:10px;justify-content:space-between;align-items:flex-start">
    <div class="grow"><div class="t">${esc(c.name||c.phone)} ${paid?tierPill(c):''}${bdaySoon(c.birthday)?' 🎂':''}</div>
    <div class="m">${c.phone?esc(c.phone)+' · ':''}${fmtN(c.visits.length)} مراجعه${c.last?' · آخرین '+rel(c.last):''}${paid&&c.wallet?' · کیف پول '+fmtN(c.wallet):''}</div></div>
    <div style="display:grid;justify-items:end;gap:2px"><span class="num small">${fmtT(c.total)}</span><span class="small muted">${'●'.repeat(Math.min(c.stamps,cfg.stampGoal))}${'○'.repeat(Math.max(0,cfg.stampGoal-c.stamps))}</span></div></summary>
    <div style="display:grid;gap:8px;margin-top:8px;padding:10px;background:var(--surface-2);border-radius:10px">
      <div class="small">کارت امتیاز: ${fmtN(Math.min(c.stamps,cfg.stampGoal))} از ${fmtN(cfg.stampGoal)}${c.stamps>=cfg.stampGoal?` · <b>${esc(cfg.reward)}</b> <button class="chip" data-redeem="${esc(c.key)}">جایزه داده شد</button>`:''}</div>
      ${c.birthday?`<div class="small">تولد: ${bdayLbl(c.birthday)}</div>`:''}
      ${m&&m.note?`<div class="small">یادداشت: ${esc(m.note)}</div>`:''}
      ${paid?`<div class="small">${tierPill(c)} خرید ۱۲ ماه ${fmtT(c.year)} تومان${c.tier==='gold'?' · تخفیف '+fmtN(cfg.goldOff)+'٪':c.tier==='silver'?' · تخفیف '+fmtN(cfg.silverOff)+'٪':''}</div>
        <div class="row" style="justify-content:flex-start;gap:6px"><span class="small">کیف پول: <b class="num">${fmtN(c.wallet)}</b></span><input class="inline" id="wl-${esc(c.key)}" type="number" min="0" step="10000" placeholder="مبلغ" style="width:100px"><button class="chip" data-wallet="${esc(c.key)}|1">شارژ / کارت هدیه</button>${c.wallet?`<button class="chip" data-wallet="${esc(c.key)}|-1">برداشت</button>`:''}</div>`:''}
      ${!m?`<button class="lnk" data-joinmember="${esc(c.key)}" style="justify-self:start">افزودن تولد و یادداشت</button>`:`<div class="row" style="justify-content:flex-start;gap:6px"><select class="inline" data-mbday="${m.id}|m"><option value="">ماه تولد</option>${JMONTHS.map((x,i)=>`<option value="${i+1}"${String(c.birthday).split('-')[0]==String(i+1)?' selected':''}>${x}</option>`).join('')}</select><input class="inline" type="number" min="1" max="31" style="width:60px" placeholder="روز" value="${esc(String(c.birthday).split('-')[1]||'')}" data-mbday="${m.id}|d"><input class="inline" style="flex:1" placeholder="یادداشت" value="${esc(m.note||'')}" data-set="members/${m.id}" data-field="note"></div>`}
      ${m&&paid?`<label class="small" style="display:flex;gap:6px;align-items:center"><input type="checkbox" style="width:auto;flex:none" data-nopromo="${m.id}"${m.noPromo?' checked':''}> پیامک تبلیغاتی برایش نرود (لغو عضویت)</label>`:''}
      ${c.phone?`<a class="chip" href="tel:${esc(c.phone)}" style="justify-self:start">تماس</a>`:''}
    </div></details></li>`;
}
const CLUB_PRO=[
  ['سطح‌بندی و تخفیف','مشتری‌ها بر اساس خرید ۱۲ ماه برنزی، نقره‌ای یا طلایی می‌شوند و هر سطح تخفیف خودش را دارد.'],
  ['پیامک به مشتری‌ها','تبریک تولد، دعوت دوباره غایب‌ها، تشکر از مشتری تازه و پیامک گروهی به هر دسته؛ با اعتبار ماهانه.'],
  ['کیف پول و کارت هدیه','اعتبار شارژ کن یا کارت هدیه بده و در خرید بعدی از آن کم کن.'],
  ['گزارش وفاداری','درصد مشتری‌هایی که برمی‌گردند، ارزش هر مشتری و بهترین مشتری‌ها.'],
];
const SMS_TPL={bday:'{نام} عزیز، تولدت مبارک! به مناسبت تولدت این هفته مهمان ما باش. ',inactive:'{نام} عزیز، دلمان برایت تنگ شده! این هفته با ۱۰٪ تخفیف منتظرت هستیم. ',new:'{نام} عزیز، ممنون که مشتری ما شدی. منتظر دیدار دوباره‌ات هستیم. ',gold:'{نام} عزیز، تو جزو بهترین مشتری‌های ما هستی. ',silver:'{نام} عزیز، ',all:'{نام} عزیز، '};
function clubSms(all){
  if(!smsInfo){loadSms();return empty('در حال بارگذاری…')}
  const segs=clubSegments(all), seg=segs[ui.smsSeg]?ui.smsSeg:'bday', [label,to]=segs[seg];
  const left=Math.max(0,smsInfo.quota-smsInfo.used);
  const log=[...state.smslog].sort((a,b)=>(b.createdAt||0)-(a.createdAt||0)).slice(0,20);
  const text=ui.smsText!==undefined&&ui.smsSegFor===seg?ui.smsText:(SMS_TPL[seg]||'')+ws.name;
  return `<div class="kpis"><div class="kpi"><span class="lab">اعتبار این ماه</span><span class="val">${fmtN(left)}</span><span class="hint">از ${fmtN(smsInfo.quota)} پیامک</span></div></div>
  ${smsInfo.live?'':'<div class="note">حالت آزمایشی: کلید ارسال کاوه‌نگار هنوز تنظیم نشده، پس پیامک‌ها فقط ثبت می‌شوند و به مشتری نمی‌رسند.</div>'}
  <section class="card"><h3>به چه کسانی؟</h3><div class="chips" style="flex-wrap:wrap">${Object.entries(segs).map(([k,[l,x]])=>`<button class="chip" data-smsseg="${k}" aria-pressed="${seg===k}">${l} (${fmtN(x.length)})</button>`).join('')}</div>
    ${to.length?`<p class="small muted" style="margin:0">${to.slice(0,12).map(c=>esc(c.name||c.phone)).join('، ')}${to.length>12?' و '+fmtN(to.length-12)+' نفر دیگر':''}</p>`:'<p class="small muted" style="margin:0">کسی در این دسته موبایل ثبت‌شده ندارد.</p>'}
    <label class="small muted">متن پیام (به جای {نام} اسم هر مشتری می‌نشیند)<textarea id="sms-text" rows="4" style="width:100%">${esc(text)}</textarea></label>
    <label class="small" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="sms-promo" style="width:auto"${seg==='inactive'||seg==='all'?' checked':''}> پیام تبلیغاتی است («لغو۱۱» اضافه می‌شود)</label>
    <button class="btn" data-smssend="${seg}" ${!to.length||to.length>left?'disabled':''}>${armed==='sms/'+seg?'مطمئنی؟ ارسال به '+fmtN(to.length)+' نفر':'ارسال به '+fmtN(to.length)+' نفر'}</button>
    ${to.length>left?'<p class="small" style="color:var(--bad);margin:0">اعتبار پیامک این ماه کافی نیست.</p>':''}</section>
  <section class="card"><h3>پیامک‌های فرستاده‌شده</h3>${log.length?`<ul class="list">${log.map(l=>`<li><div class="grow"><div class="small">${esc(String(l.text||'').slice(0,90))}</div><div class="m">${jd(l.date)} · ${fmtN(l.count)} نفر${l.segment?' · '+esc(l.segment):''}</div></div><span class="pill ${l.status==='فرستاده شد'?'p-ok':l.status==='خطا'?'p-bad':'p-mute'}">${esc(l.status)}</span></li>`).join('')}</ul>`:empty('هنوز پیامکی فرستاده نشده.')}</section>`;
}
function clubReport(all){
  const withV=all.filter(c=>c.visits.length), rep=withV.filter(c=>c.visits.length>=2);
  const ms=monthStart(TODAY), newM=withV.filter(c=>c.first>=ms), back=withV.filter(c=>c.first<ms&&c.last>=ms);
  const avg=withV.length?withV.reduce((a,c)=>a+c.total,0)/withV.length:0;
  const tiers=['gold','silver','bronze'].map(t=>[t,withV.filter(c=>c.tier===t)]);
  const top=[...withV].sort((a,b)=>b.year-a.year).slice(0,10);
  return `<div class="kpis">
    <div class="kpi"><span class="lab">برمی‌گردند</span><span class="val">${withV.length?fmtN(Math.round(rep.length/withV.length*100))+'٪':'—'}</span><span class="hint">${fmtN(rep.length)} نفر بیش از یک بار آمده‌اند</span></div>
    <div class="kpi"><span class="lab">ارزش هر مشتری</span><span class="val">${fmtT(avg)}</span><span class="hint">میانگین کل خرید</span></div>
    <div class="kpi"><span class="lab">مشتری تازه این ماه</span><span class="val">${fmtN(newM.length)}</span><span class="hint">${fmtN(back.length)} مشتری قدیمی برگشت</span></div></div>
  <section class="card"><h3>سطح‌ها</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>سطح</th><th>نفر</th><th>خرید ۱۲ ماه</th></tr></thead><tbody>${tiers.map(([t,l])=>`<tr><td>${TIERS[t][0]}</td><td class="num">${fmtN(l.length)}</td><td class="num">${fmtT(l.reduce((a,c)=>a+c.year,0))}</td></tr>`).join('')}</tbody></table></div></section>
  <section class="card"><h3>بهترین مشتری‌ها</h3>${top.length?`<ul class="list">${top.map(c=>`<li><span class="grow">${esc(c.name||c.phone)} ${tierPill(c)}</span><span class="small muted">${fmtN(c.visits.length)} مراجعه</span><span class="num">${fmtT(c.year)}</span></li>`).join('')}</ul>`:empty('هنوز خریدی با نام یا موبایل مشتری ثبت نشده.')}</section>`;
}
function clubSettings(cfg,paid){
  const f=(k,l,step)=>`<label>${l}<input class="inline" type="number" min="0" step="${step}" value="${cfg[k]}" data-clubcfg="${k}"></label>`;
  return `<section class="card"><h3>کارت امتیاز</h3><div class="f">${f('stampGoal','چند مراجعه تا جایزه',1)}<label>جایزه<input class="inline" value="${esc(cfg.reward)}" data-clubcfg="reward"></label>${f('inactive','غایب حساب شود بعد از (روز)',1)}</div></section>
  <section class="card"><div class="row"><h3>سطح‌ها و تخفیف</h3>${paid?'':'<span class="pill p-info">Pro</span>'}</div>${paid?`<div class="f">${f('silver','نقره‌ای از خرید ۱۲ ماه (تومان)',1000000)}${f('silverOff','تخفیف نقره‌ای ٪',1)}${f('gold','طلایی از خرید ۱۲ ماه (تومان)',1000000)}${f('goldOff','تخفیف طلایی ٪',1)}</div>`:'<p class="small muted" style="margin:0">سطح‌بندی خودکار مشتری‌ها با تخفیف هر سطح در پلن Pro و VIP است.</p>'}</section>`;
}

// ---------- needs form for businesses not in the samples ----------
let amOwner=false, needReqs=[], needResult=null, needJob='';
const NQ={
  income:['فروش کالا در مغازه','فروش آنلاین (اینستاگرام، سایت)','خدمت با نوبت یا رزرو','خدمت بدون نوبت (مراجعه حضوری)','پروژه یا قرارداد','تعمیر یا خدمات فنی','غذا و نوشیدنی','شهریه یا اشتراک ماهانه','اجاره دادن وسیله یا مکان'],
  roles:['مدیر یا سرپرست','پذیرش یا منشی','صندوقدار','فروشنده','کارشناس یا متخصص فنی','انباردار','راننده یا پیک','حسابدار','ادمین شبکه‌های اجتماعی','همکار بیرونی یا پاره‌وقت'],
  channels:['حضوری','تلفن','اینستاگرام','سایت','واتساپ یا تلگرام','اپ‌های واسط (اسنپ‌فود، دیوار، دیجی‌کالا...)'],
  daily:['فروش یا درآمد امروز','تعداد مشتری امروز','نوبت‌ها و رزروهای امروز','سفارش‌ها یا کارهای در جریان','موجودی انبار و کالای رو به اتمام','طلب از مشتری‌ها (نسیه، قسط)','چک‌ها و بدهی‌ها','هزینه‌ها','سود','عملکرد هر کارمند','کارهای عقب‌افتاده تیم','شهریه یا اشتراک‌های سررسیدشده'],
  now:['دفتر کاغذی','اکسل','نرم‌افزار حسابداری','واتساپ و یادداشت گوشی','فقط در ذهنم'],
};
const NEED_SECTIONS={
  'فروش یا درآمد امروز':'نمودار فروش روزانه، ماهانه و سالانه','تعداد مشتری امروز':'شمارش مشتری‌ها و مشتری‌های تکراری','نوبت‌ها و رزروهای امروز':'تقویم نوبت‌ها برای هر کارمند',
  'سفارش‌ها یا کارهای در جریان':'صف سفارش‌ها یا کارها با وضعیت مرحله‌به‌مرحله','موجودی انبار و کالای رو به اتمام':'انبار با هشدار موجودی کم','طلب از مشتری‌ها (نسیه، قسط)':'دفتر نسیه و طلب با تسویه یک‌دکمه‌ای',
  'چک‌ها و بدهی‌ها':'چک‌ها و بدهی‌ها با هشدار سررسید','هزینه‌ها':'هزینه‌های روزانه و ماهانه','سود':'سود ناخالص (فروش منهای خرید و هزینه)','عملکرد هر کارمند':'درآمد و کارهای هر کارمند',
  'کارهای عقب‌افتاده تیم':'کارها و درخواست‌های تیم با یادآوری','شهریه یا اشتراک‌های سررسیدشده':'فهرست اعضا و شهریه‌های سررسیدشده'};
function needSuggest(r){
  const has=k=>(r.income||[]).includes(k), t=(r.job||'')+' '+(r.pain||'');
  if(/طلا|جواهر|سکه/.test(t))return 'gold';
  if(/مدیریت ساختمان|مدیر ساختمان|مجتمع|برج|شارژ ساختمان|پاساژ|مرکز خرید/.test(t))return /تجاری|اداری|پاساژ|مرکز خرید|مال/.test(t)?'complex':'building';
  if(/املاک|بنگاه|مسکن|مشاور املاک/.test(t))return 'realestate';
  if(/نمایشگاه ماشین|نمایشگاه خودرو|اتوگالری|خرید و فروش خودرو|ماشین/.test(t))return 'cars';
  if(has('غذا و نوشیدنی')||/کافه|رستوران|فست|قنادی|آبمیوه|کترینگ/.test(t))return /رستوران|فست|کترینگ/.test(t)?'restaurant':'cafe';
  if(has('تعمیر یا خدمات فنی')||has('پروژه یا قرارداد')||/تعمیر|خدمات|نصب|سرویس/.test(t))return 'repair';
  if(has('خدمت با نوبت یا رزرو')||has('شهریه یا اشتراک ماهانه'))return /دندان/.test(t)?'dental':/پزشک|کلینیک|مطب|فیزیو|روانشناس|دامپزشک/.test(t)?'clinic':'salon';
  if(has('فروش آنلاین (اینستاگرام، سایت)')&&!has('فروش کالا در مغازه'))return 'shop';
  if(has('فروش کالا در مغازه'))return (+r.branches||1)>1?'store':'retail';
  return 'retail';
}
const chkGroup=(name,arr,prefix)=>`<div class="full" style="display:flex;flex-wrap:wrap;gap:6px">${arr.map((x,i)=>`<label style="display:flex;align-items:center;gap:6px;padding:6px 10px;border:1px solid var(--line);border-radius:99px;background:var(--bg);color:var(--fg);font-size:.85rem;cursor:pointer"><input type="checkbox" id="${prefix}${i}" name="${name}" value="${esc(x)}" style="width:auto;margin:0">${esc(x)}</label>`).join('')}</div>`;
const qHead=(n,q,hint)=>`<div class="full" style="margin-top:6px"><div class="t">${fmtN(n)}. ${q}</div>${hint?`<div class="small muted">${hint}</div>`:''}</div>`;
function scrNeed(){
  return `
  <div class="row"><h2>کسب‌وکارت در نمونه‌ها نیست؟</h2><button class="lnk" data-landing="1">انصراف</button></div>
  <p class="muted" style="margin:0">به این سؤال‌ها جواب بده تا بفهمیم پنل تو باید چه بخش‌هایی داشته باشد. حدود سه دقیقه طول می‌کشد.</p>
  <form class="f card" data-form="need" style="padding:14px">
    ${qHead(1,'کسب‌وکارت چیست؟')}
    <label class="full">نوع شغل<input id="nd-job" name="job" required placeholder="مثلاً آموزشگاه موسیقی، باشگاه، کارخانه لبنیات" value="${esc(needJob)}"></label>
    <label>نام کسب‌وکار<input id="nd-name" name="name"></label>
    <label>نام و نام خانوادگی تو<input id="nd-owner" name="owner" required></label>
    <label>شهر<input id="nd-city" name="city"></label>
    ${qHead(2,'اندازه کسب‌وکار')}
    <label>تعداد شعبه<select id="nd-br" name="branches">${opts(['1','2','3','4','5 و بیشتر'],'1')}</select></label>
    <label>تعداد کارکنان<select id="nd-staff" name="staff">${opts(['فقط خودم','۲ تا ۵ نفر','۶ تا ۱۵ نفر','بیشتر از ۱۵ نفر'],'۲ تا ۵ نفر')}</select></label>
    ${qHead(3,'درآمدت از کجا می‌آید؟','هر چند مورد که درست است را انتخاب کن.')}
    ${chkGroup('income',NQ.income,'nd-in')}
    ${qHead(4,'چه نقش‌هایی در تیمت هست؟','هر نقش در پنل بخش‌های مخصوص خودش را می‌بیند.')}
    ${chkGroup('roles',NQ.roles,'nd-ro')}
    ${qHead(5,'مشتری‌ها از چه راهی با تو در ارتباطند؟')}
    ${chkGroup('channels',NQ.channels,'nd-ch')}
    ${qHead(6,'هر روز صبح دوست داری چه عددهایی را ببینی؟','این‌ها صفحه اصلی داشبورد تو می‌شوند.')}
    ${chkGroup('daily',NQ.daily,'nd-da')}
    ${qHead(7,'الان کارها و حساب‌ها را کجا ثبت می‌کنی؟')}
    ${chkGroup('now',NQ.now,'nd-no')}
    ${qHead(8,'بزرگ‌ترین دردسر روزانه‌ات چیست؟','مثلاً «یادم می‌رود به کی چقدر بدهکارم» یا «نمی‌دانم کدام کلاس پر است».')}
    <label class="full"><textarea id="nd-pain" name="pain" placeholder="هر چه به ذهنت می‌رسد بنویس"></textarea></label>
    ${qHead(9,'چه کارهای تکراری باید یادت بماند؟','روزانه، هفتگی یا ماهانه؛ مثلاً تمدید قرارداد، سفارش جنس، تماس با مشتری.')}
    <label class="full"><textarea id="nd-rep" name="repeat"></textarea></label>
    <label class="full">${qHead(10,'چه کسی نباید چه چیزی را ببیند؟','مثلاً «کارمندها درآمد کل را نبینند».').replace('class="full" ','')}<input id="nd-priv" name="privacy"></label>
    ${qHead(11,'به چه چیزهای دیگری نیاز داری؟')}
    ${chkGroup('extra',['پیامک یادآوری به مشتری','فاکتور یا رسید برای مشتری','قسط و پرداخت مرحله‌ای','حقوق و درصد کارمندان','گزارش برای حسابدار','مدیریت چند شعبه'],'nd-ex')}
    <label class="full">شماره تماس (اختیاری، برای پیگیری)<input id="nd-phone" name="phone" inputmode="tel"></label>
    <button class="btn full">ثبت و دیدن پیشنهاد پنل</button>
  </form>`;
}
const REQ_PILL={'در انتظار بررسی':'p-warn','در حال برنامه‌ریزی':'p-info','تأیید شد':'p-ok','رد شد':'p-bad'};
const COVER={'فروش یا درآمد امروز':'all','تعداد مشتری امروز':['salon','clinic','dental','shop','cafe','restaurant','repair','realestate'],'نوبت‌ها و رزروهای امروز':['salon','clinic'],'سفارش‌ها یا کارهای در جریان':['shop','cafe','restaurant','repair','store','realestate'],'موجودی انبار و کالای رو به اتمام':['shop','retail','cafe','restaurant','repair','gold'],'طلب از مشتری‌ها (نسیه، قسط)':['retail','salon','clinic','repair','gold'],'چک‌ها و بدهی‌ها':['retail','gold'],'هزینه‌ها':'all','سود':['retail','repair','gold'],'عملکرد هر کارمند':['salon','clinic','dental','repair','realestate'],'کارهای عقب‌افتاده تیم':'all','شهریه یا اشتراک‌های سررسیدشده':[]};
const covered=(d,base)=>COVER[d]==='all'||(COVER[d]||[]).includes(base);
function draftPlan(r){
  const base=needSuggest(r), roles={...baseRoles(base),owner:'مالک'}, isAppt=!!APPT_ROLES[base];
  const has=x=>(r.roles||[]).includes(x);
  if(isAppt){if(has('پذیرش یا منشی'))roles.front='پذیرش';if(has('کارشناس یا متخصص فنی'))roles.staff='کارشناس'}
  const gaps=[...(r.daily||[]).filter(d=>!covered(d,base)),...(r.extra||[]).filter(x=>['پیامک یادآوری به مشتری','فاکتور یا رسید برای مشتری','قسط و پرداخت مرحله‌ای'].includes(x))];
  return {label:r.job||'',base,roleLabels:roles,labels:isAppt?{client:'مشتری',clients:'مشتریان'}:{},itemsLabel:TEMPLATES[base].itemsLabel,items:'',gaps,note:''};
}
function scrNeedDone(){
  const r=needResult||{};
  return `
  <section class="card" style="background:var(--accent-soft);border-color:var(--accent)">
    <h2>ممنون! درخواستت برای «${esc(r.job||'کسب‌وکار تو')}» ثبت شد</h2>
    <p class="muted" style="margin:0">جواب‌هایت را بررسی می‌کنیم و برای کسب‌وکارت برنامه می‌ریزیم که داشبورد چه بخش‌ها و نقش‌هایی داشته باشد. بعد از تأیید، پنلت خودکار در «کسب‌وکارهای من» ظاهر می‌شود.</p>
  </section>
  <section class="card"><h3>مراحل بعدی</h3><ul class="list">
    <li><span class="pill p-ok">۱</span><span class="grow">ثبت درخواست</span><span class="small muted">انجام شد</span></li>
    <li><span class="pill p-mute">۲</span><span class="grow">بررسی نیازها و برنامه‌ریزی داشبورد</span></li>
    <li><span class="pill p-mute">۳</span><span class="grow">تأیید و ساخت پنل اختصاصی</span></li></ul>
    <p class="small muted" style="margin:0">وضعیت درخواست را هر وقت در صفحه اول، بخش «درخواست‌های من» می‌بینی.</p></section>
  <button class="lnk" data-landing="1">بازگشت به صفحه اول</button>`;
}
function myRequests(){
  const list=needReqs.filter(r=>myUid&&r.uid===myUid).sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));
  if(!list.length)return '';
  return `<h3>درخواست‌های من</h3>${list.map(r=>`<section class="card"><div class="row"><span class="t">${esc(r.job)}${r.name?' · '+esc(r.name):''}</span><span class="pill ${REQ_PILL[r.status]||'p-mute'}">${esc(r.status||'در انتظار بررسی')}</span></div>
    <div class="m">${r.kind==='upgrade'?(r.status==='تأیید شد'?'پلن '+(PLANS[r.plan]||'')+' روی پنل فعال شد.':r.status==='رد شد'?'فعلاً امکان ارتقا نیست.':'درخواست ارتقا رسید و به‌زودی فعال می‌شود.'):r.status==='تأیید شد'?'پنلت ساخته شد و در «کسب‌وکارهای من» است.':r.status==='رد شد'?'فعلاً امکان ساخت این پنل نیست.':r.status==='در حال برنامه‌ریزی'?'در حال طراحی بخش‌های داشبورد تو هستیم.':'درخواستت رسید و به‌زودی بررسی می‌شود.'}</div>
    ${r.plan&&r.plan.note&&(r.status==='تأیید شد'||r.status==='رد شد')?`<div class="m">پیام: ${esc(r.plan.note)}</div>`:''}</section>`).join('')}`;
}
function readPlan(id){
  const f=document.querySelector(`form[data-form=plan][data-req="${id}"]`);const r=needReqs.find(x=>x.id===id);if(!f||!r)return r&&r.plan||null;
  const fd=new FormData(f), g=k=>String(fd.get(k)||'').trim();
  const base=g('base')||r.plan?.base||r.suggest, roleLabels={};
  Object.keys(baseRoles(base)).forEach(k=>{const v=g('role_'+k);if(v)roleLabels[k]=v});
  const labels={};['client','clients','staff'].forEach(k=>{const v=g('lbl_'+k);if(v)labels[k]=v});
  if(APPT_ROLES[base]&&roleLabels.staff)labels.staff=roleLabels.staff;
  return {label:g('label')||r.job,base,roleLabels,labels,itemsLabel:g('itemsLabel'),items:g('items'),gaps:r.plan?.gaps||[],note:g('note')};
}
async function approveRequest(id){
  const r=needReqs.find(x=>x.id===id);if(!r||!db)return;
  const pl=readPlan(id)||draftPlan(r);
  if(armed!=='approve/'+id){armed='approve/'+id;render();return}
  armed=null;
  await write(async()=>{
    if(APPT_ROLES[pl.base]&&pl.labels.staff)pl.roleLabels.staff=pl.labels.staff;
    const jref=await db.collection('jobtypes').add({label:pl.label,base:pl.base,desc:'ساخته‌شده از نیازسنجی «'+(r.job||'')+'»',roleLabels:pl.roleLabels,labels:pl.labels,itemsLabel:pl.itemsLabel,defaults:pl.items,fromRequest:id,createdAt:Date.now()});
    jobTypes=[...jobTypes.filter(j=>j.id!==jref.id),{id:jref.id,label:pl.label,base:pl.base,roleLabels:pl.roleLabels,labels:pl.labels,itemsLabel:pl.itemsLabel,defaults:pl.items}];
    const w=await createWorkspace({tpl:'jt:'+jref.id,name:r.name||r.job,owner:r.owner||'مالک',ownerUid:r.uid||'',ownerPhone:r.userPhone||'',items:pl.items,teamSize:{'فقط خودم':'1','۲ تا ۵ نفر':'2-5','۶ تا ۱۵ نفر':'6-20','بیشتر از ۱۵ نفر':'20+'}[r.staff]||'',note:pl.gaps.length?'در دست ساخت: '+pl.gaps.join('، '):''});
    await db.doc('requests/'+id).update({status:'تأیید شد',plan:pl,jobType:jref.id,wsId:w.id,approvedAt:Date.now()});
  },'شغل جدید و پنل «'+(r.name||r.job)+'» ساخته شد');
}
function planForm(r){
  const pl=r.plan||draftPlan(r), base=pl.base||r.suggest, isAppt=!!APPT_ROLES[base], done=r.status==='تأیید شد';
  const roles=baseRoles(base), dis=done?' disabled':'';
  return `<form class="f" data-form="plan" data-req="${r.id}" style="border-top:1px solid var(--line);padding-top:10px;margin-top:6px">
    <div class="full t">برنامه داشبورد</div>
    <label class="full">نام شغل جدید<input id="pl-label-${r.id}" name="label" value="${esc(pl.label||r.job)}"${dis}></label>
    <label class="full">بر پایه الگوی<select name="base" data-planbase="${r.id}"${dis}>${opts(Object.entries(TEMPLATES).map(([k,x])=>[k,x.label]),base)}</select></label>
    <div class="full small muted">نام نقش‌ها در این شغل</div>
    ${Object.entries(roles).map(([k,l])=>`<label>${esc(l)}<input id="pl-r-${k}-${r.id}" name="role_${k}" value="${esc((pl.roleLabels||{})[k]||l)}"${dis}></label>`).join('')}
    ${isAppt?`<label>به مشتری می‌گویند<input id="pl-c-${r.id}" name="lbl_client" value="${esc(pl.labels?.client||'مشتری')}" placeholder="مثلاً شاگرد"${dis}></label><label>جمع آن<input id="pl-cs-${r.id}" name="lbl_clients" value="${esc(pl.labels?.clients||'مشتریان')}" placeholder="مثلاً شاگردان"${dis}></label>`:''}
    <label class="full">نام فهرست ${esc(TEMPLATES[base].itemsLabel)}<input id="pl-il-${r.id}" name="itemsLabel" value="${esc(pl.itemsLabel||TEMPLATES[base].itemsLabel)}" placeholder="مثلاً کلاس‌ها"${dis}></label>
    <label class="full">موارد اولیه (هر خط: نام - قیمت)<textarea id="pl-it-${r.id}" name="items" placeholder="مثلاً کلاس پیانو - 1200000"${dis}>${esc(pl.items||'')}</textarea></label>
    ${(pl.gaps||[]).length?`<div class="full" style="background:var(--warn-soft);border-radius:10px;padding:8px 10px"><div class="small t" style="color:var(--warn)">در الگوی پایه نیست و باید ساخته شود</div><div class="small">${pl.gaps.map(esc).join('، ')}</div></div>`:''}
    <label class="full">پیام به متقاضی<input id="pl-n-${r.id}" name="note" value="${esc(pl.note||'')}" placeholder="مثلاً بخش شهریه تا دو هفته دیگر اضافه می‌شود"${dis}></label>
    ${done?`<div class="full small muted">تأیید شد و پنل ساخته شد.</div>`:`<div class="full row" style="justify-content:flex-start;gap:8px">
      <button type="button" class="btn" data-approve="${r.id}">${armed==='approve/'+r.id?'مطمئنی؟ ساخته شود':'تأیید و ساخت شغل جدید'}</button>
      <button type="button" class="chip" data-planstatus="${r.id}|در حال برنامه‌ریزی">ذخیره برنامه</button>
      <button type="button" class="lnk del" data-planstatus="${r.id}|رد شد">رد</button></div>`}
  </form>`;
}
function needInbox(){
  const reqs=needReqs.filter(r=>r.kind!=='upgrade');
  if(!amOwner||!reqs.length)return '';
  const list=[...reqs].sort((a,b)=>((a.status==='تأیید شد'||a.status==='رد شد')-(b.status==='تأیید شد'||b.status==='رد شد'))||(b.createdAt||0)-(a.createdAt||0));
  const pending=list.filter(r=>!['تأیید شد','رد شد'].includes(r.status)).length;
  const row=(k,v)=>v&&(!Array.isArray(v)||v.length)?`<div class="m"><b>${k}:</b> ${esc(Array.isArray(v)?v.join('، '):v)}</div>`:'';
  return `<div class="row"><h3>درخواست شغل‌های جدید</h3>${pending?`<span class="pill p-warn">${fmtN(pending)} منتظر تو</span>`:''}</div>
  ${list.map(r=>`<details class="card"${ui.openReq===r.id?' open':''} data-reqbox="${r.id}"><summary class="row" style="cursor:pointer"><span class="t">${esc(r.job)}${r.name?' · '+esc(r.name):''}</span><span class="pill ${REQ_PILL[r.status]||'p-warn'}">${esc(r.status||'در انتظار بررسی')}</span></summary>
    <div class="small muted">${r.owner?esc(r.owner)+' · ':''}${r.createdAt?jd(iso(r.createdAt)):''}</div>
    ${row('شهر',r.city)}${row('شعبه',r.branches)}${row('کارکنان',r.staff)}${row('درآمد',r.income)}${row('نقش‌ها',r.roles)}${row('ارتباط با مشتری',r.channels)}${row('عددهای روزانه',r.daily)}${row('ثبت فعلی',r.now)}${row('دردسر اصلی',r.pain)}${row('کارهای تکراری',r.repeat)}${row('محدودیت دسترسی',r.privacy)}${row('نیازهای دیگر',r.extra)}${row('تماس',r.phone)}
    ${r.status==='رد شد'?'':planForm(r)}
    <div class="row" style="justify-content:flex-end"><button class="lnk del ${armed==='req/'+r.id?'armed':''}" data-delreq="${r.id}">${armed==='req/'+r.id?'حذف شود؟':'حذف درخواست'}</button></div></details>`).join('')}`;
}

// ---------- platform: landing, create, settings ----------
const TEMPLATES={
  store:{label:'فروشگاه',desc:'فروش حضوری و آنلاین، شعبه‌ها، سفارش کالا، برنامه محتوا',defaults:'محصول نمونه ۱ - 1500000\nمحصول نمونه ۲ - 900000',staffRole:'team',staffLabel:'فروشنده',items:'products',itemsLabel:'محصولات'},
  shop:{label:'فروشگاه آنلاین',desc:'سفارش‌های اینستاگرام و سایت، بسته‌بندی و ارسال، کد رهگیری، موجودی انبار، مشتریان',defaults:'تیشرت نخی - 450000\nهودی - 1200000\nکلاه - 250000',staffRole:'support',staffLabel:'پشتیبان',items:'products',itemsLabel:'محصولات'},
  cafe:{label:'کافه',desc:'ثبت سفارش با لمس منو، صف بار، تسویه میزها، منو و موجودی مواد اولیه، ساعت‌های شلوغ',defaults:'اسپرسو - 95000\nلاته - 145000\nکیک شکلاتی - 160000',staffRole:'waiter',staffLabel:'گارسون و باریستا',items:'menu',itemsLabel:'منو'},
  restaurant:{label:'رستوران و فست‌فود',desc:'سفارش سالن، بیرون‌بر و دلیوری، صف آشپزخانه، منو، انبار مواد اولیه، فروش روزانه',defaults:'چلوکباب کوبیده - 420000\nجوجه کباب - 390000\nنوشابه - 35000',staffRole:'waiter',staffLabel:'گارسون',items:'menu',itemsLabel:'منو'},
  repair:{label:'تعمیرگاه و خدمات فنی',desc:'قبض پذیرش دستگاه یا خودرو، وضعیت تعمیر، تعمیرکار مسئول، موعد تحویل، طلب‌ها و انبار قطعات',defaults:'برد تغذیه - 650000\nکمپرسور - 4800000',staffRole:'tech',staffLabel:'تعمیرکار',items:'parts',itemsLabel:'قطعات',deviceLabel:'دستگاه یا خودرو',devicePh:'مثلاً یخچال ساید سامسونگ'},
  retail:{label:'مغازه و سوپرمارکت',desc:'ثبت سریع فروش نقد و کارت، دفتر نسیه، چک‌ها و بدهی به پخش‌کننده‌ها، کالای رو به اتمام',defaults:'شیر یک لیتری - 48000\nنان تست - 65000\nپنیر ۴۰۰ گرمی - 120000',staffRole:'seller',staffLabel:'فروشنده',items:'products',itemsLabel:'کالاها'},
  gold:{label:'طلافروشی و جواهری',desc:'فاکتور طلا با وزن، عیار، اجرت و نرخ روز، خرید طلای کهنه، ویترین به گرم، نسیه و چک',defaults:'انگشتر زنانه - 3.2\nگردنبند - 5.8\nدستبند - 9.4',staffRole:'seller',staffLabel:'فروشنده',items:'products',itemsLabel:'اجناس ویترین',itemsHint:'نام - وزن به گرم',noItemSettings:true},
  cars:{label:'نمایشگاه ماشین',desc:'ماشین‌های موجود و امانی، روزهای خوابیده، هزینه و سود هر ماشین، سهم شریک‌ها، مشتری‌ها و ماشین مناسبشان، فروش با چک و قسط و کارهای انتقال سند',defaults:'',staffRole:'seller',staffLabel:'فروشنده',items:'cars',itemsLabel:'ماشین‌ها',noItems:true,noItemSettings:true},
  realestate:{label:'املاک و مشاور املاک',desc:'فایل‌های فروش و اجاره، مشتریان و فایل‌های مناسب هرکدام، بازدیدها، قراردادها و کمیسیون هر مشاور',defaults:'',staffRole:'agent',staffLabel:'مشاور',items:'listings',itemsLabel:'فایل‌ها',noItems:true,noItemSettings:true},
  building:{label:'مدیریت مجتمع مسکونی',desc:'واحدها با مالک و ساکن، شارژ ماهانه با متراژ و نفرات، وصول و بدهکاران، هزینه‌ها و صندوق ساختمان، درخواست تعمیر و اطلاعیه ساکنین',defaults:'',staffRole:'staff',staffLabel:'سرایدار و نگهبان',items:'units',itemsLabel:'واحدها',noItems:true,noItemSettings:true},
  complex:{label:'مدیریت مجتمع تجاری و اداری',desc:'مغازه‌ها و دفترها با مالک و بهره‌بردار، شارژ ماهانه به متراژ، وصول و بدهکاران، هزینه‌های مشاع و صندوق، درخواست‌ها و اطلاعیه‌ها',defaults:'',staffRole:'staff',staffLabel:'نگهبان و خدمات',items:'units',itemsLabel:'واحدها',noItems:true,noItemSettings:true},
  salon:{label:'سالن زیبایی و آرایشگاه',desc:'نوبت‌دهی، مشتریان، سهم آرایشگرها، یادآوری مشتری‌های برنگشته',defaults:'کوتاهی مو - 450000\nرنگ مو - 2500000\nبراشینگ - 400000\nمانیکور - 500000',staffRole:'staff',staffLabel:'آرایشگر',items:'services',itemsLabel:'خدمات'},
  dental:{label:'کلینیک دندانپزشکی',desc:'نوبت بیماران، طرح درمان با شماره دندان، پیش‌پرداخت و قسط، مانده هر بیمار، سهم هر دندانپزشک',defaults:'معاینه و مشاوره - 500000\nجرم‌گیری - 1200000\nترمیم کامپوزیت - 2800000\nعصب‌کشی - 4500000\nروکش زیرکونیا - 9000000\nایمپلنت - 35000000',staffRole:'staff',staffLabel:'دندانپزشک',items:'services',itemsLabel:'خدمات'},
  clinic:{label:'کلینیک و مطب',desc:'نوبت بیماران، پرونده و یادداشت ویزیت، پیگیری ویزیت بعدی، سهم پزشکان',defaults:'ویزیت - 600000\nلیزر - 2500000\nپاکسازی پوست - 1500000',staffRole:'staff',staffLabel:'پزشک',items:'services',itemsLabel:'خدمات'},
};
const SOON=['آموزشگاه','باشگاه ورزشی','آژانس و خدمات'];
// Our own products, each with an intro page at its own address.
// Canonical address first; the others (and any letter case or trailing slash) open the same page.
const PAGE_VIEW={'/gymet':'gymet',[TOURN_PATH]:'tourn',[TOURN_PATH+'/app']:'tournapp','/tournament':'tourn','/turnamento':'tourn','/تورنمنتو':'tourn','/sahelcup':'tourn','/sahelcup/app':'tournapp','/sahel-cup':'tourn','/sahel':'tourn','/sportcup':'tourn','/sport-cup':'tourn','/ساحل‌کاپ':'tourn','/ساحلکاپ':'tourn','/ساحل-کاپ':'tourn'};
const pagePath=()=>{let p=location.pathname;try{p=decodeURIComponent(p)}catch(e){}return p.toLowerCase().replace(/\/+$/,'')||'/'};
const pageView=()=>PAGE_VIEW[pagePath()];
let myUid=null, uiView=pageView()||'landing', createType='salon', createTeam='2-5', jobTypes=[];
const TEAM_SIZES=[['1','فقط خودم'],['2-5','۲ تا ۵ نفر'],['6-20','۶ تا ۲۰ نفر'],['20+','بیشتر از ۲۰ نفر']];
const teamLbl=k=>(TEAM_SIZES.find(x=>x[0]===k)||[])[1]||'';
const tplOf=k=>{if(TEMPLATES[k])return {...TEMPLATES[k],base:k};const j=jobTypes.find(x=>'jt:'+x.id===k);if(!j)return {...TEMPLATES.salon,base:'salon'};const b=TEMPLATES[j.base]||TEMPLATES.salon;
  return {...b,base:j.base,label:j.label,desc:j.desc||b.desc,itemsLabel:j.itemsLabel||b.itemsLabel,staffLabel:(j.roleLabels||{})[b.staffRole]||b.staffLabel,defaults:j.defaults||'',jt:j}};
const allTemplates=()=>[...Object.keys(TEMPLATES),...jobTypes.map(j=>'jt:'+j.id)];
const toEn=s=>String(s||'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
function parseItems(txt){return String(txt||'').split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.split(/\s+[-–]\s+|،|,/);const name=(m[0]||'').trim();const price=parseInt(toEn(m[1]||'').replace(/[^\d]/g,''),10)||0;return {name,price}}).filter(x=>x.name)}
const TYPE_ICON={store:'order',shop:'sorders',cafe:'kitchen',restaurant:'menu',repair:'jobs',retail:'rsell',salon:'appts',clinic:'clients',gold:'gstock',realestate:'listings',dental:'plans',building:'bdash',complex:'units'};
const TYPE_HUE={store:'#0d7a5f',shop:'#1d5fa8',cafe:'#8a5a2b',restaurant:'#c2410c',repair:'#475569',retail:'#15803d',salon:'#be185d',clinic:'#0e7490',gold:'#b7791f',realestate:'#6d28d9',dental:'#0891b2',building:'#4d7c0f',complex:'#9f1239'};
const typeIcon=t=>`<span class="ti" style="--h:${TYPE_HUE[t]||'#0d7a5f'}">${ICON[TYPE_ICON[t]]||ICON.home}</span>`;
const FEATURES=[
  ['clients','هر نفر، صفحه خودش','مالک عدد سود را می‌بیند، منشی نوبت‌ها را، فروشنده فقط فاکتور را. هر کس با شماره موبایلش وارد می‌شود.'],
  ['income','گزارش لحظه‌ای','فروش امروز، این ماه و امسال با نمودار؛ بدون اکسل و بدون حساب‌وکتاب آخر شب.'],
  ['tasks','کار و یادآوری تیم','کار بفرست، موعد بگذار، کارهای تکراری خودشان تکرار می‌شوند و عقب‌افتاده‌ها قرمز می‌شوند.'],
  ['nasieh','نسیه، چک و قسط','طلب هر مشتری، چک‌های سررسید هفته و قسط بیماران؛ همه با هشدار به‌موقع.'],
  ['stock','انبار و موجودی','کالای رو به اتمام خودش را نشان می‌دهد و در بیشتر صنف‌ها با هر فروش موجودی کم می‌شود.'],
  ['money','هزینه و حقوق','هزینه‌های روزانه، حقوق و درصد هر همکار و سود واقعی آخر ماه.'],
];
function heroMock(){
  const bars=[38,52,44,70,58,86,64];
  return `<div class="mock" aria-hidden="true"><div class="mock-in">
    <div class="mock-top"><b>کافه نارنج</b><span>امروز</span></div>
    <div class="mock-kpi"><span>فروش امروز</span><b>۱۸٫۴ میلیون</b><i>۱۲٪ بیشتر از دیروز</i></div>
    <div class="mock-row"><div class="mock-mini"><span>سفارش باز</span><b>۷</b></div><div class="mock-mini"><span>کارهای تیم</span><b>۳</b></div></div>
    <div class="mock-bars">${bars.map((h,i)=>`<i style="height:${h}%;animation-delay:${i*70}ms"${i===6?' class="now"':''}></i>`).join('')}</div>
    <div class="mock-list"><div><span class="dot"></span>لاته ×۲ · میز ۴</div><div><span class="dot ok"></span>تسویه شد · ۴۸۰٬۰۰۰</div></div>
  </div></div>`;
}
function scrLanding(){
  const mine=workspaces.filter(w=>w._access==='owner'||w._access==='member');
  const demos=workspaces.filter(w=>w.example&&!w.unlisted);
  const others=amOwner?workspaces.filter(w=>w._access==='admin'):[];
  const types=Object.keys(TEMPLATES);
  const demoOf=t=>demos.find(w=>w.type===t);
  return `
  <section class="hero">
    <div class="hero-text">
      <span class="eyebrow">پنل هوشمند کسب‌وکار</span>
      <h1>کسب‌وکارت را <em>از روی گوشی</em> اداره کن</h1>
      <p>فروش، نوبت‌ها، مشتری‌ها، تیم و حساب‌وکتاب در یک پنل. برای نوع کسب‌وکارت آماده است و هر عضو تیم فقط بخش خودش را می‌بیند.</p>
      <div class="hero-cta"><button class="btn big" data-create="1">یک ماه رایگان امتحان کن</button><a class="btn ghost big" href="#samples">دیدن نمونه‌ها</a></div>
      <div class="hero-stats"><span><b>${fmtN(types.length)}</b> نوع کسب‌وکار</span><span><b>۲</b> دقیقه تا شروع</span><span><b>بدون</b> نصب برنامه</span></div>
    </div>
    ${heroMock()}
  </section>
  ${myUid?`<section class="lsec"><div class="row"><h2>کسب‌وکارهای من</h2><button class="chip" data-create="1">+ پنل جدید${canAddPanel()?'':' <span class="pill p-info">Pro</span>'}</button></div>
    ${mine.length?`<div class="tiles">${mine.map(w=>wsTile(w,false)).join('')}</div>`:empty('هنوز پنلی نساخته‌ای. با «یک ماه رایگان امتحان کن» اولین پنل را بساز.')}</section>`
    :`<button class="card login-card" data-login="1"><span class="t">قبلاً پنل ساخته‌ای یا عضو تیمی هستی؟</span><span class="btn ghost">ورود با موبایل</span></button>`}
  ${amOwner?`<button class="card" data-admin="1" style="text-align:start;cursor:pointer;border-color:var(--accent)"><div class="row"><span class="t">پنل مدیریت سامانه</span><span class="small muted">کاربران، پنل‌ها، پلن‌ها${needReqs.some(r=>!['تأیید شد','رد شد'].includes(r.status))?' · <span class="pill p-warn">درخواست منتظر</span>':''}</span></div></button>`:''}
  ${others.length?`<details class="card"><summary class="row" style="cursor:pointer"><span class="t">همه کسب‌وکارهای سامانه</span><span class="small muted">${fmtN(others.length)}</span></summary><div class="tiles">${others.map(w=>wsTile(w,false)).join('')}</div></details>`:''}
  <section class="lsec" id="samples"><div class="sec-head"><span class="eyebrow">نمونه‌های زنده</span><h2>پنل کسب‌وکار خودت را امتحان کن</h2></div>
    <div class="try-hint"><span class="try-i"><svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></span>
      <div><b>روی هر کسب‌وکار پایین بزن و پنلش را از چشم هر نفر ببین</b><p>مالک، مدیر، منشی، فروشنده، گارسون یا صندوق‌دار: هر نقش اپلیکیشن و صفحهٔ خودش را دارد. بالای پنل نقش را عوض کن و ببین هر کس چه می‌بیند. بدون ثبت‌نام.</p>
      <div class="try-roles"><span>مالک</span><span>مدیر</span><span>منشی</span><span>فروشنده</span><span>گارسون</span><span>صندوق‌دار</span></div></div></div>
    <div class="tiles">${gymetTile()}${tournTile()}${types.map(t=>{const d=demoOf(t);return d?wsTile(d,true):''}).join('')}${factoryTile()}</div></section>
  <section class="lsec"><div class="sec-head"><span class="eyebrow">چرا مدیرت</span><h2>همه چیز سر جای خودش</h2></div>
    <div class="feats">${FEATURES.map(([ic,t,d])=>`<div class="feat"><span class="fi">${ICON[ic]}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>
  <section class="lsec" id="plans"><div class="sec-head"><span class="eyebrow">پلن‌ها</span><h2>ماه اول رایگان؛ با Pro تخصصی‌تر مدیریت کن</h2><p class="muted">همه پلن‌ها ماهانه‌اند و ماه اول هر پنل رایگان است تا با ابزارها آشنا شوی. پلن پایه برای اداره روزمره کافی است و Pro و VIP ابزارهای تخصصی هر صنف را اضافه می‌کنند.</p></div>
    <div class="feats plans">${PLAN_CARDS.map(c=>`<div class="feat${c.hot?' hot':''}"><div class="row" style="justify-content:flex-start;gap:8px"><h3 style="margin:0">${c.name}</h3>${c.badge?`<span class="pill ${c.hot?'p-info':'p-mute'}">${c.badge}</span>`:''}</div><p>${c.desc}</p>
      <ul class="plan-list">${c.items.map(i=>`<li>${i}</li>`).join('')}</ul>${c.cta}</div>`).join('')}</div></section>
  <section class="lsec"><div class="sec-head"><span class="eyebrow">شروع</span><h2>سه قدم تا پنل خودت</h2></div>
    <ol class="steps"><li><b>ثبت‌نام کن</b><span>با شماره موبایل، رمز و کد دعوت.</span></li><li><b>نوع کسب‌وکارت را بزن</b><span>نقش‌ها، بخش‌ها و چند مورد پیش‌فرض آماده می‌شود.</span></li><li><b>تیمت را اضافه کن</b><span>هر نفر با کد دعوتی که برایش می‌فرستی وارد می‌شود و کار خودش را می‌بیند.</span></li></ol></section>
  <section class="cta-band"><h2>آماده‌ای؟</h2><p>پنل کسب‌وکارت دو دقیقه بیشتر وقت نمی‌گیرد.</p><button class="btn big light" data-create="1">یک ماه رایگان امتحان کن</button>
    <button class="lnk light" data-need="1">کسب‌وکارم در فهرست نیست</button></section>
  ${myRequests()}
  ${upgradeInbox()}
  ${needInbox()}`;
}
// ---------- Gymet: our gym and coaching app, introduced on the landing page and at /gymet ----------
const GYMET_URL='https://gymet.modiret.ir';
const GYM_ICON={
  student:'<svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="3.5"/><path d="M5 21v-1a7 7 0 0 1 14 0v1"/></svg>',
  coach:'<svg viewBox="0 0 24 24"><path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/></svg>',
  gym:'<svg viewBox="0 0 24 24"><path d="M3 21V9l9-5 9 5v12"/><path d="M9 21v-6h6v6"/></svg>',
};
const GYMET_AUD=[
  {k:'student',label:'برای شاگرد',title:'برنامه‌ات همیشه توی جیبته',short:['برنامهٔ تمرینی هفتگی و دوره‌ای','تیک زدن حرکت‌ها و تایمر','برنامهٔ غذایی و نمودار پیشرفت','پرداخت شهریه'],
    items:['برنامهٔ تمرینی هفتگی و دوره‌ای از مربی خودت','تیک زدن حرکت‌ها و تایمر استراحت بین ست‌ها','برنامهٔ غذایی روزانه','نمودار پیشرفت وزن و رکوردها','پرداخت شهریه'],
    shots:[['student-ticks','تیک زدن حرکت‌های تمرین امروز'],['student-food','برنامهٔ غذایی شاگرد'],['student-progress','نمودار پیشرفت وزن']]},
  {k:'coach',label:'برای مربی',title:'شاگردهایت را حرفه‌ای‌تر مربیگری کن',short:['ساخت برنامه برای شاگردها','پکیج‌های تمرینی','تحلیل عملکرد شاگردها','پروفایل با مدارک'],
    items:['ساخت برنامهٔ تمرین و غذا برای هر شاگرد','پکیج‌های آماده برای فروش','تحلیل عملکرد و پایبندی شاگردها','پروفایل عمومی با مدارک و سوابق'],
    shots:[['coach-analysis','آنالیز عملکرد شاگرد برای مربی']]},
  {k:'gym',label:'برای باشگاه',title:'پذیرش و حساب‌وکتاب باشگاه، مرتب',short:['پنل مدیر و پذیرش','ثبت حضور','لیست بدهکارها','صفحهٔ عمومی باشگاه'],
    items:['پنل مدیر و پنل پذیرش','ثبت حضور ورزشکارها','لیست بدهکارها و شهریه‌های عقب‌افتاده','صفحهٔ عمومی باشگاه برای معرفی و ثبت‌نام'],
    shots:[['gym-manager-overview','خلاصهٔ پنل مدیر باشگاه']]},
];
const gymetTile=()=>`<button class="tile g-tile" data-gymet="1"><span class="ti g-ti">${GYM_ICON.coach}</span><span class="tile-b"><span class="row" style="justify-content:flex-start;gap:6px"><span class="t">جیمت · باشگاه و مربیگری</span><span class="pill g-pill">اپ جدید</span></span><span class="m">اپ جدید ما برای باشگاه‌ها و مربی‌ها: برنامهٔ تمرین و غذای شاگرد، تیک حرکت‌ها، نمودار پیشرفت، ثبت حضور و شهریه</span></span></button>`;
const gymShot=(n,alt)=>`<div class="g-ph"><img src="/img/gymet/${n}.webp" alt="${alt}" loading="lazy" width="390" height="844"></div>`;
const gymGo=(label,cls='')=>`<a class="btn big g-btn ${cls}" href="${GYMET_URL}" target="_blank" rel="noopener">${label}</a>`;
function scrGymet(){
  return `<div class="row"><span class="small muted">مدیرت › جیمت</span><button class="lnk" data-landing="1">بازگشت به صفحهٔ اول</button></div>
  <section class="g-hero">
    <div class="g-hero-t"><span class="eyebrow">مدیریت باشگاه و مربیگری</span>
      <h1>تمرین، تغذیه و باشگاه؛ <em>همه در جیمت</em></h1>
      <p>شاگرد برنامه‌اش را روز به روز تیک می‌زند، مربی پیشرفت هر شاگرد را می‌بیند و مدیر باشگاه حضور و شهریه‌ها را یک‌جا دارد.</p>
      <div class="g-cta">${gymGo('شروع با جیمت')}<a class="btn big g-ghost" href="#g-aud">امکانات</a></div></div>
    ${gymShot('student-home','صفحهٔ امروز شاگرد در جیمت')}
  </section>
  <div id="g-aud" class="lsec">${GYMET_AUD.map((a,i)=>`<section class="g-aud${i%2?' flip':''}">
    <div><span class="eyebrow">${a.label}</span><h3>${a.title}</h3><ul class="g-list">${a.items.map(t=>`<li>${t}</li>`).join('')}</ul></div>
    <div class="g-shots">${a.shots.map(([n,alt])=>gymShot(n,alt)).join('')}</div></section>`).join('')}</div>
  <section class="lsec"><div class="sec-head"><span class="eyebrow g-eb">شروع</span><h2>سه قدم تا اولین تمرین</h2></div>
    <ol class="steps g-steps"><li><b>وارد جیمت شو</b><span>از مرورگر گوشی یا کامپیوتر؛ بدون نصب.</span></li><li><b>نقشت را انتخاب کن</b><span>شاگرد، مربی یا مدیر باشگاه.</span></li><li><b>شروع کن</b><span>برنامه بساز یا برنامه‌ات را از مربی بگیر.</span></li></ol></section>
  <section class="cta-band g-band-cta"><h2>آماده‌ای؟</h2><p>جیمت روی گوشی و کامپیوتر باز می‌شود.</p>${gymGo('شروع با جیمت')}</section>`;
}
function goPage(view){if(ws)closeWs();uiView=view;const p=Object.keys(PAGE_VIEW).find(k=>PAGE_VIEW[k]===view);if(location.pathname!==p)history.pushState(null,'',p);render();window.scrollTo({top:0})}
const goGymet=()=>goPage('gymet');
window.addEventListener('popstate',()=>{if(ws)return;const v=pageView()||'landing',cur=Object.values(PAGE_VIEW).includes(uiView)?uiView:'landing';if(v===cur)return;uiView=v;render();window.scrollTo({top:0})});
const PLAN_CARDS=[
  {name:'پایه',badge:'ماه اول رایگان',desc:'همه چیزهایی که هر روز لازم داری.',items:['پنل آماده برای نوع کسب‌وکارت','فروش، سفارش، نوبت و مشتری','کارهای تیم با یادآوری','هزینه‌ها، حقوق و انبار ساده'],cta:'<button class="btn ghost" data-create="1">یک ماه رایگان امتحان کن</button>'},
  {name:'Pro',badge:'مدیریت تخصصی',hot:1,desc:'ابزارهای تخصصی صنف تو، برای وقتی که می‌خواهی سود را دقیق کنترل کنی.',items:['چند کسب‌وکار با یک حساب: مثلاً کافه و سالن، هر کدام با پنل خودش','کاست کنترل کافه و رستوران: دستور تهیه، بهای تمام‌شده و درصد فود کاست هر آیتم','هشدار وقتی هزینه مواد از سقف بالاتر برود','خرید مواد اولیه و انبار که با هر فروش خودش کم می‌شود','سالن زیبایی و کلینیک: مواد مصرفی هر خدمت که با هر نوبت انجام‌شده از انبار کم می‌شود','نمایشگاه ماشین: سود واقعی هر ماشین بعد از خواب سرمایه و سهم فروشنده','طلافروشی: سود واقعی هر فاکتور، جدا از سود نوسان نرخ طلا'],cta:'<span class="small muted">از داخل پنل با دکمه «ارتقا» فعال می‌شود.</span>'},
  {name:'VIP',badge:'همراهی ویژه',desc:'همه امکانات Pro، به‌همراه راه‌اندازی و پشتیبانی نزدیک.',items:['همه امکانات Pro','کمک در راه‌اندازی و ورود اطلاعات','پشتیبانی در اولویت'],cta:'<span class="small muted">از داخل پنل با دکمه «ارتقا» درخواست بده.</span>'},
];
const FACTORY={label:'کارخانه و تولیدی',desc:'سفارش تولید، مواد اولیه، کنترل کیفیت، شیفت‌ها، تعمیرات دستگاه‌ها و طلب از مشتری‌ها؛ برای هر کارخانه جداگانه طراحی می‌شود.'};
const factoryTile=()=>`<button class="tile" data-need="factory"><span class="ti" style="--h:#334155"><svg viewBox="0 0 24 24"><path d="M3 21V10l6 4V10l6 4V6l6 3v12z"/><path d="M7 18h2M12 18h2M17 18h2"/></svg></span><span class="tile-b"><span class="row" style="justify-content:flex-start;gap:6px"><span class="t">${FACTORY.label}</span><span class="pill p-warn">اختصاصی</span></span><span class="m">${FACTORY.desc}</span></span></button>`;
function wsTile(w,demo){
  const t=TEMPLATES[w.type]||{};
  const badge=demo?'<span class="pill p-info">نمونه</span>':w._access==='member'?'<span class="pill p-mute">عضو تیم</span>':w._access==='admin'?'<span class="pill p-mute">مدیریت</span>':'<span class="pill p-ok">پنل من</span>';
  return `<button class="tile" data-open="${w.id}">${typeIcon(w.type)}<span class="tile-b"><span class="row" style="justify-content:flex-start;gap:6px"><span class="t">${esc(demo?(t.label||w.name):w.name)}</span>${badge}</span><span class="m">${demo?esc(t.desc||''):esc(w.typeLabel||t.label||'')+(w.teamSize?' · '+esc(teamLbl(w.teamSize)):'')}</span></span></button>`;
}

function scrMultiLocked(){
  const mine=myPanels();
  const pend=id=>needReqs.find(r=>r.kind==='upgrade'&&r.wsId===id&&!['تأیید شد','رد شد'].includes(r.status));
  const act=w=>pend(w.id)?'<span class="small muted">درخواست فرستاده شد</span>'
    :planOf(w)!=='basic'?`<button class="btn" data-renew="1" data-upws="${w.id}">تمدید</button>`
    :`<button class="btn" data-upgrade="pro" data-upws="${w.id}">ارتقا به Pro</button>`;
  return `
  <div class="row"><h2>کسب‌وکار دیگر</h2><button class="lnk" data-landing="1">بازگشت</button></div>
  <section class="card" style="border-color:var(--accent)"><div class="row"><h3>چند کسب‌وکار با یک حساب</h3><span class="pill p-info">Pro و VIP</span></div>
    <p class="small muted" style="margin:0">اگر غیر از «${esc(mine[0]?.name||'')}» کسب‌وکار دیگری هم داری، مثلاً یک کافه و یک سالن، با Pro برای هر کدام پنل جدا می‌سازی و با همین حساب بینشان جابه‌جا می‌شوی.</p>
    <ul class="list">${MULTI_FEATS.map(([t,d])=>`<li><div class="grow"><div class="t">🔒 ${t}</div><div class="m">${d}</div></div></li>`).join('')}</ul></section>
  <section class="card"><h3>برای ساخت پنل تازه، یکی از پنل‌هایت را Pro کن</h3>
    <ul class="list">${mine.map(w=>`<li><div class="grow"><div class="t">${esc(w.name)}</div><div class="m">${planPill(w)}${planOf(w)!=='basic'&&(daysLeft(w)??0)<0?' · اشتراک تمام شده':''}</div></div>${act(w)}</li>`).join('')}</ul></section>`;
}
const MULTI_FEATS=[
  ['پنل جدا برای هر کسب‌وکار','هر کسب‌وکار نوع، تیم، بخش‌ها و حساب‌وکتاب خودش را دارد و داده‌ها قاطی نمی‌شوند.'],
  ['جابه‌جایی با یک دکمه','از بالای پنل بین کسب‌وکارهایت جابه‌جا شو؛ بدون خروج و ورود دوباره.'],
  ['ماه اول هر پنل تازه رایگان','هر پنل اشتراک ماهانه خودش را دارد و ماه اولش رایگان است.'],
];
function scrCreate(){
  if(!canAddPanel())return scrMultiLocked();
  const t=tplOf(createType);
  return `
  <div class="row"><h2>ساخت پنل جدید</h2><button class="lnk" data-landing="1">انصراف</button></div>
  <form class="f card" data-form="create" style="padding:14px">
    <label class="full">نام کسب‌وکار<input id="cr-name" name="name" required placeholder="مثلاً سالن زیبایی رز"></label>
    <div class="full" style="display:grid;gap:8px"><span class="small muted">نوع کسب‌وکار</span>
      ${allTemplates().map(k=>[k,tplOf(k)]).map(([k,x])=>`<label style="display:flex;gap:10px;align-items:flex-start;padding:10px;border:1px solid ${k===createType?'var(--accent)':'var(--line)'};border-radius:10px;background:${k===createType?'var(--accent-soft)':'var(--bg)'};cursor:pointer;color:var(--fg)"><input type="radio" name="type" value="${k}" data-ctype="${k}" ${k===createType?'checked':''} style="width:auto;margin-top:5px"><span><span class="t">${esc(x.label)}${x.jt?' <span class="pill p-ok">جدید</span>':''}</span><span class="m" style="display:block">${esc(x.desc)}</span></span></label>`).join('')}
    </div>
    <label class="full">نام تو (مالک)<input id="cr-owner" name="owner" required placeholder="نام و نام خانوادگی"></label>
    <label class="full">این کسب‌وکار چند نفره است؟<select id="cr-team" name="teamSize">${opts(TEAM_SIZES,createTeam)}</select></label>
    ${createTeam==='1'?'':`<label class="full">${t.staffLabel}‌ها (هر نفر در یک خط، اختیاری)<textarea id="cr-staff" name="staff" placeholder="${t.staffLabel} ۱"></textarea></label>`}
    ${t.noItems?'':`<label class="full">${t.itemsLabel} (هر کدام در یک خط: ${t.itemsHint||'نام - قیمت'})<textarea id="cr-items" name="items">${esc(t.defaults)}</textarea></label>`}
    <button class="btn full">ساخت پنل</button>
    <button type="button" class="tile full" data-need="factory" style="grid-template-columns:auto 1fr">${factoryTile().replace(/^<button[^>]*>|<\/button>$/g,'')}</button>
    <button type="button" class="lnk full" data-need="1">نوع کسب‌وکارم در این فهرست نیست</button>
    <p class="small muted full" style="margin:0">بعداً می‌توانی اعضای تیم، نقش‌ها و ${t.itemsLabel} را از «تنظیمات» تغییر دهی.</p>
  </form>`;
}
const fmtInv=c=>String(c||'').slice(0,5)+'-'+String(c||'').slice(5);
function staffInvText(){const i=ui.staffInv;return `سلام ${i.name}، به تیم «${ws.name}» در مدیرت دعوت شدی.\nکد دعوت: ${fmtInv(i.code)}\nدر ${location.origin} با شماره ${i.phone} ثبت‌نام کن و این کد را بزن. اگر از قبل حساب داری، وارد شو و کد را در «حساب من» بزن.\nاین کد تا ${jd(tsDay(i.exp))} معتبر است.`}
function teamGroup(title,list,roles,isStore,hint){
  const payTxt=p=>p.payType?esc(p.payType)+(+p.pay?' · '+(p.payType==='درصدی'?fmtN(p.pay)+'٪':fmtN(p.pay)+' تومان'):''):'';
  return `<section class="card"><div class="row"><h3>${title}</h3><span class="small muted">${fmtN(list.length)} نفر</span></div>
    ${hint?`<p class="small muted" style="margin:0">${hint}</p>`:''}
    ${list.length?`<ul class="list">${list.map(p=>`<li><div class="grow"><div class="t">${esc(p.name)}${p.id===me.id?' <span class="small muted">(تو)</span>':''}${p.title?' <span class="small muted">· '+esc(p.title)+'</span>':''}</div>
      <div class="m">${[p.phone?esc(p.phone):'',payTxt(p)].filter(Boolean).join(' · ')}${p.uid?' <span class="pill p-ok">وارد شده</span>':p.phone&&!ws.example?` <span class="pill p-mute">هنوز وارد نشده</span> <button class="chip" data-staffinv="${p.id}">کد دعوت</button>`:''}</div>
      ${ui.staffInv&&ui.staffInv.pid===p.id?`<div class="m">کد دعوت: <b class="num" dir="ltr">${esc(fmtInv(ui.staffInv.code))}</b> · تا ${jd(tsDay(ui.staffInv.exp))} معتبر است. <button class="chip" data-copyinv="1">کپی پیام دعوت</button></div>`:''}
      <div class="row" style="justify-content:flex-start;margin-top:4px;gap:8px"><select class="inline" data-set="people/${p.id}" data-field="role" aria-label="نقش">${opts(roles,p.role)}</select>
      <input class="inline" placeholder="سمت یا تخصص" value="${esc(p.title||'')}" data-set="people/${p.id}" data-field="title" aria-label="سمت">
      ${APPT_ROLES[ws.type]&&p.role==='staff'?`<label class="small muted" style="display:flex;gap:4px;align-items:center">سهم٪<input class="inline" style="width:60px" type="number" min="0" max="100" value="${+p.commission||0}" data-set="people/${p.id}" data-field="commission"></label>`:''}
      ${isStore&&p.role==='branch'?`<input class="inline" placeholder="نام شعبه" value="${esc(p.branch||'')}" data-set="people/${p.id}" data-field="branch">`:''}</div></div>
      ${p.id!==me.id?delBtn('people',p.id):''}</li>`).join('')}</ul>`:empty('هنوز کسی اضافه نشده است.')}
  </section>`;
}
// ---------- change history (owner and GM) ----------
let hist=null, histBusy=false;
const COL_FA={closings:'بستن صندوق',people:'تیم',products:'کالا',sales:'فروش',orders:'سفارش کالا',payments:'پرداخت',tasks:'کار',ideas:'ایده',content:'محتوا',costs:'هزینه',salaries:'حقوق',services:'خدمت',clients:'مشتری',appointments:'نوبت',sorders:'سفارش آنلاین',menu:'منو',forders:'سفارش',inventory:'انبار',jobs:'پذیرش تعمیر',parts:'قطعه',rsales:'فروش',ledger:'نسیه',checks:'چک',gsales:'فاکتور طلا',listings:'فایل ملک',visits:'بازدید',deals:'قرارداد',plans:'طرح درمان',cars:'ماشین',cdeals:'فروش ماشین',purchases:'خرید',members:'عضو باشگاه',units:'واحد',dues:'شارژ',tickets:'درخواست',notices:'اطلاعیه'};
const OP_FA={add:'ثبت کرد',update:'تغییر داد',set:'تغییر داد',delete:'حذف کرد',restore:'برگرداند'};
const KEY_FA={amount:'مبلغ',price:'قیمت',status:'وضعیت',paid:'پرداخت',qty:'تعداد',stock:'موجودی',name:'نام',title:'عنوان',date:'تاریخ',time:'ساعت',method:'روش پرداخت',pay:'پرداخت',discount:'تخفیف',confirmed:'تأیید',role:'نقش',note:'یادداشت',staff:'متخصص',total:'جمع',commission:'کمیسیون',profit:'سود',buyPrice:'قیمت خرید',items:'اقلام',payments:'پرداخت‌ها'};
async function loadHist(more){if(!ws||histBusy)return;histBusy=true;
  try{const o={};if(ui.histCol)o.col=ui.histCol;if(more&&hist&&hist.items.length)o.before=hist.items[hist.items.length-1].id;
    const r=await smarto.history(ws.id,o);hist={items:[...(more&&hist?hist.items:[]),...r.items],end:r.items.length<100}}
  catch(e){toast('تاریخچه خوانده نشد');hist={items:[],end:true}}
  histBusy=false;if(ui.screen==='history')render()}
const recTitle=d=>{if(!d)return '';const t=d.title||d.name||d.clientName||d.customer||d.buyer||d.person||d.make&&(d.make+' '+(d.model||''))||d.no&&('واحد '+d.no)||'';
  const amt=+d.amount||+d.price||+d.total||(Array.isArray(d.items)?d.items.reduce((a,x)=>a+(+x.price||0)*(+x.qty||1),0):0);
  return [t,amt?fmtN(amt)+' تومان':''].filter(Boolean).join(' · ')};
const shortVal=v=>v===true?'بله':v===false?'خیر':v==null||v===''?'—':typeof v==='object'?'…':typeof v==='number'?fmtN(v):String(v).slice(0,40);
function histDiff(h){if(h.op!=='update'&&h.op!=='set')return '';const b=h.before||{},a=h.after||{};
  const keys=[...new Set([...Object.keys(b),...Object.keys(a)])].filter(k=>!['updatedAt','createdAt'].includes(k)&&JSON.stringify(b[k])!==JSON.stringify(a[k]));
  return keys.slice(0,5).map(k=>`${esc(KEY_FA[k]||k)}: ${esc(shortVal(b[k]))} ← ${esc(shortVal(a[k]))}`).join(' · ')+(keys.length>5?' …':'')}
function histWho(h){const p=h.byUid&&state.people.find(x=>x.uid===h.byUid);return p?esc(p.name):h.byUid&&h.byUid===ws.ownerUid?'مالک':h.byPhone?'<span class="num">'+esc(h.byPhone)+'</span>':'سامانه'}
function scrHistory(){
  if(!hist){loadHist();return `<div class="row"><h2>تاریخچه تغییرات</h2><button class="lnk" data-histback="1">بازگشت</button></div>${empty('در حال بارگذاری…')}`}
  const cols=[...new Set(colsFor(ws.type))].filter(c=>COL_FA[c]&&c!=='smslog');
  const dels=hist.items.filter(h=>h.op==='delete'&&!h.restoredAt).length;
  return `<div class="row"><h2>تاریخچه تغییرات</h2><button class="lnk" data-histback="1">بازگشت</button></div>
  <p class="small muted" style="margin:0">هر ثبت، تغییر و حذف اینجا می‌ماند. چیزی که حذف شده با «برگرداندن» سر جایش برمی‌گردد.${dels?' '+fmtN(dels)+' مورد حذف‌شده در این فهرست هست.':''}</p>
  <div class="chips"><button class="chip" data-histcol="" aria-pressed="${!ui.histCol}">همه</button>${cols.map(c=>`<button class="chip" data-histcol="${c}" aria-pressed="${ui.histCol===c}">${COL_FA[c]}</button>`).join('')}</div>
  <section class="card">${hist.items.length?`<ul class="list">${hist.items.map(h=>{const d=h.after||h.before;return `<li><div class="grow"><div class="t">${histWho(h)} <span class="small muted">${OP_FA[h.op]||h.op}:</span> ${esc(COL_FA[h.col]||h.col)}${h.op==='delete'?' <span class="pill p-bad">حذف</span>':''}${h.restoredAt?' <span class="pill p-ok">برگشت</span>':''}</div>
      <div class="m">${esc(recTitle(d))}</div>${histDiff(h)?`<div class="m">${histDiff(h)}</div>`:''}<div class="m muted">${jd(tsDay(h.at))} · ${new Date(h.at).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})}</div></div>
      ${h.op==='delete'&&!h.restoredAt?`<button class="lnk ${armed==='rs/'+h.id?'armed':''}" data-restore="${h.id}">${armed==='rs/'+h.id?'برگردد؟':'برگرداندن'}</button>`:''}</li>`}).join('')}</ul>
    ${hist.end?'':'<button class="lnk" data-histmore="1">موارد قدیمی‌تر</button>'}`:empty('هنوز تغییری ثبت نشده است.')}</section>`;
}

function scrSettings(){
  const isStore=ws.type==='store', t=TEMPLATES[ws.type]||TEMPLATES.store;
  const roles=Object.entries(rolesOf());
  const isProd=!APPT_ROLES[ws.type];
  const icol=t.items||'services', items=state[icol]||[];
  const isSpec=p=>p.kind==='specialist'||p.role==='specialist';
  const specs=state.people.filter(isSpec), emps=state.people.filter(p=>!isSpec(p));
  return `
  <div class="row"><h2>تیم و تنظیمات</h2><button class="lnk" data-closeset="1">بازگشت</button></div>
  <section class="card"><h3>کسب‌وکار</h3>
    <label class="small muted">نام<input class="inline" style="width:100%;font-size:.95rem;padding:6px 8px" value="${esc(ws.name)}" data-wsname="1"></label>
    <div class="small muted">نوع: ${esc(ws.typeLabel||t.label)}</div>
    <label class="small muted">چند نفره<select class="inline" data-wsteam="1" style="width:100%">${opts([['','انتخاب نشده'],...TEAM_SIZES],ws.teamSize||'')}</select></label>
    <div class="row" style="justify-content:flex-start;gap:8px"><span class="small muted">پلن:</span>${amOwner?`<select class="inline" data-wsplan="1">${opts(Object.entries(PLANS),planOf(ws))}</select>`:planPill(ws)}${!amOwner&&!isPaid()&&(ws.type==='cafe'||ws.type==='restaurant')&&me.role==='owner'?'<button class="chip" data-go="cost">ارتقا و کاست کنترل</button>':''}</div></section>
  ${lookCard()}
  ${pageCard()}
  <button class="card" data-gohist="1" style="text-align:start;cursor:pointer"><div class="row"><span class="t">تاریخچه تغییرات</span><span class="lnk">باز کن</span></div><div class="m">چه کسی، کی، چه چیزی را ثبت، عوض یا حذف کرد؛ و برگرداندن چیزهای حذف‌شده.</div></button>
  ${ws.example?'':`<section class="card"><h3>خروجی داده‌ها</h3><p class="small muted" style="margin:0">همه داده‌های این کسب‌وکار را دانلود کن: فایل اکسل با یک برگه برای هر بخش، یا فایل کامل برای نگه‌داری.</p>
    <div class="row" style="justify-content:flex-start;gap:8px"><a class="btn" href="/api/export?ws=${encodeURIComponent(ws.id)}" download style="text-decoration:none">دانلود اکسل</a><a class="chip" href="/api/export?ws=${encodeURIComponent(ws.id)}&amp;format=json" download style="text-decoration:none">فایل کامل (JSON)</a></div></section>`}
  ${teamGroup('کارمندان',emps,roles,isStore)}
  ${teamGroup('متخصصان و همکاران بیرونی',specs,roles,isStore,'مثلاً عکاس محصول، مشاور مالی، طراح، ادمین اینستاگرام. هر متخصص فقط بخش «کارها» را می‌بیند تا کار و درخواست بگیرد و گزارش بدهد.')}
  <section class="card"><h3>افزودن کارمند یا متخصص</h3><form class="f" data-form="person">
      <label>نوع همکاری<select id="pe-kind" name="kind">${opts([['employee','کارمند'],['specialist','متخصص']],'employee')}</select></label>
      <label>نام<input id="pe-name" name="name" required></label>
      <label>سمت یا تخصص<input id="pe-title" name="title" placeholder="مثلاً انباردار، عکاس"></label>
      <label>موبایل<input id="pe-phone" name="phone" inputmode="tel"></label>
      <label>نقش در پنل<select id="pe-role" name="role">${opts(roles,t.staffRole)}</select></label>
      <label>نوع پرداخت<select id="pe-paytype" name="payType">${opts(PAY_TYPES,isProd&&ws.type!=='realestate'?'حقوق ماهانه':'درصدی')}</select></label>
      <label>مبلغ یا درصد<input id="pe-pay" name="pay" type="number" min="0" placeholder="تومان یا درصد"${isProd&&ws.type!=='realestate'?'':' value="40"'}></label>
      ${ws.type==='store'?'<label>شعبه<input id="pe-branch" name="branch" placeholder="برای مالک شعبه"></label>':''}
      <button class="btn full">افزودن به تیم</button></form>
    <p class="small muted" style="margin:0">بعد از افزودن، روی «کد دعوت» کنار اسمش بزن و پیام دعوت را برایش بفرست. هر عضو با همان شماره موبایلی که اینجا ثبت می‌کنی و این کد وارد تیم می‌شود.</p>
  </section>
  ${t.noItemSettings?'':`<section class="card"><div class="row"><h3>${ws.itemsLabel||t.itemsLabel}</h3><span class="small muted">${fmtN(items.length)} مورد</span></div>
    ${items.length?`<ul class="list">${items.map(x=>`<li><span class="grow t">${esc(x.name)}</span><input class="inline" type="number" min="0" step="10000" value="${+x.price||0}" data-set="${icol}/${x.id}" data-field="price" aria-label="قیمت">${APPT_ROLES[ws.type]&&icol==='services'?`<input class="inline" style="width:64px" type="number" min="5" max="720" step="5" value="${+x.dur||30}" data-set="${icol}/${x.id}" data-field="dur" aria-label="مدت به دقیقه" title="مدت (دقیقه)">`:''}${delBtn(icol,x.id)}</li>`).join('')}</ul>`:empty('هنوز موردی ثبت نشده است.')}
    <details class="add"><summary>افزودن</summary><form class="f" data-form="item">
      <label>نام<input id="it-name" name="name" required></label>
      <label>قیمت (تومان)<input id="it-price" name="price" type="number" min="0" step="10000"></label>
      ${APPT_ROLES[ws.type]&&icol==='services'?'<label>مدت (دقیقه)<input id="it-dur" name="dur" type="number" min="5" max="720" step="5" value="30"></label>':''}
      ${['shop','retail','repair'].includes(ws.type)?'<label>موجودی<input id="it-stock" name="stock" type="number" min="0" value="10"></label><label>حداقل موجودی<input id="it-min" name="min" type="number" min="0" value="3"></label>':''}
      <button class="btn full">افزودن</button></form></details>
  </section>`}`;
}
// The business's public page: menu or services, contact, club sign-up; booking and ordering on Pro/VIP.
const PAGE_BOOK=['salon','clinic','dental'], PAGE_ORDER=['cafe','restaurant','shop','retail'];
const pageUrl=w=>location.origin+'/b/'+((w.page&&w.page.slug)||w.id);
// The panel's own look: the business's logo (every plan) and its colour (Pro and VIP). The colour
// is read from the logo when it is uploaded and can be changed; brand.js builds the other shades.
const BRAND_SWATCHES=['#0d7a5f','#0f766e','#1d5fa8','#4338ca','#6d28d9','#be185d','#b42318','#c2410c','#a16207','#334155'];
function lookCard(){
  if(!(me.role==='owner'||me.role==='gm'))return '';
  const paid=isPaid(), cur=ws.brandColor||'';
  return `<section class="card"><h3>ظاهر پنل</h3>
    <p class="small muted" style="margin:0">لوگوی کسب‌وکارت بالای پنل و روی صفحه عمومی دیده می‌شود.${paid?' رنگ پنل هم از روی لوگو انتخاب می‌شود و می‌توانی عوضش کنی.':''}</p>
    <div class="row" style="justify-content:flex-start;gap:12px">${ws.logo?`<img class="logo-prev" src="${esc(ws.logo)}" alt="لوگو">`:'<div class="logo-prev" style="display:grid;place-items:center;color:var(--muted);font-size:.75rem">بدون لوگو</div>'}
      <div style="display:grid;gap:6px"><label class="chip" style="cursor:pointer">${ws.logo?'عوض کردن لوگو':'انتخاب لوگو'}<input type="file" accept="image/png,image/jpeg,image/webp" data-logofile="1" hidden></label>${ws.logo?'<button class="lnk del" data-logodel="1" style="justify-self:start">حذف لوگو</button>':''}</div></div>
    ${paid?`<div class="small muted">رنگ پنل</div><div class="swatches">${BRAND_SWATCHES.map(c=>`<button class="swatch" style="background:${c}" data-swatch="${c}" aria-pressed="${cur===c}" aria-label="رنگ ${c}"></button>`).join('')}<label class="swatch" style="background:conic-gradient(red,yellow,lime,cyan,blue,magenta,red);display:block" title="رنگ دلخواه"><input type="color" data-brandcolor="1" value="${esc(cur||'#0d7a5f')}" style="opacity:0;width:100%;height:100%;border:0;padding:0;cursor:pointer"></label></div>
      ${cur?'<button class="lnk" data-colordel="1" style="justify-self:start">برگشت به رنگ مدیرت</button>':''}`
    :'<p class="small muted" style="margin:0">رنگ اختصاصی پنل در پلن Pro و VIP است.</p>'}
  </section>`;
}
function pageCard(){
  if(!(me.role==='owner'||me.role==='gm')||BLD_TYPES.includes(ws.type))return '';
  const pg=ws.page||{}, paid=isPaid(), url=pageUrl(ws);
  const what=PAGE_BOOK.includes(ws.type)?'رزرو نوبت آنلاین':PAGE_ORDER.includes(ws.type)?'سفارش آنلاین':'';
  const t=(k,l,ph,max)=>`<label>${l}<input name="${k}" value="${esc(pg[k]||'')}" placeholder="${ph}" maxlength="${max}"></label>`;
  return `<section class="card"><div class="row"><h3>صفحه عمومی کسب‌وکار</h3>${pg.on?'<span class="pill p-ok">روشن</span>':'<span class="pill p-mute">خاموش</span>'}</div>
    <p class="small muted" style="margin:0">یک صفحه برای مشتری‌ها با ${esc(ws.itemsLabel||(TEMPLATES[ws.type]||{}).itemsLabel||'خدمات')} و قیمت‌ها، ساعت کار، آدرس و عضویت در باشگاه مشتری. لینکش را در بیو اینستاگرام یا گوگل‌مپ بگذار.${what?(paid?' '+what+' هم روی صفحه فعال است و مستقیم در پنل ثبت می‌شود.':' '+what+' با پلن Pro یا VIP روی صفحه باز می‌شود.'):''}</p>
    ${pg.on?`<div class="row" style="justify-content:flex-start;gap:6px;flex-wrap:wrap"><a class="chip" href="${esc(url)}" target="_blank" rel="noopener" dir="ltr" style="text-decoration:none">${esc(url.replace(/^https?:\/\//,''))}</a><button class="chip" data-copypage="1">کپی لینک</button>${pg.domain?`<span class="pill p-info" dir="ltr">${esc(pg.domain)}</span>`:''}</div>`:''}
    <form class="f" data-form="page" style="padding:0">
      <label style="grid-column:1/-1;display:flex;gap:8px;align-items:center;font-size:.9rem;color:var(--fg)"><input type="checkbox" style="width:auto;flex:none" name="on" ${pg.on?'checked':''}> صفحه روشن باشد</label>
      ${t('slug','آدرس صفحه (انگلیسی)','مثلاً cafe-danj',32)}${t('phone','تلفن','۰۲۱…',30)}
      ${t('hours','ساعت کار','هر روز ۹ تا ۲۲',300)}${t('instagram','اینستاگرام','@page',60)}
      <label style="grid-column:1/-1">آدرس<input name="address" value="${esc(pg.address||'')}" maxlength="300"></label>
      <label style="grid-column:1/-1">درباره ما<textarea name="about" maxlength="600">${esc(pg.about||'')}</textarea></label>
      ${what&&paid?`<label style="grid-column:1/-1;display:flex;gap:8px;align-items:center;font-size:.9rem;color:var(--fg)"><input type="checkbox" style="width:auto;flex:none" name="${PAGE_BOOK.includes(ws.type)?'booking':'ordering'}" ${(PAGE_BOOK.includes(ws.type)?pg.booking:pg.ordering)!==false?'checked':''}> ${what} روشن باشد</label>`:''}
      ${amOwner?`<label style="grid-column:1/-1">دامنه اختصاصی (VIP، فقط مدیر سامانه)<input name="domain" dir="ltr" value="${esc(pg.domain||'')}" placeholder="example.ir"></label>`:''}
      <button class="btn full" style="grid-column:1/-1">ذخیره صفحه</button></form>
    ${!amOwner&&planOf(ws)==='vip'?'<p class="small muted" style="margin:0">برای وصل کردن دامنه خودت به این صفحه، از پشتیبانی بخواه.</p>':''}</section>`;
}
async function createWorkspace(o){
  const t=tplOf(o.tpl), type=t.base, j=t.jt, now=Date.now();
  const extra=j?{typeLabel:j.label,jobType:j.id,roleLabels:j.roleLabels||{},labels:j.labels||{},itemsLabel:j.itemsLabel||''}:{};
  if(o.teamSize)extra.teamSize=o.teamSize;
  if(type==='gold')extra.goldRate=0;
  // The panel and its first records are made by the server in one go, so a dropped connection
  // never leaves a half-made panel. The owner's person record comes first ("$0" points at it).
  const docs=[{col:'people',data:{name:o.owner||'مالک',role:'owner',uid:o.ownerUid||'',phone:o.ownerPhone||'',kind:'employee',commission:0}}];
  for(const n of String(o.staff||'').split('\n').map(x=>x.trim()).filter(Boolean))docs.push({col:'people',data:{name:n,role:t.staffRole,kind:'employee',commission:APPT_ROLES[type]?40:0}});
  if(type==='gold'){for(const l of String(o.items||'').split('\n').map(x=>x.trim()).filter(Boolean)){const m=l.split(/\s+[-–]\s+|،|,/);if((m[0]||'').trim())docs.push({col:'products',data:{name:m[0].trim(),weight:toNum(m[1]||''),karat:750,wage:15,stock:1}})}}
  else if(!t.noItems)for(const it of parseItems(o.items))docs.push({col:t.items,data:{name:it.name,price:it.price,...(['shop','retail','repair'].includes(type)?{stock:10,min:3}:type==='cafe'||type==='restaurant'?{cat:'سایر',available:true}:{})}});
  docs.push({col:'tasks',data:{title:'اعضای تیم و '+t.itemsLabel+' را در تنظیمات کامل کن',from:'$0',to:'$0',due:TODAY,repeat:'none',category:'سایر',note:o.note||'',done:false}});
  const r=await smarto.createBusiness({name:o.name,type,ownerUid:o.ownerUid||'',createdAt:now,...extra},docs);
  return {id:r.id,ownerId:r.ids[0],ws:{id:r.id,...r.ws}};
}
async function createBusiness(v){
  const tpl=allTemplates().includes(v.type)?v.type:createType;
  const r=await createWorkspace({tpl,name:v.name,owner:v.owner,ownerUid:myUid||'',ownerPhone:myPhone||'',staff:v.teamSize==='1'?'':v.staff,items:v.items,teamSize:v.teamSize});
  ls.set('actingAs:'+r.id,r.ownerId);
  openWs(r.ws);
}
// ---------- first steps ----------
// A short list of what to do first in a new panel, per kind of business, so the owner sees a real
// result in the first ten minutes. Each step ticks itself from the panel's own data.
const has=(c,n=1)=>(state[c]||[]).length>=n;
const hasStaff=()=>state.people.some(p=>p.role!=='owner'&&p.kind!=='specialist');
function firstSteps(){
  const t=ws.type, pageOn=!!(ws.page&&ws.page.on);
  const staff=['staff','نفر دوم تیم را اضافه کن تا از گوشی خودش وارد شود',hasStaff,'settings'];
  const page=['page','صفحه عمومی کسب‌وکار را روشن کن و لینکش را در اینستاگرام بگذار',()=>pageOn,'settings'];
  const S={
    cafe:[['items','منو را کامل کن (دست‌کم ۵ آیتم با قیمت)',()=>has('menu',5),'menu'],['first','اولین سفارش را با لمس منو ثبت کن',()=>has('forders'),'pos'],staff,['club','اولین مشتری را عضو باشگاه کن',()=>has('members'),'club']],
    restaurant:null,
    salon:[['items','خدمات و قیمت‌ها را کامل کن',()=>has('services',3),'settings'],['first','نوبت فردا را ثبت کن',()=>has('appointments'),'appts'],staff,page],
    clinic:null,
    dental:[['items','فهرست خدمات و قیمت‌ها را کامل کن',()=>has('services',3),'settings'],['first','اولین نوبت را ثبت کن',()=>has('appointments'),'appts'],['plan','اولین طرح درمان را با شماره دندان بنویس',()=>has('plans'),'plans'],staff],
    repair:[['first','اولین دستگاه را پذیرش کن و قبض را برای مشتری بفرست',()=>has('jobs'),'jobs'],['parts','قطعه‌های پرمصرف را در انبار بنویس',()=>has('parts'),'parts'],staff],
    retail:[['items','کالاهای پرفروش را با قیمت بنویس',()=>has('products',5),'stock'],['first','اولین فروش را ثبت کن',()=>has('rsales'),'rsell'],['nasieh','دفتر نسیه را از کاغذ به اینجا بیاور',()=>has('ledger'),'nasieh']],
    gold:[['items','اجناس ویترین را با وزن و اجرت بنویس',()=>has('products',3),'gstock'],['first','اولین فاکتور را با نرخ امروز ثبت کن',()=>state.gsales.some(x=>x.kind!=='خرید'),'gsell'],['nasieh','بدهی مشتری‌ها را در دفتر نسیه بنویس',()=>has('ledger'),'nasieh']],
    shop:[['items','محصولات را با قیمت و موجودی بنویس',()=>has('products',3),'stock'],['first','اولین سفارش اینستاگرام را ثبت کن',()=>has('sorders'),'sorders'],page],
    store:[['items','محصولات را با قیمت بنویس',()=>has('products',3),'settings'],['first','فروش امروز را ثبت کن',()=>has('sales'),'report'],staff],
    cars:[['first','ماشین‌های موجود را ثبت کن',()=>has('cars'),'ccars'],['lead','اولین مشتری و خواسته‌اش را بنویس',()=>has('clients'),'leads'],staff],
    realestate:[['first','اولین فایل فروش یا اجاره را ثبت کن',()=>has('listings'),'listings'],['lead','اولین مشتری را با بودجه‌اش بنویس',()=>has('clients'),'buyers'],staff],
    building:[['units','واحدها را با مالک و ساکن وارد کن',()=>has('units',2),'units'],['dues','شارژ این ماه را صادر کن',()=>has('dues'),'dues'],['notice','اولین اطلاعیه را برای ساکنان بفرست',()=>has('notices'),'bdash']],
    complex:null,
  };
  S.restaurant=S.cafe;S.clinic=S.salon;S.complex=S.building;
  return (S[t]||S.salon).filter(x=>x[0]!=='staff'||ws.teamSize!=='1');
}
function firstStepsCard(){
  if(!ws||ws.example||ws.setupHidden||!me||!['owner','gm'].includes(me.role)||ui.screen==='settings')return '';
  const steps=firstSteps(), done=steps.filter(x=>x[2]()).length;
  if(done===steps.length)return '';
  const sample=workspaces.find(w=>w.example&&!w.unlisted&&w.type===ws.type);
  return `<section class="card" style="border:1px solid var(--accent,#0d7a5f)"><div class="row"><h3>قدم‌های اول</h3><span class="small muted">${fmtN(done)} از ${fmtN(steps.length)}</span></div>
    <div class="meter" aria-label="پیشرفت"><i style="width:${Math.round(done/steps.length*100)}%"></i></div>
    <ul class="list">${steps.map(([k,l,ok,go])=>{const d=ok();return `<li class="${d?'done':''}"><span aria-hidden="true">${d?'✅':'⬜️'}</span><span class="grow">${l}</span>${d?'':`<button class="chip" data-go="${go}">برو</button>`}</li>`}).join('')}</ul>
    <div class="row" style="gap:8px">${sample?`<button class="lnk" data-open="${sample.id}">ببین یک ${esc(TEMPLATES[ws.type]?TEMPLATES[ws.type].label:'نمونه')} پر شده چه شکلی است</button>`:'<span></span>'}<button class="lnk" data-hidesteps="1">بستن</button></div></section>`;
}
function closeWs(){unsubs.forEach(u=>{try{u()}catch(e){}});unsubs=[];if(ws&&ws._demo&&location.pathname.startsWith('/d/'))history.pushState(null,'','/');ws=null;me=null;ls.set('ws','');uiView='landing';resetState();render();window.scrollTo({top:0})}

// ---------- closing the till ----------
// At the end of a day or shift the cashier counts the cash; the server works out what should be
// there from the day's paid sales and stores the difference (server/cashup.js). This preview uses
// the same rules.
const TILL_ROLES=['owner','gm','manager','cashier','seller'];
const canTill=()=>me&&(me.role==='owner'||TILL_ROLES.includes(me.role));
function tillExpected(day){
  const by={};let count=0;const add=(m,a)=>{const k=m||'نامشخص';by[k]=(by[k]||0)+a};
  if(isFood()){state.forders.filter(o=>o.date===day&&fValid(o)&&o.paid&&o.pay!=='نسیه').forEach(o=>{add(o.pay,itemsTotal(o));count++})}
  else if(ws.type==='retail'){state.rsales.filter(s=>s.date===day).forEach(s=>{add(s.method,+s.amount||0);count++})}
  else if(ws.type==='gold'){state.gsales.filter(s=>s.date===day).forEach(s=>{add(s.method,s.kind==='خرید'?-(+s.amount||0):+s.amount||0);count++})}
  return {by,count};
}
function tillCard(){
  if(!canTill()||!['cafe','restaurant','retail','gold'].includes(ws.type))return '';
  const e=tillExpected(TODAY), cash=e.by['نقد']||0;
  const past=[...state.closings].sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,5);
  const diffPill=d=>d===0?'<span class="pill p-ok">بدون اختلاف</span>':`<span class="pill ${d<0?'p-bad':'p-warn'}">${d<0?'کسری':'اضافه'} ${fmtN(Math.abs(d))}</span>`;
  return `<section class="card"><div class="row"><h3>بستن صندوق امروز</h3><span class="small muted">${fmtN(e.count)} فروش پرداخت‌شده</span></div>
    <div class="small">${Object.keys(e.by).length?Object.entries(e.by).map(([m,a])=>`${esc(m)}: <b class="num">${fmtN(a)}</b>`).join(' · '):'هنوز فروش پرداخت‌شده‌ای ثبت نشده'}</div>
    <form class="f" data-form="till">
      <label>نقد شمرده‌شده در صندوق (تومان)<input id="tl-counted" name="counted" type="number" min="0" step="1000" required placeholder="باید ${fmtN(cash)} باشد"></label>
      <label>یادداشت<input id="tl-note" name="note" placeholder="مثلاً پول خرد برای فردا"></label>
      <button class="btn full">بستن صندوق</button></form>
    ${past.length?`<ul class="list">${past.map(c=>`<li><div class="grow"><div class="t">${jd(c.date)} · ${esc(pname(c.by)||'')}</div><div class="m">نقد ${fmtN(c.cash)} · شمرده ${fmtN(c.counted)} · کل ${fmtN(c.total)}${c.note?' · '+esc(c.note):''}</div></div>${diffPill(+c.diff||0)}${delBtn('closings',c.id)}</li>`).join('')}</ul>`:''}
  </section>`;
}
const withTill=f=>()=>f()+tillCard();
// ---------- manager approval ----------
// Staff ask for a cancellation or a return by putting a request on the record; the owner, GM or
// manager approves or turns it down here. The server enforces the same rules (server/approvals.js).
const isMgr=()=>!me||me.role==='owner'||['gm','manager'].includes(me.role);
const REQ_COLS=['forders','sorders','rsales','gsales'];
const REQ_FA={cancel:'لغو',return:'مرجوعی'};
const reqPill=x=>x&&x.req?`<span class="pill p-warn">در انتظار تأیید ${REQ_FA[x.req.kind]||''}</span>`:'';
const reqBtn=(col,x,kind)=>x.req?reqPill(x):`<button class="lnk del ${armed==='rq/'+col+'/'+x.id?'armed':''}" data-reqask="${col}/${x.id}|${kind}">${armed==='rq/'+col+'/'+x.id?'درخواست '+REQ_FA[kind]+' برود؟':'درخواست '+REQ_FA[kind]}</button>`;
const reqTitle=(col,x)=>col==='forders'||col==='sorders'?(itemsTxt(x)||'سفارش')+' · '+fmtN(itemsTotal(x)+(+x.fee||0)):col==='gsales'?(x.name||'فاکتور')+' · '+fmtN(x.amount):fmtN(x.amount)+(x.items&&x.items.length?' · '+itemsTxt(x):'');
function approvalsCard(){
  if(!isMgr())return '';
  const rows=REQ_COLS.flatMap(c=>(state[c]||[]).filter(x=>x.req).map(x=>({c,x}))).sort((a,b)=>(a.x.req.at||0)-(b.x.req.at||0));
  if(!rows.length)return '';
  return `<section class="card" style="border-color:var(--warn)"><div class="row"><h3>در انتظار تأیید تو</h3><span class="small muted">${fmtN(rows.length)} درخواست</span></div>
    <ul class="list">${rows.map(({c,x})=>`<li><div class="grow"><div class="t">${REQ_FA[x.req.kind]||''}: ${esc(reqTitle(c,x))}</div><div class="m">${esc(pname(x.req.by)||'')} · ${jd(x.date||TODAY)}${x.req.reason?' · '+esc(x.req.reason):''}</div></div>
      <button class="btn" style="padding:4px 10px;font-size:.8rem" data-reqok="${c}/${x.id}">تأیید</button><button class="lnk" data-reqno="${c}/${x.id}">رد</button></li>`).join('')}</ul></section>`;
}
const withApprovals=f=>()=>approvalsCard()+f();
const SCREENS={history:scrHistory,bdash:scrBDash,units:scrUnits,dues:scrDues,tickets:scrTickets,settings:scrSettings,club:scrClub,debts:scrDebts,cost:scrCost,cprofit:scrCProfit,gprofit:scrGProfit,fsales:withApprovals(scrFSales),pos:withApprovals(withTill(scrPos)),kitchen:scrKitchen,menu:scrMenu,rdash:scrRDash,jobs:scrJobs,myjobs:scrMyJobs,parts:scrParts,rhome:withApprovals(scrRHome),rsell:withApprovals(withTill(scrRSell)),ghome:withApprovals(scrGHome),plans:scrPlans,cdash:scrCDash,ccars:scrCCars,leads:scrLeads,cvisits:scrCVisits,cdeals:scrCDeals,pshare:scrPShare,gsell:withApprovals(withTill(scrGSell)),gstock:scrGStock,edash:scrEDash,listings:scrListings,buyers:scrBuyers,visits:scrVisits,edeals:scrEDeals,nasieh:scrNasieh,checks:scrChecks,ssales:withApprovals(scrSSales),sorders:withApprovals(scrSOrders),ship:scrShip,stock:scrStock,customers:scrCustomers,income:scrIncome,appts:scrAppts,myappts:scrMyAppts,clients:scrClients,earn:scrEarn,home:scrHome,tasks:scrTasks,money:scrMoney,ideas:scrIdeas,branches:scrBranches,content:scrContent,report:scrReport,order:scrOrder,payments:scrPayments};

// ---------- render ----------
// Owners, managers, the platform admin and anyone looking at a sample may view the panel as any role.
function canPreview(){if(!ws)return false;if(ws.example||amOwner||(myUid&&ws.ownerUid===myUid))return true;const m=myUid&&state.people.find(p=>p.uid===myUid);return !!(m&&['owner','gm'].includes(m.role))}
let appliedColor='';
function renderWs(){
  document.getElementById('back').hidden=!ws;
  document.querySelector('nav.bottom').hidden=!ws;
  document.getElementById('whoWrap').hidden=!(ws&&canPreview());
  document.getElementById('gear').hidden=!(ws&&me&&['owner','gm'].includes(me.role));
  document.getElementById('clubBtn').hidden=!(ws&&me&&DESK.includes(me.role)&&!BLD_TYPES.includes(ws.type));
  document.getElementById('wsname').textContent=ws?ws.name:'مدیرت';
  const lg=document.getElementById('wslogo'), src=ws&&ws.logo||'';
  lg.hidden=!src;if((lg.getAttribute('src')||'')!==src){if(src)lg.src=src;else lg.removeAttribute('src')}
  const col=ws&&planOf(ws)!=='basic'&&ws.brandColor||'';if(col!==appliedColor){appliedColor=col;smartoBrand.apply(col)}
  // Someone with more than one business switches between them from the panel's title.
  const sw=document.getElementById('wsSwitch'), mineWs=ws&&myUid?workspaces.filter(w=>(w._access==='owner'||w._access==='member')&&!w.example):[];
  const show=!!ws&&mineWs.some(w=>w.id===ws.id);
  sw.hidden=!show;document.getElementById('wsname').hidden=show;
  if(show){const h=mineWs.map(w=>`<option value="${w.id}"${w.id===ws.id?' selected':''}>${esc(w.name)}</option>`).join('')+`<option value="+">+ کسب‌وکار دیگر${canAddPanel()?'':' (Pro)'}</option>`;if(sw.dataset.h!==h){sw.dataset.h=h;sw.innerHTML=h}sw.value=ws.id}
}
function renderWho(){
  const sel=document.getElementById('who');
  const order=['owner','gm','manager','front','reception','cashier','warehouse','support','team','staff','waiter','kitchen','tech','seller','agent','partner','branch','specialist'];
  const ps=[...state.people].sort((a,b)=>order.indexOf(a.role)-order.indexOf(b.role));
  sel.innerHTML=ps.map(p=>`<option value="${p.id}"${me&&p.id===me.id?' selected':''}>${esc(p.name)} · ${roleLabel(p.role)||''}</option>`).join('');
}
// Previewing the panel as a team member is for looking only: anything saved there would carry
// that person's name. The owner's own team entry is the one linked to their account.
smarto.readOnly=()=>previewing();
function previewing(){if(!ws||ws.example||!me||!myUid)return false;const mine=state.people.find(p=>p.uid===myUid);return !!mine&&me.id!==mine.id}
function render(){
  if(!ws){renderWs();document.getElementById('nav').innerHTML='';const v=document.getElementById('view');const keep=saveForms();if((uiView==='create'||uiView==='need')&&db&&!myUid){loginStep.next=uiView;uiView='login'}
    v.dataset.k='create|'+uiView;v.classList.toggle('wide',!ws&&!['create','need','needDone','login','account','admin'].includes(uiView));v.innerHTML=uiView==='create'?scrCreate():uiView==='need'?scrNeed():uiView==='needDone'?scrNeedDone():uiView==='login'?scrLogin():uiView==='account'?scrAccount():uiView==='admin'?scrAdmin():uiView==='gymet'?scrGymet():uiView==='tourn'?scrTourn():uiView==='tournapp'?scrTournApp():scrLanding();if(keep.__s==='create|'+uiView)restoreForms(keep);return}
  const mine=myUid?state.people.find(p=>p.uid===myUid):null;
  if(!me){if(canPreview()){const saved=ls.get('actingAs:'+ws.id);me=person(saved)||mine||state.people.find(p=>p.role==='gm')||state.people.find(p=>p.role==='owner')||state.people[0]||null}else me=mine||null}
  else me=canPreview()?(person(me.id)||me):(mine||null);
  renderWho();renderWs();
  const v=document.getElementById('view'), nav=document.getElementById('nav');
  if(!me){v.dataset.k='';v.classList.remove('wide');v.innerHTML=empty(loaded.has('people')?'تو هنوز عضو این کسب‌وکار نیستی.':'در حال بارگذاری…');nav.innerHTML='';return}
  const items=navFor(me.role);
  if((ui.screen==='settings'||ui.screen==='history')&&!['owner','gm'].includes(me.role))ui.screen=null;
  if(ui.screen!=='settings'&&ui.screen!=='history'&&!items.some(i=>i[0]===ui.screen)) ui.screen=items[0][0];
  const mt=myTasks(), badge=[...mt.received,...mt.mine].filter(t=>!t.done&&(isLate(t)||t.due===TODAY)).length;
  nav.innerHTML=items.filter(i=>i[1]).map(([k,l])=>`<button data-screen="${k}"${ui.screen===k?' aria-current="page"':''}>${ICON[k]}<span>${l}</span>${k==='tasks'&&badge?`<span class="badge">${fmtN(badge)}</span>`:''}</button>`).join('');
  const keep=saveForms();
  const qf=document.activeElement&&document.activeElement.id==='q';
  v.dataset.k=ui.screen+'|'+me.id+'|'+ws.id;v.classList.remove('wide');
  v.innerHTML=(previewing()?`<div class="note" style="display:flex;gap:8px;align-items:center;justify-content:space-between"><span>پنل را از نگاه ${esc(me.name)} می‌بینی. در این حالت چیزی ثبت یا عوض نمی‌شود.</span><button class="chip" data-unpreview="1">برگشت به خودم</button></div>`:'')+(ws.unlisted&&!amOwner?`<div class="note">این پنل نمونه برای ${esc(ws.demoFor||ws.name)} آماده شده است. بخش‌ها را باز کن و از «نمایش برای» بالای صفحه نقش را عوض کن تا ببینی هر نفر در تیم چه می‌بیند. اینجا فقط برای تماشاست و چیزی ثبت نمی‌شود.</div>`:ws.example&&!amOwner?`<div class="note" style="display:flex;gap:8px;align-items:center;justify-content:space-between"><span>این یک نمونه است و فقط برای تماشاست.</span><button class="chip" data-create="1">پنل خودم را بساز</button></div>`:'')+subBanner()+firstStepsCard()+SCREENS[ui.screen]();
  if(keep.__s===ui.screen+'|'+me.id+'|'+ws.id)restoreForms(keep);
  const gsum=document.getElementById('gs-sum');if(gsum)gsum.innerHTML=goldSumHtml(readGoldForm());
  if(qf){const q=document.getElementById('q');if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}}
}
// Form state is keyed by the screen that was on display, so it is only restored onto that same screen.
function saveForms(){const o={__s:document.getElementById('view').dataset.k||''};document.querySelectorAll('form.f [id]').forEach(i=>o[i.id]=i.type==='checkbox'?{c:i.checked}:i.value);document.querySelectorAll('details.add').forEach((d,i)=>o['__d'+i]=d.open);return o}
function restoreForms(o){for(const k in o){if(k==='__s')continue;if(k.startsWith('__d')){const d=document.querySelectorAll('details.add')[+k.slice(3)];if(d)d.open=o[k];continue}const el=document.getElementById(k);if(el&&o[k]&&typeof o[k]==='object'){el.checked=o[k].c;continue}if(el&&el.value!==undefined)el.value=o[k]}}
function resetForm(f){f.querySelectorAll('input:not([type=date]):not([type=time]):not([data-keep]),textarea').forEach(i=>{i.value=i.type==='number'&&i.name==='qty'?'1':''})}

// ---------- events ----------
document.getElementById('who').addEventListener('change',e=>{if(!canPreview())return;me=person(e.target.value);ls.set('actingAs:'+ws.id,me?.id||'');ui.screen=null;ui.taskTab='received';ui.taskCat='همه';armed=null;render();window.scrollTo({top:0})});
document.getElementById('nav').addEventListener('click',e=>{const b=e.target.closest('[data-screen]');if(!b)return;ui.screen=b.dataset.screen;armed=null;render();window.scrollTo({top:0})});
const V=document.getElementById('view');
V.addEventListener('click',async e=>{
  const el=e.target.closest('button');if(!el)return;
  const d=el.dataset;
  if(d.create){if(ws)closeWs();if(!myUid){needLogin('create');return}uiView='create';createTeam='2-5';render();window.scrollTo({top:0});return}
  if(d.login){needLogin(null);return}
  if(d.swatch){await write(()=>db.doc('workspaces/'+ws.id).update({brandColor:d.swatch}),'رنگ پنل ذخیره شد');return}
  if(d.colordel){await write(()=>db.doc('workspaces/'+ws.id).update({brandColor:''}),'رنگ مدیرت برگشت');return}
  if(d.logodel){await write(()=>db.doc('workspaces/'+ws.id).update({logo:''}),'لوگو حذف شد');return}
  if(d.demodel){if(armed!=='demodel/'+d.demodel){armed='demodel/'+d.demodel;render();return}armed=null;try{await smarto.admin.delDemo(d.demodel);toast('دمو حذف شد');adm=null;render()}catch(err){toast('حذف نشد')}return}
  if(d.democopy){const url=location.origin+'/d/'+d.democopy;try{await navigator.clipboard.writeText(url);toast('لینک کپی شد')}catch(err){prompt('لینک دمو',url)}return}
  if(d.relogin){loginStep.sent=false;render();return}
  if(d.lgmode){const ph=document.getElementById('lg-phone');if(ph)loginStep.phone=ph.value.trim();loginStep.mode=d.lgmode;loginStep.sent=false;render();return}
  if(d.admpw){if(armed!=='admpw/'+d.admpw){armed='admpw/'+d.admpw;render();return}armed=null;try{const r=await smarto.admin.resetPassword(d.admpw);ui.admTemp={id:d.admpw,pw:r.password};render()}catch(e){toast('رمز موقت ساخته نشد')}return}
  if(d.logout){try{await smarto.logout()}catch(e){}myUid=null;myPhone=null;amOwner=false;renderAcct();smarto.reconnect();subscribeAccountData();uiView='landing';render();toast('از حساب خارج شدی');return}
  if(d.admin){uiView='admin';adm=null;ui.admQ='';render();window.scrollTo({top:0});return}
  if(d.receipt){
    // The tab is opened right away so the browser does not treat it as a pop-up.
    const tab=window.open('','_blank');
    try{const r=await smarto.receipt('workspaces/'+ws.id+'/'+d.receipt);const url=location.origin+r.url;
      if(tab){tab.location=url}else{try{await navigator.clipboard.writeText(url);toast('لینک رسید کپی شد')}catch(e){location.href=url}}}
    catch(e){if(tab)tab.close();toast(e.code==='permission_denied'?'اجازه دیدن این رسید را نداری':'رسید ساخته نشد')}
    return}
  if(d.admreload){adm=null;admInv=null;admLog=null;admMet=null;render();return}
  if(d.admshared){ui.admShared=d.admshared==='1';ui.admCode=null;render();return}
  if(d.staffinv){const p=state.people.find(x=>x.id===d.staffinv);if(!p)return;try{const r=await smarto.staffInvite(ws.id,p.id);ui.staffInv={pid:p.id,name:p.name,phone:p.phone,code:r.code,exp:r.expiresAt};render()}catch(e){toast(e.code==='already_joined'?'این عضو قبلاً وارد شده است':e.code==='no_phone'?'اول شماره موبایلش را ثبت کن':e.status===403?'فقط مالک یا مدیر کل می‌تواند دعوت بفرستد':'کد ساخته نشد')}return}
  if(d.copyinv){const t=staffInvText();try{await navigator.clipboard.writeText(t);toast('پیام دعوت کپی شد')}catch(e){toast('کپی نشد')}return}
  if(d.copyadmcode){const c=ui.admCode;const t=`کد دعوت مدیرت: ${fmtInv(c.code)}\nدر ${location.origin} با شماره موبایلت ثبت‌نام کن و این کد را بزن. این کد ${c.shared?'':'یک‌بار مصرف است و '}تا ${jd(tsDay(c.exp))} معتبر است.`;try{await navigator.clipboard.writeText(t);toast('پیام کپی شد')}catch(e){toast('کپی نشد')}return}
  if(d.admrevoke){if(armed!=='rev/'+d.admrevoke){armed='rev/'+d.admrevoke;render();return}armed=null;try{await smarto.admin.revokeInvite(d.admrevoke);admInv=null;render()}catch(e){toast('باطل نشد')}return}
  if(d.totpsetup){try{ui.totpSetup=await smarto.admin.totpSetup();render()}catch(e){toast('راه‌اندازی نشد')}return}
  if(d.copytotp){try{await navigator.clipboard.writeText(ui.totpSetup.secret);toast('کلید کپی شد')}catch(e){toast('کپی نشد')}return}
  if(d.admdays){ui.admDays=+d.admdays;admMet=null;render();return}
  if(d.admtab){ui.admTab=d.admtab;ui.admQ='';armed=null;render();return}
  if(d.admplan){ui.admPlan=d.admplan;render();return}
  if(d.admblock){const u=adm&&adm.users.find(x=>x.id===d.admblock);if(!u)return;
    if(!u.blocked&&armed!=='blk/'+u.id){armed='blk/'+u.id;render();return}armed=null;
    try{await smarto.admin.block(u.id,!u.blocked);u.blocked=!u.blocked;toast(u.blocked?'حساب '+u.phone+' مسدود شد':'مسدودی برداشته شد')}catch(e){toast('انجام نشد')}render();return}
  if(d.admext){const w=adm&&adm.workspaces.find(x=>x.id===d.admext);if(!w)return;const u=extendMonth(w);const ok=await write(()=>db.doc('workspaces/'+w.id).update({paidUntil:u}),'اعتبار تا '+jd(u)+' تمدید شد');if(ok){w.paidUntil=u;render()}return}
  if(d.admdel){if(armed!=='admdel/'+d.admdel){armed='admdel/'+d.admdel;render();return}armed=null;
    const ok=await write(()=>db.doc('workspaces/'+d.admdel).delete(),'پنل حذف شد');if(ok&&adm){const w=adm.workspaces.find(x=>x.id===d.admdel);if(w){w.deleted=true;w.deletedAt=Date.now()}render()}return}
  if(d.admundel){const ok=await write(()=>db.doc('workspaces/'+d.admundel).update({deletedAt:null,deletedBy:null}),'پنل برگشت');if(ok&&adm){const w=adm.workspaces.find(x=>x.id===d.admundel);if(w)w.deleted=false;render()}return}
  if(d.gymet){goGymet();return}
  if(d.tourn){goPage('tourn');return}
  if(d.tournapp){goPage('tournapp');return}
  if(d.sapp){tournAppAct(d);return}
  if(d.tournagain){tournDone=null;render();return}
  if(d.landing){if(pageView())history.pushState(null,'','/');uiView='landing';render();window.scrollTo({top:0});return}
  if(d.need){needJob=d.need==='factory'?'کارخانه':'';if(!myUid){needLogin('need');return}uiView='need';render();if(needJob){const j=document.getElementById('nd-job');if(j&&!j.value)j.value=needJob}window.scrollTo({top:0});return}
  if(d.planstatus){const [id,st]=d.planstatus.split('|');const pl=readPlan(id);try{await db.doc('requests/'+id).update({status:st,...(pl?{plan:pl}:{}),updatedAt:Date.now()});toast(st==='رد شد'?'درخواست رد شد':'وضعیت ذخیره شد')}catch(e){toast('ذخیره نشد')}return}
  if(d.approve){await approveRequest(d.approve);return}
  if(d.delreq){if(armed!=='req/'+d.delreq){armed='req/'+d.delreq;render();return}armed=null;try{await db.doc('requests/'+d.delreq).delete();toast('حذف شد')}catch(e){toast('حذف نشد')}return}
  if(d.open){const w=workspaces.find(x=>x.id===d.open);if(w){openWs(w);window.scrollTo({top:0})}return}
  if(d.closeset){ui.screen=null;render();return}
  if(d.gohist){ui.screen='history';hist=null;ui.histCol='';armed=null;render();window.scrollTo({top:0});return}
  if(d.histcol!==undefined){ui.histCol=d.histcol;hist=null;render();return}
  if(d.histmore){loadHist(true);return}
  if(d.histback){ui.screen='settings';render();window.scrollTo({top:0});return}
  if(d.restore){if(armed!=='rs/'+d.restore){armed='rs/'+d.restore;render();return}armed=null;try{await smarto.restore(ws.id,+d.restore);const h=hist&&hist.items.find(x=>x.id===+d.restore);if(h)h.restoredAt=Date.now();toast('برگشت')}catch(e){toast(e.code==='exists'?'این مورد همین حالا هست':e.code==='already_restored'?'قبلاً برگشته است':e.status===402?'اشتراک تمام شده؛ اول تمدید کن':'برنگشت')}render();return}
  if(d.unpreview){const mine=state.people.find(p=>p.uid===myUid);if(mine){me=mine;ls.set('actingAs:'+ws.id,mine.id);ui.screen=null;render();window.scrollTo({top:0})}return}
  if(d.hidesteps){ws.setupHidden=true;render();await write(()=>db.doc('workspaces/'+ws.id).update({setupHidden:true}),'قدم‌های اول بسته شد');return}
  if(d.go){ui.screen=d.go;if(d.mtab)ui.moneyTab=d.mtab;if(d.ctab)ui.costTab=d.ctab;if(d.cat){ui.taskCat=d.cat}if(d.ost)ui.ost=d.ost;if(d.jst)ui.jst=d.jst;render();window.scrollTo({top:0});return}
  if(d.period){ui.period=d.period;render();return}
  if(d.source){ui.source=d.source;render();return}
  if(d.ost&&!d.go){ui.ost=d.ost;render();return}
  if(d.jst&&!d.go){ui.jst=d.jst;render();return}
  if(d.mcat){ui.mcat=d.mcat;render();return}
  if(d.clubtab){ui.clubTab=d.clubtab;ui.q='';armed=null;render();return}
  if(d.clubf){ui.clubTab='list';ui.clubF=d.clubf;render();return}
  if(d.smsseg){ui.smsSeg=d.smsseg;ui.smsText=undefined;armed=null;render();return}
  if(d.smssend){const seg=d.smssend,[label,to]=clubSegments(clubCustomers())[seg]||[];const text=(document.getElementById('sms-text')||{}).value||'';const promo=!!(document.getElementById('sms-promo')||{}).checked;
    if(!to||!to.length||!text.trim()){toast('متن و گیرنده لازم است');return}
    ui.smsText=text;ui.smsSegFor=seg;
    if(armed!=='sms/'+seg){armed='sms/'+seg;render();return}armed=null;
    try{const r=await smarto.sms.send({ws:ws.id,to:to.map(c=>({phone:c.phone,name:c.name})),text,kind:promo?'promo':'service',segment:label});toast((r.status==='آزمایشی'?'ثبت شد (حالت آزمایشی، ارسال نشد)':'پیامک '+fmtN(r.count)+' نفر در صف ارسال است')+(r.skipped?' · '+fmtN(r.skipped)+' نفر لغو عضویت کرده‌اند':''));ui.smsText=undefined}
    catch(e){toast(e.code==='quota'?'اعتبار پیامک این ماه کافی نیست':e.code==='plan_required'?'پیامک در پلن Pro و VIP است':e.code==='sms_failed'?'ارسال پیامک ناموفق بود':e.code==='all_opted_out'?'همه این افراد پیامک تبلیغاتی را لغو کرده‌اند':'ارسال نشد')}
    smsInfo=null;loadSms();return}
  if(d.redeem){const c=clubCustomers().find(x=>x.key===d.redeem);if(!c)return;ui.openMember=c.key;
    await write(async()=>{const m=c.member||await ensureMember(c);await D('members/'+m.id).update({redeemed:(+m.redeemed||0)+1,updatedAt:Date.now()})},'جایزه ثبت شد؛ کارت از نو شروع شد');return}
  if(d.joinmember){const c=clubCustomers().find(x=>x.key===d.joinmember);if(!c)return;ui.openMember=c.key;await write(()=>ensureMember(c),'به باشگاه اضافه شد');return}
  if(d.wallet){const [k,sg]=d.wallet.split('|');const c=clubCustomers().find(x=>x.key===k);const amt=+((document.getElementById('wl-'+k)||{}).value)||0;if(!c||!amt){toast('مبلغ را بنویس');return}
    if(+sg<0&&amt>c.wallet){toast('بیشتر از موجودی کیف پول است');return}ui.openMember=k;
    await write(async()=>{const m=c.member||await ensureMember(c);await D('members/'+m.id).update({wallet:(+m.wallet||0)+(+sg)*amt,walletLog:[...(m.walletLog||[]).slice(-49),{date:TODAY,amount:(+sg)*amt,by:me.id}],updatedAt:Date.now()})},+sg>0?'کیف پول شارژ شد':'از کیف پول برداشت شد');return}
  if(d.settle1){const [n,i]=d.settle1.split('|');const it=(debtors().find(x=>x.name===n)||{items:[]}).items[+i];if(!it)return;ui.openDebt=n;await write(()=>settleItem(it),'تسویه شد');return}
  if(d.settleall){const dd=debtors().find(x=>x.name===d.settleall);if(!dd)return;const k='debt/'+dd.name;if(armed!==k){armed=k;render();return}armed=null;
    await write(async()=>{for(const it of dd.items)await settleItem(it)},dd.name+' تسویه شد');return}
  if(d.ctab&&!d.go){ui.costTab=d.ctab;render();return}
  if(d.rcdel){const [id,k]=d.rcdel.split('|');const src=costSrc(),m=src.items.find(x=>x.id===id);if(!m)return;ui.openRecipe=id;
    await write(()=>D(src.col+'/'+id).update({recipe:(m.recipe||[]).filter((_,i)=>i!==+k),updatedAt:Date.now()}),'از دستور حذف شد');return}
  if(d.upgrade){if(!myUid){needLogin(null);return}const tw=d.upws?workspaces.find(x=>x.id===d.upws):ws;if(!tw)return;if(tw.example){toast('این نمونه فقط برای تماشاست');return}
    try{const r=await db.collection('requests').add({kind:'upgrade',job:'ارتقای پنل به '+PLANS[d.upgrade],name:tw.name,wsId:tw.id,plan:d.upgrade,owner:(me&&me.name)||myPhone||'',createdAt:Date.now()});
      needReqs=[...needReqs,{id:r.id,kind:'upgrade',wsId:tw.id,plan:d.upgrade,uid:myUid,status:'در انتظار بررسی'}];render();toast('درخواست ارتقا فرستاده شد')}catch(e){toast('فرستاده نشد، دوباره امتحان کن')}return}
  if(d.copypage){const u=pageUrl(ws);try{await navigator.clipboard.writeText(u);toast('لینک کپی شد')}catch(e){toast(u)}return}
  if(d.renew){const tw=d.upws?workspaces.find(x=>x.id===d.upws):ws;if(!tw)return;try{await db.collection('requests').add({kind:'upgrade',renew:true,job:'تمدید اشتراک '+PLANS[planOf(tw)],name:tw.name,wsId:tw.id,plan:planOf(tw),owner:(me&&me.name)||myPhone||'',createdAt:Date.now()});
      needReqs=[...needReqs,{kind:'upgrade',wsId:tw.id,plan:planOf(tw),uid:myUid,status:'در انتظار بررسی'}];render();toast('درخواست تمدید فرستاده شد')}catch(e){toast('فرستاده نشد')}return}
  if(d.upgok||d.upgno){const r=needReqs.find(x=>x.id===(d.upgok||d.upgno));if(!r)return;
    await write(async()=>{if(d.upgok){const w=workspaces.find(x=>x.id===r.wsId);await db.doc('workspaces/'+r.wsId).update({plan:r.plan,paidUntil:extendMonth(w)})}await db.doc('requests/'+r.id).update({status:d.upgok?'تأیید شد':'رد شد',updatedAt:Date.now()})},d.upgok?'پلن '+(PLANS[r.plan]||'')+' فعال شد':'درخواست رد شد');return}
  if(d.ldeal){ui.ldeal=d.ldeal;render();return}
  if(d.issuedues){await issueDues(d.issuedues);return}
  if(d.duemonth){ui.dueMonth=d.duemonth;ui.duePart=null;render();return}
  if(d.duepart){ui.duePart=ui.duePart===d.duepart?null:d.duepart;render();document.getElementById('dp-amt')?.focus();return}
  if(d.duesms){if(armed!=='duesms'){armed='duesms';render();return}armed=null;render();await duesSms();return}
  if(d.ttab){ui.tTab=d.ttab;render();return}
  if(d.copybreport){const t=bldReport();try{await navigator.clipboard.writeText(t);toast('گزارش کپی شد')}catch(e){toast('کپی نشد')}return}
  if(d.lst){ui.lst=d.lst;render();return}
  if(d.lmine){ui.lmine=!ui.lmine;render();return}
  if(d.cst){ui.cst=d.cst;render();return}
  if(d.pst){ui.pst=d.pst;render();return}
  if(d.cst2){ui.cst2=d.cst2;render();return}
  if(d.sellcar){ui.sellCar=d.sellcar;ui.screen='cdeals';render();window.scrollTo({top:0});return}
  if(d.cexp){const c=state.cars.find(x=>x.id===d.cexp);const t=(document.getElementById('cx-t-'+d.cexp)||{}).value||'';const a=+((document.getElementById('cx-a-'+d.cexp)||{}).value)||0;
    if(!c||!a){toast('مبلغ هزینه را بنویس');return}
    await write(()=>D('cars/'+c.id).update({expenses:[...(c.expenses||[]),{title:t.trim()||'هزینه',amount:a,date:TODAY,by:me.id}],updatedAt:Date.now()}),'هزینه ثبت شد');return}
  if(d.planpay){const p=state.plans.find(x=>x.id===d.planpay);const inp=document.getElementById('pay-'+d.planpay);const amt=+(inp&&inp.value)||0;if(!p||!amt){toast('مبلغ را بنویس');return}
    await write(()=>D('plans/'+p.id).update({payments:[...(p.payments||[]),{date:TODAY,amount:amt,by:me.id}],updatedAt:Date.now()}),'پرداخت '+fmtN(amt)+' ثبت شد');return}
  if(d.addm){ui.cart[d.addm]=(ui.cart[d.addm]||0)+1;render();return}
  if(d.cartinc){ui.cart[d.cartinc]=(ui.cart[d.cartinc]||0)+1;render();return}
  if(d.cartdec){ui.cart[d.cartdec]=Math.max(0,(ui.cart[d.cartdec]||0)-1);render();return}
  if(d.cartclear){ui.cart={};render();return}
  if(d.fstatus){const [id,st]=d.fstatus.split('|');await write(()=>D('forders/'+id).update({status:st,updatedAt:Date.now()}),st+' ✓');return}
  if(d.settle){const c=ledgerBalances().find(x=>x.name===d.settle);if(!c||c.bal<=0)return;await write(()=>C('ledger').add({name:c.name,phone:c.phone||'',amount:-c.bal,date:TODAY,note:'تسویه',by:me.id,createdAt:Date.now()}),c.name+' تسویه شد');return}
  if(d.ostatus){const [id,st]=d.ostatus.split('|');await write(()=>D('sorders/'+id).update({status:st,updatedAt:Date.now()}),st+' ✓');return}
  if(d.fillsal){const m=d.fillsal;const named=new Set(state.salaries.filter(s=>s.month===m).map(s=>s.person));const list=state.people.filter(p=>p.payType==='حقوق ماهانه'&&+p.pay>0&&!named.has(p.name));
    await write(async()=>{for(const p of list)await C('salaries').add({person:p.name,amount:+p.pay,month:m,paid:false,createdAt:Date.now()})},'حقوق '+fmtN(list.length)+' نفر ثبت شد');return}
  if(d.tasktab){ui.taskTab=d.tasktab;ui.taskCat='همه';render();return}
  if(d.taskcat){ui.taskCat=d.taskcat;render();return}
  if(d.moneytab){ui.moneyTab=d.moneytab;render();return}
  if(d.salmonth){ui.salMonth=d.salmonth;render();return}
  if(d.pnlmonth){ui.pnlMonth=d.pnlmonth;render();return}
  if(d.pnlcsv){pnlCsv(d.pnlcsv);return}
  if(d.contentst){ui.contentSt=d.contentst;render();return}
  if(d.day!==undefined){ui.day=d.day==='0'?TODAY:addDays(ui.day||TODAY,+d.day);render();return}
  if(d.stafff){ui.staffF=d.stafff;render();return}
  if(d.fcancel){if(armed!=='fc/'+d.fcancel){armed='fc/'+d.fcancel;render();return}armed=null;await write(()=>D('forders/'+d.fcancel).update({status:'لغو',updatedAt:Date.now()}),'سفارش لغو شد');return}
  if(d.reqask){const [path,kind]=d.reqask.split('|');if(armed!=='rq/'+path){armed='rq/'+path;render();return}armed=null;await write(()=>D(path).update({req:{kind},updatedAt:Date.now()}),'درخواست برای مدیر رفت');return}
  if(d.reqok){const [c]=d.reqok.split('/');const x=(state[c]||[]).find(y=>c+'/'+y.id===d.reqok);if(!x||!x.req)return;
    if(c==='rsales'||c==='gsales')await write(()=>D(d.reqok).delete(),'مرجوعی تأیید شد');
    else await write(()=>D(d.reqok).update({status:x.req.kind==='return'?'مرجوعی':'لغو',updatedAt:Date.now()}),REQ_FA[x.req.kind]+' تأیید شد');return}
  if(d.reqno){await write(()=>D(d.reqno).update({req:null,updatedAt:Date.now()}),'درخواست رد شد');return}
  if(d.del){if(armed!==d.del){armed=d.del;render();return}armed=null;await write(()=>D(d.del).delete(),'حذف شد');return}
  if(d.confirm){await write(()=>D('payments/'+d.confirm).update({confirmed:true,confirmedBy:me.id,updatedAt:Date.now()}),'پرداخت تأیید شد');return}
  if(d.convert){const i=state.ideas.find(x=>x.id===d.convert);if(!i)return;await write(async()=>{await C('tasks').add({title:i.text.slice(0,140),from:me.id,to:me.id,due:addDays(TODAY,7),repeat:'none',category:'سایر',done:false,note:'از ایده‌ها',createdAt:Date.now()});await D('ideas/'+i.id).update({converted:true})},'به کارهای خودت اضافه شد');return}
});
V.addEventListener('change',async e=>{
  const el=e.target;
  if(el.dataset.ctype){createType=el.dataset.ctype;const items=document.getElementById('cr-items');const keep=saveForms();keep['cr-items']=tplOf(createType).defaults;render();restoreForms(keep);return}
  if(el.id==='cr-team'){createTeam=el.value;const keep=saveForms();render();restoreForms(keep);return}
  if(el.dataset.cdoc){const [id,k]=el.dataset.cdoc.split('|');const d=state.cdeals.find(x=>x.id===id);if(!d)return;
    await write(()=>D('cdeals/'+id).update({docs:{...(d.docs||{}),[k]:el.checked},updatedAt:Date.now()}),el.checked?'انجام شد':'برگشت');return}
  if(el.dataset.duepaid){const dd=state.dues.find(x=>x.id===el.dataset.duepaid);await write(()=>D('dues/'+el.dataset.duepaid).update(el.checked?{paid:true,paidOn:TODAY,updatedAt:Date.now()}:{paid:false,paidOn:'',paidAmt:0,updatedAt:Date.now()}),el.checked?'شارژ '+(dd?uName(unitById(dd.unit)||{no:dd.unitNo}):'')+' وصول شد':'برگشت به پرداخت‌نشده');return}
  if(el.dataset.chargecfg){const k=el.dataset.chargecfg;const charge={...chargeCfg(),[k]:Math.max(k==='fund0'?-1e15:0,+toEn(el.value)||0)};ws.charge=charge;await write(()=>db.doc('workspaces/'+ws.id).update({charge}),'ذخیره شد');return}
  if(el.dataset.set&&el.dataset.set.startsWith('tickets/')&&el.dataset.field==='status'){await write(()=>D(el.dataset.set).update({status:el.value,...(el.value==='انجام شد'?{doneOn:TODAY}:{}),updatedAt:Date.now()}),el.value==='انجام شد'?'انجام شد':'ذخیره شد');return}
  if(el.id==='cd-car'){const c=state.cars.find(x=>x.id===el.value);const pr=document.getElementById('cd-price');if(c&&pr)pr.value=+c.price||'';return}
  if(el.dataset.planitem){const [id,k]=el.dataset.planitem.split('|');const p=state.plans.find(x=>x.id===id);if(!p)return;const items=(p.items||[]).map((x,i)=>i===+k?{...x,done:el.checked}:x);
    const all=items.length&&items.every(x=>x.done);
    await write(()=>D('plans/'+id).update({items,...(all&&p.status==='در حال درمان'?{status:'تمام‌شده'}:{}),updatedAt:Date.now()}),el.checked?(all?'همه درمان‌ها انجام شد':'انجام شد'):'برگشت');return}
  if(el.dataset.wscost){const v=Math.min(100,Math.max(1,+el.value||30));await write(()=>db.doc('workspaces/'+ws.id).update({costTarget:v}),'سقف '+costSrc().pct+' '+fmtN(v)+'٪ شد');return}
  if(el.dataset.wsnum){const k=el.dataset.wsnum;if(!['capRate','goldMakerWage','discountMax'].includes(k))return;const v=Math.max(0,+el.value||0);await write(()=>db.doc('workspaces/'+ws.id).update({[k]:v}),'ذخیره شد');return}
  if(el.dataset.admuntil){const w=adm&&adm.workspaces.find(x=>x.id===el.dataset.admuntil);if(!w||!el.value)return;const ok=await write(()=>db.doc('workspaces/'+w.id).update({paidUntil:el.value}),'اعتبار تا '+jd(el.value));if(ok){w.paidUntil=el.value;render()}return}
  if(el.dataset.admsetplan){const id=el.dataset.admsetplan;const ok=await write(()=>db.doc('workspaces/'+id).update({plan:el.value}),'پلن '+PLANS[el.value]+' شد');if(ok&&adm){const w=adm.workspaces.find(x=>x.id===id);if(w)w.plan=el.value;render()}return}
  if(el.dataset.clubcfg){const k=el.dataset.clubcfg;const v=k==='reward'?el.value.trim():Math.max(0,+el.value||0);const club={...(ws.club||{}),[k]:v};ws.club=club;await write(()=>db.doc('workspaces/'+ws.id).update({club}),'ذخیره شد');return}
  if(el.dataset.nopromo){const id=el.dataset.nopromo;await write(()=>D('members/'+id).update({noPromo:el.checked,updatedAt:Date.now()}),el.checked?'پیامک تبلیغاتی برایش نمی‌رود':'پیامک تبلیغاتی دوباره برایش می‌رود');return}
  if(el.dataset.mbday){const [id,part]=el.dataset.mbday.split('|');const m=state.members.find(x=>x.id===id);if(!m)return;const [bm,bd]=String(m.birthday||'-').split('-');const nm=part==='m'?el.value:bm,nd=part==='d'?el.value:bd;
    await write(()=>D('members/'+id).update({birthday:nm&&nd?(+nm)+'-'+(+nd):'',updatedAt:Date.now()}),'ذخیره شد');return}
  if(el.dataset.wsplan){await write(()=>db.doc('workspaces/'+ws.id).update({plan:el.value}),'پلن '+PLANS[el.value]+' شد');return}
  if(el.dataset.wsteam){await write(()=>db.doc('workspaces/'+ws.id).update({teamSize:el.value}),'ذخیره شد');return}
  if(el.dataset.wsrate){await write(()=>db.doc('workspaces/'+ws.id).update({goldRate:+el.value||0,goldRateDate:TODAY}),'نرخ طلا ذخیره شد');return}
  if(el.id==='gs-p'){const p=state.products.find(x=>x.id===el.value);if(p){const set=(id,v)=>{const i=document.getElementById(id);if(i)i.value=v};set('gs-name',p.name);set('gs-w',p.weight);set('gs-k',String(p.karat||750));set('gs-wage',p.wage??15)}const b=document.getElementById('gs-sum');if(b)b.innerHTML=goldSumHtml(readGoldForm());return}
  if(el.id&&el.id.startsWith('gs-')){const b=document.getElementById('gs-sum');if(b)b.innerHTML=goldSumHtml(readGoldForm());return}
  if(el.dataset.logofile){const file=el.files&&el.files[0];if(!file)return;let r;try{r=await smartoBrand.readLogo(file)}catch(err){toast('این فایل تصویر خوانده نشد');return}
    const up={logo:r.logo};if(isPaid()&&r.color)up.brandColor=r.color;
    await write(()=>db.doc('workspaces/'+ws.id).update(up),up.brandColor?'لوگو و رنگ پنل ذخیره شد':'لوگو ذخیره شد');return}
  if(el.dataset.brandcolor){await write(()=>db.doc('workspaces/'+ws.id).update({brandColor:el.value.toLowerCase()}),'رنگ پنل ذخیره شد');return}
  if(el.dataset.wsname){const nv=el.value.trim();if(nv)await write(()=>db.doc('workspaces/'+ws.id).update({name:nv}),'نام ذخیره شد');return}
  if(el.dataset.avail){await write(()=>D('menu/'+el.dataset.avail).update({available:el.checked,updatedAt:Date.now()}),el.checked?'موجود شد':'ناموجود شد');return}
  if(el.dataset.set&&el.dataset.set.startsWith('forders/')&&el.dataset.field==='pay'){const o=state.forders.find(x=>'forders/'+x.id===el.dataset.set);if(el.value==='نسیه'&&!(o&&o.customer)){toast('برای نسیه، سفارش را با نام مشتری ثبت کن');render();return}
    await write(()=>D(el.dataset.set).update({pay:el.value,paid:!!el.value&&el.value!=='نسیه',updatedAt:Date.now()}),el.value==='نسیه'?'به حساب '+o.customer+' رفت':el.value?'پرداخت ثبت شد':'پرداخت برداشته شد');return}
  if(el.dataset.set&&el.dataset.set.startsWith('jobs/')&&el.dataset.field==='status'){await write(()=>D(el.dataset.set).update({status:el.value,...(el.value==='تحویل‌شده'?{deliveredOn:TODAY}:{}),updatedAt:Date.now()}),el.value==='آماده تحویل'?'آماده تحویل؛ به مشتری خبر بده':'ذخیره شد');return}
  if(el.dataset.planbase){const id=el.dataset.planbase;const pl=readPlan(id);if(pl){pl.base=el.value;pl.roleLabels={...baseRoles(el.value)};pl.roleLabels.owner='مالک';pl.labels={};try{await db.doc('requests/'+id).update({plan:pl,status:'در حال برنامه‌ریزی'})}catch(e){toast('ذخیره نشد')}}return}
  if(el.id==='pe-kind'){const r=document.getElementById('pe-role');if(r){if(el.value==='specialist')r.value='specialist';else if(r.value==='specialist')r.value=TEMPLATES[ws.type]?.staffRole||'team'}return}
  if(el.id==='dayPick'){ui.day=el.value||TODAY;render();return}
  if(el.id==='ap-service'){const sv=state.services.find(x=>x.id===el.value);const pr=document.getElementById('ap-price');if(sv&&pr)pr.value=sv.price;return}
  if(el.id==='rf'||el.id==='rt'){ui.from=document.getElementById('rf').value;ui.to=document.getElementById('rt').value;render();return}
  if(el.dataset.set&&el.dataset.field==='status'&&['لغو','مرجوعی'].includes(el.value)&&!isMgr()&&el.dataset.set.startsWith('sorders/')){const k=el.value==='مرجوعی'?'return':'cancel';await write(()=>D(el.dataset.set).update({req:{kind:k},updatedAt:Date.now()}),'درخواست '+REQ_FA[k]+' برای مدیر رفت');render();return}
  if(el.dataset.set){const val=el.type==='number'?(+el.value||0):el.value;await write(()=>D(el.dataset.set).update({[el.dataset.field]:val,updatedAt:Date.now()}),'ذخیره شد');return}
  if(el.dataset.paid){await write(()=>D(el.dataset.paid).update({paid:el.checked,updatedAt:Date.now()}),el.checked?'پرداخت شد':'برگشت به پرداخت‌نشده');return}
  if(el.dataset.toggle){const t=state.tasks.find(x=>x.id===el.dataset.toggle);if(!t)return;
    await write(async()=>{await D('tasks/'+t.id).update({done:el.checked,doneAt:el.checked?Date.now():null,doneBy:me.id});
      if(el.checked&&t.repeat&&t.repeat!=='none'&&!t.spawned){const nd=nextDue(t);await C('tasks').add({title:t.title,from:t.from,to:t.to,due:nd,repeat:t.repeat,category:t.category||'سایر',note:t.note||'',done:false,createdAt:Date.now()});await D('tasks/'+t.id).update({spawned:true})}},
      el.checked?(t.repeat&&t.repeat!=='none'?'انجام شد، نوبت بعدی ساخته شد':'انجام شد'):'دوباره باز شد');}
});
V.addEventListener('toggle',e=>{const d=e.target;if(d.dataset&&d.dataset.reqbox){if(d.open)ui.openReq=d.dataset.reqbox;else if(ui.openReq===d.dataset.reqbox)ui.openReq=null}if(d.dataset&&d.dataset.memberbox){if(d.open)ui.openMember=d.dataset.memberbox;else if(ui.openMember===d.dataset.memberbox)ui.openMember=null}if(d.dataset&&d.dataset.debtbox){if(d.open)ui.openDebt=d.dataset.debtbox;else if(ui.openDebt===d.dataset.debtbox)ui.openDebt=null}if(d.dataset&&d.dataset.recipebox){if(d.open)ui.openRecipe=d.dataset.recipebox;else if(ui.openRecipe===d.dataset.recipebox)ui.openRecipe=null}},true);
V.addEventListener('input',e=>{if(e.target.id==='sms-text'){ui.smsText=e.target.value;ui.smsSegFor=ui.smsSeg&&clubSegments([])[ui.smsSeg]?ui.smsSeg:'bday';return}if(e.target.id==='admq'){ui.admQ=e.target.value;render();const i=document.getElementById('admq');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}}else if(e.target.id==='q'){ui.q=e.target.value;render()}else if(e.target.id==='ap-phone'||e.target.id==='ap-client'){apptLookup(e.target.id)}else if(e.target.id&&e.target.id.startsWith('gs-')){const b=document.getElementById('gs-sum');if(b)b.innerHTML=goldSumHtml(readGoldForm())}});
V.addEventListener('submit',async e=>{
  const f=e.target.closest('form.f');if(!f)return;e.preventDefault();
  if(f.dataset.form==='tournreg'){tournSubmit(f);return}
  if(f.dataset.form==='need'){const fd=new FormData(f);const r={};['job','name','owner','city','branches','staff','pain','repeat','privacy','phone'].forEach(k=>r[k]=String(fd.get(k)||'').trim());['income','roles','channels','daily','now','extra'].forEach(k=>r[k]=fd.getAll(k).map(String));
    r.suggest=needSuggest(r);r.uid=myUid||'';r.createdAt=Date.now();r.status='در انتظار بررسی';r.plan=draftPlan(r);needResult=r;
    if(db){try{await db.collection('requests').add(r)}catch(err){}}
    uiView='needDone';render();window.scrollTo({top:0});return}
  if(f.dataset.form==='otp'){const phone=String(new FormData(f).get('phone')||'').trim();
    try{const r=await smarto.requestCode(phone);loginStep.phone=phone;loginStep.sent=true;render();document.getElementById('lg-code')?.focus()}
    catch(err){toast(err.code==='bad_phone'?'شماره موبایل درست نیست':err.code==='wait'?'کمی صبر کن و دوباره بخواه':err.code==='sms_failed'?'پیامک ارسال نشد، دوباره امتحان کن':'خطا، دوباره امتحان کن')}return}
  if(f.dataset.form==='pwlogin'||f.dataset.form==='pwsignup'){const fd=new FormData(f), phone=String(fd.get('phone')||'').trim(), pw=String(fd.get('password')||'');loginStep.phone=phone;
    if(f.dataset.form==='pwsignup'&&pw!==String(fd.get('password2')||'')){toast('رمز و تکرارش یکی نیستند');return}
    try{await (f.dataset.form==='pwsignup'?smarto.signup(phone,pw,String(fd.get('code')||'')):smarto.login(phone,pw));toast(f.dataset.form==='pwsignup'?'حسابت ساخته شد':'خوش آمدی');await afterLogin()}
    catch(err){const c=err.code;
      if(c==='no_account'){loginStep.mode='signup';render();toast('حسابی با این شماره نیست؛ رمز بگذار و ثبت‌نام کن');return}
      if(c==='exists'){loginStep.mode='login';render();toast('این شماره قبلاً ثبت‌نام کرده؛ وارد شو');return}
      if(c==='admin_use_code'){loginStep.mode='code';render();toast('مدیر سامانه با کد وارد می‌شود');return}
      toast(err.status===403||c==='blocked'?'این حساب مسدود شده است':c==='wrong_password'?'رمز اشتباه است':c==='locked'?'چند بار رمز اشتباه زده شد؛ ۱۵ دقیقه دیگر امتحان کن':c==='weak_password'?'رمز باید دست‌کم ۶ حرف یا رقم باشد':c==='invite_required'?'برای ثبت‌نام کد دعوت لازم است':c==='bad_invite'?'کد دعوت درست نیست، استفاده شده یا منقضی شده است':c==='invite_phone'?'این کد دعوت برای شماره موبایل دیگری ساخته شده است':c==='bad_phone'?'شماره موبایل درست نیست':c==='too_many'?'چند دقیقه دیگر امتحان کن':'خطا، دوباره امتحان کن')}
    return}
  if(f.dataset.form==='joinws'){const code=String(new FormData(f).get('code')||'');
    try{await smarto.acceptInvite(code);resetForm(f);await loadAccount();smarto.reconnect();subscribeAccountData();render();toast('به تیم پیوستی؛ پنل کسب‌وکار در فهرست تو اضافه شد')}
    catch(err){const c=err.code;toast(c==='bad_invite'?'کد دعوت درست نیست، استفاده شده یا منقضی شده است':c==='invite_phone'?'این کد برای شماره موبایل دیگری ساخته شده است':c==='already_joined'?'این عضو تیم قبلاً به حسابی وصل شده است':c==='too_many'||err.status===429?'چند دقیقه دیگر امتحان کن':'خطا، دوباره امتحان کن')}
    return}
  if(f.dataset.form==='admdemo'){const fd=new FormData(f), file=fd.get('logo'), name=String(fd.get('name')||'').trim();
    let look={logo:'',color:''};if(file&&file.size){try{look=await smartoBrand.readLogo(file)}catch(err){toast('فایل لوگو خوانده نشد');return}}
    try{const r=await smarto.admin.newDemo({from:String(fd.get('from')||''),name,logo:look.logo,brandColor:look.color});resetForm(f);ui.admDemo={id:r.id,name};adm=null;render()}catch(err){toast('دمو ساخته نشد')}
    return}
  if(f.dataset.form==='admcode'){const fd=new FormData(f), note=String(fd.get('note')||''), shared=ui.admShared!==false;
    try{const r=await smarto.admin.newInvite({note,shared,days:+toEn(String(fd.get('days')||'30'))||30,maxUses:+toEn(String(fd.get('maxUses')||''))||0});resetForm(f);ui.admCode={code:r.code,note,exp:r.expiresAt,shared};admInv=null;render()}catch(e){toast('کد ساخته نشد')}
    return}
  if(f.dataset.form==='totpverify'||f.dataset.form==='totpon'||f.dataset.form==='totpoff'){const code=String(new FormData(f).get('code')||'');const k=f.dataset.form;
    try{await (k==='totpverify'?smarto.admin.totpVerify(code):k==='totpon'?smarto.admin.totpEnable(code):smarto.admin.totpDisable(code));ui.totpSetup=null;admLog=null;await loadAccount();render();toast(k==='totpverify'?'خوش آمدی':k==='totpon'?'ورود دومرحله‌ای روشن شد':'ورود دومرحله‌ای خاموش شد')}
    catch(err){toast(err.code==='wrong_code'?'کد اشتباه است؛ ساعت گوشی را هم چک کن':err.status===429?'چند دقیقه دیگر امتحان کن':'انجام نشد')}
    return}
  if(f.dataset.form==='setpw'){const fd=new FormData(f), next=String(fd.get('next')||'');if(next!==String(fd.get('next2')||'')){toast('رمز جدید و تکرارش یکی نیستند');return}
    try{await smarto.setPassword(String(fd.get('current')||''),next);myHasPw=true;render();toast('رمز ذخیره شد')}
    catch(err){toast(err.code==='wrong_password'?'رمز فعلی اشتباه است':err.code==='weak_password'?'رمز باید دست‌کم ۶ حرف یا رقم باشد':'ذخیره نشد')}
    return}
  if(f.dataset.form==='verify'){const code=String(new FormData(f).get('code')||'').trim();
    try{await smarto.verify(loginStep.phone,code);toast('خوش آمدی');await afterLogin()}
    catch(err){toast(err.status===403?'این حساب مسدود شده است':err.code==='wrong_code'?'کد اشتباه است':err.code==='expired'?'کد منقضی شده؛ دوباره بگیر':'خطا، دوباره امتحان کن')}return}
  const v={};new FormData(f).forEach((x,k)=>v[k]=String(x).trim());
  if(f.dataset.form==='page'){const pg=ws.page||{};
    const page={...pg,on:v.on==='on',slug:toEn(v.slug||'').toLowerCase(),phone:v.phone||'',hours:v.hours||'',instagram:v.instagram||'',address:v.address||'',about:v.about||''};
    if(PAGE_BOOK.includes(ws.type)&&isPaid())page.booking=v.booking==='on';
    if(PAGE_ORDER.includes(ws.type)&&isPaid())page.ordering=v.ordering==='on';
    if(amOwner)page.domain=v.domain||'';
    try{await db.doc('workspaces/'+ws.id).update({page});ws.page=page;render();toast(page.on?'صفحه ذخیره شد':'ذخیره شد؛ صفحه خاموش است')}
    catch(err){toast(err.code==='slug_taken'?'این آدرس را کسب‌وکار دیگری گرفته است':err.code==='bad_slug'?'آدرس صفحه فقط حروف انگلیسی کوچک، عدد و خط تیره (۳ تا ۳۲ حرف)':err.code==='bad_domain'?'دامنه درست نیست':'ذخیره نشد')}
    return}
  const now=Date.now();let col,data,msg='ثبت شد';
  switch(f.dataset.form){
    case 'task':col='tasks';data={title:v.title,from:me.id,to:v.to||me.id,due:v.due,repeat:v.repeat,category:v.category,note:v.note,done:false};msg=v.to&&v.to!==me.id?'برای '+pname(v.to)+' فرستاده شد':'به کارهایت اضافه شد';break;
    case 'till':{const ok=await write(()=>C('closings').add({date:TODAY,counted:+v.counted||0,note:v.note||''}),'صندوق بسته شد؛ اختلاف در فهرست پایین آمده است');if(ok)resetForm(f);return}
    case 'cost':col='costs';data={title:v.title,amount:+v.amount,category:v.category,date:v.date,by:me.id};break;
    case 'salary':col='salaries';data={person:v.person,amount:+v.amount,month:v.month,paid:false};break;
    case 'idea':col='ideas';data={text:v.text,by:me.id,converted:false};break;
    case 'content':col='content';data={title:v.title,platform:v.platform,date:v.date,status:v.status};break;
    case 'sale':col='sales';data={product:v.product,color:v.color,size:v.size,qty:+v.qty||1,price:+v.price||0,channel:v.channel,date:v.date||TODAY,branch:myBranch(),by:me.id};break;
    case 'order':col='orders';data={items:v.items,note:v.note,by:me.id,branch:myBranch(),date:TODAY,status:'ثبت‌شده',amount:0};msg='سفارش فرستاده شد';break;
    case 'payment':col='payments';data={amount:+v.amount,date:v.date,note:v.note,branch:myBranch(),by:me.id,confirmed:false};msg='پرداخت ثبت شد و منتظر تأیید است';break;
    case 'create':{if(!db){toast('اتصال به سرور برقرار نیست');return}
      await write(()=>createBusiness(v),'پنل ساخته شد');return}
    case 'person':col='people';data={name:v.name,role:v.role,kind:v.kind||'employee',title:v.title||'',phone:v.phone||'',payType:v.payType||'',pay:+v.pay||0,commission:v.payType==='درصدی'?(+v.pay||0):0,branch:v.branch||''};msg=(v.kind==='specialist'?'متخصص':'کارمند')+' اضافه شد';break;
    case 'item':col=(TEMPLATES[ws.type]||{}).items||'services';data={name:v.name,price:+v.price||0};if(['shop','retail','repair'].includes(ws.type)){data.stock=+v.stock||0;data.min=+v.min||0}if(APPT_ROLES[ws.type]&&col==='services')data.dur=Math.max(5,+v.dur||30);if(col==='menu'){data.cat='سایر';data.available=true}break;
    case 'inv':col=v.col;data={name:v.name,stock:+v.stock||0,min:+v.min||0,unit:v.unit||'',price:+v.price||0};if(v.cost)data.cost=+v.cost||0;break;
    case 'member':{const ph=normPh(v.phone);if(!ph){toast('شماره موبایل درست نیست');return}if(state.members.some(m=>normPh(m.phone)===ph)){toast('این شماره قبلاً عضو است');return}
      col='members';data={name:v.name,phone:ph,birthday:v.bm&&v.bd?(+v.bm)+'-'+(+v.bd):'',note:v.note||'',redeemed:0,wallet:0,joinedAt:TODAY};msg='به باشگاه اضافه شد';break}
    case 'recipe':{const src=costSrc(),m=src.items.find(x=>x.id===v.mid),i=invItem(v.iid),q=+toEn(v.qty)||0;if(!m||!i||!(q>0)){toast('ماده و مقدار را بنویس');return}
      const base=q/subU(i.unit)[1], rc=[...(m.recipe||[])], k=rc.findIndex(l=>l.iid===i.id);
      if(k>=0)rc[k]={...rc[k],qty:base};else rc.push({iid:i.id,qty:base});
      ui.openRecipe=m.id;
      const ok=await write(()=>D(src.col+'/'+m.id).update({recipe:rc,updatedAt:now}),i.name+' به '+m.name+' اضافه شد');if(ok)resetForm(f);return}
    case 'purchase':{if(!db){toast('اتصال به سرور برقرار نیست');return}
      const qty=+toEn(v.qty)||0,total=+toEn(v.total)||0;if(!(qty>0)){toast('مقدار خرید را بنویس');return}
      if(v.iid==='__new'&&!v.name){toast('نام قلم جدید را بنویس');return}
      state._openAdd='buy';
      const ok=await write(async()=>{let iid=v.iid,name=(invItem(iid)||{}).name,unit=(invItem(iid)||{}).unit||'';
        if(iid==='__new'||!iid){const r=await C('inventory').add({name:v.name,unit:v.unit||'عدد',stock:0,min:0,cost:0,price:0,createdAt:now});iid=r.id;name=v.name;unit=v.unit||'عدد'}
        await C('purchases').add({date:v.date||TODAY,iid,name,unit,qty,total,supplier:v.supplier||'',by:me.id,createdAt:now});
        if(v.toCosts&&total)await C('costs').add({title:'خرید '+name+' ('+fmtQ(qty)+' '+unit+')',amount:total,category:'خرید و تأمین',date:v.date||TODAY,by:me.id,createdAt:now})},'خرید ثبت شد و انبار به‌روز شد');
      if(ok)resetForm(f);return}
    case 'menuitem':col='menu';data={name:v.name,price:+v.price||0,cat:v.cat||'سایر',available:true};break;
    case 'check':col='checks';data={party:v.party,amount:+v.amount||0,due:v.due,kind:v.kind,note:v.note,paid:false};break;
    case 'ledger':col='ledger';data={name:v.name,phone:v.phone,amount:(v.type==='pay'?-1:1)*(+v.amount||0),date:TODAY,note:v.note||(v.type==='pay'?'دریافت':'خرید نسیه'),by:me.id};msg=v.type==='pay'?'دریافت ثبت شد':'نسیه ثبت شد';break;
    case 'job':{const n=state.jobs.reduce((a,j)=>Math.max(a,+j.code||0),1000)+1;col='jobs';data={code:String(n),date:TODAY,customer:v.customer,phone:v.phone,device:v.device,problem:v.problem,tech:v.tech,due:v.due,estimate:+v.estimate||0,deposit:+v.deposit||0,price:0,partsCost:0,status:'پذیرش‌شده',paid:false,note:'',by:me.id};msg=r=>'قبض شماره '+fmtN((r&&r.code)||n)+' ثبت شد';break}
    case 'forder':{if(!db){toast('اتصال به سرور برقرار نیست');return}
      const items=Object.keys(ui.cart).filter(k=>ui.cart[k]>0).map(id=>{const m=state.menu.find(x=>x.id===id);return m?{mid:id,name:m.name,qty:ui.cart[id],price:+m.price||0}:null}).filter(Boolean);
      if(!items.length){toast('اول از منو انتخاب کن');return}
      if(v.pay==='نسیه'&&!v.customer){toast('برای نسیه نام مشتری را بنویس');return}
      const ok=await write(()=>C('forders').add({date:TODAY,time:nowTime(),kind:v.kind,table:v.table,items,note:v.note,pay:v.pay,paid:!!v.pay&&v.pay!=='نسیه',...(v.customer?{customer:v.customer,phone:v.phone||''}:{}),status:'ثبت‌شده',by:me.id,createdAt:now}),v.pay==='نسیه'?'سفارش به حساب '+v.customer+' ثبت شد':'سفارش ثبت شد');
      if(ok){ui.cart={};render()}return}
    case 'rsale':{if(!db){toast('اتصال به سرور برقرار نیست');return}
      const items=Object.keys(ui.cart).filter(k=>ui.cart[k]>0).map(id=>{const p=state.products.find(x=>x.id===id);return p?{pid:id,name:p.name,qty:ui.cart[id],price:+p.price||0,cost:+p.cost||0}:null}).filter(Boolean);
      const gross=items.length?items.reduce((a,i)=>a+i.qty*i.price,0):+v.amount||0, discount=Math.max(0,+v.discount||0), amount=gross-discount;
      if(!gross){toast('مبلغ را بنویس');return}
      if(discount>gross){toast('تخفیف از مبلغ بیشتر است');return}
      if(v.method==='نسیه'&&!v.customer){toast('برای نسیه نام مشتری را بنویس');return}
      const ok=await write(async()=>{await C('rsales').add({date:TODAY,time:nowTime(),items,amount:gross,discount,method:v.method,customer:v.customer||'',by:me.id,createdAt:now});
        if(v.method==='نسیه')await C('ledger').add({name:v.customer,phone:'',amount,date:TODAY,note:'خرید نسیه',by:me.id,createdAt:now})},'فروش ثبت شد');
      if(ok){ui.cart={};resetForm(f);render()}return}
    case 'sorder':{
      if(!db){toast('اتصال به سرور برقرار نیست');return}
      const items=[1,2,3].map(n=>{const p=state.products.find(x=>x.id===v['p'+n]);return p?{pid:p.id,name:p.name,qty:Math.max(1,+toEn(v['q'+n])||1),price:+p.price||0}:null}).filter(Boolean);
      if(!items.length){toast('حداقل یک محصول انتخاب کن');return}
      const fee=+v.fee||0;
      const ok=await write(()=>C('sorders').add({date:TODAY,customer:v.customer,phone:v.phone,city:v.city,channel:v.channel,items,ship:v.ship,fee,status:v.status||'جدید',tracking:'',by:me.id,createdAt:now}),'سفارش ثبت شد');
      if(ok)resetForm(f);return}
    case 'car':{const n=state.cars.reduce((a,c)=>Math.max(a,+c.code||0),100)+1;const partners=[1,2].map(k=>({id:v['p'+k],share:+v['s'+k]||0})).filter(x=>x.id&&x.share);
      col='cars';data={code:String(n),make:v.make,model:v.model,year:+toEn(v.year)||0,km:+v.km||0,color:v.color,body:v.body,own:v.own,buyPrice:+v.buyPrice||0,price:+v.price||0,consignor:v.consignor||'',consignorPhone:v.consignorPhone||'',plate:v.plate||'',partners,expenses:[],note:v.note||'',status:'موجود',date:TODAY,by:me.id};msg=r=>'ماشین '+fmtN((r&&r.code)||n)+' ثبت شد';break}
    case 'lead':col='clients';data={name:v.name,phone:v.phone,want:v.want,budget:+v.budget||0,yearMin:+toEn(v.yearMin)||0,agent:v.agent||me.id,note:v.note,status:'فعال',date:TODAY,by:me.id};msg='مشتری ثبت شد';break;
    case 'cvisit':{const c=state.cars.find(x=>x.id===v.car);if(!c){toast('ماشین را انتخاب کن');return}col='visits';data={date:v.date||TODAY,time:v.time,car:c.id,carTitle:fmtN(c.code)+' · '+carTitle(c),client:v.client,agent:me.id,note:v.note,result:'برنامه‌ریزی‌شده',by:me.id};msg='ثبت شد';break}
    case 'cdeal':{if(!db){toast('اتصال به سرور برقرار نیست');return}
      const c=state.cars.find(x=>x.id===v.car);if(!c){toast('ماشین را انتخاب کن');return}
      const price=+v.price||+c.price||0, com=+v.commission||0;
      const profit=c.own==='امانی'?com-carExp(c):price-carCost(c)+com;
      const lead=state.clients.find(x=>x.name===v.buyer&&x.status==='فعال');
      const ok=await write(async()=>{await C('cdeals').add({date:v.date||TODAY,car:c.id,title:fmtN(c.code)+' · '+carTitle(c),buyer:v.buyer,phone:v.phone||(lead&&lead.phone)||'',price,method:v.method,commission:com,profit,agent:v.agent||me.id,agentShare:+v.agentShare||0,docs:{},by:me.id,createdAt:now});
        await D('cars/'+c.id).update({status:'فروخته شد',soldPrice:price,soldOn:v.date||TODAY,updatedAt:now});
        if(lead)await D('clients/'+lead.id).update({status:'خرید کرد',updatedAt:now})},'فروش ثبت شد');
      if(ok){ui.sellCar=null;resetForm(f)}return}
    case 'plan':{if(!db){toast('اتصال به سرور برقرار نیست');return}
      const items=parsePlanItems(v.items);if(!items.length){toast('حداقل یک درمان بنویس');return}
      const ok=await write(async()=>{let c=state.clients.find(x=>x.name===v.client);let cid=c&&c.id;
        if(!cid){const ref=await C('clients').add({name:v.client,phone:v.phone||'',note:'',fileNo:String(1000+state.clients.length+1),createdAt:now});cid=ref.id}
        await C('plans').add({clientId:cid,clientName:v.client,phone:v.phone||(c&&c.phone)||'',dentist:v.dentist||'',date:TODAY,items,discount:+v.discount||0,payments:+v.prepay?[{date:TODAY,amount:+v.prepay,by:me.id}]:[],status:'در حال درمان',note:v.note||'',by:me.id,createdAt:now})},'طرح درمان ثبت شد');
      if(ok)resetForm(f);return}
    case 'gitem':col='products';data={name:v.name,weight:toNum(v.weight),karat:+v.karat||750,wage:toNum(v.wage),stock:+v.stock||0,min:0};if(v.buyRate)data.buyRate=+v.buyRate||0;if(v.buyWage)data.buyWage=toNum(v.buyWage);break;
    case 'gsale':{if(!db){toast('اتصال به سرور برقرار نیست');return}
      const c=goldCalc(v);if(!toNum(v.weight)||!c.amount){toast('وزن و نرخ را بنویس');return}
      if(v.method==='نسیه'&&!v.customer){toast('برای نسیه نام مشتری را بنویس');return}
      const p=state.products.find(x=>x.id===v.pid);
      const ok=await write(async()=>{await C('gsales').add({kind:'فروش',date:TODAY,time:nowTime(),pid:p?p.id:'',name:v.name||(p&&p.name)||'',weight:toNum(v.weight),karat:+v.karat||750,rate:+v.rate||0,wage:toNum(v.wage),profit:toNum(v.profit),tax:toNum(v.tax),wageAmt:c.wageAmt,profitAmt:c.profitAmt,taxAmt:c.taxAmt,amount:c.amount,method:v.method,customer:v.customer||'',by:me.id,createdAt:now,...(p&&+p.buyRate?{buyRate:+p.buyRate,...(p.buyWage!==undefined?{buyWage:+p.buyWage}:{})}:{})});
        if(v.method==='نسیه')await C('ledger').add({name:v.customer,phone:'',amount:c.amount,date:TODAY,note:'خرید طلا',by:me.id,createdAt:now})},'فاکتور '+fmtN(c.amount)+' تومان ثبت شد');
      if(ok){resetForm(f);render()}return}
    case 'gbuy':{const w=toNum(v.weight);col='gsales';data={kind:'خرید',date:TODAY,time:nowTime(),name:'طلای کهنه',weight:w,karat:+v.karat||750,rate:+v.rate||0,amount:Math.round(w*(+v.rate||0)*((+v.karat||750)/750)/1000)*1000,customer:v.customer||'',note:v.note||'',by:me.id};if(!data.amount){toast('وزن و نرخ را بنویس');return}msg='خرید '+fmtG(w)+' گرم ثبت شد';break}
    case 'unit':{const no=toEn(v.no);if(state.units.some(u=>toEn(u.no)===no)){toast('این شماره واحد قبلاً ثبت شده');return}
      col='units';data={no:v.no,floor:v.floor||'',area:+toEn(v.area)||0,occ:v.occ,owner:v.owner||'',ownerPhone:normPh(v.ownerPhone)||v.ownerPhone||'',resident:v.occ==='خالی'?'':(v.resident||''),residentPhone:v.occ==='خالی'?'':(normPh(v.residentPhone)||v.residentPhone||''),biz:v.biz||'',people:+toEn(v.people)||0,parking:+toEn(v.parking)||0,fixed:+toEn(v.fixed)||0};msg=uName(data)+' ثبت شد';break}
    case 'ticket':col='tickets';data={title:v.title,unit:v.unit||'',to:v.to||'',note:v.note||'',status:'جدید',date:TODAY,cost:0,by:me.id};msg='درخواست ثبت شد';break;
    case 'duepart':{const dd=state.dues.find(x=>x.id===v.id);const a=+toEn(v.amount)||0;if(!dd||!(a>0))return;const tot=(+dd.paidAmt||0)+a;
      const ok=await write(()=>D('dues/'+dd.id).update(tot>=(+dd.amount||0)?{paid:true,paidAmt:+dd.amount||0,paidOn:TODAY,updatedAt:now}:{paidAmt:tot,paidOn:TODAY,updatedAt:now}),tot>=(+dd.amount||0)?'کامل پرداخت شد':'علی‌الحساب ثبت شد');if(ok){ui.duePart=null;render()}return}
    case 'notice':{const sms=v.sms==='on';const ok=await write(()=>C('notices').add({title:v.title,text:v.text,date:TODAY,sms,by:me.id,createdAt:now}),'اطلاعیه منتشر شد');if(!ok)return;resetForm(f);
      if(sms){const to=[...new Map(state.units.map(u=>payer(u)).filter(p=>normPh(p.phone)).map(p=>[normPh(p.phone),{phone:normPh(p.phone),name:p.name}])).values()];
        try{const r=await smarto.sms.send({ws:ws.id,to,text:v.title+'\n'+v.text,kind:'service',segment:'اطلاعیه'});toast('اطلاعیه برای '+fmtN(r.count||to.length)+' نفر پیامک شد')}catch(e){toast(e.code==='quota'?'سهمیه پیامک این ماه تمام شده':'پیامک فرستاده نشد')}}
      return}
    case 'listing':{const n=state.listings.reduce((a,l)=>Math.max(a,+l.code||0),100)+1;col='listings';data={code:String(n),deal:v.deal,kind:v.kind,region:v.region,area:+v.area||0,rooms:+v.rooms||0,price:+v.price||0,deposit:+v.deposit||0,rent:+v.rent||0,owner:v.owner,ownerPhone:v.ownerPhone,agent:v.agent||me.id,note:v.note,status:'فعال',date:TODAY,by:me.id};msg=r=>'فایل '+fmtN((r&&r.code)||n)+' ثبت شد';break}
    case 'buyer':col='clients';data={name:v.name,phone:v.phone,want:v.want,kind:v.kind,region:v.region,budget:+v.budget||0,deposit:+v.deposit||0,rent:+v.rent||0,agent:v.agent||me.id,note:v.note,status:'فعال',date:TODAY,by:me.id};msg='مشتری ثبت شد';break;
    case 'visit':{const l=state.listings.find(x=>x.id===v.listing);if(!l){toast('فایل را انتخاب کن');return}col='visits';data={date:v.date||TODAY,time:v.time,listing:l.id,listingTitle:fmtN(l.code)+' · '+lTitle(l),client:v.client,agent:v.agent||me.id,note:v.note,result:'برنامه‌ریزی‌شده',by:me.id};msg='بازدید ثبت شد';break}
    case 'deal':{if(!db){toast('اتصال به سرور برقرار نیست');return}
      const l=state.listings.find(x=>x.id===v.listing);if(!l){toast('فایل را انتخاب کن');return}
      const cl=state.clients.find(x=>x.name===v.client&&x.status==='فعال');
      const ok=await write(async()=>{await C('deals').add({date:v.date||TODAY,listing:l.id,title:fmtN(l.code)+' · '+lTitle(l),kind:l.deal,client:v.client,amount:+v.amount||(isRent(l)?+l.deposit:+l.price)||0,rent:+v.rent||(isRent(l)?+l.rent||0:0),commission:+v.commission||0,agent:v.agent||me.id,agentShare:+v.agentShare||0,endDate:v.endDate||'',paid:false,by:me.id,createdAt:now});
        await D('listings/'+l.id).update({status:'قرارداد شد',updatedAt:now});
        if(cl)await D('clients/'+cl.id).update({status:'به نتیجه رسید',updatedAt:now})},'قرارداد ثبت شد');
      if(ok)resetForm(f);return}
    case 'client':col='clients';data={name:v.name,phone:v.phone,note:v.note,fileNo:isMed()?String(1000+state.clients.length+1):''};break;
    case 'appt':{
      if(!db){toast('اتصال به سرور برقرار نیست');return}
      const sv=state.services.find(x=>x.id===v.service);
      const ok=await write(async()=>{let c=clientByPhone(v.phone)||state.clients.find(x=>x.name===v.client);let cid=c&&c.id;
        if(!cid){const ref=await C('clients').add({name:v.client,phone:normPh(v.phone)||v.phone||'',note:'',fileNo:isMed()?String(1000+state.clients.length+1):'',createdAt:now});cid=ref.id}
        else if(v.phone&&!c.phone)await D('clients/'+cid).update({phone:normPh(v.phone)||v.phone,updatedAt:now});
        await C('appointments').add({date:v.date,time:v.time,clientId:cid,clientName:c?c.name:v.client,serviceId:v.service,serviceName:sv?sv.name:'',staff:v.staff,price:+v.price||(sv?+sv.price:0),status:'رزرو',paid:false,note:'',by:me.id,createdAt:now,...(v.force==='on'?{force:true}:{})})},'نوبت ثبت شد');
      if(ok){ui.apptClash=null;resetForm(f);render()}else if(lastErr&&lastErr.code==='slot_taken'){ui.apptClash=lastErr.data||{};render()}return}
    default:return;
  }
  data.createdAt=now;
  const ok=await write(()=>C(col).add(data),msg);
  if(ok)resetForm(f);
});
let lastErr=null;
async function write(fn,msg){
  if(!db){toast('اتصال به سرور برقرار نیست');return false}
  lastErr=null;
  try{const r=await fn();toast(typeof msg==='function'?msg(r):msg);return true}catch(err){lastErr=err;toast(err&&err.code==='slot_taken'?'این ساعت با نوبت '+(err.data&&err.data.time||'')+(err.data&&err.data.client?' ('+err.data.client+')':'')+' تداخل دارد':err&&err.code==='preview'?'در حالت نمایش از نگاه همکار چیزی ثبت نمی‌شود':err&&err.code==='login_required'?'اول وارد حسابت شو':err&&err.code==='subscription_expired'?'اشتراک پنل تمام شده؛ اول تمدید کن':err&&err.data&&err.data.error==='needs_approval'?'این کار تأیید مدیر می‌خواهد؛ درخواست بفرست':err&&err.data&&err.data.error==='discount_limit'?'این تخفیف از سقف تو بیشتر است؛ مدیر باید ثبتش کند':err&&err.data&&err.data.error==='plan_required'?'این بخش در پلن Pro و VIP است':err&&err.data&&err.data.error==='multi_needs_pro'?'برای پنل دوم، یکی از پنل‌هایت باید Pro یا VIP باشد':err&&err.code==='permission_denied'?(ws&&ws.example?'این نمونه فقط برای تماشاست':'اجازه این کار را نداری'):'ذخیره نشد، دوباره امتحان کن');return false}
}

// ---------- boot ----------
let myPhone=null, myHasPw=false, loginStep={phone:'',sent:false,next:null,mode:'login'}, reqUnsub=null, wsFirst=true;
function subscribeAccountData(){
  if(reqUnsub){reqUnsub();reqUnsub=null}needReqs=[];
  if(myUid)reqUnsub=db.collection('requests').onSnapshot(snap=>{needReqs=snap.docs.map(d=>({id:d.id,...d.data()}));if(!ws&&!(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('form[data-form=plan]')))render()},()=>{});
}
let adminLocked=false, adminTotp=false;
async function loadAccount(){
  let u={id:null};try{u=await smarto.me()}catch(e){}
  myUid=u.id||null;myPhone=u.phone||null;myHasPw=!!u.hasPassword;amOwner=!!u.isAdmin;adminLocked=!!u.adminLocked;adminTotp=!!u.adminTotp;renderAcct();
}
function renderAcct(){const b=document.getElementById('acct');b.hidden=false;b.textContent=myUid?'حساب من':'ورود'}
render();
(async()=>{
  db=window.smarto.db;smarto.start();
  await loadAccount();
  subscribeAccountData();
  db.collection('jobtypes').onSnapshot(snap=>{jobTypes=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(a.createdAt||0)-(b.createdAt||0));if(!ws)render()},()=>{});
  db.collection('workspaces').onSnapshot(snap=>{workspaces=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(a.order||0)-(b.order||0)||(a.createdAt||0)-(b.createdAt||0));
    if(wsFirst){wsFirst=false;if(DEMO_ID){openDemo(DEMO_ID);return}const last=!pageView()&&workspaces.find(x=>x.id===ls.get('ws'));if(last){openWs(last);return}}
    if(ws){const w=workspaces.find(x=>x.id===ws.id);if(w)ws=w;else if(!ws.creating&&!ws._demo){closeWs();return}renderWs()}else render()},()=>{toast('خطا در خواندن داده‌ها')});
})();
async function afterLogin(){
  await loadAccount();smarto.reconnect();subscribeAccountData();
  const next=loginStep.next;loginStep={phone:'',sent:false,next:null,mode:'login'};
  uiView=next||'landing';render();window.scrollTo({top:0});
}
function needLogin(next){loginStep={phone:'',sent:false,next,mode:'login'};uiView='login';render();window.scrollTo({top:0})}
function scrLogin(){
  const m=loginStep.mode||'login';
  const phone=`<label class="full">شماره موبایل<input id="lg-phone" name="phone" inputmode="tel" autocomplete="tel" placeholder="0912…" required value="${esc(loginStep.phone)}"></label>`;
  const tabs=`<div class="seg" role="group"><button data-lgmode="login" aria-pressed="${m==='login'}">ورود</button><button data-lgmode="signup" aria-pressed="${m==='signup'}">ثبت‌نام</button></div>`;
  let body;
  if(m==='code')body=loginStep.sent?`<form class="f card" data-form="verify" style="padding:14px">
      <p class="full small muted" style="margin:0">کد ۵ رقمی به ${esc(loginStep.phone)} فرستاده شد.</p>
      <label class="full">کد ورود<input id="lg-code" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="5" required></label>
      <button class="btn full">ورود</button>
      <button type="button" class="lnk full" data-relogin="1">تغییر شماره یا ارسال دوباره</button></form>`
    :`<form class="f card" data-form="otp" style="padding:14px">${phone}<button class="btn full">دریافت کد</button></form>`;
  else if(m==='signup')body=`<form class="f card" data-form="pwsignup" style="padding:14px">${phone}
      <label class="full">رمز عبور (حداقل ۶ حرف یا رقم)<input id="lg-pw" name="password" type="password" autocomplete="new-password" minlength="6" required></label>
      <label class="full">تکرار رمز<input id="lg-pw2" name="password2" type="password" autocomplete="new-password" minlength="6" required></label>
      <label class="full">کد دعوت<input id="lg-code" name="code" inputmode="numeric" autocomplete="off" placeholder="12345-67890" dir="ltr" required></label>
      <p class="full small muted" style="margin:0">ثبت‌نام در مدیرت فعلاً با دعوت است. صاحب کسب‌وکار کد را از پشتیبانی مدیرت می‌گیرد، و کارمند از صاحب کسب‌وکارش.</p>
      <button class="btn full">ساخت حساب</button></form>`;
  else body=`<form class="f card" data-form="pwlogin" style="padding:14px">${phone}
      <label class="full">رمز عبور<input id="lg-pw" name="password" type="password" autocomplete="current-password" required></label>
      <button class="btn full">ورود</button></form>
    <p class="small muted" style="margin:0">رمزت را فراموش کرده‌ای؟ به پشتیبانی مدیرت پیام بده تا یک رمز موقت برایت بسازد.</p>`;
  return `
  <div class="row"><h2>${m==='signup'?'ثبت‌نام':'ورود'}</h2><button class="lnk" data-landing="1">انصراف</button></div>
  <p class="muted" style="margin:0">با شماره موبایل و رمز عبور وارد شو. اگر صاحب کسب‌وکار برایت کد دعوت فرستاده، آن را هنگام ثبت‌نام بزن؛ اگر از قبل حساب داری، بعد از ورود در «حساب من» واردش کن.</p>
  ${m==='code'?'':tabs}${body}
  <button class="lnk" data-lgmode="${m==='code'?'login':'code'}" style="justify-self:start">${m==='code'?'ورود با رمز عبور':'ورود با کد پیامکی'}</button>`;
}
function scrAccount(){
  const mine=workspaces.filter(w=>w._access==='owner'||w._access==='member');
  return `
  <div class="row"><h2>حساب من</h2><button class="lnk" data-landing="1">بازگشت</button></div>
  <section class="card"><div class="row"><span class="t">${esc(myPhone||'')}</span>${amOwner?'<span class="pill p-info">مدیر سامانه</span>':''}</div>
    <div class="m">${fmtN(mine.length)} کسب‌وکار</div></section>
  <section class="card"><h3>${myHasPw?'تغییر رمز عبور':'ساخت رمز عبور'}</h3>${myHasPw?'':'<p class="small muted" style="margin:0">برای این حساب هنوز رمزی نساخته‌ای. با رمز، دفعه بعد با شماره و رمز وارد می‌شوی.</p>'}
    <form class="f" data-form="setpw" style="padding:0">
      ${myHasPw?'<label class="full">رمز فعلی<input id="pw-cur" name="current" type="password" autocomplete="current-password" required></label>':''}
      <label>رمز جدید<input id="pw-new" name="next" type="password" autocomplete="new-password" minlength="6" required></label>
      <label>تکرار رمز جدید<input id="pw-new2" name="next2" type="password" autocomplete="new-password" minlength="6" required></label>
      <button class="btn full">ذخیره رمز</button></form>
    ${myHasPw?'<p class="small muted" style="margin:0">با تغییر رمز، حسابت روی دستگاه‌های دیگر خارج می‌شود.</p>':''}</section>
  <section class="card"><h3>پیوستن به تیم یک کسب‌وکار</h3><p class="small muted" style="margin:0">کد دعوتی را که صاحب کسب‌وکار برایت فرستاده وارد کن. کد فقط برای همان شماره‌ای کار می‌کند که در تیم ثبت شده است.</p>
    <form class="f" data-form="joinws" style="padding:0"><label class="full">کد دعوت<input id="jw-code" name="code" inputmode="numeric" autocomplete="off" placeholder="12345-67890" dir="ltr" required></label><button class="btn full">پیوستن</button></form></section>
  ${adminLocked?`<section class="card"><h3>ورود دومرحله‌ای مدیر سامانه</h3><p class="small muted" style="margin:0">برای باز شدن پنل مدیریت، کد ۶ رقمی برنامه احراز هویت (مثل Google Authenticator) را بزن. تا ۱۲ ساعت دوباره نمی‌پرسد.</p>
    <form class="f" data-form="totpverify" style="padding:0"><label class="full">کد ۶ رقمی<input id="tv-code" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="7" dir="ltr" required></label><button class="btn full">تأیید</button></form></section>`:''}
  ${amOwner?'<button class="btn" data-admin="1" style="justify-self:start">پنل مدیریت سامانه</button>':''}
  <button class="btn" data-logout="1" style="justify-self:start;background:var(--bad)">خروج از حساب</button>`;
}
// A private demo (/d/<id>) is not in the workspaces list; it is read once from its link.
const DEMO_ID=(location.pathname.match(/^\/d\/([A-Za-z0-9]{6,40})$/)||[])[1]||'';
async function openDemo(id){try{const r=await smarto.demo(id);openWs({id:r.id,...r.data,_demo:true})}catch(e){history.replaceState(null,'','/');toast('این دمو پیدا نشد');render()}}
function openWs(w){
  unsubs.forEach(u=>{try{u()}catch(e){}});unsubs=[];ws=w;ls.set('ws',w.id);resetState();loaded=new Set();me=null;ui.screen=null;ui.taskTab='received';ui.taskCat='همه';ui.day=TODAY;ui.staffF='همه';ui.q='';ui.ost='همه';ui.jst='باز';ui.cart={};ui.mcat='';ui.source='all';ui.ldeal='همه';ui.lst='فعال';ui.lmine=false;ui.cst='فعال';ui.pst='در حال درمان';ui.cst2='موجود';ui.sellCar=null;armed=null;
  const cols=colsFor(w.type);
  render();
  cols.forEach(c=>unsubs.push(C(c).onSnapshot(snap=>{if(!ws||ws.id!==w.id)return;state[c]=snap.docs.map(d=>({id:d.id,...d.data()}));loaded.add(c);if(loaded.size>=2)render()},()=>toast('خطا در خواندن داده‌ها'))));
}
document.getElementById('back').addEventListener('click',closeWs);
document.getElementById('wsSwitch').addEventListener('change',e=>{const v=e.target.value;if(v==='+'){closeWs();uiView='create';createTeam='2-5';render();window.scrollTo({top:0});return}const w=workspaces.find(x=>x.id===v);if(w&&(!ws||w.id!==ws.id)){openWs(w);window.scrollTo({top:0})}});
document.getElementById('acct').addEventListener('click',()=>{if(ws)closeWs();if(!myUid)needLogin(null);else{uiView='account';render();window.scrollTo({top:0})}});
document.getElementById('clubBtn').addEventListener('click',()=>{ui.screen='club';armed=null;smsInfo=null;render();window.scrollTo({top:0})});
document.getElementById('gear').addEventListener('click',()=>{ui.screen='settings';armed=null;render();window.scrollTo({top:0})});
(()=>{
})();
