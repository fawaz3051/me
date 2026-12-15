export interface Fixture {
  a: string;
  b: string;
  c: string;
  v: string;
  ts?: string;
  lab: string;
  tm: string;
}

export interface LastMatch {
  a: string;
  b: string;
  score: string;
  comp: string;
}

export interface LeagueRow {
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  pts: number;
}

export interface AsiaRow {
  team: string;
  pts: number;
}

export interface ScorerRow {
  player: string;
  team: string;
  goals: number;
}

export interface CupStep {
  round: string;
  detail: string;
  status: 'done' | 'now' | 'upcoming';
}

export interface NewsItem {
  title: string;
  summary: string;
  source: string;
}

export interface SquadGroup {
  position: string;
  players: { name: string; number: number; injured?: boolean }[];
}

export const FIXTURES: Fixture[] = [
  {
    a: 'الهلال',
    b: 'أبها',
    c: 'روشن · ج16',
    v: 'المملكة أرينا',
    ts: '2026-12-17T19:00:00+03:00',
    lab: 'الخميس 17 ديسمبر',
    tm: '7:00 م',
  },
  {
    a: 'الهلال',
    b: 'الرياض',
    c: 'روشن · مؤجلة',
    v: '',
    lab: 'الاثنين 21 ديسمبر',
    tm: 'الموعد يُعلن',
  },
  {
    a: 'الهلال',
    b: 'الحزم',
    c: 'كأس الملك · 16',
    v: 'المملكة أرينا',
    ts: '2027-01-11T20:00:00+03:00',
    lab: 'الاثنين 11 يناير',
    tm: '8:00 م',
  },
  {
    a: 'الأهلي',
    b: 'الهلال',
    c: 'روشن · كلاسيكو',
    v: '',
    lab: 'الجمعة 22 يناير',
    tm: 'الموعد يُعلن',
  },
  {
    a: 'الوصل',
    b: 'الهلال',
    c: 'أبطال آسيا · ج7',
    v: 'زعبيل',
    ts: '2027-02-09T20:00:00+03:00',
    lab: 'الثلاثاء 9 فبراير',
    tm: '8:00 م',
  },
  {
    a: 'الهلال',
    b: 'باختاكور',
    c: 'أبطال آسيا · ج8',
    v: 'المملكة أرينا',
    ts: '2027-02-15T22:15:00+03:00',
    lab: 'الاثنين 15 فبراير',
    tm: '10:15 م',
  },
  {
    a: 'الهلال',
    b: 'النصر',
    c: 'روشن · ج34',
    v: 'المملكة أرينا',
    lab: 'السبت 29 مايو',
    tm: '',
  },
];

export const LAST_MATCHES: LastMatch[] = [
  { a: 'الخلود', b: 'الهلال', score: '2-2', comp: 'روشن · 11 ديسمبر' },
  { a: 'الهلال', b: 'العين', score: '1-0', comp: 'أبطال آسيا · 7 ديسمبر' },
  { a: 'الهلال', b: 'الفتح', score: '2-0', comp: 'روشن · 29 أكتوبر' },
];

export const LEAGUE_TABLE: LeagueRow[] = [
  { team: 'الهلال', played: 14, won: 12, drawn: 1, lost: 1, gf: 40, ga: 12, pts: 37 },
  { team: 'النصر', played: 15, won: 12, drawn: 1, lost: 2, gf: 33, ga: 15, pts: 37 },
  { team: 'القادسية', played: 15, won: 11, drawn: 1, lost: 3, gf: 36, ga: 14, pts: 34 },
  { team: 'الأهلي', played: 15, won: 10, drawn: 1, lost: 4, gf: 37, ga: 23, pts: 31 },
  { team: 'الاتحاد', played: 14, won: 8, drawn: 5, lost: 1, gf: 25, ga: 14, pts: 29 },
  { team: 'نيوم', played: 15, won: 7, drawn: 2, lost: 6, gf: 19, ga: 14, pts: 23 },
  { team: 'الاتفاق', played: 15, won: 6, drawn: 4, lost: 5, gf: 21, ga: 22, pts: 22 },
  { team: 'الشباب', played: 14, won: 5, drawn: 5, lost: 4, gf: 23, ga: 17, pts: 20 },
  { team: 'الخلود', played: 15, won: 5, drawn: 5, lost: 5, gf: 25, ga: 31, pts: 20 },
  { team: 'الدرعية', played: 15, won: 4, drawn: 5, lost: 6, gf: 13, ga: 19, pts: 17 },
  { team: 'الخليج', played: 15, won: 3, drawn: 7, lost: 5, gf: 18, ga: 26, pts: 16 },
  { team: 'الفيحاء', played: 15, won: 3, drawn: 6, lost: 6, gf: 20, ga: 24, pts: 15 },
  { team: 'الفيصلي', played: 15, won: 3, drawn: 5, lost: 7, gf: 19, ga: 29, pts: 14 },
  { team: 'الحزم', played: 15, won: 3, drawn: 4, lost: 8, gf: 21, ga: 25, pts: 13 },
  { team: 'الرياض', played: 14, won: 3, drawn: 4, lost: 7, gf: 13, ga: 32, pts: 13 },
  { team: 'التعاون', played: 15, won: 1, drawn: 6, lost: 8, gf: 9, ga: 24, pts: 9 },
  { team: 'الفتح', played: 15, won: 2, drawn: 3, lost: 10, gf: 13, ga: 30, pts: 9 },
  { team: 'أبها', played: 15, won: 0, drawn: 5, lost: 10, gf: 9, ga: 23, pts: 5 },
];

