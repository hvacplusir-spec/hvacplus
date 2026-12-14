/* ==========================================================================
   HVAC PLUS - Iranian Climatic Database & Engineering Reference Tables
   بر اساس مبحث ۱۹ مقررات ملی ساختمان ایران، نشریه ۱۲۸ سازمان برنامه و ASHRAE
   ========================================================================== */

const IRAN_CLIMATE_DB = [
  { id: "tehran", province: "تهران", city: "تهران", summerDB: 38.0, summerWB: 20.5, winterDB: -4.0, elevation: 1190, hdd: 1680, cdd: 1120, rhSummer: 22, dailyRange: 11.5 },
  { id: "shahr_qods", province: "تهران", city: "قدس / شهرقدس", summerDB: 38.5, summerWB: 20.8, winterDB: -4.2, elevation: 1135, hdd: 1710, cdd: 1150, rhSummer: 23, dailyRange: 12.0 },
  { id: "shahriar", province: "تهران", city: "شهریار", summerDB: 38.8, summerWB: 21.0, winterDB: -4.5, elevation: 1160, hdd: 1730, cdd: 1160, rhSummer: 24, dailyRange: 12.2 },
  { id: "varamin", province: "تهران", city: "ورامین", summerDB: 40.5, summerWB: 21.8, winterDB: -3.2, elevation: 918, hdd: 1560, cdd: 1320, rhSummer: 21, dailyRange: 13.0 },
  { id: "damavand", province: "تهران", city: "دماوند", summerDB: 32.5, summerWB: 18.0, winterDB: -10.5, elevation: 1950, hdd: 2680, cdd: 520, rhSummer: 28, dailyRange: 13.5 },
  { id: "karaj", province: "البرز", city: "کرج", summerDB: 37.2, summerWB: 20.2, winterDB: -5.0, elevation: 1312, hdd: 1820, cdd: 1020, rhSummer: 24, dailyRange: 12.0 },
  { id: "mashhad", province: "خراسان رضوی", city: "مشهد", summerDB: 37.5, summerWB: 20.5, winterDB: -7.8, elevation: 999, hdd: 2210, cdd: 940, rhSummer: 25, dailyRange: 14.0 },
  { id: "sabzevar", province: "خراسان رضوی", city: "سبزوار", summerDB: 40.2, summerWB: 21.2, winterDB: -5.5, elevation: 977, hdd: 1890, cdd: 1260, rhSummer: 20, dailyRange: 13.5 },
  { id: "isfahan", province: "اصفهان", city: "اصفهان", summerDB: 38.5, summerWB: 19.5, winterDB: -5.8, elevation: 1550, hdd: 1940, cdd: 1060, rhSummer: 18, dailyRange: 14.5 },
  { id: "kashan", province: "اصفهان", city: "کاشان", summerDB: 42.0, summerWB: 22.0, winterDB: -3.0, elevation: 982, hdd: 1520, cdd: 1480, rhSummer: 19, dailyRange: 13.8 },
  { id: "shiraz", province: "فارس", city: "شیراز", summerDB: 38.8, summerWB: 20.2, winterDB: -2.5, elevation: 1484, hdd: 1390, cdd: 1180, rhSummer: 20, dailyRange: 15.0 },
  { id: "tabriz", province: "آذربایجان شرقی", city: "تبریز", summerDB: 35.2, summerWB: 19.2, winterDB: -10.8, elevation: 1361, hdd: 2740, cdd: 740, rhSummer: 27, dailyRange: 13.2 },
  { id: "ahvaz", province: "خوزستان", city: "اهواز", summerDB: 48.5, summerWB: 28.0, winterDB: 4.5, elevation: 22, hdd: 510, cdd: 2650, rhSummer: 32, dailyRange: 15.5 },
  { id: "abadan", province: "خوزستان", city: "آبادان", summerDB: 47.8, summerWB: 29.5, winterDB: 5.2, elevation: 6, hdd: 460, cdd: 2590, rhSummer: 42, dailyRange: 14.2 },
  { id: "bandarabbas", province: "هرمزگان", city: "بندرعباس", summerDB: 42.0, summerWB: 31.8, winterDB: 10.5, elevation: 10, hdd: 95, cdd: 2780, rhSummer: 65, dailyRange: 8.5 },
  { id: "kish", province: "هرمزگان", city: "کیش", summerDB: 40.5, summerWB: 31.5, winterDB: 12.5, elevation: 32, hdd: 60, cdd: 2690, rhSummer: 68, dailyRange: 7.5 },
  { id: "kerman", province: "کرمان", city: "کرمان", summerDB: 37.2, summerWB: 18.5, winterDB: -7.2, elevation: 1754, hdd: 1920, cdd: 890, rhSummer: 17, dailyRange: 16.5 },
  { id: "yazd", province: "یزد", city: "یزد", summerDB: 42.5, summerWB: 21.0, winterDB: -3.5, elevation: 1237, hdd: 1460, cdd: 1560, rhSummer: 15, dailyRange: 15.2 },
  { id: "qom", province: "قم", city: "قم", summerDB: 41.8, summerWB: 21.8, winterDB: -3.5, elevation: 932, hdd: 1580, cdd: 1440, rhSummer: 19, dailyRange: 14.2 },
  { id: "arak", province: "مرکزی", city: "اراک", summerDB: 36.8, summerWB: 19.5, winterDB: -8.5, elevation: 1708, hdd: 2350, cdd: 860, rhSummer: 22, dailyRange: 14.0 },
  { id: "saveh", province: "مرکزی", city: "ساوه", summerDB: 40.5, summerWB: 21.5, winterDB: -3.8, elevation: 1008, hdd: 1620, cdd: 1340, rhSummer: 21, dailyRange: 13.4 },
  { id: "rasht", province: "گیلان", city: "رشت", summerDB: 33.5, summerWB: 27.2, winterDB: -1.5, elevation: -7, hdd: 1480, cdd: 860, rhSummer: 72, dailyRange: 8.2 },
  { id: "anzali", province: "گیلان", city: "بندرانزلی", summerDB: 32.5, summerWB: 27.5, winterDB: 0.5, elevation: -23, hdd: 1350, cdd: 820, rhSummer: 76, dailyRange: 6.8 },
  { id: "sari", province: "مازندران", city: "ساری", summerDB: 34.5, summerWB: 27.5, winterDB: 0.0, elevation: 23, hdd: 1380, cdd: 940, rhSummer: 70, dailyRange: 8.5 },
  { id: "babol", province: "مازندران", city: "بابل", summerDB: 34.2, summerWB: 27.4, winterDB: 0.2, elevation: 2, hdd: 1370, cdd: 920, rhSummer: 71, dailyRange: 8.4 },
  { id: "gorgan", province: "گلستان", city: "گرگان", summerDB: 36.5, summerWB: 27.0, winterDB: -1.2, elevation: 13, hdd: 1440, cdd: 1050, rhSummer: 62, dailyRange: 9.8 },
  { id: "sanandaj", province: "کردستان", city: "سنندج", summerDB: 37.0, summerWB: 19.5, winterDB: -9.5, elevation: 1373, hdd: 2490, cdd: 820, rhSummer: 23, dailyRange: 15.8 },
  { id: "kermanshah", province: "کرمانشاه", city: "کرمانشاه", summerDB: 38.5, summerWB: 20.0, winterDB: -7.5, elevation: 1318, hdd: 2210, cdd: 950, rhSummer: 21, dailyRange: 16.2 },
  { id: "hamedan", province: "همدان", city: "همدان", summerDB: 35.0, summerWB: 18.5, winterDB: -13.0, elevation: 1741, hdd: 2890, cdd: 640, rhSummer: 24, dailyRange: 16.0 },
  { id: "urmia", province: "آذربایجان غربی", city: "ارومیه", summerDB: 34.2, summerWB: 19.5, winterDB: -11.0, elevation: 1328, hdd: 2790, cdd: 650, rhSummer: 30, dailyRange: 13.8 },
  { id: "zahedan", province: "سیستان و بلوچستان", city: "زاهدان", summerDB: 39.8, summerWB: 20.5, winterDB: -2.8, elevation: 1370, hdd: 1280, cdd: 1380, rhSummer: 19, dailyRange: 15.4 },
  { id: "chabahar", province: "سیستان و بلوچستان", city: "چابهار", summerDB: 37.5, summerWB: 30.2, winterDB: 13.5, elevation: 8, hdd: 45, cdd: 2450, rhSummer: 74, dailyRange: 6.5 },
  { id: "bushehr", province: "بوشهر", city: "بوشهر", summerDB: 41.5, summerWB: 31.2, winterDB: 7.5, elevation: 9, hdd: 240, cdd: 2480, rhSummer: 64, dailyRange: 8.8 },
  { id: "qazvin", province: "قزوین", city: "قزوین", summerDB: 37.2, summerWB: 20.0, winterDB: -7.2, elevation: 1279, hdd: 2180, cdd: 890, rhSummer: 25, dailyRange: 14.4 },
  { id: "zanjan", province: "زنجان", city: "زنجان", summerDB: 34.5, summerWB: 18.8, winterDB: -12.0, elevation: 1663, hdd: 2840, cdd: 620, rhSummer: 26, dailyRange: 14.8 },
  { id: "ardabil", province: "اردبیل", city: "اردبیل", summerDB: 30.8, summerWB: 18.2, winterDB: -14.5, elevation: 1332, hdd: 3250, cdd: 380, rhSummer: 38, dailyRange: 13.5 },
  { id: "khorramabad", province: "لرستان", city: "خرم‌آباد", summerDB: 40.2, summerWB: 21.0, winterDB: -3.2, elevation: 1148, hdd: 1690, cdd: 1210, rhSummer: 22, dailyRange: 15.6 },
  { id: "ilam", province: "ایلام", city: "ایلام", summerDB: 38.8, summerWB: 20.2, winterDB: -3.5, elevation: 1337, hdd: 1740, cdd: 1140, rhSummer: 21, dailyRange: 13.2 },
  { id: "birjand", province: "خراسان جنوبی", city: "بیرجند", summerDB: 38.5, summerWB: 19.2, winterDB: -6.2, elevation: 1491, hdd: 1860, cdd: 1080, rhSummer: 18, dailyRange: 15.8 },
  { id: "bojnurd", province: "خراسان شمالی", city: "بجنورد", summerDB: 35.8, summerWB: 20.2, winterDB: -9.0, elevation: 1091, hdd: 2410, cdd: 790, rhSummer: 29, dailyRange: 13.6 },
  { id: "semnan", province: "سمنان", city: "سمنان", summerDB: 40.5, summerWB: 21.2, winterDB: -3.8, elevation: 1127, hdd: 1640, cdd: 1380, rhSummer: 20, dailyRange: 12.6 },
  { id: "shahrekord", province: "چهارمحال و بختیاری", city: "شهرکرد", summerDB: 34.0, summerWB: 17.8, winterDB: -13.5, elevation: 2049, hdd: 2960, cdd: 540, rhSummer: 22, dailyRange: 17.0 },
  { id: "yasuj", province: "کهگیلویه و بویراحمد", city: "یاسوج", summerDB: 35.5, summerWB: 19.0, winterDB: -6.5, elevation: 1816, hdd: 2150, cdd: 760, rhSummer: 24, dailyRange: 14.5 }
];

