import type { CompoundDefinition, ElementCategory, ElementData, PhysicalState } from '../types';

type ElementRow = [number, string, string, string, number, ElementCategory, number, number, PhysicalState, string];

const rows: ElementRow[] = [
  [1,'H','هيدروجين','Hydrogen',1.008,'nonmetal',1,1,'غاز','أخف العناصر ويدخل في الماء والنجوم.'],
  [2,'He','هيليوم','Helium',4.003,'noble',18,1,'غاز','غاز نبيل خامل يستخدم في البالونات والتبريد.'],
  [3,'Li','ليثيوم','Lithium',6.94,'alkali',1,2,'صلب','فلز قلوي مهم في البطاريات.'],
  [4,'Be','بيريليوم','Beryllium',9.012,'alkaline',2,2,'صلب','فلز خفيف وصلب نسبيّاً.'],
  [5,'B','بورون','Boron',10.81,'metalloid',13,2,'صلب','شبه فلز يدخل في الزجاج والسيراميك.'],
  [6,'C','كربون','Carbon',12.011,'nonmetal',14,2,'صلب','أساس الكيمياء العضوية والحياة.'],
  [7,'N','نيتروجين','Nitrogen',14.007,'nonmetal',15,2,'غاز','يشكل معظم الغلاف الجوي.'],
  [8,'O','أكسجين','Oxygen',15.999,'nonmetal',16,2,'غاز','ضروري للتنفس والاحتراق.'],
  [9,'F','فلور','Fluorine',18.998,'halogen',17,2,'غاز','هالوجين شديد التفاعل.'],
  [10,'Ne','نيون','Neon',20.18,'noble',18,2,'غاز','غاز نبيل يضيء بلون مميز في الأنابيب.'],
  [11,'Na','صوديوم','Sodium',22.99,'alkali',1,3,'صلب','فلز قلوي نشط يدخل في ملح الطعام.'],
  [12,'Mg','مغنيسيوم','Magnesium',24.305,'alkaline',2,3,'صلب','فلز خفيف يتوهج بشدة عند الاحتراق.'],
  [13,'Al','ألمنيوم','Aluminium',26.982,'post',13,3,'صلب','فلز خفيف مقاوم للتآكل.'],
  [14,'Si','سيليكون','Silicon',28.085,'metalloid',14,3,'صلب','شبه فلز رئيسي في الإلكترونيات.'],
  [15,'P','فوسفور','Phosphorus',30.974,'nonmetal',15,3,'صلب','عنصر حيوي في الأحماض النووية.'],
  [16,'S','كبريت','Sulfur',32.06,'nonmetal',16,3,'صلب','لا فلز أصفر شائع في المركبات.'],
  [17,'Cl','كلور','Chlorine',35.45,'halogen',17,3,'غاز','هالوجين يستخدم في التعقيم.'],
  [18,'Ar','أرجون','Argon',39.948,'noble',18,3,'غاز','غاز نبيل خامل نسبياً.'],
  [19,'K','بوتاسيوم','Potassium',39.098,'alkali',1,4,'صلب','فلز قلوي مهم للإشارات الحيوية.'],
  [20,'Ca','كالسيوم','Calcium',40.078,'alkaline',2,4,'صلب','يدعم بنية العظام والمعادن.'],
  [21,'Sc','سكانديوم','Scandium',44.956,'transition',3,4,'صلب','فلز انتقالي خفيف.'],
  [22,'Ti','تيتانيوم','Titanium',47.867,'transition',4,4,'صلب','قوي وخفيف ومقاوم للتآكل.'],
  [23,'V','فاناديوم','Vanadium',50.942,'transition',5,4,'صلب','يُستخدم لتقوية السبائك.'],
  [24,'Cr','كروم','Chromium',51.996,'transition',6,4,'صلب','يعطي مقاومة للصدأ وطلاء لامعاً.'],
  [25,'Mn','منغنيز','Manganese',54.938,'transition',7,4,'صلب','عنصر مهم في سبائك الفولاذ.'],
  [26,'Fe','حديد','Iron',55.845,'transition',8,4,'صلب','فلز أساسي في الصناعة والدم.'],
  [27,'Co','كوبالت','Cobalt',58.933,'transition',9,4,'صلب','يدخل في المغناطيسات والبطاريات.'],
  [28,'Ni','نيكل','Nickel',58.693,'transition',10,4,'صلب','فلز مقاوم للتآكل.'],
  [29,'Cu','نحاس','Copper',63.546,'transition',11,4,'صلب','موصل كهربائي وحراري ممتاز.'],
  [30,'Zn','زنك','Zinc',65.38,'transition',12,4,'صلب','يستخدم لحماية الحديد من الصدأ.'],
  [31,'Ga','غاليوم','Gallium',69.723,'post',13,4,'صلب','فلز ينصهر قرب حرارة الجسم.'],
  [32,'Ge','جرمانيوم','Germanium',72.63,'metalloid',14,4,'صلب','شبه موصل في البصريات والإلكترونيات.'],
  [33,'As','زرنيخ','Arsenic',74.922,'metalloid',15,4,'صلب','شبه فلز سام في صورته العنصرية.'],
  [34,'Se','سيلينيوم','Selenium',78.971,'nonmetal',16,4,'صلب','لا فلز يستخدم في الخلايا الضوئية.'],
  [35,'Br','بروم','Bromine',79.904,'halogen',17,4,'سائل','الهالوجين السائل الوحيد عند حرارة الغرفة.'],
  [36,'Kr','كريبتون','Krypton',83.798,'noble',18,4,'غاز','غاز نبيل نادر.'],
  [37,'Rb','روبيديوم','Rubidium',85.468,'alkali',1,5,'صلب','فلز قلوي شديد النشاط.'],
  [38,'Sr','سترونشيوم','Strontium',87.62,'alkaline',2,5,'صلب','يسهم في الألوان الحمراء للألعاب النارية.'],
  [39,'Y','إيتريوم','Yttrium',88.906,'transition',3,5,'صلب','فلز انتقالي يدخل في مواد مضيئة.'],
  [40,'Zr','زركونيوم','Zirconium',91.224,'transition',4,5,'صلب','مقاوم للحرارة والتآكل.'],
  [41,'Nb','نيوبيوم','Niobium',92.906,'transition',5,5,'صلب','يُستخدم في السبائك فائقة التوصيل.'],
  [42,'Mo','موليبدينوم','Molybdenum',95.95,'transition',6,5,'صلب','يقوي الفولاذ عند الحرارة العالية.'],
  [43,'Tc','تكنيتيوم','Technetium',98,'transition',7,5,'صلب','أول عنصر صُنّع صناعياً.'],
  [44,'Ru','روثينيوم','Ruthenium',101.07,'transition',8,5,'صلب','فلز نادر من مجموعة البلاتين.'],
  [45,'Rh','روديوم','Rhodium',102.91,'transition',9,5,'صلب','فلز ثمين يستخدم في المحفزات.'],
  [46,'Pd','بلاديوم','Palladium',106.42,'transition',10,5,'صلب','يمتص الهيدروجين ويستخدم في المحفزات.'],
  [47,'Ag','فضة','Silver',107.868,'transition',11,5,'صلب','أعلى الفلزات توصيلاً للكهرباء.'],
  [48,'Cd','كادميوم','Cadmium',112.414,'transition',12,5,'صلب','فلز سام يستخدم في تطبيقات محدودة.'],
  [49,'In','إنديوم','Indium',114.818,'post',13,5,'صلب','فلز لين مهم للشاشات.'],
  [50,'Sn','قصدير','Tin',118.71,'post',14,5,'صلب','فلز يستخدم في الطلاء واللحام.'],
  [51,'Sb','أنتيمون','Antimony',121.76,'metalloid',15,5,'صلب','شبه فلز يدخل في مثبطات اللهب.'],
  [52,'Te','تيلوريوم','Tellurium',127.6,'metalloid',16,5,'صلب','شبه فلز نادر.'],
  [53,'I','يود','Iodine',126.904,'halogen',17,5,'صلب','هالوجين مهم للغدة الدرقية.'],
  [54,'Xe','زينون','Xenon',131.293,'noble',18,5,'غاز','غاز نبيل يستخدم في المصابيح.'],
  [55,'Cs','سيزيوم','Caesium',132.905,'alkali',1,6,'صلب','فلز قلوي منخفض نقطة الانصهار.'],
  [56,'Ba','باريوم','Barium',137.327,'alkaline',2,6,'صلب','فلز قلوي ترابي ثقيل.'],
  [57,'La','لانثانوم','Lanthanum',138.905,'lanthanide',3,6,'صلب','بداية سلسلة اللانثانيدات.'],
  [58,'Ce','سيريوم','Cerium',140.116,'lanthanide',3,6,'صلب','أكثر اللانثانيدات وفرة.'],
  [59,'Pr','براسيوديميوم','Praseodymium',140.908,'lanthanide',3,6,'صلب','لانثانيد يستخدم في المغناطيسات.'],
  [60,'Nd','نيوديميوم','Neodymium',144.242,'lanthanide',3,6,'صلب','مهم للمغناطيسات القوية.'],
  [61,'Pm','بروميثيوم','Promethium',145,'lanthanide',3,6,'صلب','عنصر مشع نادر.'],
  [62,'Sm','ساماريوم','Samarium',150.36,'lanthanide',3,6,'صلب','يستخدم في مغناطيسات خاصة.'],
  [63,'Eu','يوروبيوم','Europium',151.964,'lanthanide',3,6,'صلب','ينتج ألواناً حمراء في الشاشات.'],
  [64,'Gd','غادولينيوم','Gadolinium',157.25,'lanthanide',3,6,'صلب','له خواص مغناطيسية مميزة.'],
  [65,'Tb','تيربيوم','Terbium',158.925,'lanthanide',3,6,'صلب','يستخدم في الفوسفورات الخضراء.'],
  [66,'Dy','ديسبروسيوم','Dysprosium',162.5,'lanthanide',3,6,'صلب','لانثانيد للمغناطيسات.'],
  [67,'Ho','هولميوم','Holmium',164.93,'lanthanide',3,6,'صلب','يمتلك عزماً مغناطيسياً كبيراً.'],
  [68,'Er','إربيوم','Erbium',167.259,'lanthanide',3,6,'صلب','يستخدم في اتصالات الألياف البصرية.'],
  [69,'Tm','ثوليوم','Thulium',168.934,'lanthanide',3,6,'صلب','من أندر اللانثانيدات.'],
  [70,'Yb','إيتربيوم','Ytterbium',173.045,'lanthanide',3,6,'صلب','لانثانيد لين نسبياً.'],
  [71,'Lu','لوتيتيوم','Lutetium',174.967,'lanthanide',3,6,'صلب','آخر اللانثانيدات.'],
  [72,'Hf','هافنيوم','Hafnium',178.49,'transition',4,6,'صلب','مقاوم للحرارة ويشبه الزركونيوم.'],
  [73,'Ta','تنتالوم','Tantalum',180.948,'transition',5,6,'صلب','فلز شديد المقاومة للتآكل.'],
  [74,'W','تنغستن','Tungsten',183.84,'transition',6,6,'صلب','أعلى الفلزات نقطة انصهار.'],
  [75,'Re','رينيوم','Rhenium',186.207,'transition',7,6,'صلب','فلز نادر شديد الكثافة.'],
  [76,'Os','أوزميوم','Osmium',190.23,'transition',8,6,'صلب','من أكثف العناصر.'],
  [77,'Ir','إيريديوم','Iridium',192.217,'transition',9,6,'صلب','مقاوم جداً للتآكل.'],
  [78,'Pt','بلاتين','Platinum',195.084,'transition',10,6,'صلب','فلز نفيس ومحفز فعال.'],
  [79,'Au','ذهب','Gold',196.967,'transition',11,6,'صلب','فلز نفيس خامل نسبياً.'],
  [80,'Hg','زئبق','Mercury',200.592,'transition',12,6,'سائل','الفلز السائل الوحيد عند حرارة الغرفة.'],
  [81,'Tl','ثاليوم','Thallium',204.38,'post',13,6,'صلب','فلز ثقيل سام.'],
  [82,'Pb','رصاص','Lead',207.2,'post',14,6,'صلب','فلز ثقيل كثيف وسام.'],
  [83,'Bi','بزموت','Bismuth',208.98,'post',15,6,'صلب','فلز ثقيل منخفض السمية نسبياً.'],
  [84,'Po','بولونيوم','Polonium',209,'metalloid',16,6,'صلب','عنصر مشع نادر.'],
  [85,'At','أستاتين','Astatine',210,'halogen',17,6,'صلب','أندر الهالوجينات طبيعياً.'],
  [86,'Rn','رادون','Radon',222,'noble',18,6,'غاز','غاز نبيل مشع.'],
  [87,'Fr','فرانسيوم','Francium',223,'alkali',1,7,'صلب','فلز قلوي مشع ونادر جداً.'],
  [88,'Ra','راديوم','Radium',226,'alkaline',2,7,'صلب','فلز قلوي ترابي مشع.'],
  [89,'Ac','أكتينيوم','Actinium',227,'actinide',3,7,'صلب','بداية سلسلة الأكتينيدات.'],
  [90,'Th','ثوريوم','Thorium',232.038,'actinide',3,7,'صلب','أكتينيد مشع طبيعي.'],
  [91,'Pa','بروتكتينيوم','Protactinium',231.036,'actinide',3,7,'صلب','أكتينيد مشع ونادر.'],
  [92,'U','يورانيوم','Uranium',238.029,'actinide',3,7,'صلب','أكتينيد يستخدم في الطاقة النووية.'],
  [93,'Np','نبتونيوم','Neptunium',237,'actinide',3,7,'صلب','أكتينيد اصطناعي غالباً.'],
  [94,'Pu','بلوتونيوم','Plutonium',244,'actinide',3,7,'صلب','أكتينيد مشع ذو استخدامات مقيدة.'],
  [95,'Am','أمريسيوم','Americium',243,'actinide',3,7,'صلب','يستخدم بكميات صغيرة في الكواشف.'],
  [96,'Cm','كوريوم','Curium',247,'actinide',3,7,'صلب','أكتينيد مشع.'],
  [97,'Bk','بركيليوم','Berkelium',247,'actinide',3,7,'صلب','عنصر اصطناعي مشع.'],
  [98,'Cf','كاليفورنيوم','Californium',251,'actinide',3,7,'صلب','مصدر نيوترونات قوي.'],
  [99,'Es','أينشتينيوم','Einsteinium',252,'actinide',3,7,'صلب','عنصر اصطناعي مشع.'],
  [100,'Fm','فيرميوم','Fermium',257,'actinide',3,7,'صلب','عنصر اصطناعي مشع.'],
  [101,'Md','مندليفيوم','Mendelevium',258,'actinide',3,7,'صلب','عنصر اصطناعي مشع.'],
  [102,'No','نوبليوم','Nobelium',259,'actinide',3,7,'صلب','عنصر اصطناعي مشع.'],
  [103,'Lr','لورنسيوم','Lawrencium',266,'actinide',3,7,'صلب','آخر الأكتينيدات.'],
  [104,'Rf','رذرفورديوم','Rutherfordium',267,'transition',4,7,'صلب','عنصر اصطناعي فائق الثقل.'],
  [105,'Db','دوبنيوم','Dubnium',268,'transition',5,7,'صلب','عنصر اصطناعي فائق الثقل.'],
  [106,'Sg','سيبورغيوم','Seaborgium',269,'transition',6,7,'صلب','عنصر اصطناعي فائق الثقل.'],
  [107,'Bh','بوهريوم','Bohrium',270,'transition',7,7,'صلب','عنصر اصطناعي فائق الثقل.'],
  [108,'Hs','هاسيوم','Hassium',269,'transition',8,7,'صلب','عنصر اصطناعي فائق الثقل.'],
  [109,'Mt','مايتنيريوم','Meitnerium',278,'transition',9,7,'صلب','عنصر اصطناعي فائق الثقل.'],
  [110,'Ds','دارمشتاتيوم','Darmstadtium',281,'transition',10,7,'صلب','عنصر اصطناعي فائق الثقل.'],
  [111,'Rg','رونتجينيوم','Roentgenium',282,'transition',11,7,'صلب','عنصر اصطناعي فائق الثقل.'],
  [112,'Cn','كوبيرنيسيوم','Copernicium',285,'transition',12,7,'صلب','عنصر اصطناعي فائق الثقل.'],
  [113,'Nh','نيهونيوم','Nihonium',286,'post',13,7,'صلب','عنصر اصطناعي فائق الثقل.'],
  [114,'Fl','فليروفيوم','Flerovium',289,'post',14,7,'صلب','عنصر اصطناعي فائق الثقل.'],
  [115,'Mc','موسكوفيوم','Moscovium',290,'post',15,7,'صلب','عنصر اصطناعي فائق الثقل.'],
  [116,'Lv','ليفرموريوم','Livermorium',293,'post',16,7,'صلب','عنصر اصطناعي فائق الثقل.'],
  [117,'Ts','تينيسين','Tennessine',294,'halogen',17,7,'صلب','هالوجين اصطناعي فائق الثقل.'],
  [118,'Og','أوغانيسون','Oganesson',294,'noble',18,7,'صلب','أثقل عنصر مُسمّى في الجدول.']
];