export const ASIA_TABLE: AsiaRow[] = [
  { team: 'القادسية', pts: 14 },
  { team: 'العين', pts: 13 },
  { team: 'الهلال', pts: 13 },
  { team: 'استقلال', pts: 11 },
  { team: 'الوصل', pts: 9 },
  { team: 'النصر', pts: 9 },
  { team: 'شباب الأهلي', pts: 9 },
  { team: 'الأهلي', pts: 8 },
  { team: 'الشمال', pts: 8 },
  { team: 'الاتحاد', pts: 7 },
  { team: 'نفيتشي', pts: 6 },
  { team: 'القوة الجوية', pts: 6 },
  { team: 'السد', pts: 5 },
  { team: 'باختاكور', pts: 5 },
  { team: 'تراكتور', pts: 2 },
  { team: 'الغرافة', pts: 0 },
];

export const TOP_SCORERS_SUMMARY = [
  { label: 'إيفان توني · الأهلي', stat: '19 هدفًا' },
  { label: 'أولي واتكينز · الهلال', stat: '10 أهداف و6 تمريرات' },
  { label: 'دومينغيز · الخلود', stat: '10 أهداف' },
  { label: 'النصيري · الاتحاد', stat: '10 أهداف' },
];

export const CUP_STEPS: CupStep[] = [
  { round: 'دور الـ32', detail: 'فوز 2-0 على الرائد', status: 'done' },
  { round: 'دور الـ16', detail: 'الهلال × الحزم · 11 يناير 2027', status: 'now' },
  { round: 'ربع النهائي', detail: '1 و2 فبراير 2027', status: 'upcoming' },
  { round: 'نصف النهائي', detail: '4 و5 مايو 2027', status: 'upcoming' },
  { round: 'النهائي', detail: 'يُحدد موعده لاحقًا', status: 'upcoming' },
];

export const SCORERS_BY_COMP: Record<'roshn' | 'asia' | 'cup', ScorerRow[]> = {
  roshn: [
    { player: 'إيفان توني', team: 'الأهلي', goals: 19 },
    { player: 'كريستيانو رونالدو', team: 'النصر', goals: 11 },
    { player: 'أولي واتكينز', team: 'الهلال', goals: 10 },
    { player: 'يوسف النصيري', team: 'الاتحاد', goals: 10 },
    { player: 'جوليان دومينغيز', team: 'الخلود', goals: 10 },
  ],
  asia: [
    { player: 'برينس أمبيم', team: 'شنغهاي بورت', goals: 8 },
    { player: 'جوليان كينونيس', team: 'القادسية', goals: 7 },
    { player: 'أولي واتكينز', team: 'الهلال', goals: 5 },
    { player: 'حسين رحيمي', team: 'العين', goals: 5 },
    { player: 'برايان بيريا', team: 'كونج آن هانوي', goals: 5 },
    { player: 'نيكولاس خيمينيز', team: 'الوصل', goals: 4 },
    { player: 'مهدي طارمي', team: 'الوصل', goals: 4 },
    { player: 'جواو فيليكس', team: 'النصر', goals: 4 },
    { player: 'فراس البريكان', team: 'الأهلي', goals: 4 },
    { player: 'بغداد بونجاح', team: 'الشمال', goals: 4 },
    { player: 'ياسر أساني', team: 'الاستقلال', goals: 4 },
    { player: 'ماركوس جيليرمي', team: 'جوهور', goals: 4 },
    { player: 'راكوتوهاريمالالا', team: 'راتشابوري', goals: 4 },
    { player: 'ألكسندر تشافريتش', team: 'كاشيما', goals: 4 },
    { player: 'بيتر وود', team: 'نيوكاسل جيتس', goals: 4 },
  ],
  cup: [{ player: 'روبن نيفيز', team: 'الهلال', goals: 2 }],
};

