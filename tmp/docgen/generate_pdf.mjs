import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';

const ROOT = '/app/applet';
const OUT_DIR = path.join(ROOT, 'public/downloads');
fs.mkdirSync(OUT_DIR, { recursive: true });
const OUT_PDF = path.join(OUT_DIR, 'biochar-science-report.pdf');

function imgDataUri(filename) {
  const full = path.join(ROOT, 'public/images/biochar', filename);
  const b64 = fs.readFileSync(full).toString('base64');
  return `data:image/jpeg;base64,${b64}`;
}

const imgs = {
  hero: imgDataUri('hero-farm-bill-biochar.jpg'),
  pyrolysis: imgDataUri('pyrolysis-process.jpg'),
  soil: imgDataUri('soil-application.jpg'),
  valueChain: imgDataUri('value-chain.jpg'),
  mrv: imgDataUri('carbon-mrv.jpg')
};

const metaBars = [
  { label: 'آب قابل دسترس گیاه (AWC)', sub: 'Available Water Content', val: 28.5, src: 'Edeh et al. (2020)' },
  { label: 'ظرفیت زراعی خاک (FC)', sub: 'Field Capacity', val: 20.4, src: 'Edeh et al. (2020)' },
  { label: 'نقطه پژمردگی دائم (PWP)', sub: 'Permanent Wilting Point', val: 16.7, src: 'Edeh et al. (2020)' },
  { label: 'عملکرد محصول (مزارع با کود)', sub: 'Field Trials (10–15% range)', val: 14.5, src: 'Ye et al. (2020)' },
  { label: 'عملکرد محصول (میانگین پایه جهانی)', sub: 'Global Mean Crop Yield', val: 10.0, src: 'Jeffery et al. (2011)' },
  { label: 'تخلخل کل خاک (TP)', sub: 'Total Soil Porosity', val: 9.1, src: 'Edeh et al. (2020)' },
  { label: 'تغییر آب‌شویی نیترات (NO₃⁻)', sub: 'Nitrate Leaching Change', val: -13.0, src: 'Borchard et al. (2019)' },
  { label: 'تغییر انتشار اکسید نیتروژن (N₂O)', sub: 'Cumulative N₂O Emissions', val: -38.0, src: 'Borchard et al. (2019)' }
];

const barsHtml = metaBars.map((d) => {
  const pos = d.val >= 0;
  const pct = (Math.abs(d.val) / 40) * 50;
  const txt = `${pos ? '+' : '−'}${Math.abs(d.val).toFixed(1)}%`;
  const barStyle = pos
    ? `position:absolute; left:50%; width:${pct}%; top:0; bottom:0; background:#14532d; border-radius:0 3px 3px 0;`
    : `position:absolute; right:50%; width:${pct}%; top:0; bottom:0; background:#b45309; border-radius:3px 0 0 3px;`;
  return `
    <div class="bar-row">
      <div class="bar-label">
        <strong>${d.label}</strong>
        <span class="sub" dir="ltr">${d.sub}</span>
      </div>
      <div class="bar-track" dir="ltr">
        <div class="grid-line" style="left:25%"></div>
        <div class="grid-line zero" style="left:50%"></div>
        <div class="grid-line" style="left:75%"></div>
        <div style="${barStyle}"></div>
      </div>
      <div class="bar-val">
        <strong dir="ltr" style="color:${pos ? '#14532d' : '#92400e'}">${txt}</strong>
        <span>${d.src}</span>
      </div>
    </div>`;
}).join('\n');

const farmTitles = [
  ['I', 'Commodities', 'کالاها و شبکه ایمنی درآمد', false],
  ['II', 'Conservation', 'حفاظت منابع (EQIP کد ۳۳۶ / CSP)', true],
  ['III', 'Trade', 'تجارت و کمک‌های غذایی', false],
  ['IV', 'Nutrition', 'تغذیه داخلی (SNAP)', false],
  ['V', 'Credit', 'اعتبارات کشاورزی (FSA)', false],
  ['VI', 'Rural Dev.', 'توسعه روستایی و زیرساخت', false],
  ['VII', 'Research', 'پژوهش (شبکه بیوچار / AFRI)', true],
  ['VIII', 'Forestry', 'جنگل‌داری — ماده ۸۴۲۴ بیوچار', 'primary'],
  ['IX', 'Energy', 'انرژی و اقتصاد زیستی (REAP)', true],
  ['X', 'Horticulture', 'باغبانی و مقررات', false],
  ['XI', 'Insurance', 'بیمه محصولات (FCIC)', false],
  ['XII', 'Misc.', 'مقررات عمومی و دامپروری', false]
].map(([num, en, fa, hl]) => {
  const cls = hl === 'primary' ? 't-card primary' : hl ? 't-card hi' : 't-card';
  return `<div class="${cls}"><div class="t-top"><span>Title ${num}</span><span dir="ltr">${en}</span></div><div class="t-fa">${fa}</div></div>`;
}).join('\n');