// نوع کاربری ساختمان بر اساس ASHRAE 62.1 و مبحث ۱۹
const BUILDING_TYPES = {
  residential: { label: "مسکونی (آپارتمان / ویلایی)", cfmPerPerson: 15, sensiblePerPersonW: 75, latentPerPersonW: 55, defaultLightW: 10, defaultEquipW: 8, occDensityM2: 25, indoorSummer: 24, indoorWinter: 21 },
  office:      { label: "اداری و دفاتر کار", cfmPerPerson: 17, sensiblePerPersonW: 75, latentPerPersonW: 55, defaultLightW: 14, defaultEquipW: 18, occDensityM2: 12, indoorSummer: 24, indoorWinter: 20 },
  commercial:  { label: "تجاری و فروشگاه", cfmPerPerson: 20, sensiblePerPersonW: 80, latentPerPersonW: 70, defaultLightW: 22, defaultEquipW: 12, occDensityM2: 7, indoorSummer: 24, indoorWinter: 20 },
  hospital:    { label: "بیمارستان و درمانی", cfmPerPerson: 25, sensiblePerPersonW: 75, latentPerPersonW: 60, defaultLightW: 16, defaultEquipW: 25, occDensityM2: 10, indoorSummer: 23, indoorWinter: 22 },
  hotel:       { label: "هتل و اقامتی", cfmPerPerson: 20, sensiblePerPersonW: 75, latentPerPersonW: 55, defaultLightW: 12, defaultEquipW: 10, occDensityM2: 18, indoorSummer: 24, indoorWinter: 21 },
  educational: { label: "آموزشی (مدرسه / هنرستان / دانشگاه)", cfmPerPerson: 15, sensiblePerPersonW: 75, latentPerPersonW: 60, defaultLightW: 15, defaultEquipW: 10, occDensityM2: 4, indoorSummer: 24, indoorWinter: 20 },
  industrial:  { label: "صنعتی و کارگاهی", cfmPerPerson: 25, sensiblePerPersonW: 110, latentPerPersonW: 160, defaultLightW: 14, defaultEquipW: 45, occDensityM2: 20, indoorSummer: 26, indoorWinter: 18 },
  mosque:      { label: "مسجد و شبستان مذهبی", cfmPerPerson: 15, sensiblePerPersonW: 75, latentPerPersonW: 60, defaultLightW: 14, defaultEquipW: 5, occDensityM2: 1.5, indoorSummer: 24, indoorWinter: 20 },
  restaurant:  { label: "رستوران و تالار پذیرایی", cfmPerPerson: 20, sensiblePerPersonW: 80, latentPerPersonW: 85, defaultLightW: 18, defaultEquipW: 35, occDensityM2: 2.5, indoorSummer: 23, indoorWinter: 20 },
  sports:      { label: "ورزشی و باشگاه بدنسازی", cfmPerPerson: 30, sensiblePerPersonW: 150, latentPerPersonW: 250, defaultLightW: 15, defaultEquipW: 12, occDensityM2: 5, indoorSummer: 22, indoorWinter: 18 }
};