export const HILAL_SCORERS = [
  { player: 'أولي واتكينز', detail: 'روشن 10 · آسيا 5' },
  { player: 'روبن نيفيز', detail: 'آسيا 2 · كأس الملك 2' },
  { player: 'سالم الدوسري', detail: 'آسيا 1' },
  { player: 'غابرييل مارتينيلي', detail: 'آسيا 1' },
  { player: 'ميلينكوفيتش سافيتش', detail: 'آسيا 1' },
];

export const TRANSFER_PLANS = [
  { label: 'الأجانب الثمانية', detail: 'تقارير: لا رحيل لأي منهم في يناير' },
  { label: 'أولويات التدعيم', detail: 'قلب الدفاع والهجوم، محليًا أو بلاعب من فئة المواليد' },
  { label: 'محمد قادر ميتي', detail: 'دراسة إعارته لاكتساب الخبرة' },
  { label: 'سايمون بوابري', detail: 'وضعه قيد التقييم وقد يرحل مع عرض مغرٍ' },
  { label: 'الأجانب مستقبلًا', detail: 'قرار رفع العدد إلى 16 لاعبًا قريب التطبيق' },
  { label: 'ملفات العقود', detail: 'تقارير عن مستقبل إنزاغي وكوليبالي وتجديد ناصر الدوسري' },
];

export const PAST_TRANSFERS = [
  { label: 'محمد قادر ميتي · من رين', detail: '30 مليون يورو' },
  { label: 'مراد هوساوي · من الخليج', detail: '8.3 مليون يورو' },
  { label: 'سلطان مندش · من التعاون', detail: '15 مليون ريال' },
  { label: 'جواو كانسيلو · من برشلونة', detail: 'إعارة 4 ملايين يورو' },
  { label: 'ريان الدوسري · من الخليج', detail: 'انتقال' },
  { label: 'كريم بنزيمة · من الاتحاد', detail: 'انضم في تلك النافذة' },
  { label: 'كايو → كورينثيانز', detail: 'إعارة' },
  { label: 'محمد القحطاني → التعاون', detail: 'إعارة' },
  { label: 'عبدالإله المالكي → الدرعية', detail: 'انتقال حر' },
];

export const CLUB_CARD = [
  { label: 'المدرب', detail: 'سيموني إنزاغي' },
  { label: 'القائد', detail: 'سالم الدوسري' },
  { label: 'الملعب', detail: 'المملكة أرينا · 26 ألف متفرج' },
  { label: 'التأسيس', detail: '1957' },
  { label: 'الموسم الماضي', detail: 'وصيف روشن بـ84 نقطة دون خسارة' },
  { label: 'كأس الملك', detail: 'حامل اللقب' },
  { label: 'آسيا للنخبة', detail: 'خرج من دور الـ16 الموسم الماضي' },
];

export const SEASON_STARS = [
  { label: 'أولي واتكينز · مهاجم', detail: '10 أهداف في روشن و5 في آسيا' },
  { label: 'روبن نيفيز · وسط', detail: 'هدفان في آسيا وهدفان في الكأس' },
  { label: 'جابرييل مارتينيلي · جناح', detail: 'هدف في آسيا' },
  { label: 'ميلينكوفيتش سافيتش · وسط', detail: 'هدف في آسيا' },
  { label: 'سالم الدوسري · جناح', detail: 'هدف في آسيا' },
  { label: 'كاليدو كوليبالي · مدافع', detail: 'ضمن الأجانب الثمانية' },
];

export const SQUAD: SquadGroup[] = [
  {
    position: 'حراس المرمى',
    players: [
      { name: 'ياسين بونو', number: 37 },
      { name: 'محمد العويس', number: 33 },
      { name: 'ريان الدوسري', number: 35 },
      { name: 'محمد الربيعي', number: 17 },
    ],
  },
  {
    position: 'الدفاع',
    players: [
      { name: 'خاليدو كوليبالي', number: 3 },
      { name: 'ثيو هيرنانديز', number: 19 },
      { name: 'حسان تمبكتي', number: 87 },
      { name: 'علي لاجامي', number: 78 },
      { name: 'متعب الحربي', number: 24 },
      { name: 'محمد الصرنوخ', number: 73 },
      { name: 'يوسف أكتشيشيك', number: 4 },
      { name: 'سعد المطيري', number: 44 },
      { name: 'مشعل الداود', number: 55 },
      { name: 'حمد اليامي', number: 0 },
    ],
  },
  {
    position: 'الوسط',
    players: [
      { name: 'روبن نيفيز', number: 8 },
      { name: 'ميلينكوفيتش سافيتش', number: 22 },
      { name: 'محمد كنو', number: 28 },
      { name: 'ناصر الدوسري', number: 6 },
      { name: 'سالم الدوسري', number: 29 },
      { name: 'مراد الهوساوي', number: 18 },
      { name: 'محمد محزري', number: 2, injured: true },
      { name: 'نواف الحبشي', number: 77 },
      { name: 'عبدالله العنزي', number: 93 },
      { name: 'صهيب الزيد', number: 96 },
    ],
  },
  {
    position: 'الهجوم',
    players: [
      { name: 'أولي واتكينز', number: 11 },
      { name: 'غابرييل مارتينيلي', number: 7 },
      { name: 'كريسينسيو سامرفيل', number: 38, injured: true },
      { name: 'محمد قادر ميتي', number: 75 },
      { name: 'سلطان مندش', number: 27 },
      { name: 'سايمون بوابري', number: 70, injured: true },
      { name: 'صبري دهال', number: 72 },
    ],
  },
];

