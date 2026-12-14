/* ==========================================================================
   HVAC PLUS Engineering Suite - Core Application & Calculation Engine
   گروه مهندسی HVAC PLUS | تنظیم و ویراستار: مهندس مسلم صادقی
   ========================================================================== */

const AUTH_CREDENTIAL_USER = "HVAC_PLUS";
const AUTH_CREDENTIAL_PASS = "DFGHK@FSKHJF7feuhf";

const STORAGE_KEYS = {
  AUTH: "hvac_plus_auth_session",
  THEME: "hvac_plus_theme",
  PROJECTS: "hvac_plus_saved_projects_v1"
};

// تابع بررسی ورود کاربر (متصل به فرم index.html)
function handleLogin(event) {
  if (event) event.preventDefault(); // جلوگیری از رفرش ناخواسته صفحه

  const userInput = document.getElementById('loginUsername')?.value.trim();
  const passInput = document.getElementById('loginPassword')?.value.trim();
  const errorBox = document.getElementById('loginError');

  if (userInput === AUTH_CREDENTIAL_USER && passInput === AUTH_CREDENTIAL_PASS) {
    sessionStorage.setItem(STORAGE_KEYS.AUTH, "true");
    if (errorBox) errorBox.style.display = 'none';
    
    // مخفی کردن صفحه لاگین و نمایش محیط اصلی برنامه
    const loginView = document.getElementById('loginView');
    const appView = document.getElementById('appView');
    const btnLogout = document.getElementById('btnLogout');
    
    if (loginView) loginView.style.display = 'none';
    if (appView) appView.style.display = 'flex';
    if (btnLogout) btnLogout.style.display = 'inline-flex';

    // اجرای توابع مقداردهی اولیه برنامه
    if (typeof initApp === 'function') initApp();
    return true;
  } else {
    if (errorBox) errorBox.style.display = 'block';
    return false;
  }
}
/* ======================== ۱. مدیریت احراز هویت، تم و ناوبری ======================== */

function checkAuthOnLoad() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "light";
  applyTheme(savedTheme);

  const isLogged = sessionStorage.getItem(STORAGE_KEYS.AUTH) === "true";
  if (isLogged) {
    unlockApp();
  }
}

// تابع کامل و اصلاح‌شده مدیریت لاگین
function handleLogin(event) {
  if (event) event.preventDefault(); // جلوگیری از رفرش شدن صفحه

  const userInput = document.getElementById('loginUsername')?.value.trim() || document.getElementById('username')?.value.trim();
  const passInput = document.getElementById('loginPassword')?.value.trim() || document.getElementById('password')?.value.trim();

  if (userInput === "HVAC_PLUS" && passInput === "DFGHK@FSKHJF7feuhf") {
    sessionStorage.setItem(STORAGE_KEYS.AUTH, "true");
    // بارگذاری پنل اصلی یا رفرش بخش نمایشی
    if (typeof showMainApp === 'function') {
      showMainApp();
    } else {
      location.reload(); // بارگذاری مجدد صفحه برای ورود موفق
    }
    return true;
  } else {
    alert("نام کاربری یا رمز عبور اشتباه است!");
    return false;
  }
}
function unlockApp() {
  document.getElementById("loginView").style.display = "none";
  document.getElementById("appView").classList.add("active");
  document.getElementById("btnLogout").style.display = "inline-flex";
}

function handleLogout() {
  sessionStorage.removeItem(STORAGE_KEYS.AUTH);
  document.getElementById("appView").classList.remove("active");
  document.getElementById("loginView").style.display = "flex";
  document.getElementById("btnLogout").style.display = "none";
  document.getElementById("loginPassword").value = "";
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "light" ? "dark" : "light";
  applyTheme(next);
  localStorage.setItem(STORAGE_KEYS.THEME, next);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const label = document.getElementById("themeLabel");
  const btn = document.getElementById("btnTheme");
  if (theme === "dark") {
    btn.innerHTML = '☀️ <span class="hide-sm" id="themeLabel">تم روشن</span>';
  } else {
    btn.innerHTML = '🌙 <span class="hide-sm" id="themeLabel">تم تیره</span>';
  }
}

function toggleFullScreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else if (document.exitFullscreen) {
    document.exitFullscreen();
  }
}

function toggleMobileMenu() {
  document.getElementById("appSidebar").classList.toggle("open");
  document.getElementById("sidebarOverlay").classList.toggle("open");
}

function closeMobileMenu() {
  document.getElementById("appSidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.remove("open");
}

function switchSection(sectionId) {
  document.querySelectorAll(".app-section").forEach(sec => sec.classList.remove("active"));
  const target = document.getElementById(sectionId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-target") === sectionId);
  });

  if (sectionId === "sec-report") {
    renderFinalReport();
  }
  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ======================== ۲. مقداردهی اولیه لیست‌های کشویی و اقلیم ======================== */

function initFormSelectors() {
  // استان‌ها
  const provinces = [...new Set(IRAN_CLIMATE_DB.map(c => c.province))];
  const provSel = document.getElementById("projProvince");
  provSel.innerHTML = provinces.map(p => `<option value="${p}">${p}</option>`).join("");
  provSel.value = "تهران";

  populateCitiesByProvince("تهران", "shahr_qods");

  // کاربری ساختمان
  const useSel = document.getElementById("buildingUse");
  useSel.innerHTML = Object.entries(BUILDING_TYPES)
    .map(([k, v]) => `<option value="${k}">${v.label}</option>`).join("");
  useSel.value = "office";

  // جهت ساختمان
  const oriSel = document.getElementById("orientation");
  oriSel.innerHTML = Object.entries(ORIENTATION_FACTORS)
    .map(([k, v]) => `<option value="${k}">${v.label}</option>`).join("");
  oriSel.value = "south";

  // نفوذ هوا
  const infSel = document.getElementById("infiltrationType");
  infSel.innerHTML = Object.entries(INFILTRATION_TYPES)
    .map(([k, v]) => `<option value="${k}">${v.label}</option>`).join("");
  infSel.value = "normal";

  // عایق حرارتی
  const insSel = document.getElementById("insulationType");
  insSel.innerHTML = Object.entries(INSULATION_TYPES)
    .map(([k, v]) => `<option value="${k}">${v.label}</option>`).join("");
  insSel.value = "medium";

  // لیست سایز لوله‌های هیدرونیک
  const hydPipeSel = document.getElementById("hydSelectedPipe");
  hydPipeSel.innerHTML = STANDARD_CAPACITIES.pipes
    .map((p, idx) => `<option value="${idx}">${p.inch} (DN${p.mmNom})</option>`).join("");

  applyCityClimate("shahr_qods");
  renderClimateTable();
  buildEquipmentCardsDOM();
  loadSavedProjectsTable();
}

function populateCitiesByProvince(province, preferredCityId = null) {
  const cities = IRAN_CLIMATE_DB.filter(c => c.province === province);
  const citySel = document.getElementById("projCity");
  citySel.innerHTML = cities.map(c => `<option value="${c.id}">${c.city}</option>`).join("");
  if (preferredCityId && cities.some(c => c.id === preferredCityId)) {
    citySel.value = preferredCityId;
  }
}

function onProvinceChange() {
  const prov = document.getElementById("projProvince").value;
  populateCitiesByProvince(prov);
  onCityChange();
}

function onCityChange() {
  const cityId = document.getElementById("projCity").value;
  applyCityClimate(cityId);
  recalculateAll();
}

function applyCityClimate(cityId) {
  const c = IRAN_CLIMATE_DB.find(x => x.id === cityId) || IRAN_CLIMATE_DB[0];
  document.getElementById("climSummerDB").value = c.summerDB;
  document.getElementById("climSummerWB").value = c.summerWB;
  document.getElementById("climWinterDB").value = c.winterDB;
  document.getElementById("climElevation").value = c.elevation;
  document.getElementById("climRH").value = c.rhSummer;
  document.getElementById("climHDD").value = c.hdd;
}

function resetClimateToCityDefault() {
  applyCityClimate(document.getElementById("projCity").value);
  recalculateAll();
}

function selectCityFromClimateTable(cityId) {
  const c = IRAN_CLIMATE_DB.find(x => x.id === cityId);
  if (!c) return;
  document.getElementById("projProvince").value = c.province;
  populateCitiesByProvince(c.province, c.id);
  applyCityClimate(c.id);
  recalculateAll();
}

function renderClimateTable() {
  const q = (document.getElementById("climateSearchInput")?.value || "").trim();
  const list = IRAN_CLIMATE_DB.filter(c => !q || c.city.includes(q) || c.province.includes(q));
  const tbody = document.getElementById("climateTableBody");
  tbody.innerHTML = list.map(c => `
    <tr>
      <td>${c.province}</td>
      <td><strong>${c.city}</strong></td>
      <td dir="ltr">${c.summerDB.toFixed(1)}</td>
      <td dir="ltr">${c.summerWB.toFixed(1)}</td>
      <td dir="ltr">${c.winterDB.toFixed(1)}</td>
      <td dir="ltr">${c.elevation}</td>
      <td dir="ltr">${c.hdd}</td>
      <td dir="ltr">${c.cdd}</td>
      <td><button class="btn btn-ice btn-sm" onclick="selectCityFromClimateTable('${c.id}')">اعمال در پروژه</button></td>
    </tr>
  `).join("");
}

function onBuildingUseChange() {
  const useKey = document.getElementById("buildingUse").value;
  const spec = BUILDING_TYPES[useKey];
  if (spec) {
    document.getElementById("lightingW").value = spec.defaultLightW;
    document.getElementById("equipW").value = spec.defaultEquipW;
    document.getElementById("climIndoorSummer").value = spec.indoorSummer;
    document.getElementById("climIndoorWinter").value = spec.indoorWinter;
    autoEstimateOccupancy();
  }
  recalculateAll();
}

function onBuildingGeometryChange() {
  recalculateAll();
}

function autoEstimateOccupancy() {
  const area = parseFloat(document.getElementById("totalArea").value) || 100;
  const useKey = document.getElementById("buildingUse").value;
  const spec = BUILDING_TYPES[useKey] || BUILDING_TYPES.office;
  const est = Math.max(2, Math.round(area / spec.occDensityM2));
  document.getElementById("numPeople").value = est;
  recalculateAll();
}

/* ======================== ۳. موتور محاسبات بار حرارتی و برودتی (ASHRAE & مبحث ۱۹) ======================== */

function getNearestStandard(val, arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] >= val) return arr[i];
  }
  return arr[arr.length - 1];
}