// ضریب انتقال حرارت دیوار و سقف (W/m².K) بر اساس مبحث ۱۹
const INSULATION_TYPES = {
  high:   { label: "عایق عالی (مبحث ۱۹ گروه ۱ - پلی‌استایرن/پشم‌سنگ + دوجداره)", uWall: 0.55, uRoof: 0.40, uGlass: 2.6, shgc: 0.48 },
  medium: { label: "عایق متوسط (بلوک سفالی عایق‌دار / لیکا + پنجره دوجداره معمولی)", uWall: 0.95, uRoof: 0.72, uGlass: 3.1, shgc: 0.62 },
  low:    { label: "عایق ضعیف (ساختمان قدیمی بدون عایق حرارتی + تک‌جداره)", uWall: 1.75, uRoof: 1.45, uGlass: 5.6, shgc: 0.78 }
};

// نرخ نفوذ هوا (ACH - تعویض هوا در ساعت)
const INFILTRATION_TYPES = {
  tight:  { label: "درب و پنجره هوابند استاندارد (UPVC / ترمال‌بریک) - 0.35 ACH", ach: 0.35 },
  normal: { label: "درب و پنجره معمولی دوجداره - 0.65 ACH", ach: 0.65 },
  loose:  { label: "نفوذ هوای زیاد / تردد بالا (فروشگاهی یا قدیمی) - 1.15 ACH", ach: 1.15 }
};