export const elements: ElementData[] = rows.map(([atomicNumber, symbol, nameAr, nameEn, mass, category, group, period, roomState, note]) => ({
  atomicNumber, symbol, nameAr, nameEn, mass, category, group, period, roomState, note,
}));

export const categoryMeta: Record<ElementCategory, { label: string; color: string }> = {
  alkali: { label: 'فلزات قلوية', color: '#ff8b6a' },
  alkaline: { label: 'قلوية ترابية', color: '#ffc35c' },
  transition: { label: 'فلزات انتقالية', color: '#67a7ff' },
  post: { label: 'فلزات بعد انتقالية', color: '#a896ff' },
  metalloid: { label: 'أشباه فلزات', color: '#55d2b1' },
  nonmetal: { label: 'لافلزات', color: '#4eebff' },
  halogen: { label: 'هالوجينات', color: '#f166b3' },
  noble: { label: 'غازات نبيلة', color: '#c083ff' },
  lanthanide: { label: 'لانثانيدات', color: '#6fe3a6' },
  actinide: { label: 'أكتينيدات', color: '#ff7292' },
};

export const thermalProperties: Partial<Record<string, { melting: number; boiling: number }>> = {
  H: { melting: -259.16, boiling: -252.87 }, He: { melting: -272.2, boiling: -268.93 },
  Li: { melting: 180.54, boiling: 1342 }, Be: { melting: 1287, boiling: 2469 }, B: { melting: 2076, boiling: 3927 },
  C: { melting: 3550, boiling: 4027 }, N: { melting: -210, boiling: -195.8 }, O: { melting: -218.79, boiling: -182.95 },
  F: { melting: -219.67, boiling: -188.11 }, Ne: { melting: -248.59, boiling: -246.05 },
  Na: { melting: 97.79, boiling: 883 }, Mg: { melting: 650, boiling: 1091 }, Al: { melting: 660.3, boiling: 2519 },
  Si: { melting: 1414, boiling: 3265 }, P: { melting: 44.15, boiling: 280.5 }, S: { melting: 115.21, boiling: 444.6 },
  Cl: { melting: -101.5, boiling: -34.04 }, Ar: { melting: -189.34, boiling: -185.85 }, K: { melting: 63.5, boiling: 759 },
  Ca: { melting: 842, boiling: 1484 }, Fe: { melting: 1538, boiling: 2862 }, Cu: { melting: 1084.6, boiling: 2562 },
  Zn: { melting: 419.5, boiling: 907 }, Br: { melting: -7.2, boiling: 58.8 }, Ag: { melting: 961.8, boiling: 2162 },
  I: { melting: 113.7, boiling: 184.3 }, Au: { melting: 1064.18, boiling: 2856 }, Hg: { melting: -38.83, boiling: 356.7 },
  Pb: { melting: 327.5, boiling: 1749 },
};