function fmtNum(n, dec = 0) {
  if (!isFinite(n)) return "0";
  return Number(n).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function calculateThermalLoads() {
  const area = Math.max(10, parseFloat(document.getElementById("totalArea").value) || 100);
  const floors = Math.max(1, parseInt(document.getElementById("numFloors").value) || 1);
  const height = Math.max(2.2, parseFloat(document.getElementById("ceilHeight").value) || 3.0);
  const useKey = document.getElementById("buildingUse").value;
  const oriKey = document.getElementById("orientation").value;
  const infKey = document.getElementById("infiltrationType").value;
  const insKey = document.getElementById("insulationType").value;
  const glassPct = Math.min(95, Math.max(0, parseFloat(document.getElementById("glassPercent").value) || 25)) / 100;

  const people = Math.max(0, parseInt(document.getElementById("numPeople").value) || 0);
  const lightW = Math.max(0, parseFloat(document.getElementById("lightingW").value) || 0);
  const equipW = Math.max(0, parseFloat(document.getElementById("equipW").value) || 0);
  const safetyPct = Math.max(0, parseFloat(document.getElementById("safetyFactorPct").value) || 10) / 100;

  const To_s = parseFloat(document.getElementById("climSummerDB").value) || 38;
  const WB_s = parseFloat(document.getElementById("climSummerWB").value) || 21;
  const To_w = parseFloat(document.getElementById("climWinterDB").value) || -4;
  const elev = parseFloat(document.getElementById("climElevation").value) || 1100;
  const Ti_s = parseFloat(document.getElementById("climIndoorSummer").value) || 24;
  const Ti_w = parseFloat(document.getElementById("climIndoorWinter").value) || 21;
  const rhOut = Math.min(95, Math.max(5, parseFloat(document.getElementById("climRH").value) || 25));

  const useSpec = BUILDING_TYPES[useKey] || BUILDING_TYPES.office;
  const oriSpec = ORIENTATION_FACTORS[oriKey] || ORIENTATION_FACTORS.south;
  const infSpec = INFILTRATION_TYPES[infKey] || INFILTRATION_TYPES.normal;
  const insSpec = INSULATION_TYPES[insKey] || INSULATION_TYPES.medium;

  // تصحیح چگالی هوا بر اساس ارتفاع از سطح دریا (ASHRAE Psychrometrics)
  const altFactor = Math.pow(1 - 2.25577e-5 * Math.max(-50, elev), 5.2559);

  // هندسه معادل پوسته ساختمان (نسبت منظر مستطیل استاندارد ۱.۴ به ۱)
  const floorArea = area / floors;
  const width = Math.sqrt(floorArea / 1.4);
  const length = floorArea / width;
  const perimeter = 2 * (width + length);
  const grossWallArea = perimeter * height * floors;
  const glassArea = grossWallArea * glassPct;
  const netWallArea = grossWallArea - glassArea;
  const roofArea = floorArea; // بام طبقه آخر در معرض تابش
  const totalVolumeM3 = area * height;

  // اختلاف دماها
  const dT_summer = Math.max(0, To_s - Ti_s);
  const dT_winter = Math.max(5, Ti_w - To_w);

  // تصحیح CLTD بر اساس دمای داخل و میانگین دمای طرح خارج (ASHRAE CLTD Correction)
  const To_mean = To_s - 6.0;
  const cltdWallCorr = Math.max(dT_summer, oriSpec.cltdWall + (25.5 - Ti_s) + (To_mean - 29.4));
  const cltdRoofCorr = Math.max(dT_summer, oriSpec.cltdRoof + (25.5 - Ti_s) + (To_mean - 29.4));

  // ۱. بار هدایتی جداره‌ها (دیوار + بام)
  const qCoolWallsW = (insSpec.uWall * netWallArea * cltdWallCorr) + (insSpec.uRoof * roofArea * cltdRoofCorr);
  const qHeatWallsW = (insSpec.uWall * netWallArea + insSpec.uRoof * roofArea + 0.5 * floorArea * 0.45) * dT_winter;

  // ۲. بار شیشه (هدایتی + تابشی خورشیدی)
  const qCoolGlassCondW = insSpec.uGlass * glassArea * dT_summer;
  const qCoolGlassSolarW = glassArea * insSpec.shgc * oriSpec.solarGlassW * 0.85; // 0.85 ضریب سایه‌انداز داخلی متوسط
  const qCoolGlassTotalW = qCoolGlassCondW + qCoolGlassSolarW;
  const qHeatGlassW = insSpec.uGlass * glassArea * dT_winter;

  // ۳. بار نفوذ هوا (Infiltration)
  const infFlowM3s = (totalVolumeM3 * infSpec.ach) / 3600;
  const infFlowLs = infFlowM3s * 1000;
  const qCoolInfSensW = 1.21 * altFactor * infFlowLs * dT_summer;
  const qHeatInfW = 1.21 * altFactor * infFlowLs * dT_winter;

  // ۴. هوای تازه بهداشتی (ASHRAE 62.1)
  const freshAirCFM = (people * useSpec.cfmPerPerson) + (area * 0.06 * 10.7639 * 0.35);
  const freshAirLs = freshAirCFM * 0.471947;
  const qCoolVentSensW = 1.21 * altFactor * freshAirLs * dT_summer;
  const qHeatVentW = 1.21 * altFactor * freshAirLs * dT_winter * 0.75; // ضریب همزمانی هوای تازه زمستان

  // ۵. بار اشخاص (محسوس)
  const qCoolPeopleSensW = people * useSpec.sensiblePerPersonW;

  // ۶. بار روشنایی (با ضریب بالاست و CLF=0.92)
  const qCoolLightW = area * lightW * 1.05 * 0.92;

  // ۷. بار تجهیزات داخلی
  const qCoolEquipW = area * equipW * 0.85;

  // ۸. بار نهان (اشخاص + رطوبت هوای تازه و نفوذی)
  const pSatOut = 0.61078 * Math.exp((17.27 * To_s) / (To_s + 237.3));
  const pVapOut = (rhOut / 100) * pSatOut;
  const pAtm = 101.325 * altFactor;
  const wOut = 0.62198 * pVapOut / Math.max(10, pAtm - pVapOut); // kg/kg
  const wIn = 0.0093; // شرایط طرح داخل 24°C و RH=50%
  const deltaW = Math.max(0, wOut - wIn);

  const qLatPeopleW = people * useSpec.latentPerPersonW;
  const qLatAirW = 3010 * altFactor * (freshAirLs + infFlowLs) * deltaW;
  const qCoolLatentTotalW = qLatPeopleW + qLatAirW;

  // جمع کل قبل و بعد از ضریب اطمینان
  const subSensibleCoolW = qCoolWallsW + qCoolGlassTotalW + qCoolInfSensW + qCoolVentSensW + qCoolPeopleSensW + qCoolLightW + qCoolEquipW;
  const subTotalCoolW = subSensibleCoolW + qCoolLatentTotalW;
  const subTotalHeatW = qHeatWallsW + qHeatGlassW + qHeatInfW + qHeatVentW;

  const totalCoolW = subTotalCoolW * (1 + safetyPct);
  const totalSensibleCoolW = subSensibleCoolW * (1 + safetyPct);
  const totalLatentCoolW = qCoolLatentTotalW * (1 + safetyPct);
  const totalHeatW = subTotalHeatW * (1 + safetyPct);

  const coolingKW = totalCoolW / 1000;
  const coolingBTU = totalCoolW * 3.41214;
  const coolingTR = coolingKW / 3.51685;

  const heatingKW = totalHeatW / 1000;
  const heatingKcal = heatingKW * 859.845;
  const heatingBTU = totalHeatW * 3.41214;

  // دبی هوای رفت سرمایشی بر اساس بار محسوس و ΔT_supply = 10°C (18°F) با تصحیح ارتفاع
  const supplySensibleBTU = totalSensibleCoolW * 3.41214;
  const supplyCFM = Math.round(supplySensibleBTU / (1.08 * altFactor * 18));
  const supplyM3h = Math.round(supplyCFM * 1.69901);

  const breakdown = [
    { title: "جداره‌های غیرشفاف (دیوارها و بام)", coolW: qCoolWallsW * (1 + safetyPct), heatW: qHeatWallsW * (1 + safetyPct) },
    { title: "پنجره‌ها و شیشه (تابشی + هدایتی)", coolW: qCoolGlassTotalW * (1 + safetyPct), heatW: qHeatGlassW * (1 + safetyPct) },
    { title: "نفوذ ناخواسته هوا (Infiltration)", coolW: qCoolInfSensW * (1 + safetyPct), heatW: qHeatInfW * (1 + safetyPct) },
    { title: "هوای تازه بهداشتی (Ventilation)", coolW: qCoolVentSensW * (1 + safetyPct), heatW: qHeatVentW * (1 + safetyPct) },
    { title: "گرمای محسوس افراد حاضر", coolW: qCoolPeopleSensW * (1 + safetyPct), heatW: 0 },
    { title: "سیستم روشنایی داخلی", coolW: qCoolLightW * (1 + safetyPct), heatW: 0 },
    { title: "تجهیزات الکتریکی و اداری/صنعتی", coolW: qCoolEquipW * (1 + safetyPct), heatW: 0 },
    { title: "بار نهان کل (افراد + رطوبت هوا)", coolW: totalLatentCoolW, heatW: 0 }
  ];

  AppState.loads = {
    coolingWatts: totalCoolW,
    coolingSensibleW: totalSensibleCoolW,
    coolingLatentW: totalLatentCoolW,
    coolingBTU,
    coolingKW,
    coolingTR,
    heatingWatts: totalHeatW,
    heatingKW,
    heatingKcal,
    heatingBTU,
    supplyCFM,
    supplyM3h,
    freshAirCFM: Math.round(freshAirCFM),
    altFactor,
    area,
    people,
    breakdown
  };

  renderLoadOutputs();
}

function renderLoadOutputs() {
  const L = AppState.loads;
  document.getElementById("kpiCoolingTR").textContent = `${fmtNum(L.coolingTR, 2)} TR`;
  document.getElementById("kpiCoolingKW").textContent = `${fmtNum(L.coolingKW, 1)} kW | ${fmtNum(L.coolingBTU, 0)} BTU/h`;
  document.getElementById("kpiHeatingKcal").textContent = `${fmtNum(L.heatingKcal, 0)} kcal/h`;
  document.getElementById("kpiHeatingKW").textContent = `${fmtNum(L.heatingKW, 1)} kW | ${fmtNum(L.heatingBTU, 0)} BTU/h`;
  document.getElementById("kpiSupplyCFM").textContent = `${fmtNum(L.supplyCFM, 0)} CFM`;
  document.getElementById("kpiSupplyM3h").textContent = `${fmtNum(L.supplyM3h, 0)} m³/h`;
  document.getElementById("kpiFreshCFM").textContent = `${fmtNum(L.freshAirCFM, 0)} CFM`;

  const m2PerTR = L.coolingTR > 0 ? (L.area / L.coolingTR) : 0;
  document.getElementById("kpiCheckIndex").textContent = `شاخص کنترل متراژ: ${fmtNum(m2PerTR, 1)} m²/TR`;

  // به‌روزرسانی نشانگر سایدبار
  document.getElementById("sideProjName").textContent = document.getElementById("projName").value || "پروژه بدون نام";
  document.getElementById("sideTR").textContent = `${fmtNum(L.coolingTR, 1)} TR`;
  document.getElementById("sideKcal").textContent = `${fmtNum(L.heatingKcal, 0)} kcal/h`;

  // جدول تفکیکی
  const tbody = document.getElementById("loadBreakdownTable");
  tbody.innerHTML = L.breakdown.map(item => {
    const pct = L.coolingWatts > 0 ? (item.coolW / L.coolingWatts) * 100 : 0;
    return `
      <tr>
        <td>${item.title}</td>
        <td dir="ltr">${fmtNum(item.coolW, 0)}</td>
        <td dir="ltr">${fmtNum(item.coolW * 3.41214, 0)}</td>
        <td dir="ltr">${fmtNum(pct, 1)}%</td>
        <td dir="ltr">${fmtNum(item.heatW, 0)}</td>
      </tr>
    `;
  }).join("");

  document.getElementById("loadBreakdownFoot").innerHTML = `
    <tr>
      <td>جمع کل نهایی (با احتساب ضریب اطمینان)</td>
      <td dir="ltr">${fmtNum(L.coolingWatts, 0)} W</td>
      <td dir="ltr">${fmtNum(L.coolingBTU, 0)} BTU/h</td>
      <td dir="ltr">100%</td>
      <td dir="ltr">${fmtNum(L.heatingWatts, 0)} W</td>
    </tr>
  `;

  // نمودار میله‌ای
  const chartBox = document.getElementById("loadBarChart");
  chartBox.innerHTML = L.breakdown.map(item => {
    const pct = L.coolingWatts > 0 ? (item.coolW / L.coolingWatts) * 100 : 0;
    return `
      <div class="bar-row">
        <span>${item.title.split("(")[0]}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, pct).toFixed(1)}%"></div></div>
        <strong dir="ltr">${fmtNum(pct, 1)}%</strong>
      </div>
    `;
  }).join("");
}

/* ======================== ۴. سکشن انتخاب تجهیزات (۱۶+ گروه تجهیزات موتورخانه و تهویه) ======================== */

const EQUIPMENT_DEFS = [
  {
    id: "chiller", cat: "cooling", icon: "❄️", title: "۱. چیلر مرکزی (تراکمی / جذبی / مینی‌چیلر)",
    types: [
      { v: "comp_air", l: "چیلر تراکمی هواخنک (اسکرال / اسکرو)" },
      { v: "comp_water", l: "چیلر تراکمی آب‌خنک (اسکرو / سانتریفیوژ)" },
      { v: "absorption", l: "چیلر جذبی (تک‌اثره / دواثره شعله مستقیم)" },
      { v: "mini", l: "مینی‌چیلر آپارتمانی هواخنک" }
    ],
    unit: "تن تبرید (TR)",
    caps: STANDARD_CAPACITIES.chillers_TR,
    formula: "Q_chiller(TR) = Q_cooling_total(kW) / 3.517  |  GPM_evap = 2.4 × TR"
  },
  {
    id: "fancoil", cat: "air", icon: "🌀", title: "۲. فن‌کوئل‌ها (سقفی، دیواری، زمینی، کانالی)",
    types: [
      { v: "ceiling_concealed", l: "فن‌کوئل سقفی توکار" },
      { v: "cassette", l: "فن‌کوئل کاستی چهارطرفه / یک‌طرفه" },
      { v: "wall", l: "فن‌کوئل دیواری دکوراتیو" },
      { v: "floor", l: "فن‌کوئل زمینی روکار" },
      { v: "ducted", l: "فن‌کوئل کانالی پرفشار" }
    ],
    unit: "CFM (مدل نامی هر دستگاه)",
    caps: STANDARD_CAPACITIES.fancoil_CFM,
    defaultQtyAuto: true,
    formula: "N_fancoil = Total_Supply_CFM / CFM_unit  |  GPM_fc ≈ CFM / 160"
  },
  {
    id: "split", cat: "cooling", icon: "🌬️", title: "۳. داکت‌اسپلیت و اسپلیت دیواری / ایستاده",
    types: [
      { v: "duct_inv", l: "داکت‌اسپلیت اینورتر (با کوئل آبگرم)" },
      { v: "duct_onoff", l: "داکت‌اسپلیت معمولی دورثابت" },
      { v: "wall_split", l: "اسپلیت دیواری اینورتر" },
      { v: "standing_split", l: "اسپلیت ایستاده فروشگاهی" }
    ],
    unit: "BTU/h (هر دستگاه)",
    caps: STANDARD_CAPACITIES.split_BTU,
    defaultQtyAuto: true,
    formula: "N_units = Q_cooling(BTU/h) / Unit_BTUh  (1 TR = 12,000 BTU/h)"
  },
  {
    id: "vrf", cat: "cooling", icon: "🏢", title: "۴. سیستم VRF / VRV (یونیت خارجی و داخلی)",
    types: [
      { v: "heat_pump", l: "VRF هیت‌پمپ دو لوله‌ای (سرمایش و گرمایش)" },
      { v: "heat_recovery", l: "VRF هیت‌ریکاوری سه لوله‌ای همزمان" },
      { v: "mini_vrf", l: "Mini-VRF تک‌فاز / سه‌فاز" }
    ],
    unit: "اسب بخار (HP - یونیت اوتدور)",
    caps: STANDARD_CAPACITIES.vrf_HP,
    formula: "1 HP (VRF) ≈ 0.8 TR ≈ 2.8 kW Cooling  |  ضریب همزمانی ایندورها: 100% ~ 130%"
  },
  {
    id: "rooftop", cat: "air", icon: "🏭", title: "۵. پکیج یونیت یکپارچه و روفتاپ‌پکیج (Rooftop)",
    types: [
      { v: "rooftop_dx_gas", l: "روفتاپ پکیج DX با کوره هوای گرم گازی" },
      { v: "rooftop_dx_coil", l: "روفتاپ پکیج با کوئل آبگرم موتورخانه" },
      { v: "indoor_pkg", l: "پکیج یونیت ایستاده صنعتی داخل سالن" }
    ],
    unit: "تن تبرید (TR)",
    caps: STANDARD_CAPACITIES.rooftop_TR,
    formula: "Q_RTP(TR) = Q_total_TR / N  |  CFM_RTP ≈ 400 × TR"
  },
  {
    id: "evap", cat: "air", icon: "💦", title: "۶. ایرواشر و کولر آبی صنعتی (تبخیری)",
    types: [
      { v: "airwasher", l: "ایرواشر آپارتمانی / صنعتی با کوئل گرمایشی" },
      { v: "zist_cooler", l: "کولر آبی سلولزی صنعتی هوادهی بالا" },
      { v: "indirect_evap", l: "ایرواشر تبخیری دو مرحله‌ای (غیرمستقیم-مستقیم)" }
    ],
    unit: "CFM هوادهی",
    caps: STANDARD_CAPACITIES.evap_CFM,
    formula: "T_supply = T_db - η_evap × (T_db - T_wb)  |  CFM = Volume(ft³) × ACH / 60"
  },
  {
    id: "ahu", cat: "air", icon: "📦", title: "۷. هواساز (AHU) و هواساز کوئل‌دار هایژنیک/معمولی",
    types: [
      { v: "ahu_std", l: "هواساز استاندارد کوئل آب‌سرد و آب‌گرم" },
      { v: "ahu_hygienic", l: "هواساز هایژنیک بیمارستانی (فیلتر HEPA + H13)" },
      { v: "fahu", l: "هواساز ۱۰۰٪ هوای تازه (FAHU) با ریکاوری انرژی" }
    ],
    unit: "CFM هوادهی",
    caps: STANDARD_CAPACITIES.ahu_CFM,
    formula: "CFM_AHU = Q_sensible(BTU/h) / (1.08 × F_alt × ΔT_supply)"
  },
  {
    id: "tower", cat: "cooling", icon: "🗼", title: "۸. برج خنک‌کن (Cooling Tower)",
    types: [
      { v: "frp_counter", l: "برج خنک‌کن فایبرگلاس (FRP) جریان مخالف" },
      { v: "galv_induced", l: "برج خنک‌کن گالوانیزه مکشی فن محوری" },
      { v: "closed_loop", l: "برج خنک‌کن مدار بسته هیبریدی" }
    ],
    unit: "تن تبرید نامی برج (TR)",
    caps: STANDARD_CAPACITIES.coolingTower_TR,
    formula: "TR_tower = 1.25 × TR_chiller (تراکمی) | 2.1 × TR_chiller (جذبی) | GPM = 3 × TR"
  },
  {
    id: "pump", cat: "hydronic", icon: "🔄", title: "۹. پمپ سیرکولاتور خطی و زمینی موتورخانه",
    types: [
      { v: "end_suction", l: "پمپ سانتریفیوژ زمینی کوپله مستقیم (۱۴۵۰ دور)" },
      { v: "inline", l: "پمپ سیرکولاتور خطی سه‌دور / اینورتر" },
      { v: "double_standby", l: "پمپ دوبل (یک کار + یک رزرو 100%)" }
    ],
    unit: "GPM (دبی پمپ)",
    caps: [10, 20, 35, 50, 75, 100, 150, 200, 300, 450, 600, 800, 1200, 1800, 2500],
    formula: "GPM_chilled = 2.4 × TR | GPM_heating = Q(kcal/h) / (500 × ΔT_°C) | H ≈ 1.5 × L_pipe × Δh_f + h_equip"
  },
  {
    id: "boiler", cat: "heating", icon: "🔥", title: "۱۰. بویلر و دیگ آب‌گرم / بخار (چدنی و فولادی)",
    types: [
      { v: "steel_hotwater", l: "دیگ فولادی فایرتیوب آب‌گرم سه پاس (راندمان بالا)" },
      { v: "cast_iron", l: "دیگ چدنی پره‌ای موتورخانه" },
      { v: "condensing", l: "بویلر چگالشی هوشمند مدولار" }
    ],
    unit: "kcal/h ظرفیت حرارتی",
    caps: STANDARD_CAPACITIES.boilers_kcal,
    formula: "Q_boiler = (Q_space_heating + Q_DHW_coil) × 1.15 (ضریب تلفات لوله‌کشی و پیش‌گرمایش)"
  },
  {
    id: "burner", cat: "heating", icon: "☄️", title: "۱۱. مشعل موتورخانه (گازی، گازوئیلی، دوگانه‌سوز)",
    types: [
      { v: "gas_mod", l: "مشعل گازی تدریجی / مدولار استاندارد" },
      { v: "dual_fuel", l: "مشعل دوگانه‌سوز (گاز و گازوئیل اتوماتیک)" },
      { v: "diesel", l: "مشعل گازوئیل‌سوز صنعتی" }
    ],
    unit: "kcal/h ظرفیت حرارتی مشعل",
    caps: STANDARD_CAPACITIES.boilers_kcal,
    formula: "Q_burner = Q_boiler / η_boiler (η ≈ 0.84) × (1 + 0.04 × Elev_km)"
  },
  {
    id: "exptank", cat: "hydronic", icon: "🎈", title: "۱۲. منبع انبساط (بسته دیافراگمی / باز)",
    types: [
      { v: "closed_diaphragm", l: "منبع انبساط بسته تیوپی/دیافراگمی تحت فشار" },
      { v: "open_galv", l: "منبع انبساط باز گالوانیزه گرم در بام" }
    ],
    unit: "لیتر (L)",
    caps: STANDARD_CAPACITIES.expansionTank_L,
    formula: "V_closed = V_sys × e / (1 - P_min/P_max)  |  V_open ≈ 0.00011 × Q_boiler(kcal/h)"
  },
  {
    id: "coiltank", cat: "heating", icon: "🛢️", title: "۱۳. منبع کوئل‌دار و دوجداره آب گرم مصرفی",
    types: [
      { v: "vertical_coil", l: "منبع کوئل‌دار ایستاده گالوانیزه با کوئل مسی" },
      { v: "horizontal_coil", l: "منبع کوئل‌دار افقی موتورخانه" },
      { v: "double_wall", l: "منبع دوجداره آب گرم بهداشتی" }
    ],
    unit: "لیتر حجم مخزن (L)",
    caps: STANDARD_CAPACITIES.coilTank_L,
    formula: "V_storage ≈ N_people × 20~35 L  |  A_coil(m²) = Q_DHW(kcal/h) / (U_coil × LMTD)"
  },
  {
    id: "storagetank", cat: "hydronic", icon: "💧", title: "۱۴. مخازن ذخیره آب بهداشتی و مخزن سوخت گازوئیل",
    types: [
      { v: "pe_water", l: "مخزن ذخیره آب بهداشتی پلی‌اتیلن سه‌لایه ضدجلبک" },
      { v: "grp_modular", l: "مخزن مدولار GRP فایبرگلاس آتش‌نشانی و بهداشتی" },
      { v: "fuel_steel", l: "مخزن ذخیره سوخت گازوئیل فولادی استوانه‌ای" }
    ],
    unit: "لیتر حجم ذخیره (L)",
    caps: STANDARD_CAPACITIES.storageTank_L,
    formula: "V_water = N_people × 150 L/day × 0.5 (ذخیره ۱۲ ساعته مبحث ۱۶)"
  },
  {
    id: "steamboiler", cat: "heating", icon: "♨️", title: "۱۵. دیگ بخار صنعتی / بیمارستانی (لاندری و استریل)",
    types: [
      { v: "firetube_steam", l: "دیگ بخار فولادی سه پاس خشک/تر فشار متوسط" },
      { v: "steam_gen", l: "ژنراتور بخار سریع کوئلی (Once-Through)" }
    ],
    unit: "kg/h تولید بخار",
    caps: STANDARD_CAPACITIES.steamBoiler_kg,
    formula: "m_steam(kg/h) = Q_steam(kcal/h) / 540  (گرمای نهان تبخیر بخار ≈ 540 kcal/kg)"
  },
  {
    id: "auxplant", cat: "hydronic", icon: "🧪", title: "۱۶. تجهیزات جانبی موتورخانه (سختی‌گیر، مبدل صفحه‌ای، فیلتراسیون)",
    types: [
      { v: "softener_phe", l: "پکیج سختی‌گیر رزینی اتوماتیک + مبدل حرارتی صفحه‌ای" },
      { v: "sand_filter", l: "صافی شنی تحت فشار + سیستم تزریق کلر / ازن‌زن" },
      { v: "plate_hx", l: "مبدل حرارتی صفحه‌ای واشر‌دار استیل 316" }
    ],
    unit: "Grain سختی‌گیر / kW مبدل",
    caps: [50000, 100000, 150000, 250000, 400000, 600000, 1000000, 1500000],
    formula: "Cap(Grains) = GPM_makeup × Hours × Hardness(gpg)  |  Q_PHE = U × A × LMTD"
  }
];

function buildEquipmentCardsDOM() {
  const container = document.getElementById("equipmentCardsContainer");
  container.innerHTML = EQUIPMENT_DEFS.map(eq => `
    <div class="equip-card" data-cat="${eq.cat}" id="card-${eq.id}">
      <div>
        <div class="card-header" style="margin-bottom:0.8rem; padding-bottom:0.65rem;">
          <div class="card-title"><span class="badge-icon">${eq.icon}</span> ${eq.title}</div>
        </div>
        <div class="form-group" style="margin-bottom:0.7rem;">
          <label>انتخاب نوع / مدل تجهیز:</label>
          <select id="eqType-${eq.id}" class="form-control" onchange="updateSingleEquipment('${eq.id}')">
            ${eq.types.map(t => `<option value="${t.v}">${t.l}</option>`).join("")}
          </select>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>تعداد دستگاه (عدد):</label>
            <input type="number" id="eqQty-${eq.id}" class="form-control" value="1" min="1" max="500" oninput="updateSingleEquipment('${eq.id}', true)" />
          </div>
          <div class="form-group">
            <label>ظرفیت استاندارد (${eq.unit}):</label>
            <select id="eqCap-${eq.id}" class="form-control" onchange="updateSingleEquipment('${eq.id}', true)">
              ${eq.caps.map(c => `<option value="${c}">${fmtNum(c, c % 1 !== 0 ? 1 : 0)}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div>
        <div class="equip-result-banner" id="eqRes-${eq.id}"></div>
        <div class="formula-box" style="margin-top:0.65rem; padding:0.55rem 0.75rem;">
          <code class="formula-code" style="margin-top:0; font-size:0.76rem;">${eq.formula}</code>
        </div>
      </div>
    </div>
  `).join("");
}

function filterEquipCards(cat, btnEl) {
  document.querySelectorAll(".filter-chip").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  document.querySelectorAll(".equip-card").forEach(card => {
    card.style.display = (cat === "all" || card.getAttribute("data-cat") === cat) ? "flex" : "none";
  });
}

function autoSyncAllEquipmentToLoad() {
  const L = AppState.loads;

  EQUIPMENT_DEFS.forEach(eq => {
    const qtyEl = document.getElementById(`eqQty-${eq.id}`);
    const capEl = document.getElementById(`eqCap-${eq.id}`);
    const typeVal = document.getElementById(`eqType-${eq.id}`).value;

    let targetQty = 1;
    let targetCap = eq.caps[0];

    switch (eq.id) {
      case "chiller":
        targetQty = L.coolingTR > 160 ? 2 : 1;
        targetCap = getNearestStandard(L.coolingTR / targetQty, eq.caps);
        break;
      case "fancoil": {
        const unitCFM = L.area > 800 ? 600 : 400;
        targetCap = unitCFM;
        targetQty = Math.max(1, Math.ceil(L.supplyCFM / unitCFM));
        break;
      }
      case "split": {
        const unitBTU = L.coolingBTU > 120000 ? 36000 : 24000;
        targetCap = unitBTU;
        targetQty = Math.max(1, Math.ceil(L.coolingBTU / unitBTU));
        break;
      }
      case "vrf": {
        const reqHP = L.coolingTR / 0.8;
        targetQty = reqHP > 48 ? Math.ceil(reqHP / 36) : 1;
        targetCap = getNearestStandard(reqHP / targetQty, eq.caps);
        break;
      }
      case "rooftop":
        targetQty = L.coolingTR > 60 ? 2 : 1;
        targetCap = getNearestStandard(L.coolingTR / targetQty, eq.caps);
        break;
      case "evap":
        targetQty = L.supplyCFM > 25000 ? 2 : 1;
        targetCap = getNearestStandard((L.supplyCFM * 1.25) / targetQty, eq.caps);
        break;
      case "ahu":
        targetQty = L.supplyCFM > 25000 ? 2 : 1;
        targetCap = getNearestStandard(L.supplyCFM / targetQty, eq.caps);
        break;
      case "tower": {
        const factor = document.getElementById("eqType-chiller")?.value === "absorption" ? 2.1 : 1.25;
        targetQty = L.coolingTR > 200 ? 2 : 1;
        targetCap = getNearestStandard((L.coolingTR * factor) / targetQty, eq.caps);
        break;
      }
      case "pump": {
        const gpm = Math.max(L.coolingTR * 2.4, L.heatingKcal / (500 * 11));
        targetQty = typeVal === "double_standby" ? 2 : (L.coolingTR > 150 ? 2 : 1);
        const activePumps = typeVal === "double_standby" ? 1 : targetQty;
        targetCap = getNearestStandard(gpm / activePumps, eq.caps);
        break;
      }
      case "boiler": {
        const dhwLoadKcal = L.people * 25 * 45 * 0.35; // بار آبگرم بهداشتی همزمان
        const totalBoilerReq = (L.heatingKcal + dhwLoadKcal) * 1.15;
        targetQty = totalBoilerReq > 350000 ? 2 : 1;
        targetCap = getNearestStandard(totalBoilerReq / targetQty, eq.caps);
        break;
      }
      case "burner": {
        const bQty = parseInt(document.getElementById("eqQty-boiler")?.value) || 1;
        const bCap = parseFloat(document.getElementById("eqCap-boiler")?.value) || L.heatingKcal;
        targetQty = bQty;
        targetCap = getNearestStandard(bCap / 0.84, eq.caps);
        break;
      }
      case "exptank": {
        const sysVolL = (L.heatingKW * 12) + 120;
        const expVol = typeVal === "open_galv" ? Math.max(50, L.heatingKcal * 0.00015) : (sysVolL * 0.035) / (1 - 1.5 / 3.5);
        targetQty = 1;
        targetCap = getNearestStandard(expVol, eq.caps);
        break;
      }
      case "coiltank": {
        const reqL = Math.max(300, L.people * 25);
        targetQty = reqL > 4000 ? 2 : 1;
        targetCap = getNearestStandard(reqL / targetQty, eq.caps);
        break;
      }
      case "storagetank": {
        const reqStorage = Math.max(1000, L.people * 75);
        targetQty = reqStorage > 20000 ? 2 : 1;
        targetCap = getNearestStandard(reqStorage / targetQty, eq.caps);
        break;
      }
      case "steamboiler": {
        const reqSteam = Math.max(100, (L.heatingKcal * 0.35) / 540);
        targetQty = 1;
        targetCap = getNearestStandard(reqSteam, eq.caps);
        break;
      }
      case "auxplant": {
        const grains = Math.max(50000, L.coolingTR * 2200);
        targetQty = 1;
        targetCap = getNearestStandard(grains, eq.caps);
        break;
      }
    }

    qtyEl.value = targetQty;
    capEl.value = targetCap;
    updateSingleEquipment(eq.id, true);
  });
}

function updateSingleEquipment(eqId, manualChange = false) {
  const eq = EQUIPMENT_DEFS.find(x => x.id === eqId);
  if (!eq) return;

  const L = AppState.loads;
  const typeSel = document.getElementById(`eqType-${eqId}`);
  const typeLabel = typeSel.options[typeSel.selectedIndex]?.text || "";
  const qty = Math.max(1, parseInt(document.getElementById(`eqQty-${eqId}`).value) || 1);
  const cap = parseFloat(document.getElementById(`eqCap-${eqId}`).value) || eq.caps[0];
  const resBox = document.getElementById(`eqRes-${eqId}`);

  let mainLine = `${qty} دستگاه × ${fmtNum(cap, cap % 1 !== 0 ? 1 : 0)} ${eq.unit}`;
  let detailLine = "";

  if (eqId === "chiller") {
    const totTR = qty * cap;
    const gpm = totTR * 2.4;
    mainLine = `${qty} دستگاه چیلر ${fmtNum(cap, 1)} تن (مجموع: ${fmtNum(totTR, 1)} TR = ${fmtNum(totTR * 3.517, 1)} kW)`;
    detailLine = `دبی اواپراتور کل: ${fmtNum(gpm, 0)} GPM | بار محاسباتی پروژه: ${fmtNum(L.coolingTR, 1)} TR`;
  } else if (eqId === "fancoil") {
    const totCFM = qty * cap;
    detailLine = `هوادهی کل: ${fmtNum(totCFM)} CFM (نیاز پروژه: ${fmtNum(L.supplyCFM)} CFM) | دبی آب هر فن‌کوئل: ${fmtNum(cap / 160, 1)} GPM`;
  } else if (eqId === "split") {
    const totTR = (qty * cap) / 12000;
    detailLine = `ظرفیت کل انتخاب‌شده: ${fmtNum(qty * cap)} BTU/h (${fmtNum(totTR, 1)} TR)`;
  } else if (eqId === "vrf") {
    const totHP = qty * cap;
    const indoorCount = Math.max(2, Math.ceil((totHP * 0.8 * 400) / 500));
    detailLine = `ظرفیت برودتی معادل: ${fmtNum(totHP * 2.8, 1)} kW (${fmtNum(totHP * 0.8, 1)} TR) | تعداد تقریبی پنل ایندور: ${indoorCount} عدد`;
  } else if (eqId === "pump") {
    const estHeadFt = Math.round(55 + (L.area / 120));
    const estHeadM = (estHeadFt * 0.3048).toFixed(1);
    const powerKW = ((cap * 0.06309 * estHeadM * 9.81) / (1000 * 0.68)).toFixed(2);
    mainLine = `${qty} دستگاه پمپ با دبی ${fmtNum(cap)} GPM و هد پیشنهادی ${estHeadFt} ft (${estHeadM} m)`;
    detailLine = `توان الکتروموتور پیشنهادی هر پمپ: ${powerKW} kW`;
  } else if (eqId === "boiler") {
    const totKcal = qty * cap;
    const gasM3h = totKcal / (0.85 * 8500);
    detailLine = `ظرفیت کل موتورخانه: ${fmtNum(totKcal)} kcal/h (${fmtNum(totKcal / 859.85, 1)} kW) | مصرف گاز طبیعی: ${fmtNum(gasM3h, 1)} m³/h`;
  } else if (eqId === "coiltank") {
    const coilM2 = ((cap * 45) / (650 * 32)).toFixed(1);
    detailLine = `سطح حرارتی کوئل مسی پیشنهادی هر منبع: ${coilM2} m² (لوله مسی 3/4 اینچ)`;
  } else if (eqId === "auxplant") {
    const pheKW = (L.heatingKW * 1.1).toFixed(0);
    detailLine = `ظرفیت سختی‌گیر: ${fmtNum(cap)} Grain | ظرفیت مبدل صفحه‌ای پیشنهادی: ${pheKW} kW`;
  } else {
    detailLine = `مجموع ظرفیت انتخابی: ${fmtNum(qty * cap, 1)} ${eq.unit}`;
  }

  resBox.innerHTML = `
    <div class="main-res">✅ انتخاب نهایی: ${mainLine}</div>
    <div>${detailLine}</div>
  `;

  // ذخیره در خلاصه تجهیزات گزارش
  const idx = AppState.equipmentSummary.findIndex(x => x.id === eqId);
  const record = {
    id: eqId,
    title: eq.title,
    typeLabel,
    qty,
    capText: `${fmtNum(cap, cap % 1 !== 0 ? 1 : 0)} ${eq.unit}`,
    detailLine
  };
  if (idx >= 0) AppState.equipmentSummary[idx] = record;
  else AppState.equipmentSummary.push(record);
}

/* ======================== ۵. سایزینگ لوله‌گذاری، کانال هوا (داکت‌سایزر) و فاضلاب ======================== */

function getPipeInnerDiaMM(pipeObj, mat) {
  if (mat === "copper") return pipeObj.idCopper;
  if (mat === "ppr") return pipeObj.idPPR;
  if (mat === "pex") return pipeObj.idPex;
  return pipeObj.idSteel;
}

function getHazenC(mat) {
  if (mat === "steel") return 120;
  if (mat === "copper") return 140;
  return 150; // PPR / PEX
}

function syncChillerPipeFromLoad() {
  const gpm = Math.max(5, Math.round(AppState.loads.coolingTR * 2.4));
  document.getElementById("hydFlowGPM").value = gpm;
  calcHydronicPipe(false);
}

function calcHydronicPipe(isManualSelect = false) {
  const gpm = Math.max(1, parseFloat(document.getElementById("hydFlowGPM").value) || 20);
  const maxFricFt = Math.max(0.5, parseFloat(document.getElementById("hydMaxFriction").value) || 4.0);
  const mat = document.getElementById("hydPipeMat").value;
  const matLabel = document.getElementById("hydPipeMat").selectedOptions[0].text;
  const C = getHazenC(mat);
  const flowM3s = gpm * 0.0000630902;

  let chosenIdx = parseInt(document.getElementById("hydSelectedPipe").value) || 0;

  if (!isManualSelect) {
    chosenIdx = STANDARD_CAPACITIES.pipes.length - 1;
    for (let i = 0; i < STANDARD_CAPACITIES.pipes.length; i++) {
      const idM = getPipeInnerDiaMM(STANDARD_CAPACITIES.pipes[i], mat) / 1000;
      const vel = flowM3s / (Math.PI * idM * idM / 4);
      const hfPer100m = 100 * 10.67 * Math.pow(flowM3s, 1.852) / (Math.pow(C, 1.852) * Math.pow(idM, 4.87)); // m/100m = ft/100ft
      if (hfPer100m <= maxFricFt && vel <= 2.4) {
        chosenIdx = i;
        break;
      }
    }
    document.getElementById("hydSelectedPipe").value = chosenIdx;
  }

  const p = STANDARD_CAPACITIES.pipes[chosenIdx];
  const idMM = getPipeInnerDiaMM(p, mat);
  const idM = idMM / 1000;
  const vel = flowM3s / (Math.PI * idM * idM / 4);
  const hf100 = 100 * 10.67 * Math.pow(flowM3s, 1.852) / (Math.pow(C, 1.852) * Math.pow(idM, 4.87));

  document.getElementById("hydPipeResult").innerHTML = `
    <div class="main-res">✅ سایز لوله مدار چیلر/موتورخانه: ${p.inch} (قطر نامی ${p.mmNom} mm | قطر داخلی ${idMM} mm)</div>
    <div>جنس: ${matLabel} | سرعت جریان: <strong>${vel.toFixed(2)} m/s</strong> | افت اصطکاکی: <strong>${hf100.toFixed(2)} ft/100ft</strong> (m/100m)</div>
  `;

  AppState.pipingSummary.hydronic = {
    size: `${p.inch} (DN${p.mmNom})`,
    mat: matLabel,
    detail: `دبی ${gpm} GPM | سرعت ${vel.toFixed(2)} m/s | افت ${hf100.toFixed(2)} ft/100ft`
  };
}

// تقریب دقیق منحنی هانتر (Hunter's Curve WSFU -> GPM) طبق مبحث ۱۶
function wsfuToGPM(wsfu, valveType) {
  if (wsfu <= 0) return 0;
  if (valveType === "flushometer") {
    return 6.5 * Math.pow(wsfu, 0.52) + 8;
  }
  if (wsfu <= 10) return 1.8 * Math.pow(wsfu, 0.72);
  if (wsfu <= 100) return 2.55 * Math.pow(wsfu, 0.62);
  return 3.4 * Math.pow(wsfu, 0.56);
}

function sizePipeByGPMAndVel(gpm, mat, maxVel) {
  const qM3s = gpm * 0.0000630902;
  for (let i = 0; i < STANDARD_CAPACITIES.pipes.length; i++) {
    const p = STANDARD_CAPACITIES.pipes[i];
    const idM = getPipeInnerDiaMM(p, mat) / 1000;
    const v = qM3s / (Math.PI * idM * idM / 4);
    if (v <= maxVel) return { pipe: p, vel: v };
  }
  const last = STANDARD_CAPACITIES.pipes[STANDARD_CAPACITIES.pipes.length - 1];
  return { pipe: last, vel: 2.5 };
}

function calcSanitaryPipe() {
  const wsfu = Math.max(1, parseFloat(document.getElementById("sanWSFU").value) || 30);
  const hwsfu = Math.max(1, parseFloat(document.getElementById("sanHWSFU").value) || 15);
  const valveType = document.getElementById("sanValveType").value;
  const mat = document.getElementById("sanPipeMat").value;
  const matLabel = document.getElementById("sanPipeMat").selectedOptions[0].text;
  const maxVel = mat === "copper" ? 1.8 : (mat === "steel" ? 2.2 : 2.0);

  const coldGPM = wsfuToGPM(wsfu, valveType);
  const hotGPM = wsfuToGPM(hwsfu, "tank");

  const coldRes = sizePipeByGPMAndVel(coldGPM, mat, maxVel);
  const hotRes = sizePipeByGPMAndVel(hotGPM, mat, Math.min(maxVel, 1.7)); // سرعت آبگرم کمتر برای جلوگیری از خوردگی

  document.getElementById("sanPipeResult").innerHTML = `
    <div class="main-res">✅ لوله اصلی آب سرد: ${coldRes.pipe.inch} (${coldRes.pipe.mmNom} mm) | لوله اصلی آب گرم: ${hotRes.pipe.inch} (${hotRes.pipe.mmNom} mm)</div>
    <div>دبی احتمالی آب سرد: ${coldGPM.toFixed(1)} GPM (V=${coldRes.vel.toFixed(2)} m/s) | دبی آب گرم: ${hotGPM.toFixed(1)} GPM (V=${hotRes.vel.toFixed(2)} m/s)</div>
  `;

  AppState.pipingSummary.sanitary = {
    size: `سرد: ${coldRes.pipe.inch} (DN${coldRes.pipe.mmNom}) / گرم: ${hotRes.pipe.inch} (DN${hotRes.pipe.mmNom})`,
    mat: matLabel,
    detail: `WSFU=${wsfu} (${coldGPM.toFixed(1)} GPM) | HWSFU=${hwsfu} (${hotGPM.toFixed(1)} GPM)`
  };
}

function syncGasFromHeatingLoad() {
  const gasM3h = Math.max(2, ((AppState.loads.heatingKcal * 1.15) / (0.84 * 8500)).toFixed(1));
  document.getElementById("gasFlowM3h").value = gasM3h;
  calcGasPipe();
}

function calcGasPipe() {
  const Q = Math.max(0.5, parseFloat(document.getElementById("gasFlowM3h").value) || 10);
  const L = Math.max(2, parseFloat(document.getElementById("gasLengthM").value) || 25);
  const mode = document.getElementById("gasPressureMode").value;
  const deltaPmbar = mode === "low" ? 1.25 : 13.8; // افت مجاز شبکه ضعیف 1.25 mbar و 2PSI حدود 13.8 mbar
  const S = 0.60; // چگالی نسبی گاز طبیعی

  let chosen = STANDARD_CAPACITIES.pipes[STANDARD_CAPACITIES.pipes.length - 1];
  let capFound = 0;

  for (let i = 0; i < STANDARD_CAPACITIES.pipes.length; i++) {
    const p = STANDARD_CAPACITIES.pipes[i];
    if (p.mmNom < 15) continue;
    const d = p.idSteel; // mm لوله فولادی مبحث ۱۷
    const f = 0.022;
    const qMax = 0.00118 * Math.sqrt((deltaPmbar * Math.pow(d, 5)) / (S * L * f));
    if (qMax >= Q) {
      chosen = p;
      capFound = qMax;
      break;
    }
  }

  document.getElementById("gasPipeResult").innerHTML = `
    <div class="main-res">✅ سایز لوله گاز طبیعی (فولادی API 5L مبحث ۱۷): ${chosen.inch} (DN${chosen.mmNom})</div>
    <div>ظرفیت عبوری مجاز در طول ${L} متر: <strong>${capFound.toFixed(1)} m³/h</strong> (مصرف موردنیاز: ${Q} m³/h)</div>
  `;

  AppState.pipingSummary.gas = {
    size: `${chosen.inch} (DN${chosen.mmNom})`,
    mat: "لوله فولادی سیاه گازرسانی API 5L رده ۴۰",
    detail: `دبی گاز ${Q} m³/h | طول معادل ${L} m | ظرفیت مجاز ${capFound.toFixed(1)} m³/h`
  };
}

function syncDuctFromLoad() {
  document.getElementById("ductCFM").value = Math.max(100, AppState.loads.supplyCFM);
  calcDuctSizer();
}

function calcDuctSizer() {
  const cfm = Math.max(50, parseFloat(document.getElementById("ductCFM").value) || 2000);
  const dp = Math.max(0.02, parseFloat(document.getElementById("ductFriction").value) || 0.08);
  const bIn = parseFloat(document.getElementById("ductHeightIn").value) || 12;

  // فرمول ASHRAE قطر کانال گرد بر اساس افت فشار ثابت (اینچ)
  const dEqIn = Math.pow((0.109136 * Math.pow(cfm, 1.9)) / dp, 1 / 5.02);
  const dRoundIn = Math.ceil(dEqIn);
  const dRoundMM = Math.round(dRoundIn * 25.4);

  // حل عددی معادله هیوبشر برای یافتن عرض کانال چهارگوش a با ارتفاع مشخص b
  // d_eq = 1.30 * (a*b)^0.625 / (a+b)^0.25
  let aIn = 6;
  for (let testA = 4; testA <= 160; testA += 1) {
    const eqTest = 1.30 * Math.pow(testA * bIn, 0.625) / Math.pow(testA + bIn, 0.25);
    if (eqTest >= dEqIn) {
      aIn = testA % 2 !== 0 ? testA + 1 : testA; // رند زوج استاندارد کارگاهی
      break;
    }
  }

  const areaSqFt = (aIn * bIn) / 144;
  const velFPM = cfm / areaSqFt;
  const velMS = velFPM * 0.00508;
  const aspectRatio = (Math.max(aIn, bIn) / Math.min(aIn, bIn)).toFixed(1);

  const aCM = Math.round(aIn * 2.54);
  const bCM = Math.round(bIn * 2.54);

  // شماره ورق گالوانیزه بر اساس SMACNA
  const maxSide = Math.max(aIn, bIn);
  const sheetGauge = maxSide <= 12 ? "ورق ۲۶ (0.5 mm)" : maxSide <= 30 ? "ورق ۲۴ (0.6 mm)" : maxSide <= 54 ? "ورق ۲۲ (0.8 mm)" : "ورق ۲۰ (1.0 mm)";

  document.getElementById("ductSizerResult").innerHTML = `
    <div class="main-res">✅ کانال چهارگوش گالوانیزه: ${aIn}" × ${bIn}" (${aCM} × ${bCM} cm) | معادل گرد: Ø${dRoundIn}" (${dRoundMM} mm)</div>
    <div>سرعت هوا: <strong>${Math.round(velFPM)} FPM (${velMS.toFixed(2)} m/s)</strong> | نسبت منظر: ${aspectRatio}:1 | ضخامت ورق SMACNA: ${sheetGauge}</div>
  `;

  AppState.pipingSummary.duct = {
    size: `چهارگوش ${aIn}"×${bIn}" (${aCM}×${bCM} cm) | گرد Ø${dRoundIn}"`,
    mat: `گالوانیزه (${sheetGauge})`,
    detail: `دبی ${fmtNum(cfm)} CFM | افت فشار ${dp} in.wg/100ft | سرعت ${velMS.toFixed(2)} m/s`
  };
}

function calcDrainagePipe() {
  const dfu = Math.max(1, parseFloat(document.getElementById("drainDFU").value) || 50);
  const slope = parseFloat(document.getElementById("drainSlope").value) || 2;
  const matLabel = document.getElementById("drainMat").selectedOptions[0].text;
  const slopeFactor = slope === 1 ? 0.82 : (slope === 4 ? 1.2 : 1.0);

  let horiz = STANDARD_CAPACITIES.drainPipes[STANDARD_CAPACITIES.drainPipes.length - 1];
  let stack = horiz;
  let vent = STANDARD_CAPACITIES.drainPipes[0];

  for (const p of STANDARD_CAPACITIES.drainPipes) {
    if (p.maxDFU_Horiz * slopeFactor >= dfu && p.mm >= 110) {
      horiz = p;
      break;
    }
  }
  for (const p of STANDARD_CAPACITIES.drainPipes) {
    if (p.maxDFU_Stack >= dfu && p.mm >= 110) {
      stack = p;
      break;
    }
  }
  for (const p of STANDARD_CAPACITIES.drainPipes) {
    if (p.maxVentDFU >= dfu) {
      vent = p;
      break;
    }
  }

  document.getElementById("drainPipeResult").innerHTML = `
    <div class="main-res">✅ کلکتور افقی فاضلاب: سایز ${horiz.mm} mm (${horiz.inch}) | رایزر قائم: ${stack.mm} mm | رایزر ونت: ${vent.mm} mm (${vent.inch})</div>
    <div>جنس: ${matLabel} | شیب اجرا: ${slope}% | مجموع بار فاضلابی: ${dfu} DFU</div>
  `;

  AppState.pipingSummary.drainage = {
    size: `افقی ${horiz.mm}mm / رایزر ${stack.mm}mm / ونت ${vent.mm}mm`,
    mat: matLabel,
    detail: `بار فاضلاب ${dfu} DFU با شیب ${slope}% (مبحث ۱۶)`
  };
}

function calcHeaderAndValves() {
  const n = Math.max(2, parseInt(document.getElementById("headerBranches").value) || 4);
  const dBranchIn = parseFloat(document.getElementById("headerMaxBranch").value) || 2.5;

  // سطح مقطع کلکتور حداقل 1.6 برابر مجموع مقاطع انشعابات معادل
  const eqDiaIn = Math.sqrt(1.6 * n * 0.75 * dBranchIn * dBranchIn);
  const stdSizes = [3, 4, 5, 6, 8, 10, 12, 14, 16];
  const headerIn = getNearestStandard(eqDiaIn, stdSizes);
  const headerDN = headerIn * 25;

  document.getElementById("headerValvesResult").innerHTML = `
    <div class="main-res">✅ سایز کلکتور رفت و برگشت موتورخانه: ${headerIn} اینچ (DN${headerDN} مانیسمان رده ۴۰)</div>
    <div>شیرآلات اصلی انشعاب: شیر پروانه‌ای گیربکسی / فلنجی سایز ${dBranchIn}" + صافی چدنی Y-Strainer + لرزه‌گیر لاستیکی مهاردار</div>
  `;

  AppState.pipingSummary.collector = {
    size: `کلکتور ${headerIn}" (DN${headerDN}) با ${n} انشعاب`,
    mat: "لوله فولادی بدون درز مانیسمان Sch.40 + شیرآلات چدنی/فلنجی PN16",
    detail: `همراه با صافی خط، شیر یکطرفه، شیر هواگیری اتوماتیک، مانومتر و ترمومتر`
  };
}

/* ======================== ۶. تبدیلگر واحدها و ماشین‌حساب سریع تن تبرید ======================== */

function syncCoolingUnits(src) {
  let tr = 1;
  if (src === "tr") tr = parseFloat(document.getElementById("convTR").value) || 0;
  if (src === "kw") tr = (parseFloat(document.getElementById("convKW").value) || 0) / 3.51685;
  if (src === "btu") tr = (parseFloat(document.getElementById("convBTU").value) || 0) / 12000;
  if (src === "kcal") tr = (parseFloat(document.getElementById("convKcal").value) || 0) / 3023.95;

  if (src !== "tr") document.getElementById("convTR").value = Number((tr).toFixed(3));
  if (src !== "kw") document.getElementById("convKW").value = Number((tr * 3.51685).toFixed(2));
  if (src !== "btu") document.getElementById("convBTU").value = Math.round(tr * 12000);
  if (src !== "kcal") document.getElementById("convKcal").value = Math.round(tr * 3023.95);

  document.getElementById("trQuickExtra").innerHTML = `
    <div class="main-res">معادل عملیاتی ${fmtNum(tr, 2)} تن تبرید:</div>
    <div>دبی آب سرد اواپراتور چیلر: <strong>${fmtNum(tr * 2.4, 1)} GPM</strong> | هوادهی نامی: <strong>${fmtNum(tr * 400, 0)} CFM</strong> | برق مصرفی تقریبی کمپرسور: <strong>${fmtNum(tr * 1.15, 1)} kW</strong></div>
  `;
}

function syncFlowUnits(src) {
  let cfm = 0;
  if (src === "cfm") cfm = parseFloat(document.getElementById("convCFM").value) || 0;
  if (src === "m3h") cfm = (parseFloat(document.getElementById("convM3h").value) || 0) * 0.588578;
  if (src !== "cfm") document.getElementById("convCFM").value = Number(cfm.toFixed(1));
  if (src !== "m3h") document.getElementById("convM3h").value = Number((cfm * 1.69901).toFixed(1));
}

function syncWaterUnits(src) {
  let gpm = 0;
  if (src === "gpm") gpm = parseFloat(document.getElementById("convGPM").value) || 0;
  if (src === "ls") gpm = (parseFloat(document.getElementById("convLs").value) || 0) * 15.8503;
  if (src !== "gpm") document.getElementById("convGPM").value = Number(gpm.toFixed(2));
  if (src !== "ls") document.getElementById("convLs").value = Number((gpm / 15.8503).toFixed(3));
}

function syncPressureUnits() {
  const m = parseFloat(document.getElementById("convHeadM").value) || 0;
  const ft = (m * 3.28084).toFixed(1);
  const bar = (m * 0.0980665).toFixed(2);
  const psi = (m * 1.42233).toFixed(1);
  document.getElementById("convPressureOut").value = `${ft} ft.wg | ${bar} bar | ${psi} PSI`;
}

function openQuickModal() {
  document.getElementById("quickModal").classList.add("open");
  calcModalTR("tr");
}

function closeQuickModal() {
  document.getElementById("quickModal").classList.remove("open");
}

function calcModalTR(mode) {
  let tr = parseFloat(document.getElementById("modalTR").value) || 1;
  let area = parseFloat(document.getElementById("modalArea").value) || 20;
  if (mode === "area") {
    tr = Number((area / 20).toFixed(2));
    document.getElementById("modalTR").value = tr;
  } else {
    area = Math.round(tr * 20);
    document.getElementById("modalArea").value = area;
  }
  document.getElementById("modalTRResult").innerHTML = `
    <div class="main-res">❄️ ${fmtNum(tr, 2)} تن تبرید (TR)</div>
    <div>• توان برودتی: <strong>${fmtNum(tr * 3.517, 2)} kW</strong> | <strong>${fmtNum(tr * 12000, 0)} BTU/h</strong></div>
    <div>• دبی آب چیلر: <strong>${fmtNum(tr * 2.4, 1)} GPM</strong> | دبی برج خنک‌کن: <strong>${fmtNum(tr * 3.0, 1)} GPM</strong></div>
    <div>• هوادهی استاندارد سیستم: <strong>${fmtNum(tr * 400, 0)} CFM</strong> (${fmtNum(tr * 680, 0)} m³/h)</div>
  `;
}

/* ======================== ۷. مدیریت ذخیره چند پروژه در LocalStorage ======================== */

function getSavedProjects() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS) || "[]");
  } catch {
    return [];
  }
}