const html = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8" />
<title>بیوچار (زغال زیستی)، کربن خاک و کشاورزی پایدار — گزارش علمی جامع</title>
<style>
  @page {
    size: A4 portrait;
    margin: 15mm 14mm 16mm 14mm;
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0;
    font-family: 'Noto Sans Arabic', 'Noto Kufi Arabic', 'DejaVu Sans', sans-serif;
    color: #1c1917;
    background: #ffffff;
    font-size: 9.7pt;
    line-height: 1.72;
    direction: rtl;
  }
  .cover {
    page-break-after: always;
    min-height: 263mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: #0c1a12;
    color: #ffffff;
    margin: -15mm -14mm -16mm -14mm;
    padding: 0;
    position: relative;
    overflow: hidden;
  }
  .cover-img-wrap {
    width: 100%;
    height: 145mm;
    position: relative;
    overflow: hidden;
  }
  .cover-img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .cover-scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, #0c1a12 2%, rgba(12,26,18,0.45) 55%, rgba(12,26,18,0.18) 100%);
  }
  .cover-body {
    padding: 8mm 16mm 18mm 16mm;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .cover-kicker {
    font-size: 9.5pt;
    color: #6ee7b7;
    font-weight: 700;
    letter-spacing: 0.2px;
    border-right: 3px solid #10b981;
    padding-right: 10px;
    margin-bottom: 10px;
  }
  .cover h1 {
    font-size: 26pt;
    line-height: 1.32;
    margin: 0 0 12px 0;
    font-weight: 700;
    color: #ffffff;
  }
  .cover-sub {
    font-size: 11.2pt;
    line-height: 1.75;
    color: #e7e5e4;
    margin: 0 0 16px 0;
  }
  .cover-meta {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    border-top: 1px solid rgba(255,255,255,0.2);
    padding-top: 12px;
    font-size: 8.6pt;
    color: #d6d3d1;
  }
  .cover-meta strong { display: block; color: #ffffff; font-size: 9.5pt; margin-top: 2px; }
  .cover-foot {
    font-size: 8.2pt;
    color: #a8a29e;
    margin-top: 16px;
    display: flex;
    justify-content: space-between;
    border-top: 1px solid rgba(255,255,255,0.12);
    padding-top: 10px;
  }

  /* Editorial Sections */
  h2 {
    font-size: 14.5pt;
    font-weight: 700;
    color: #14532d;
    margin: 18px 0 8px 0;
    padding-bottom: 5px;
    border-bottom: 1.5px solid #14532d;
    break-after: avoid;
  }
  h2 .num {
    font-family: 'DejaVu Sans', sans-serif;
    color: #166534;
    font-size: 12pt;
    margin-left: 6px;
  }
  h3 {
    font-size: 11pt;
    font-weight: 700;
    color: #1c1917;
    margin: 12px 0 5px 0;
    break-after: avoid;
  }
  p { margin: 0 0 8px 0; text-align: justify; color: #292524; }
  .lead-box {
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    border-radius: 8px;
    padding: 11px 14px;
    margin: 10px 0 14px 0;
    break-inside: avoid;
  }
  .lead-box strong { color: #14532d; display: block; margin-bottom: 4px; font-size: 9.8pt; }
  .caution-box {
    background: #fffbeb;
    border: 1px solid #fde68a;
    border-radius: 8px;
    padding: 10px 13px;
    margin: 10px 0 12px 0;
    font-size: 9pt;
    break-inside: avoid;
  }
  .caution-box strong { color: #92400e; display: block; margin-bottom: 3px; }
  .toc-box {
    background: #fafaf9;
    border: 1px solid #d6d3d1;
    border-radius: 8px;
    padding: 12px 15px;
    margin: 12px 0 16px 0;
    break-inside: avoid;
  }
  .toc-box ol {
    margin: 6px 0 0 0;
    padding-right: 18px;
    column-count: 2;
    column-gap: 18px;
    font-size: 9pt;
    line-height: 1.85;
  }
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 10px 0; break-inside: avoid; }
  .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin: 10px 0; break-inside: avoid; }
  .card {
    background: #fafaf9;
    border: 1px solid #d6d3d1;
    border-radius: 8px;
    padding: 9px 11px;
    font-size: 8.8pt;
    line-height: 1.62;
    break-inside: avoid;
  }
  .card.green { background: #ecfdf5; border-color: #a7f3d0; }
  .card.dark { background: #1c1917; border-color: #1c1917; color: #f5f5f4; }
  .card h4 { margin: 0 0 4px 0; font-size: 9.8pt; color: #14532d; }
  .card.dark h4 { color: #6ee7b7; }
  .card ul { margin: 4px 0 0 0; padding-right: 14px; }

  figure {
    margin: 12px 0;
    break-inside: avoid;
  }
  figure img {
    width: 100%;
    height: auto;
    border-radius: 8px;
    border: 1px solid #d6d3d1;
    display: block;
  }
  figcaption {
    font-size: 8.3pt;
    color: #57534e;
    margin-top: 4px;
    line-height: 1.55;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 8px 0 6px 0;
    font-size: 8.5pt;
    line-height: 1.55;
    break-inside: avoid;
  }
  th {
    background: #14532d;
    color: #ffffff;
    font-weight: 700;
    padding: 6px 8px;
    border: 1px solid #14532d;
    text-align: right;
  }
  td {
    padding: 6px 8px;
    border: 1px solid #d6d3d1;
    vertical-align: top;
    color: #292524;
  }
  tr:nth-child(even) td { background: #fafaf9; }
  td.key { font-weight: 700; color: #1c1917; }
  td.em { font-weight: 700; color: #14532d; white-space: nowrap; }
  td.warn { font-weight: 700; color: #92400e; }

  /* Flowchart */
  .flow-wrap {
    background: #fafaf9;
    border: 1px solid #d6d3d1;
    border-radius: 8px;
    padding: 11px;
    margin: 10px 0;
    break-inside: avoid;
  }
  .flow-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 6px;
    margin-top: 8px;
  }
  .f-step {
    background: #ffffff;
    border: 1px solid #d6d3d1;
    border-radius: 6px;
    padding: 7px 6px;
    font-size: 7.7pt;
    line-height: 1.48;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .f-step.hi { background: #ecfdf5; border-color: #14532d; }
  .f-num { font-size: 7.5pt; font-weight: 700; color: #14532d; margin-bottom: 2px; }
  .f-title { font-size: 8.3pt; font-weight: 700; color: #1c1917; margin-bottom: 2px; }
  .f-kpi {
    border-top: 1px solid #e7e5e4;
    margin-top: 5px;
    padding-top: 4px;
    font-weight: 700;
    color: #14532d;
    font-size: 7.3pt;
    text-align: center;
  }

  /* Bar Chart */
  .chart-box {
    background: #fafaf9;
    border: 1px solid #d6d3d1;
    border-radius: 8px;
    padding: 12px 14px;
    margin: 10px 0;
    break-inside: avoid;
  }
  .chart-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #e7e5e4;
    padding-bottom: 6px;
    margin-bottom: 8px;
  }
  .chart-head strong { font-size: 9.8pt; color: #1c1917; }
  .legend { font-size: 8pt; display: flex; gap: 10px; }
  .lg-dot { display: inline-block; width: 9px; height: 9px; border-radius: 2px; margin-left: 4px; vertical-align: middle; }
  .bar-row {
    display: grid;
    grid-template-columns: 44mm 1fr 27mm;
    gap: 8px;
    align-items: center;
    margin-bottom: 6px;
    font-size: 8pt;
  }
  .bar-label strong { display: block; color: #1c1917; font-size: 8pt; }
  .bar-label .sub { display: block; color: #78716c; font-size: 7pt; font-family: 'DejaVu Sans', sans-serif; }
  .bar-track {
    position: relative;
    height: 15px;
    background: #e7e5e4;
    border-radius: 3px;
    overflow: hidden;
  }
  .grid-line { position: absolute; top: 0; bottom: 0; width: 1px; background: #d6d3d1; }
  .grid-line.zero { background: #44403c; width: 1.5px; z-index: 2; }
  .bar-val { text-align: left; }
  .bar-val strong { display: block; font-family: 'DejaVu Sans', sans-serif; font-size: 8.3pt; }
  .bar-val span { display: block; color: #57534e; font-size: 6.7pt; }
  .axis-row {
    display: grid;
    grid-template-columns: 44mm 1fr 27mm;
    gap: 8px;
    font-size: 7pt;
    color: #78716c;
    font-family: 'DejaVu Sans', sans-serif;
    margin-bottom: 4px;
  }
  .axis-ticks { display: flex; justify-content: space-between; }

  /* Farm Bill 12 Titles */
  .t-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
    margin: 8px 0;
  }
  .t-card {
    background: #ffffff;
    border: 1px solid #d6d3d1;
    border-radius: 6px;
    padding: 6px 8px;
    font-size: 7.7pt;
  }
  .t-card.hi { background: #ecfdf5; border-color: #a7f3d0; }
  .t-card.primary { background: #14532d; border-color: #14532d; color: #ffffff; }
  .t-top { display: flex; justify-content: space-between; font-size: 7pt; color: #78716c; font-family: 'DejaVu Sans', sans-serif; }
  .t-card.primary .t-top { color: #a7f3d0; }
  .t-fa { font-weight: 700; margin-top: 2px; }

  .refs-list {
    list-style: none;
    padding: 0;
    margin: 8px 0 0 0;
    font-size: 8pt;
    line-height: 1.55;
  }
  .refs-list li {
    border: 1px solid #e7e5e4;
    background: #fafaf9;
    border-radius: 6px;
    padding: 6px 9px;
    margin-bottom: 5px;
    direction: ltr;
    text-align: left;
    font-family: 'DejaVu Sans', 'Noto Sans Arabic', sans-serif;
    break-inside: avoid;
  }
  .refs-list a { color: #14532d; text-decoration: none; font-weight: 700; }
  .pb { page-break-before: always; }
</style>
</head>
<body>

<!-- PAGE 1: COVER -->
<section class="cover">
  <div class="cover-img-wrap">
    <img src="${imgs.hero}" alt="کشاورزی مدرن و خاک غنی‌شده با بیوچار" />
    <div class="cover-scrim"></div>
  </div>
  <div class="cover-body">
    <div>
      <div class="cover-kicker">گزارش تحلیلی و مرجع علمی مستقل · ویرایش دسامبر ۲۰۲۶</div>
      <h1>بیوچار (زغال زیستی)، کربن خاک و کشاورزی پایدار</h1>
      <p class="cover-sub">
        مبانی شیمیایی و مهندسی پیرولیز، استانداردهای کنترل کیفیت (IBI / EBC)، نتایج فراتحلیل‌های جهانی بر آب، عملکرد محصول و چرخه نیتروژن، هم‌زیستی مایکوریزا، راهنمای کاربرد در خاک‌های آهکی و خشک، سازوکار MRV و بازار کربن — همراه با اشاره موجز به قانون کشاورزی آمریکا ۲۰۲۶ (H.R. 11270)
      </p>
      <div class="cover-meta">
        <div>رویکرد گزارش<strong>علمی، اقتصادی و کاملاً مستقل</strong></div>
        <div>تاریخ تدوین و راستی‌آزمایی<strong>دی ۱۴۰۵ (۲۴ دسامبر ۲۰۲۶)</strong></div>
        <div>مخاطبان<strong>پژوهشگران، کشاورزان، مدیران و سرمایه‌گذاران</strong></div>
      </div>
    </div>
    <div class="cover-foot">
      <span>بدون وابستگی تبلیغاتی به هیچ برند یا شرکت تجاری</span>
      <span>مستند به مقالات داوری‌شده و اسناد رسمی کنگره و USDA/NRCS</span>
    </div>
  </div>
</section>

<!-- PAGE 2: EXECUTIVE SUMMARY & TOC -->
<section>
  <div class="lead-box">
    <strong>چکیده اجرایی و علمی</strong>
    بیوچار (Biochar / زغال زیستی) یکی از مهم‌ترین پیوندهای میان مدیریت پسماند کشاورزی و جنگلی، اصلاح فیزیکی-شیمیایی خاک و حذف کربن بادوام (Durable Carbon Removal) به شمار می‌رود. شواهد داوری‌شده طی ۱۵ سال اخیر نشان می‌دهند که بیوچار نه یک «راه‌حل معجزه‌آسای همه‌جاپاسخ»، بلکه اصلاح‌کننده‌ای وابسته به بافت و pH خاک است که بیشترین کارایی آن در خاک‌های اسیدی، سبک (شنی) و فقیر از نظر ماده آلی بروز می‌یابد. این گزارش با تمرکز اصلی بر جنبه‌های علمی، مهندسی و کاربردی میدانی و اشاره فشرده به بستر سیاستی ۲۰۲۶ (قانون کشاورزی آمریکا — H.R. 11270 و ماده ۸۴۲۴)، تصویری دقیق، شفاف و بدون بزرگ‌نمایی از فرصت‌ها و محدودیت‌های واقعی این فناوری ارائه می‌دهد.
  </div>

  <div class="toc-box">
    <strong style="font-size:10pt;color:#14532d;">فهرست مطالب گزارش</strong>
    <ol>
      <li>تعریف علمی بیوچار و تفاوت با کمپوست و زغال معمولی</li>
      <li>شیمی و مهندسی تولید: پیرولیز کند و اثر دما</li>
      <li>فلوچارت تبدیل زیست‌توده و جریان ارزش اقتصادی</li>
      <li>استانداردهای کنترل کیفیت آزمایشگاهی (IBI / EBC)</li>
      <li>فیزیک خاک و مدیریت آب قابل دسترس گیاه</li>
      <li>نمودار فراتحلیل‌های جهانی (آب، عملکرد و نیتروژن)</li>
      <li>شیمی سطح، CEC، پدیده پیری و مایکوریزا (AMF)</li>
      <li>راهنمای کاربرد در خاک‌های آهکی و خشک (دوز t/ha)</li>
      <li>دوام کربن، پتانسیل جهانی و سامانه MRV</li>
      <li>زنجیره ارزش اقتصادی و قیمت‌گذاری بازار کربن</li>
      <li>اشاره موجز به قانون کشاورزی آمریکا ۲۰۲۶ (H.R. 11270)</li>
      <li>ریسک‌ها، محدودیت‌ها، توصیه‌ها و منابع علمی</li>
    </ol>
  </div>

  <h2><span class="num">01.</span> بیوچار چیست و چه تفاوتی با کمپوست و زغال معمولی دارد؟</h2>
  <p>
    از دیدگاه استانداردهای بین‌المللی <strong>IBI</strong> (ابتکار بین‌المللی بیوچار) و <strong>EBC</strong> (گواهی اروپایی بیوچار)، بیوچار ماده‌ای جامد، متخلخل و غنی از کربن آروماتیک است که از تجزیه حرارتی زیست‌توده پایدار (بقایای زراعی، پوسته‌های گیاهی، هرس باغات و چوب حاصل از مدیریت جنگل) در محیطی با اکسیژن محدود یا بدون اکسیژن (پیرولیز) در بازه دمایی ۴۰۰ تا ۷۰۰ درجه سانتی‌گراد تولید می‌شود. برخلاف سوزاندن مستقیم زیست‌توده که کربن را فوراً به صورت CO₂ آزاد می‌کند، پیرولیز بخش بزرگی از کربن را در ساختارهای حلقه‌ای مقاوم به تجزیه میکروبی قفل می‌نماید.
  </p>

  <div class="grid-3">
    <div class="card green">
      <h4>بیوچار (Biochar)</h4>
      <ul>
        <li>پیرولیز کنترل‌شده ۴۰۰–۷۰۰ °C</li>
        <li>نسبت مولی H/Corg کمتر از ۰.۷</li>
        <li>تخلخل و سطح ویژه بالا (BET)</li>
        <li>ماندگاری: سده‌ها تا بیش از ۱۰۰۰ سال</li>
        <li>نقش: اسکلت خاک و حذف کربن بادوام</li>
      </ul>
    </div>
    <div class="card">
      <h4>کمپوست و کود آلی</h4>
      <ul>
        <li>تجزیه زیستی هوازی در دمای پایین</li>
        <li>سرشار از مواد غذایی و میکروب فعال</li>
        <li>تجزیه ظرف چند سال تا چند دهه</li>
        <li>پایداری کربن کم اما اثر تغذیه‌ای سریع</li>
        <li>بهترین ترکیب: آمیختن با بیوچار</li>
      </ul>
    </div>
    <div class="card">
      <h4>زغال سوختی معمولی</h4>
      <ul>
        <li>طراحی‌شده صرفاً برای احتراق و گرمایش</li>
        <li>فاقد آزمون‌های PAH و فلزات سنگین</li>
        <li>احتمال استفاده از چوب آلوده/صنعتی</li>
        <li>خارج از چارچوب استانداردهای IBI/EBC</li>
        <li>فاقد پایش ردیابی MRV برای کربن</li>
      </ul>
    </div>
  </div>

  <h2><span class="num">02.</span> شیمی و مهندسی تولید: پیرولیز کند و اثر دما</h2>
  <p>
    انتخاب دمای پیرولیز یک دوراهی مهندسی دقیق ایجاد می‌کند. با افزایش دما از ۴۰۰ به ۷۰۰ درجه سانتی‌گراد، ترکیبات فرار و قیرها تبخیر شده و شبکه‌ای از منافذ میکرو و نانومتری شکل می‌گیرد که مساحت سطح ویژه (BET) و درجه پایداری کربن (کاهش نسبت H/Corg) را به‌شدت افزایش می‌دهد؛ اما در مقابل، گروه‌های عاملی اکسیژنه سطح کاهش یافته، بازده وزنی جامد کمتر می‌شود و pH و درصد خاکستر بالا می‌رود.
  </p>

  <figure>
    <img src="${imgs.pyrolysis}" alt="واحد صنعتی پیرولیز زیست‌توده برای تولید بیوچار" />
    <figcaption><strong>تصویر ۲ ·</strong> نمای یک تأسیسات صنعتی پیرولیز پیوسته برای تبدیل چیپس چوب و بقایای کشاورزی خشک‌شده به بیوچار استاندارد با بازیافت حرارتی گاز سنتز (Syngas).</figcaption>
  </figure>

  <table>
    <thead>
      <tr>
        <th style="width:17%">بازه دما</th>
        <th style="width:27%">pH و گروه‌های عاملی سطح</th>
        <th style="width:28%">سطح ویژه BET و H/Corg</th>
        <th style="width:28%">کاربرد علمی بهینه</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="em">۴۰۰–۵۰۰ °C</td>
        <td>pH پایین‌تر؛ گروه‌های عاملی اکسیژنه (کربوکسیل/فنولیک) بیشتر</td>
        <td>BET پایین‌تر (&lt;50 m²/g)؛ H/Corg نزدیک به ۰.۵ تا ۰.۷</td>
        <td>مناسب‌تر برای خاک‌های آهکی/قلیایی و نگهداری اولیه عناصر مغذی</td>
      </tr>
      <tr>
        <td class="em">۵۰۰–۶۰۰ °C</td>
        <td>pH متوسط تا قلیایی؛ افزایش چگالی ساختار آروماتیک</td>
        <td>تخلخل توسعه‌یافته؛ H/Corg معمولاً زیر ۰.۴ تا ۰.۵</td>
        <td>تعادل بهینه بین کارایی زراعی، نگهداری آب و ذخیره کربن</td>
      </tr>
      <tr>
        <td class="em">۶۰۰–۷۰۰ °C</td>
        <td>pH قلیایی‌تر و محتوای خاکستر بالاتر؛ کاهش گروه‌های عاملی</td>
        <td>BET بسیار بالا (تا &gt;400–500 m²/g)؛ H/Corg &lt; 0.4</td>
        <td>حداکثر دوام کربن (BCR)، جذب آلاینده‌ها و اصلاح خاک‌های اسیدی</td>
      </tr>
    </tbody>
  </table>

  <div class="flow-wrap">
    <strong style="font-size:9.3pt;color:#14532d;">اینفوگرافیک ۱ · فلوچارت مراحل تبدیل زیست‌توده به بیوچار و جریان ارزش اقتصادی</strong>
    <div class="flow-grid">
      <div class="f-step">
        <div><div class="f-num">مرحله ۰۱</div><div class="f-title">تأمین زیست‌توده</div>کاه، پوسته خشکبار، هرس باغات و چوب تنک‌کاری جنگل.</div>
        <div class="f-kpi">خوراک تجدیدپذیر</div>
      </div>
      <div class="f-step">
        <div><div class="f-num">مرحله ۰۲</div><div class="f-title">خشک‌سازی و خردایش</div>کاهش رطوبت جهت جلوگیری از اتلاف انرژی در کوره.</div>
        <div class="f-kpi">رطوبت &lt; ۱۵–۲۰٪</div>
      </div>
      <div class="f-step hi">
        <div><div class="f-num">مرحله ۰۳</div><div class="f-title">پیرولیز کند</div>تجزیه حرارتی کنترل‌شده در محیط کم‌اکسیژن.</div>
        <div class="f-kpi">۴۰۰ تا ۷۰۰ °C</div>
      </div>
      <div class="f-step">
        <div><div class="f-num">مرحله ۰۴</div><div class="f-title">محصولات هم‌زمان</div>بیوچار جامد + گاز سنتز و روغن زیستی برای گرمایش.</div>
        <div class="f-kpi">بازده ۲۵–۳۵٪ وزنی</div>
      </div>
      <div class="f-step">
        <div><div class="f-num">مرحله ۰۵</div><div class="f-title">خاک و کربن MRV</div>اختلاط با کمپوست/کود، پایش و ثبت گواهی کربن.</div>
        <div class="f-kpi">دوام سده‌ای تا &gt;۱۰۰۰ سال</div>
      </div>
    </div>
  </div>
</section>

<!-- PAGE 3/4: STANDARDS, SOIL PHYSICS, META-ANALYSIS -->
<section class="pb">
  <h2><span class="num">03.</span> استانداردهای کنترل کیفیت آزمایشگاهی (IBI و EBC)</h2>
  <p>
    از آنجا که ویژگی‌های بیوچار به‌شدت تابع خوراک اولیه و شرایط ترموشیمیایی است، تکیه بر نام عمومی «زغال زیستی» برای کاربرد صنعتی و کشاورزی کافی نیست. استانداردهای <strong>IBI</strong> و <strong>EBC</strong> معیارهای دقیق فیزیکی، شیمیایی و زیست‌محیطی را برای تضمین ایمنی غذایی و دوام کربن تعریف کرده‌اند:
  </p>

  <table>
    <thead>
      <tr>
        <th style="width:27%">شاخص آزمایشگاهی</th>
        <th style="width:28%">آستانه یا وضعیت استاندارد</th>
        <th style="width:45%">نقش علمی، پایداری کربن و ایمنی</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="key">نسبت مولی H/Corg</td>
        <td class="em">&lt; 0.7 (پایه IBI/EBC)<br/>&lt; 0.4 (رده‌بالای EBC/کربن)</td>
        <td>مهم‌ترین معیار تفکیک بیوچار از زیست‌توده نیمه‌سوخته و نشانگر درجه کندانس شدن حلقه‌های آروماتیک و ماندگاری بلندمدت در خاک.</td>
      </tr>
      <tr>
        <td class="key">مساحت سطح ویژه (BET)</td>
        <td>پارامتر اعلامی الزامی<br/>(&lt;50 تا &gt;400–500 m²/g)</td>
        <td>سنجش مساحت داخلی و خارجی ماتریس متخلخل جهت برآورد ظرفیت نگهداری آب، جذب سطحی عناصر و آلاینده‌ها.</td>
      </tr>
      <tr>
        <td class="key">خاکستر، pH و EC</td>
        <td>ثبت دقیق در گواهی آنالیز</td>
        <td>خوراک‌های چوبی خاکستر کمتر و کربن ثابت بیشتر دارند؛ خوراک‌های زراعی و دامی خاکستر، pH و شوری بالاتری ایجاد می‌کنند.</td>
      </tr>
      <tr>
        <td class="key">آلاینده‌های PAH و دیوکسین</td>
        <td class="warn">زیر سقف‌های مجاز سخت‌گیرانه</td>
        <td>پیرولیز ناقص می‌تواند هیدروکربن‌های آروماتیک چندحلقه‌ای سرطان‌زا تولید کند؛ پایش دوره‌ای برای حفظ سلامت زنجیره غذایی حیاتی است.</td>
      </tr>
      <tr>
        <td class="key">فلزات سنگین (Pb, Cd, As, Hg)</td>
        <td>انطباق کامل با حدود IBI/EBC</td>
        <td>ممنوعیت استفاده از چوب‌های رنگ‌شده، آغشته به مواد شیمیایی یا پسماندهای شهری آلوده در تولید بیوچار کشاورزی.</td>
      </tr>
    </tbody>
  </table>

  <h2><span class="num">04.</span> فیزیک خاک، هیدرولوژی و شواهد فراتحلیل‌های جهانی</h2>
  <p>
    شواهد میدانی و آزمایشگاهی نشان می‌دهند مهم‌ترین اثر کوتاه‌مدت تا میان‌مدت بیوچار در خاک، دگرگونی ویژگی‌های فیزیکی و توزیع اندازه منافذ است. در فراتحلیل جامع <strong>Edeh et al. (2020)</strong> در نشریه <em>Science of the Total Environment</em>، افزودن بیوچار به‌طور میانگین آب قابل دسترس گیاه (AWC) را <strong>۲۸.۵٪</strong>، ظرفیت زراعی (FC) را <strong>۲۰.۴٪</strong>، نقطه پژمردگی دائم (PWP) را <strong>۱۶.۷٪</strong> و تخلخل کل خاک (TP) را <strong>۹.۱٪</strong> افزایش داده است. پیش‌تر نیز <strong>Blanco-Canqui (2017)</strong> گستره تغییرات AWC را بین ۴٪ تا ۱۳۰٪ بسته به بافت خاک و دوز گزارش کرده بود.
  </p>

  <figure>
    <img src="${imgs.soil}" alt="نمای ماکرو از ترکیب بیوچار متخلخل با خاک کشاورزی و ریشه گیاه" />
    <figcaption><strong>تصویر ۳ ·</strong> حضور گرانول‌های متخلخل بیوچار در مجاورت ریشه‌های فعال و خاکدانه‌های مرطوب؛ افزایش منافذ موئینه در خاک‌های سبک، ذخیره رطوبت میان دو نوبت آبیاری را تقویت می‌کند.</figcaption>
  </figure>

  <div class="chart-box">
    <div class="chart-head">
      <strong>نمودار ۱ · مقایسه درصد تغییرات میانگین گزارش‌شده در فراتحلیل‌های علمی داوری‌شده (%)</strong>
      <div class="legend">
        <span><span class="lg-dot" style="background:#14532d"></span>افزایش شاخص (+)</span>
        <span><span class="lg-dot" style="background:#b45309"></span>کاهش اتلاف/انتشار (−)</span>
      </div>
    </div>
    <div class="axis-row" dir="ltr">
      <div></div>
      <div class="axis-ticks"><span>-40%</span><span>-20%</span><span>0%</span><span>+20%</span><span>+40%</span></div>
      <div></div>
    </div>
    ${barsHtml}
    <div style="font-size:7.6pt;color:#44403c;background:#fff;border:1px solid #e7e5e4;border-radius:5px;padding:6px 8px;margin-top:6px;line-height:1.55;">
      <strong>توضیح روش‌شناختی:</strong> اعداد بالا میانگین‌های کل جهانی (Grand Mean) هستند. طبق <em>Borchard et al. (2019)</em>، کاهش انتشار تجمعی N₂O (−۳۸٪) وابسته به زمان بوده و پس از سال اول می‌تواند به سطح بی‌معنا افت کند. همچنین افزایش عملکرد در <em>Ye et al. (2020)</em> (بازه ۱۰ تا ۱۵٪، مقدار نماینده ۱۴.۵٪) در شرایط مصرف هم‌زمان با کود و بیشتر در خاک‌های اسیدی، شنی و فقیر گزارش شده است.
    </div>
  </div>
</section>

<!-- PAGE 5: CEC, AGING, MICROBIOLOGY & CALCAREOUS SOILS -->
<section class="pb">
  <h2><span class="num">05.</span> شیمی سطح (CEC)، پدیده پیری (Aging) و بیولوژی خاک</h2>
  <div class="grid-2">
    <div class="card">
      <h4>پدیده پیری (Aging) و ظرفیت تبادل کاتیونی (CEC)</h4>
      <p style="margin-bottom:5px;">بیوچار تازه پس از خروج از کوره معمولاً بار سطحی منفی (CEC) اندکی دارد. با گذشت زمان در خاک و در اثر اکسیداسیون زیستی و غیرزیستی، گروه‌های عاملی کربوکسیل و فنولیک بر سطح آن توسعه یافته و ظرفیت نگهداری کاتیون‌هایی مانند آمونیوم (NH₄⁺) و پتاسیم (K⁺) افزایش می‌یابد.</p>
      <p style="margin-bottom:0;">هم‌کمپوست‌سازی (Co-composting) پیش از مصرف، فرآیند اکسیداسیون سطحی را تسریع کرده، سطح بیوچار را از عناصر غذایی «باردار» می‌کند و از تثبیت موقت نیتروژن در خاک جلوگیری می‌نماید.</p>
    </div>
    <div class="card">
      <h4>زیستگاه میکروبی و هم‌زیستی مایکوریزا (AMF)</h4>
      <p style="margin-bottom:5px;">تخلخل میکروسکوپی بیوچار مانند یک پناهگاه فیزیکی (Micro-refuge) عمل کرده و باکتری‌ها و ریسه قارچ‌های مفید را در برابر شکارچیان میکروبی و خشک‌شدگی محافظت می‌کند.</p>
      <p style="margin-bottom:0;">فراتحلیل‌ها نشان می‌دهند دوزهای پایین تا متوسط بیوچار اغلب کلونیزاسیون قارچ‌های مایکوریزای آربوسکولار (AMF از جنس‌های <em>Glomus</em> و <em>Funneliformis</em>) را تقویت می‌کنند که به دسترسی بهتر گیاه به فسفر تثبیت‌شده کمک می‌نماید.</p>
    </div>
  </div>

  <h2><span class="num">06.</span> راهنمای علمی کاربرد در خاک‌های آهکی، قلیایی و خشک</h2>
  <p>
    بسیاری از اراضی کشاورزی در اقلیم‌های خشک و نیمه‌خشک (از جمله بخش وسیعی از خاورمیانه) دارای pH قلیایی، درصد بالای کربنات کلسیم (CaCO₃) و فقر شدید ماده آلی هستند. در این خاک‌ها، فسفر، آهن و روی به‌سادگی رسوب کرده و از دسترس ریشه خارج می‌شوند. از این رو، استفاده نسنجیده از بیوچارهای به‌شدت قلیایی (pH &gt; 9.5) یا دوزهای بسیار سنگین می‌تواند نتیجه معکوس ایجاد کند.
  </p>

  <table>
    <thead>
      <tr>
        <th style="width:22%">الگوی کاربرد</th>
        <th style="width:20%">دوز (تن در هکتار)</th>
        <th style="width:30%">پاسخ مورد انتظار خاک و گیاه</th>
        <th style="width:28%">ملاحظات فنی و ریسک‌ها</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="key">کاربرد کم تا متوسط<br/>(همراه کمپوست)</td>
        <td class="em">۵ تا ۲۰ t/ha</td>
        <td>تقویت تنوع میکروبی و مایکوریزا (AMF)، نگهداری رطوبت موضعی و افزایش بازده کود</td>
        <td>اقتصادی‌ترین رویکرد برای خاک‌های خشک و آهکی؛ نیازمند پیش‌غنی‌سازی با ماده آلی.</td>
      </tr>
      <tr>
        <td class="key">بازه عملیاتی رایج<br/>در مطالعات میدانی</td>
        <td class="em">۱۵ تا ۳۰ t/ha<br/>(~۱–۲٪ وزنی)</td>
        <td>بهبود محسوس تخلخل و ظرفیت زراعی در خاک‌های سبک و کم‌ماده آلی</td>
        <td>توصیه به بیوچار دمای متوسط (≤500 °C) با خاکستر پایین و کنترل دقیق EC.</td>
      </tr>
      <tr>
        <td class="key">دوزهای بسیار سنگین</td>
        <td class="warn">&gt; ۵۰ t/ha<br/>(تا ۱۰۰ t/ha)</td>
        <td>حداکثر جهش اولیه فقط در برخی خاک‌های اسیدی یا بسیار فقیر آزمایشگاهی</td>
        <td class="warn">در خاک آهکی: خطر جهش pH/EC، کلروز آهن و روی و بازگشت سرمایه ضعیف.</td>
      </tr>
    </tbody>
  </table>

  <h2><span class="num">07.</span> دوام کربن، پتانسیل جهانی (CDR) و ارکان سامانه MRV</h2>
  <p>
    تمایز راهبردی بیوچار نسبت به سایر شیوه‌های کشاورزی کربن‌محور در <strong>دوام بسیار بالای ذخیره کربن (Permanence)</strong> است. در حالی که کربن حاصل از کمپوست یا بقایای سطحی ظرف چند سال تا چند دهه تجزیه می‌شود، کسر پایدار بیوچار استاندارد می‌تواند سده‌ها تا بیش از هزار سال در خاک باقی بماند. مدل‌سازی مرجع <strong>Woolf et al. (2010)</strong> در <em>Nature Communications</em> سقف فنی پایدار جهانی را — بدون تهدید امنیت غذایی یا اکوسیستم — تا <strong>۱.۸ گیگاتن CO₂e در سال</strong> (حدود ۱۳۰ گیگاتن در یک قرن) برآورد کرده است؛ هرچند این رقم یک سقف نظری است نه پیش‌بینی قطعی کوتاه‌مدت.
  </p>

  <figure>
    <img src="${imgs.mrv}" alt="پژوهشگر کشاورزی در حال بررسی مغزه عمیق خاک و ثبت دیجیتال داده‌های MRV" />
    <figcaption><strong>تصویر ۵ ·</strong> نمونه‌برداری مغزه عمیق خاک، ثبت دیجیتال لایه‌ها و آرشیو آزمایشگاهی، ستون فقرات اندازه‌گیری، گزارش‌دهی و راستی‌آزمایی مستقل (MRV) در پروژه‌های حذف کربن خاک است.</figcaption>
  </figure>

  <div class="grid-2">
    <div class="card green">
      <h4>M &amp; R — اندازه‌گیری و گزارش‌دهی</h4>
      اندازه‌گیری نسبت مولی H/Corg، کربن ثابت، رطوبت و محاسبه انتشارهای حمل‌ونقل و انرژی در چرخه حیات (LCA) به همراه ثبت مختصات GPS محل اختلاط نهایی در خاک.
    </div>
    <div class="card dark">
      <h4>V &amp; P — راستی‌آزمایی و پایداری</h4>
      ممیزی مستقل شخص ثالث جهت حذف خطر فروش مضاعف (Double Counting)، اثبات اضافی بودن (Additionality) و تأیید ماندگاری سده‌ای برای صدور گواهی حذف کربن بادوام (BCR).
    </div>
  </div>
</section>

<!-- PAGE 6: VALUE CHAIN, BRIEF POLICY CONTEXT, RISKS & REFERENCES -->
<section class="pb">
  <h2><span class="num">08.</span> زنجیره ارزش اقتصادی و بازار داوطلبانه کربن (۲۰۲۵–۲۰۲۶)</h2>
  <figure>
    <img src="${imgs.valueChain}" alt="نمای هوایی از زنجیره ارزش اقتصاد زیستی چرخشی بیوچار" />
    <figcaption><strong>تصویر ۴ ·</strong> هم‌جواری منابع زیست‌توده (بقایای زراعی و چوب)، تأسیسات تولید بیوچار منطقه‌ای و مزارع مصرف‌کننده، هزینه حمل‌ونقل را به حداقل می‌رساند و تراز اقتصادی را پایدار می‌کند.</figcaption>
  </figure>

  <div class="grid-3">
    <div class="card green"><h4>میانگین وزنی CDR.fyi</h4><strong style="font-size:12pt;color:#14532d">~۱۳۶ دلار / تن CO₂e</strong><br/>میانگین قیمت‌های افشاشده قراردادهای بیوچار</div>
    <div class="card green"><h4>شاخص CORCCHAR (Puro.earth)</h4><strong style="font-size:12pt;color:#14532d">۱۲۰ تا ۱۵۳ یورو / تن</strong><br/>بازه نوسان ۲۰۲۵–۲۰۲۶ (~۱۳۰–۱۶۵ دلار)</div>
    <div class="card"><h4>بازه عمومی بازار داوطلبانه</h4><strong style="font-size:12pt;color:#1c1917">۱۱۰ تا ۲۰۰ دلار / تن</strong><br/>نوسان‌پذیر و تابع کیفیت MRV و منطقه</div>
  </div>

  <h2><span class="num">09.</span> اشاره موجز به بستر سیاستی: قانون کشاورزی آمریکا ۲۰۲۶ (H.R. 11270)</h2>
  <p>
    هرچند تمرکز اصلی این گزارش بر شواهد علمی و کاربرد میدانی است، بررسی تحولات نهادی نشان می‌دهد قانون <strong>Farm, Food, and National Security Act of 2026 (H.R. 11270)</strong> پس از تصویب دوحزبی در مجلس نمایندگان (۱۱ دسامبر ۲۰۲۶، رأی ۳۷۶–۴۳) و سنا (۱۸ دسامبر، رأی ۸۸–۹) و امضای رئیس‌جمهور در ۲۳ دسامبر ۲۰۲۶، بیوچار را در سطح سیاست ملی کشاورزی و جنگل‌داری تثبیت کرد. در این ساختار ۱۲ بخشی، <strong>ماده ۸۴۲۴</strong> (ذیل عنوان جنگل‌داری) برنامه مشترک USDA، BLM و DOE را با الزام حداقل ۵۰٪ خوراک از تنک‌کاری جنگل‌های عمومی ایجاد می‌کند (تحقق بودجه جدید منوط به تخصیص اعتبارات سالانه کنگره است). در کنار آن، برنامه‌های فعال USDA/NRCS یعنی <strong>EQIP کد ۳۳۶</strong> (سقف کلی ۴۵۰,۰۰۰ دلار و نرخ‌های ایالتی مثل ~۱۹۴ تا ۲۱۱ دلار/یارد مکعب) و <strong>CSP</strong> (۴۰,۰۰۰ دلار/سال و ۲۰۰,۰۰۰ دلار/۵ سال) ستون اجرایی حمایت از کشاورزان به شمار می‌روند.
  </p>

  <div class="t-grid">
    ${farmTitles}
  </div>

  <h2><span class="num">10.</span> ماتریس ریسک‌ها، محدودیت‌ها و جمع‌بندی علمی</h2>
  <table>
    <thead>
      <tr>
        <th style="width:22%">حوزه ریسک</th>
        <th style="width:41%">چالش فنی یا اقتصادی</th>
        <th style="width:37%">راهکار مهندسی و مدیریتی</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="key">سرمایه و هزینه MRV</td>
        <td>CAPEX بالای راکتورهای پیرولیز مدرن و هزینه ممیزی مستقل برای واحدهای کوچک</td>
        <td>استقرار هاب‌های منطقه‌ای و تجمیع پروژه‌های کوچک در قالب قراردادهای گروهی</td>
      </tr>
      <tr>
        <td class="key">لجستیک زیست‌توده</td>
        <td>چگالی پایین خوراک خام؛ حمل‌ونقل طولانی‌مدت از نظر اقتصادی و کربنی ناموجه است</td>
        <td>مکان‌یابی تأسیسات در شعاع کوتاه از جنگل‌ها، صنایع چوب و باغستان‌های متراکم</td>
      </tr>
      <tr>
        <td class="key">آلاینده‌ها و کیفیت</td>
        <td>احتمال تشکیل PAH، دیوکسین یا انتقال فلزات سنگین در پیرولیز ناقص یا خوراک آلوده</td>
        <td>کنترل دقیق دما و استفاده از خوراک پاک با آزمون آزمایشگاهی IBI / EBC</td>
      </tr>
      <tr>
        <td class="key">تداخل خاک آهکی و N₂O</td>
        <td>تثبیت موقت نیتروژن، افزایش pH/EC و کاهش اثر بازدارندگی N₂O پس از سال اول</td>
        <td>آزمون خاک، انتخاب دمای متوسط (≤500 °C) و پیش‌غنی‌سازی با کمپوست/کود</td>
      </tr>
      <tr>
        <td class="key">گردوغبار و بازار</td>
        <td>خطر تنفسی گردوغبار بیوچار خشک و نوسان قیمت در بازار داوطلبانه کربن</td>
        <td>مرطوب‌سازی/گرانوله‌سازی و اتکا به درآمد چندگانه (کشاورزی + انرژی + کربن)</td>
      </tr>
    </tbody>
  </table>

  <h2><span class="num">11.</span> منابع رسمی، استانداردها و مقالات داوری‌شده</h2>
  <ul class="refs-list">
    <li>[1] Woolf, D., et al. (2010). Sustainable biochar to mitigate global climate change. <em>Nature Communications</em>, 1, 56. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2964457/">pmc.ncbi.nlm.nih.gov/articles/PMC2964457/</a></li>
    <li>[2] Edeh, I. G., Mašek, O., &amp; Buss, W. (2020). A meta-analysis on biochar’s effects on soil water properties. <em>Science of the Total Environment</em>, 714, 136857. <a href="https://pubmed.ncbi.nlm.nih.gov/32018989/">pubmed.ncbi.nlm.nih.gov/32018989/</a></li>
    <li>[3] Borchard, N., et al. (2019). Biochar, soil and land-use interactions that reduce nitrate leaching and N₂O emissions. <em>Science of the Total Environment</em>, 651, 2354–2364. <a href="https://pubmed.ncbi.nlm.nih.gov/30336425/">pubmed.ncbi.nlm.nih.gov/30336425/</a></li>
    <li>[4] Jeffery, S., et al. (2011). Quantitative review of biochar application to soils on crop productivity. <em>Agriculture, Ecosystems &amp; Environment</em>, 144(1), 175–187.</li>
    <li>[5] Ye, L., et al. (2020). Biochar effects on crop yields with and without fertilizer: A meta-analysis of field studies. <em>GCB Bioenergy / Soil Use and Management</em>.</li>
    <li>[6] Blanco-Canqui, H. (2017). Biochar and Soil Physical Properties. <em>Soil Science Society of America Journal</em>, 81(4), 687–711.</li>
    <li>[7] International Biochar Initiative (IBI) &amp; European Biochar Certificate (EBC) Standards. <a href="https://biochar-international.org/">biochar-international.org</a> · <a href="https://www.european-biochar.org/">european-biochar.org</a></li>
    <li>[8] USDA NRCS — Conservation Practice Standard Code 336, EQIP &amp; CSP Guidelines. <a href="https://www.nrcs.usda.gov/">nrcs.usda.gov</a></li>
    <li>[9] CDR.fyi &amp; Puro.earth (Nasdaq CORCCHAR Index) — Voluntary Durable CDR Market Data (2025–2026). <a href="https://www.cdr.fyi/">cdr.fyi</a> · <a href="https://puro.earth/">puro.earth</a></li>
    <li>[10] The White House &amp; U.S. Congress / GovInfo (Dec 23, 2026). H.R. 11270 — Farm, Food, and National Security Act of 2026, Title VIII, Section 8424. <a href="https://www.whitehouse.gov/">whitehouse.gov</a> · <a href="https://www.govinfo.gov/">govinfo.gov</a></li>
  </ul>
</section>

</body>
</html>`;

const htmlPath = '/tmp/docgen/biochar-report.html';
fs.writeFileSync(htmlPath, html, 'utf-8');

const browser = await chromium.launch({
  executablePath: '/ms-playwright/chromium_headless_shell-1247/chrome-headless-shell-linux64/chrome-headless-shell',
  args: ['--no-sandbox', '--disable-setuid-sandbox']
});
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(async () => {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
});

await page.pdf({
  path: OUT_PDF,
  format: 'A4',
  printBackground: true,
  displayHeaderFooter: true,
  headerTemplate: '<div></div>',
  footerTemplate: `
    <div style="width:100%;font-family:'Noto Sans Arabic','DejaVu Sans',sans-serif;font-size:7.5pt;color:#78716c;padding:0 14mm;display:flex;justify-content:space-between;direction:rtl;">
      <span>بیوچار (زغال زیستی)، کربن خاک و کشاورزی پایدار — گزارش علمی مستقل (دسامبر ۲۰۲۶)</span>
      <span dir="ltr">Page <span class="pageNumber"></span> of <span class="totalPages"></span></span>
    </div>`,
  margin: { top: '14mm', bottom: '15mm', left: '12mm', right: '12mm' }
});

await browser.close();
console.log('✓ PDF created:', OUT_PDF, (fs.statSync(OUT_PDF).size / 1024 / 1024).toFixed(2), 'MB');