// ضریب جهت ساختمان (CLTD و تابش خورشیدی موثر W/m²)
const ORIENTATION_FACTORS = {
  south: { label: "جنوبی (نورگیری اصلی جنوب)", solarGlassW: 360, cltdWall: 14, cltdRoof: 24 },
  north: { label: "شمالی", solarGlassW: 185, cltdWall: 9, cltdRoof: 24 },
  east:  { label: "شرقی", solarGlassW: 430, cltdWall: 16, cltdRoof: 24 },
  west:  { label: "غربی (بیشترین بار تابشی عصر)", solarGlassW: 495, cltdWall: 19, cltdRoof: 25 },
  nw_se: { label: "دوبر (شمال‌غربی - جنوب‌شرقی)", solarGlassW: 390, cltdWall: 15, cltdRoof: 24 },
  all:   { label: "چهاربر آزاد (برج / ساختمان مستقل)", solarGlassW: 415, cltdWall: 16, cltdRoof: 25 }
};

// ظرفیت‌های استاندارد تجاری تجهیزات بازار ایران و بین‌المللی
const STANDARD_CAPACITIES = {
  chillers_TR: [5, 7.5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 80, 100, 120, 150, 180, 200, 250, 300, 350, 400, 500, 600, 800, 1000],
  fancoil_CFM: [200, 300, 400, 600, 800, 1000, 1200, 1500, 2000],
  split_BTU: [9000, 12000, 18000, 24000, 30000, 36000, 48000, 60000, 90000, 120000],
  vrf_HP: [8, 10, 12, 14, 16, 18, 20, 22, 24, 28, 32, 36, 40, 48, 56, 64],
  rooftop_TR: [5, 7.5, 10, 12.5, 15, 20, 25, 30, 40, 50, 60, 75, 100],
  evap_CFM: [3500, 5000, 7000, 10000, 13000, 18000, 25000, 30000, 40000, 50000],
  ahu_CFM: [1500, 2500, 4000, 6000, 8000, 10000, 12500, 15000, 20000, 25000, 30000, 40000, 50000],
  coolingTower_TR: [10, 15, 20, 30, 40, 50, 60, 80, 100, 125, 150, 200, 250, 300, 400, 500, 650, 800, 1000],
  boilers_kcal: [25000, 40000, 60000, 85000, 110000, 150000, 200000, 260000, 350000, 450000, 600000, 800000, 1000000, 1250000, 1500000, 2000000, 2500000, 3000000],
  expansionTank_L: [18, 24, 35, 50, 80, 100, 150, 200, 300, 500, 750, 1000, 1500, 2000, 3000, 5000],
  coilTank_L: [300, 500, 800, 1000, 1500, 2000, 2500, 3000, 4000, 5000, 8000, 10000],
  storageTank_L: [500, 1000, 1500, 2000, 3000, 5000, 8000, 10000, 15000, 20000, 30000, 50000],
  steamBoiler_kg: [100, 200, 350, 500, 750, 1000, 1500, 2000, 3000, 5000],
  pipes: [
    { inch: '1/2"', mmNom: 15, idSteel: 15.8, idCopper: 13.8, idPPR: 14.4, idPex: 12.0 },
    { inch: '3/4"', mmNom: 20, idSteel: 20.9, idCopper: 19.9, idPPR: 18.0, idPex: 16.0 },
    { inch: '1"', mmNom: 25, idSteel: 26.6, idCopper: 26.0, idPPR: 23.2, idPex: 20.0 },
    { inch: '1-1/4"', mmNom: 32, idSteel: 35.1, idCopper: 32.1, idPPR: 29.0, idPex: 26.0 },
    { inch: '1-1/2"', mmNom: 40, idSteel: 40.9, idCopper: 38.2, idPPR: 36.2, idPex: 33.0 },
    { inch: '2"', mmNom: 50, idSteel: 52.5, idCopper: 50.4, idPPR: 45.4, idPex: 41.0 },
    { inch: '2-1/2"', mmNom: 65, idSteel: 62.7, idCopper: 63.1, idPPR: 54.4, idPex: 51.0 },
    { inch: '3"', mmNom: 80, idSteel: 77.9, idCopper: 75.8, idPPR: 65.2, idPex: 63.0 },
    { inch: '4"', mmNom: 100, idSteel: 102.3, idCopper: 101.2, idPPR: 81.4, idPex: 80.0 },
    { inch: '5"', mmNom: 125, idSteel: 128.2, idCopper: 126.6, idPPR: 102.0, idPex: 100.0 },
    { inch: '6"', mmNom: 150, idSteel: 154.1, idCopper: 152.0, idPPR: 130.8, idPex: 125.0 },
    { inch: '8"', mmNom: 200, idSteel: 202.7, idCopper: 200.0, idPPR: 163.6, idPex: 160.0 },
    { inch: '10"', mmNom: 250, idSteel: 254.5, idCopper: 250.0, idPPR: 204.0, idPex: 200.0 },
    { inch: '12"', mmNom: 300, idSteel: 303.2, idCopper: 300.0, idPPR: 254.0, idPex: 250.0 }
  ],
  drainPipes: [
    { inch: '1-1/2"', mm: 50, maxDFU_Horiz: 3, maxDFU_Stack: 4, maxVentDFU: 8 },
    { inch: '2"', mm: 63, maxDFU_Horiz: 6, maxDFU_Stack: 10, maxVentDFU: 24 },
    { inch: '2-1/2"', mm: 75, maxDFU_Horiz: 12, maxDFU_Stack: 20, maxVentDFU: 42 },
    { inch: '3"', mm: 90, maxDFU_Horiz: 20, maxDFU_Stack: 48, maxVentDFU: 100 },
    { inch: '4"', mm: 110, maxDFU_Horiz: 160, maxDFU_Stack: 240, maxVentDFU: 500 },
    { inch: '5"', mm: 125, maxDFU_Horiz: 360, maxDFU_Stack: 540, maxVentDFU: 1100 },
    { inch: '6"', mm: 160, maxDFU_Horiz: 620, maxDFU_Stack: 960, maxVentDFU: 1900 },
    { inch: '8"', mm: 200, maxDFU_Horiz: 1400, maxDFU_Stack: 2200, maxVentDFU: 3600 }
  ]
};