function saveCurrentProject() {
  const projects = getSavedProjects();
  const id = AppState.currentProjectId || ("proj_" + Date.now());
  AppState.currentProjectId = id;

  const cityObj = IRAN_CLIMATE_DB.find(c => c.id === document.getElementById("projCity").value);
  const useKey = document.getElementById("buildingUse").value;

  const projData = {
    id,
    updatedAt: new Date().toLocaleDateString("fa-IR"),
    name: document.getElementById("projName").value.trim() || "پروژه بدون نام",
    client: document.getElementById("projClient").value.trim() || "-",
    province: document.getElementById("projProvince").value,
    cityId: document.getElementById("projCity").value,
    cityName: cityObj ? cityObj.city : "",
    totalArea: document.getElementById("totalArea").value,
    numFloors: document.getElementById("numFloors").value,
    ceilHeight: document.getElementById("ceilHeight").value,
    buildingUse: useKey,
    useLabel: BUILDING_TYPES[useKey]?.label || "",
    orientation: document.getElementById("orientation").value,
    infiltrationType: document.getElementById("infiltrationType").value,
    glassPercent: document.getElementById("glassPercent").value,
    insulationType: document.getElementById("insulationType").value,
    numPeople: document.getElementById("numPeople").value,
    lightingW: document.getElementById("lightingW").value,
    equipW: document.getElementById("equipW").value,
    climSummerDB: document.getElementById("climSummerDB").value,
    climSummerWB: document.getElementById("climSummerWB").value,
    climWinterDB: document.getElementById("climWinterDB").value,
    climElevation: document.getElementById("climElevation").value,
    coolingTR: AppState.loads.coolingTR,
    heatingKcal: AppState.loads.heatingKcal
  };

  const existingIdx = projects.findIndex(p => p.id === id);
  if (existingIdx >= 0) projects[existingIdx] = projData;
  else projects.unshift(projData);

  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  loadSavedProjectsTable();
}