const orbitalOrder = [
  ['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2], ['3d', 10], ['4p', 6],
  ['5s', 2], ['4d', 10], ['5p', 6], ['6s', 2], ['4f', 14], ['5d', 10], ['6p', 6], ['7s', 2],
  ['5f', 14], ['6d', 10], ['7p', 6],
] as const;

const superscripts: Record<string, string> = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹' };
const toSuperscript = (value: number) => String(value).split('').map((digit) => superscripts[digit]).join('');

const orbitalTransfers: Record<number, Array<{ from: string; to: string; amount: number }>> = {
  24: [{ from: '4s', to: '3d', amount: 1 }], 29: [{ from: '4s', to: '3d', amount: 1 }],
  41: [{ from: '5s', to: '4d', amount: 1 }], 42: [{ from: '5s', to: '4d', amount: 1 }],
  44: [{ from: '5s', to: '4d', amount: 1 }], 45: [{ from: '5s', to: '4d', amount: 1 }],
  46: [{ from: '5s', to: '4d', amount: 2 }], 47: [{ from: '5s', to: '4d', amount: 1 }],
  57: [{ from: '4f', to: '5d', amount: 1 }], 58: [{ from: '4f', to: '5d', amount: 1 }],
  64: [{ from: '4f', to: '5d', amount: 1 }], 78: [{ from: '6s', to: '5d', amount: 1 }],
  79: [{ from: '6s', to: '5d', amount: 1 }], 89: [{ from: '5f', to: '6d', amount: 1 }],
  90: [{ from: '5f', to: '6d', amount: 2 }], 91: [{ from: '5f', to: '6d', amount: 1 }],
  92: [{ from: '5f', to: '6d', amount: 1 }], 93: [{ from: '5f', to: '6d', amount: 1 }],
  96: [{ from: '5f', to: '6d', amount: 1 }], 103: [{ from: '6d', to: '7p', amount: 1 }],
};

function orbitalOccupancy(atomicNumber: number) {
  let remaining = atomicNumber;
  const occupancy: Record<string, number> = {};
  orbitalOrder.forEach(([orbital, capacity]) => {
    const count = Math.min(remaining, capacity);
    occupancy[orbital] = count;
    remaining -= count;
  });
  orbitalTransfers[atomicNumber]?.forEach(({ from, to, amount }) => {
    occupancy[from] = Math.max(0, (occupancy[from] ?? 0) - amount);
    occupancy[to] = (occupancy[to] ?? 0) + amount;
  });
  return occupancy;
}

export function electronConfiguration(atomicNumber: number) {
  const occupancy = orbitalOccupancy(atomicNumber);
  return orbitalOrder.filter(([orbital]) => occupancy[orbital] > 0).map(([orbital]) => `${orbital}${toSuperscript(occupancy[orbital])}`).join(' ');
}

export function shellDistribution(atomicNumber: number) {
  const shells = [0, 0, 0, 0, 0, 0, 0];
  const occupancy = orbitalOccupancy(atomicNumber);
  orbitalOrder.forEach(([orbital]) => {
    const shellIndex = Number(orbital[0]) - 1;
    shells[shellIndex] += occupancy[orbital] ?? 0;
  });
  return shells.filter(Boolean);
}

export function periodicPosition(element: ElementData) {
  if (element.category === 'lanthanide') return { col: element.atomicNumber - 54, row: 8 };
  if (element.category === 'actinide') return { col: element.atomicNumber - 86, row: 9 };
  return { col: element.group, row: element.period };
}

export const compounds: CompoundDefinition[] = [
  { id: 'water', name: 'الماء', formula: 'H₂O', composition: { H: 2, O: 1 }, bond: 'تساهمية قطبية', note: 'جزيء منحني؛ قطبيته تفسر كثيراً من خصائص الماء.', geometry: { label: 'هندسة منحنية 104.5°', atoms: [{ symbol: 'O', position: [0, 0, 0] }, { symbol: 'H', position: [1.12, 0.74, 0] }, { symbol: 'H', position: [-1.12, 0.74, 0] }], bonds: [{ from: 0, to: 1 }, { from: 0, to: 2 }] } },
  { id: 'co2', name: 'ثاني أكسيد الكربون', formula: 'CO₂', composition: { C: 1, O: 2 }, bond: 'تساهمية', note: 'جزيء خطي شائع في التنفس والاحتراق.', geometry: { label: 'هندسة خطية 180°', atoms: [{ symbol: 'C', position: [0, 0, 0] }, { symbol: 'O', position: [-1.45, 0, 0] }, { symbol: 'O', position: [1.45, 0, 0] }], bonds: [{ from: 0, to: 1, order: 2 }, { from: 0, to: 2, order: 2 }] } },
  { id: 'salt', name: 'كلوريد الصوديوم', formula: 'NaCl', composition: { Na: 1, Cl: 1 }, bond: 'أيونية', note: 'شبكة أيونية؛ يعرضها النموذج كوحدة تمثيلية وليست بلورة كاملة.', geometry: { label: 'وحدة أيونية تمثيلية', atoms: [{ symbol: 'Na', position: [-0.95, 0, 0] }, { symbol: 'Cl', position: [0.95, 0, 0] }], bonds: [{ from: 0, to: 1 }] } },
  { id: 'ammonia', name: 'الأمونيا', formula: 'NH₃', composition: { N: 1, H: 3 }, bond: 'تساهمية قطبية', note: 'جزيء هرمي ثلاثي ذو رائحة نفاذة.', geometry: { label: 'هرمي ثلاثي', atoms: [{ symbol: 'N', position: [0, 0.22, 0] }, { symbol: 'H', position: [1.05, -0.48, 0] }, { symbol: 'H', position: [-0.52, -0.48, 0.91] }, { symbol: 'H', position: [-0.52, -0.48, -0.91] }], bonds: [{ from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 }] } },
  { id: 'methane', name: 'الميثان', formula: 'CH₄', composition: { C: 1, H: 4 }, bond: 'تساهمية', note: 'جزيء رباعي السطوح وأبسط الهيدروكربونات.', geometry: { label: 'رباعي السطوح 109.5°', atoms: [{ symbol: 'C', position: [0, 0, 0] }, { symbol: 'H', position: [0.92, 0.92, 0.92] }, { symbol: 'H', position: [-0.92, -0.92, 0.92] }, { symbol: 'H', position: [-0.92, 0.92, -0.92] }, { symbol: 'H', position: [0.92, -0.92, -0.92] }], bonds: [{ from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 0, to: 4 }] } },
  { id: 'oxygen', name: 'الأكسجين الجزيئي', formula: 'O₂', composition: { O: 2 }, bond: 'تساهمية مزدوجة', note: 'الجزيء الثنائي الذي يشارك في التنفس.', geometry: { label: 'رابطة مزدوجة', atoms: [{ symbol: 'O', position: [-0.9, 0, 0] }, { symbol: 'O', position: [0.9, 0, 0] }], bonds: [{ from: 0, to: 1, order: 2 }] } },
  { id: 'hydrochloric-acid', name: 'حمض الهيدروكلوريك', formula: 'HCl', composition: { H: 1, Cl: 1 }, bond: 'تساهمية قطبية', note: 'كلوريد الهيدروجين؛ عند ذوبانه في الماء يُعرف بحمض الهيدروكلوريك.', geometry: { label: 'جزيء خطي ثنائي الذرة', atoms: [{ symbol: 'H', position: [-0.82, 0, 0] }, { symbol: 'Cl', position: [0.82, 0, 0] }], bonds: [{ from: 0, to: 1 }] } },
  { id: 'sulfuric-acid', name: 'حمض الكبريتيك', formula: 'H₂SO₄', composition: { H: 2, S: 1, O: 4 }, bond: 'تساهمية قطبية', note: 'حمض معدني شائع؛ تمثيله هنا تعليمي مبسط.', },
  { id: 'nitric-acid', name: 'حمض النيتريك', formula: 'HNO₃', composition: { H: 1, N: 1, O: 3 }, bond: 'تساهمية قطبية', note: 'حمض أكسجيني شائع؛ النموذج المرئي تقريبي تعليمي.', },
  { id: 'sodium-hydroxide', name: 'هيدروكسيد الصوديوم', formula: 'NaOH', composition: { Na: 1, O: 1, H: 1 }, bond: 'أيونية وتساهمية', note: 'قاعدة قوية؛ تعرض المحاكاة الصيغة دون إرشادات تعامل عملي.', },
  { id: 'calcium-carbonate', name: 'كربونات الكالسيوم', formula: 'CaCO₃', composition: { Ca: 1, C: 1, O: 3 }, bond: 'أيونية وتساهمية', note: 'مكوّن شائع في الصخور والأصداف.', },
  { id: 'glucose', name: 'الجلوكوز', formula: 'C₆H₁₂O₆', composition: { C: 6, H: 12, O: 6 }, bond: 'تساهمية قطبية', note: 'سكر بسيط مهم في الأحياء؛ يعرض النموذج بنية تخطيطية.', },
  { id: 'ethanol', name: 'الإيثانول', formula: 'C₂H₆O', composition: { C: 2, H: 6, O: 1 }, bond: 'تساهمية قطبية', note: 'كحول بسيط؛ النموذج هنا تعليمي وليس وصفة أو إرشاد استخدام.', },
  { id: 'methanol', name: 'الميثانول', formula: 'CH₄O', composition: { C: 1, H: 4, O: 1 }, bond: 'تساهمية قطبية', note: 'كحول بسيط سام؛ المعلومات للعرض التعليمي فقط.', },
  { id: 'hydrogen-peroxide', name: 'فوق أكسيد الهيدروجين', formula: 'H₂O₂', composition: { H: 2, O: 2 }, bond: 'تساهمية قطبية', note: 'مركب مؤكسد؛ لا تمثل المحاكاة طريقة تحضير أو استعمال.', },
];

export const getElement = (symbol: string) => elements.find((element) => element.symbol === symbol);