export const INJURIES = [
  { player: 'سايمون بوابري', detail: 'عضلة خلفية (درجة ثانية) · 6–8 أسابيع منذ أوائل نوفمبر' },
  { player: 'كريسينسيو سامرفيل', detail: 'عضلة خلفية · 2–3 أسابيع منذ 28 نوفمبر · قد يعود أمام الرياض 21 ديسمبر' },
  { player: 'محمد محزري', detail: 'شد عضلي بالفخذ الأيسر · فحوصات إضافية (منتصف نوفمبر)' },
];

export const BOOKINGS = [
  { player: 'روبن نيفيز', detail: '4 · أُوقف مباراة الاتفاق' },
  { player: 'حسان تمبكتي', detail: '2' },
  { player: 'محمد كنو', detail: '2' },
  { player: 'كريسينسيو سامرفيل', detail: '2' },
  { player: 'صبري دهال', detail: '1' },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    title: 'سامرفيل يغيب أسابيع بإصابة عضلية',
    summary: 'أعلن النادي إصابة الجناح الهولندي في العضلة الخلفية بعد مباراة الاتفاق، وقد يعود أمام الرياض في المباراة المؤجلة يوم 21 ديسمبر.',
    source: 'إرم نيوز · 30 نوفمبر',
  },
  {
    title: 'سوق يناير: تحركات محدودة للزعيم',
    summary: 'تفيد تقارير بأن الهلال سيركز على تدعيم قلب الدفاع والهجوم، مع الاحتفاظ بأجانبه الثمانية وتأجيل أي تغيير كبير إلى الصيف.',
    source: '365Scores · ديسمبر',
  },
  {
    title: 'ميتي للإعارة وبوابري قيد التقييم',
    summary: 'تدرس إدارة الهلال إعارة محمد قادر ميتي، وتبحث وضع سايمون بوابري دون تفريط إلا مع عرض مالي مغرٍ.',
    source: '365Scores · 14 ديسمبر',
  },
  {
    title: 'التسجيل الشتوي يبدأ 3 يناير',
    summary: 'حددت لجنة الاحتراف نافذة الانتقالات الشتوية من 3 إلى 31 يناير 2027.',
    source: 'اتحاد القدم',
  },
  {
    title: 'الهلال يخطف العين 1-0 في آسيا',
    summary: 'سجل واتكينز في الدقيقة 88 هدف الفوز على المملكة أرينا، ليرفع الهلال رصيده إلى 13 نقطة ويتقاسم المركز الثاني مع العين خلف القادسية.',
    source: 'فيتو · 8 ديسمبر',
  },
  {
    title: 'تعثر بتعادل 2-2 أمام الخلود',
    summary: 'أنهى الهلال الجولة 15 بالتعادل وسط جدل تحكيمي واسع، وأضاع فرصة الانفراد بالصدارة.',
    source: 'كورة · 11 ديسمبر',
  },
  {
    title: 'صدارة مشتركة مع النصر',
    summary: 'للهلال 37 نقطة من 14 مباراة، وهو رصيد النصر نفسه بمباراة إضافية، ويتقدم الزعيم بفارق الأهداف.',
    source: 'النهار · 12 ديسمبر',
  },
  {
    title: 'أبها ضيف متعثر',
    summary: 'يستقبل الهلال صاحب المركز الأخير الذي لم يحقق أي فوز هذا الموسم، بفارق 32 نقطة بين الفريقين.',
    source: 'آجل · 15 ديسمبر',
  },
  {
    title: 'تعديل مواعيد 20 مباراة في روشن',
    summary: 'قدّمت الرابطة موعد لقاء الهلال وأبها ساعة ونصف، وشملت التعديلات كلاسيكو الأهلي والهلال في 22 يناير.',
    source: 'المشهد · 15 ديسمبر',
  },
  {
    title: 'كأس الملك: مواجهة الحزم في يناير',
    summary: 'أُجّل دور الـ16 إلى 11 و12 يناير بعد تأجيل كأس آسيا 2027، ويلعب الهلال حامل اللقب أمام الحزم.',
    source: 'سبق · نوفمبر',
  },
];