function resetNewProject() {
  AppState.currentProjectId = null;
  document.getElementById("projName").value = "پروژه جدید مهندسی";
  document.getElementById("projClient").value = "";
  document.getElementById("totalArea").value = 800;
  document.getElementById("numFloors").value = 4;
  autoEstimateOccupancy();
  recalculateAll();
}

function loadProjectById(id) {
  const proj = getSavedProjects().find(p => p.id === id);
  if (!proj) return;

  AppState.currentProjectId = proj.id;
  document.getElementById("projName").value = proj.name;
  document.getElementById("projClient").value = proj.client;
  document.getElementById("projProvince").value = proj.province;
  populateCitiesByProvince(proj.province, proj.cityId);

  document.getElementById("totalArea").value = proj.totalArea;
  document.getElementById("numFloors").value = proj.numFloors;
  document.getElementById("ceilHeight").value = proj.ceilHeight;
  document.getElementById("buildingUse").value = proj.buildingUse;
  document.getElementById("orientation").value = proj.orientation;
  document.getElementById("infiltrationType").value = proj.infiltrationType;
  document.getElementById("glassPercent").value = proj.glassPercent;
  document.getElementById("insulationType").value = proj.insulationType;
  document.getElementById("numPeople").value = proj.numPeople;
  document.getElementById("lightingW").value = proj.lightingW;
  document.getElementById("equipW").value = proj.equipW;

  document.getElementById("climSummerDB").value = proj.climSummerDB;
  document.getElementById("climSummerWB").value = proj.climSummerWB;
  document.getElementById("climWinterDB").value = proj.climWinterDB;
  document.getElementById("climElevation").value = proj.climElevation;

  recalculateAll(true);
}

function deleteProjectById(id) {
  const filtered = getSavedProjects().filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(filtered));
  if (AppState.currentProjectId === id) AppState.currentProjectId = null;
  loadSavedProjectsTable();
}

function loadSavedProjectsTable() {
  const projects = getSavedProjects();
  const tbody = document.getElementById("savedProjectsTableBody");
  if (!projects.length) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; color:var(--text-muted);">هنوز پروژه‌ای ذخیره نشده است. با دکمه «ذخیره پروژه» اطلاعات فعلی را ثبت کنید.</td></tr>`;
    return;
  }

  tbody.innerHTML = projects.map(p => `
    <tr>
      <td><strong>${p.name}</strong></td>
      <td>${p.client}</td>
      <td>${p.cityName}</td>
      <td dir="ltr">${fmtNum(p.totalArea)}</td>
      <td>${p.useLabel.split("(")[0]}</td>
      <td dir="ltr"><strong>${fmtNum(p.coolingTR, 1)} TR</strong></td>
      <td dir="ltr"><strong>${fmtNum(p.heatingKcal, 0)}</strong></td>
      <td>
        <button class="btn btn-ice btn-sm" onclick="loadProjectById('${p.id}')">✏️ بارگذاری/ویرایش</button>
        <button class="btn btn-danger btn-sm" onclick="deleteProjectById('${p.id}')">🗑️ حذف</button>
      </td>
    </tr>
  `).join("");
}

/* ======================== ۸. تولید گزارش نهایی و جدول خلاصه چاپ / PDF ======================== */

function renderFinalReport() {
  const L = AppState.loads;
  const cityObj = IRAN_CLIMATE_DB.find(c => c.id === document.getElementById("projCity").value);
  const useLabel = BUILDING_TYPES[document.getElementById("buildingUse").value]?.label || "";
  const insLabel = INSULATION_TYPES[document.getElementById("insulationType").value]?.label || "";

  document.getElementById("reportDateBadge").textContent = `تاریخ تنظیم گزارش: ${new Date().toLocaleDateString("fa-IR")}`;

  document.getElementById("reportProjectSummaryTable").innerHTML = `
    <tbody>
      <tr>
        <th>نام پروژه</th><td>${document.getElementById("projName").value}</td>
        <th>نام کارفرما</th><td>${document.getElementById("projClient").value}</td>
      </tr>
      <tr>
        <th>موقعیت (استان - شهر)</th><td>${document.getElementById("projProvince").value} - ${cityObj ? cityObj.city : ""}</td>
        <th>نوع کاربری</th><td>${useLabel}</td>
      </tr>
      <tr>
        <th>زیربنای کل / طبقات</th><td>${fmtNum(document.getElementById("totalArea").value)} مترمربع در ${document.getElementById("numFloors").value} طبقه (ارتفاع سقف ${document.getElementById("ceilHeight").value}m)</td>
        <th>وضعیت عایق پوسته</th><td>${insLabel} (شیشه ${document.getElementById("glassPercent").value}%)</td>
      </tr>
      <tr>
        <th>شرایط طرح تابستان</th><td>خشک: ${document.getElementById("climSummerDB").value}°C | مرطوب: ${document.getElementById("climSummerWB").value}°C</td>
        <th>شرایط طرح زمستان و ارتفاع</th><td>زمستان: ${document.getElementById("climWinterDB").value}°C | ارتفاع: ${document.getElementById("climElevation").value} متر</td>
      </tr>
    </tbody>
  `;

  document.getElementById("reportLoadsSummaryTable").innerHTML = `
    <thead>
      <tr>
        <th>بار سرمایی کل (تن تبرید)</th>
        <th>بار سرمایی (کیلووات / BTU/h)</th>
        <th>بار گرمایشی زمستان (kcal/h)</th>
        <th>بار گرمایشی (کیلووات)</th>
        <th>هوادهی کل سیستم (CFM / m³/h)</th>
        <th>هوای تازه بهداشتی</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td dir="ltr"><strong>${fmtNum(L.coolingTR, 2)} TR</strong></td>
        <td dir="ltr">${fmtNum(L.coolingKW, 1)} kW (${fmtNum(L.coolingBTU, 0)} BTU/h)</td>
        <td dir="ltr"><strong>${fmtNum(L.heatingKcal, 0)} kcal/h</strong></td>
        <td dir="ltr">${fmtNum(L.heatingKW, 1)} kW</td>
        <td dir="ltr">${fmtNum(L.supplyCFM)} CFM (${fmtNum(L.supplyM3h)} m³/h)</td>
        <td dir="ltr">${fmtNum(L.freshAirCFM)} CFM</td>
      </tr>
    </tbody>
  `;

  const P = AppState.pipingSummary;
  const pipingRows = [
    { title: "۱۷. لوله‌کشی مدار چیلر و موتورخانه", typeLabel: P.hydronic.mat, qty: "۱ مدار", capText: P.hydronic.size, detailLine: P.hydronic.detail },
    { title: "۱۸. لوله‌کشی آب سرد و گرم بهداشتی", typeLabel: P.sanitary.mat, qty: "شبکه اصلی", capText: P.sanitary.size, detailLine: P.sanitary.detail },
    { title: "۱۹. لوله‌کشی گاز طبیعی (مبحث ۱۷)", typeLabel: P.gas.mat, qty: "خط تغذیه", capText: P.gas.size, detailLine: P.gas.detail },
    { title: "۲۰. کانال‌کشی اصلی توزیع هوا", typeLabel: P.duct.mat, qty: "شاه‌کانال", capText: P.duct.size, detailLine: P.duct.detail },
    { title: "۲۱. شبکه فاضلاب بهداشتی و ونت", typeLabel: P.drainage.mat, qty: "شبکه اصلی", capText: P.drainage.size, detailLine: P.drainage.detail },
    { title: "۲۲. کلکتور، شیرآلات و صافی موتورخانه", typeLabel: P.collector.mat, qty: "۱ مجموعه", capText: P.collector.size, detailLine: P.collector.detail }
  ];

  const allRows = [...AppState.equipmentSummary, ...pipingRows];
  document.getElementById("reportEquipmentSummaryBody").innerHTML = allRows.map((r, i) => `
    <tr>
      <td>${i + 1}</td>
      <td><strong>${r.title.replace(/^\d+\.\s*/, "")}</strong></td>
      <td>${r.typeLabel || "-"}</td>
      <td>${r.qty}</td>
      <td dir="ltr"><strong>${r.capText || "-"}</strong></td>
      <td>${r.detailLine || "-"}</td>
    </tr>
  `).join("");
}

/* ======================== ۹. حلقه به‌روزرسانی یکپارچه و راه‌اندازی ======================== */

function recalculateAll(syncEquip = true) {
  calculateThermalLoads();
  if (syncEquip) {
    autoSyncAllEquipmentToLoad();
    syncChillerPipeFromLoad();
    syncGasFromHeatingLoad();
    syncDuctFromLoad();
  }
  calcSanitaryPipe();
  calcDrainagePipe();
  calcHeaderAndValves();
}

window.addEventListener("DOMContentLoaded", () => {
  checkAuthOnLoad();
  initFormSelectors();
  recalculateAll(true);
  syncCoolingUnits("tr");
  syncFlowUnits("cfm");
  syncWaterUnits("gpm");
  syncPressureUnits();
});
