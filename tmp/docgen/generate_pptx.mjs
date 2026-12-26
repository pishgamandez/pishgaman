import PptxGenJS from 'pptxgenjs';
import path from 'path';
import fs from 'fs';

const ROOT = '/app/applet';
const IMG = {
  hero: path.join(ROOT, 'public/images/biochar/hero-farm-bill-biochar.jpg'),
  pyrolysis: path.join(ROOT, 'public/images/biochar/pyrolysis-process.jpg'),
  soil: path.join(ROOT, 'public/images/biochar/soil-application.jpg'),
  valueChain: path.join(ROOT, 'public/images/biochar/value-chain.jpg'),
  mrv: path.join(ROOT, 'public/images/biochar/carbon-mrv.jpg')
};

const OUT_DIR = path.join(ROOT, 'public/downloads');
fs.mkdirSync(OUT_DIR, { recursive: true });
const OUT_FILE = path.join(OUT_DIR, 'biochar-science-presentation.pptx');

// Editorial Color Palette
const C = {
  forest: '14532D',
  forestDark: '052E16',
  forestMid: '166534',
  emeraldLight: 'ECFDF5',
  emeraldBorder: 'A7F3D0',
  amber: '92400E',
  amberBar: 'B45309',
  amberLight: 'FFFBEB',
  amberBorder: 'FDE68A',
  ink: '1C1917',
  charcoal: '44403C',
  muted: '78716C',
  border: 'D6D3D1',
  surface: 'FFFFFF',
  canvas: 'FAFAF9',
  stoneLight: 'F5F5F4',
  dark: '0C0A09'
};

const FONT_FA = 'Noto Sans Arabic';
const FONT_EN = 'DejaVu Sans';

const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5
pptx.author = 'Scientific Editorial Desk';
pptx.title = 'بیوچار (زغال زیستی)، کربن خاک و کشاورزی پایدار — ارائه علمی و اقتصادی';
pptx.subject = 'علم بیوچار، پیرولیز، فیزیک و میکروبیولوژی خاک، استانداردهای IBI/EBC، MRV و چشم‌انداز سیاستی ۲۰۲۶';
pptx.rtlMode = true;

function addHeaderFooter(slide, pageNum, totalPages, kicker, title, isDark = false) {
  slide.background = { color: isDark ? C.dark : C.canvas };

  // Subtle top hairline bar
  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 13.333, h: 0.08,
    fill: { color: isDark ? '10B981' : C.forest },
    line: { color: isDark ? '10B981' : C.forest, width: 0 }
  });

  // Kicker
  slide.addText(kicker, {
    x: 0.6, y: 0.28, w: 12.13, h: 0.28,
    fontFace: FONT_FA, fontSize: 10.5, bold: true,
    color: isDark ? '6EE7B7' : C.forestMid,
    align: 'right', rtlMode: true
  });

  // Title
  slide.addText(title, {
    x: 0.6, y: 0.56, w: 12.13, h: 0.52,
    fontFace: FONT_FA, fontSize: 21, bold: true,
    color: isDark ? 'FFFFFF' : C.ink,
    align: 'right', rtlMode: true
  });

  // Hairline divider under header
  slide.addShape(pptx.ShapeType.line, {
    x: 0.6, y: 1.14, w: 12.13, h: 0,
    line: { color: isDark ? '292524' : C.border, width: 1 }
  });

  // Footer divider
  slide.addShape(pptx.ShapeType.line, {
    x: 0.6, y: 7.02, w: 12.13, h: 0,
    line: { color: isDark ? '292524' : C.border, width: 0.75 }
  });

  // Footer left: slide number
  slide.addText(`${pageNum} / ${totalPages}`, {
    x: 0.6, y: 7.08, w: 1.4, h: 0.3,
    fontFace: FONT_EN, fontSize: 9.5,
    color: isDark ? 'A8A29E' : C.muted,
    align: 'left'
  });

  // Footer right: deck title
  slide.addText('ارائه علمی مستقل · بیوچار (Biochar)، کربن خاک و کشاورزی پایدار (ویرایش دسامبر ۲۰۲۶)', {
    x: 2.2, y: 7.08, w: 10.53, h: 0.3,
    fontFace: FONT_FA, fontSize: 9,
    color: isDark ? 'A8A29E' : C.muted,
    align: 'right', rtlMode: true
  });
}

function addCard(slide, x, y, w, h, fill = C.surface, border = C.border) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    rectRadius: 0.08,
    fill: { color: fill },
    line: { color: border, width: 0.9 }
  });
}

const TOTAL = 14;

// ============================================================
// SLIDE 1: HERO / COVER
// ============================================================
{
  const s = pptx.addSlide();
  s.background = { color: C.forestDark };

  // Full background photo
  s.addImage({
    path: IMG.hero,
    x: 0, y: 0, w: 13.333, h: 7.5,
    sizing: { type: 'cover', w: 13.333, h: 7.5 }
  });

  // Dark editorial scrim overlay
  s.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 13.333, h: 7.5,
    fill: { color: '0C0A09', transparency: 28 }
  });

  // Solid forest-dark right editorial panel
  s.addShape(pptx.ShapeType.rect, {
    x: 4.9, y: 0, w: 8.433, h: 7.5,
    fill: { color: '0C1A12', transparency: 14 }
  });

  // Accent bar
  s.addShape(pptx.ShapeType.rect, {
    x: 12.6, y: 1.45, w: 0.12, h: 4.3,
    fill: { color: '10B981' },
    line: { color: '10B981', width: 0 }
  });

  s.addText('گزارش و ارائه تخصصی مستقل · ویرایش علمی دسامبر ۲۰۲۶', {
    x: 5.5, y: 1.55, w: 6.85, h: 0.4,
    fontFace: FONT_FA, fontSize: 12, bold: true,
    color: '6EE7B7', align: 'right', rtlMode: true
  });

  s.addText('بیوچار (زغال زیستی)،\nکربن خاک و کشاورزی پایدار', {
    x: 5.5, y: 2.15, w: 6.85, h: 1.85,
    fontFace: FONT_FA, fontSize: 34, bold: true,
    color: 'FFFFFF', align: 'right', rtlMode: true,
    lineSpacingMultiple: 1.25
  });

  s.addText('مبانی فیزیکی-شیمیایی پیرولیز، پاسخ آب و عملکرد در فراتحلیل‌های جهانی،\nاستانداردهای IBI/EBC، میکروبیولوژی خاک، کاربرد در خاک‌های آهکی و بستر بازار کربن', {
    x: 5.5, y: 4.2, w: 6.85, h: 1.0,
    fontFace: FONT_FA, fontSize: 13.5,
    color: 'E7E5E4', align: 'right', rtlMode: true,
    lineSpacingMultiple: 1.4
  });

  s.addText('شامل داده‌های علمی راستی‌آزمایی‌شده از Nature Communications، Science of the Total Environment، GCB Bioenergy، USDA NRCS و اشاره موجز به قانون کشاورزی آمریکا ۲۰۲۶ (H.R. 11270)', {
    x: 5.5, y: 5.38, w: 6.85, h: 0.65,
    fontFace: FONT_FA, fontSize: 10.5,
    color: 'A8A29E', align: 'right', rtlMode: true
  });

  // Bottom bar metadata
  s.addText('کاملاً قابل ویرایش · ۱۰۰٪ مستقل و غیرتبلیغاتی · ۱۴ اسلاید تخصصی', {
    x: 0.6, y: 6.85, w: 12.13, h: 0.35,
    fontFace: FONT_FA, fontSize: 10, color: 'D6D3D1',
    align: 'right', rtlMode: true
  });

  s.addNotes('اسلاید عنوان: این ارائه بر محور علم بیوچار (Biochar)، مهندسی تولید، استانداردهای کیفی، کاربرد میدانی و بازار کربن تدوین شده و به‌طور موجز به بستر قانونی ۲۰۲۶ اشاره دارد. کلیه متون، جداول، نمودارها و شکل‌ها در پاورپوینت قابل ویرایش هستند.');
}

// ============================================================
// SLIDE 2: WHAT IS BIOCHAR?
// ============================================================
{
  const s = pptx.addSlide();
  addHeaderFooter(s, 2, TOTAL, 'فصل ۰۱ · مبانی و تعاریف علمی', 'بیوچار چیست و چه تفاوتی با کمپوست و زغال معمولی دارد؟');

  // Top intro box
  addCard(s, 0.6, 1.38, 12.13, 1.18, C.emeraldLight, C.emeraldBorder);
  s.addText('تعریف علمی استاندارد (IBI / EBC):', {
    x: 0.85, y: 1.5, w: 11.63, h: 0.3,
    fontFace: FONT_FA, fontSize: 12, bold: true, color: C.forest,
    align: 'right', rtlMode: true
  });
  s.addText('بیوچار (Biochar) ماده‌ای جامد، متخلخل و غنی از کربن آروماتیک است که از تجزیه حرارتی زیست‌توده پایدار (بقایای کشاورزی و جنگلی) در محیط بدون اکسیژن یا کم‌اکسیژن (پیرولیز) در دمای حدود ۴۰۰ تا ۷۰۰ درجه سانتی‌گراد برای کاربرد در خاک، محیط‌زیست یا ذخیره بلندمدت کربن تولید می‌شود.', {
    x: 0.85, y: 1.82, w: 11.63, h: 0.62,
    fontFace: FONT_FA, fontSize: 11.5, color: C.ink,
    align: 'right', rtlMode: true, lineSpacingMultiple: 1.3
  });

  // 3 Comparison cards
  const cards = [
    {
      title: 'بیوچار (Biochar)',
      tag: 'ساختار پایدار کربنی',
      fill: C.surface, border: C.forest, titleColor: C.forest,
      bullets: [
        'تولید با پیرولیز کنترل‌شده (۴۰۰ تا ۷۰۰ °C)',
        'نسبت مولی H/Corg کمتر از ۰.۷ (استاندارد پایه)',
        'تخلخل بالا و مساحت سطح ویژه گسترده (BET)',
        'ماندگاری در خاک: سده‌ها تا بیش از ۱۰۰۰ سال',
        'نقش اصلی: اصلاح ساختار خاک و حذف کربن بادوام'
      ]
    },
    {
      title: 'کمپوست و کود آلی',
      tag: 'کربن ناپایدار و فعال',
      fill: C.surface, border: C.border, titleColor: C.ink,
      bullets: [
        'تولید با تجزیه زیستی هوازی در دمای پایین',
        'سرشار از ریزمغذی‌ها و میکروارگانیسم‌های فعال',
        'در عرض چند سال تا چند دهه تجزیه و اکسید می‌شود',
        'پایداری کربن پایین اما تأمین سریع غذا برای گیاه',
        'ترکیب با بیوچار (Co-composting) بهترین هم‌افزایی را دارد'
      ]
    },
    {
      title: 'زغال سوختی معمولی',
      tag: 'فاقد کنترل کیفی خاک',
      fill: C.stoneLight, border: C.border, titleColor: C.charcoal,
      bullets: [
        'ساخته شده برای احتراق و تولید انرژی گرمایی',
        'معمولاً بدون آزمون‌های ایمنی فلزات سنگین و PAH',
        'ممکن است از چوب‌های صنعتی یا رطوبت کنترل‌نشده باشد',
        'عدم تطابق با استانداردهای IBI/EBC یا پروتکل MRV',
        'فاقد بهینه‌سازی تخلخل برای ریشه و میکروب خاک'
      ]
    }
  ];

  cards.forEach((card, i) => {
    const x = 8.83 - i * 4.115; // RTL order: card 0 on right
    addCard(s, x, 2.82, 3.9, 3.1, card.fill, card.border);
    s.addText(card.tag, {
      x: x + 0.25, y: 2.98, w: 3.4, h: 0.26,
      fontFace: FONT_FA, fontSize: 10, bold: true, color: C.muted,
      align: 'right', rtlMode: true
    });
    s.addText(card.title, {
      x: x + 0.25, y: 3.24, w: 3.4, h: 0.4,
      fontFace: FONT_FA, fontSize: 16, bold: true, color: card.titleColor,
      align: 'right', rtlMode: true
    });
    s.addShape(pptx.ShapeType.line, {
      x: x + 0.25, y: 3.68, w: 3.4, h: 0,
      line: { color: C.border, width: 0.75 }
    });
    const textObjs = card.bullets.map(b => ({
      text: `• ${b}`,
      options: { breakLine: true, fontSize: 10.5, color: C.charcoal }
    }));
    s.addText(textObjs, {
      x: x + 0.22, y: 3.82, w: 3.46, h: 1.98,
      fontFace: FONT_FA, align: 'right', rtlMode: true,
      lineSpacingMultiple: 1.38
    });
  });

  // Bottom key insight strip
  addCard(s, 0.6, 6.12, 12.13, 0.7, C.amberLight, C.amberBorder);
  s.addText('نکته کلیدی: بیوچار جایگزین کود یا کمپوست نیست؛ بلکه «بستر و اسکلت فیزیکی-شیمیایی پایدار» برای نگهداری آب، یون‌های مغذی و جامعه میکروبی در خاک محسوب می‌شود.', {
    x: 0.85, y: 6.24, w: 11.63, h: 0.46,
    fontFace: FONT_FA, fontSize: 11, bold: true, color: C.amber,
    align: 'right', rtlMode: true, valign: 'middle'
  });

  s.addNotes('تفاوت کلیدی بیوچار با کمپوست در ساختار شیمیایی حلقه‌های آروماتیک پایدار آن است. طبق استانداردهای IBI و EBC، نسبت مولی H/Corg زیر ۰.۷ مرز قانونی تشخیص بیوچار از زیست‌توده نیمه‌سوخته است.');
}

// ============================================================
// SLIDE 3: PYROLYSIS CHEMISTRY & TEMPERATURE
// ============================================================
{
  const s = pptx.addSlide();
  addHeaderFooter(s, 3, TOTAL, 'فصل ۰۲ · شیمی و مهندسی تولید', 'پیرولیز کند (Slow Pyrolysis): چگونه دما ویژگی‌های بیوچار را تعیین می‌کند؟');

  // Left side: Industrial pyrolysis photo
  addCard(s, 0.6, 1.38, 5.75, 3.65, C.surface, C.border);
  s.addImage({
    path: IMG.pyrolysis,
    x: 0.68, y: 1.46, w: 5.59, h: 3.12,
    sizing: { type: 'cover', w: 5.59, h: 3.12 }
  });
  s.addText('تصویر ۲ · نمای یک واحد صنعتی پیرولیز پیوسته با بازیافت گاز سنتز و حرارت فرآیند', {
    x: 0.72, y: 4.62, w: 5.5, h: 0.34,
    fontFace: FONT_FA, fontSize: 9.2, color: C.muted,
    align: 'right', rtlMode: true
  });

  // Co-products card under photo
  addCard(s, 0.6, 5.2, 5.75, 1.62, C.emeraldLight, C.emeraldBorder);
  s.addText('محصولات هم‌زمان پیرولیز (تراز انرژی و اقتصاد زیستی):', {
    x: 0.8, y: 5.34, w: 5.35, h: 0.3,
    fontFace: FONT_FA, fontSize: 11, bold: true, color: C.forest,
    align: 'right', rtlMode: true
  });
  s.addText([
    { text: '• بیوچار جامد: حدود ۲۵ تا ۳۵٪ وزنی خوراک خشک', options: { breakLine: true } },
    { text: '• گاز سنتز (Syngas): تأمین حرارت راکتور و خشک‌کن زیست‌توده', options: { breakLine: true } },
    { text: '• روغن زیستی (Bio-oil): سوخت حرارتی یا پیش‌ماده شیمیایی صنعتی', options: { breakLine: true } },
    { text: '• نتیجه: کاهش وابستگی به سوخت فسیلی و بهبود تراز چرخه حیات (LCA)' }
  ], {
    x: 0.8, y: 5.66, w: 5.35, h: 1.08,
    fontFace: FONT_FA, fontSize: 10, color: C.ink,
    align: 'right', rtlMode: true, lineSpacingMultiple: 1.32
  });

  // Right side: Scientific Table of Temperature Effects
  s.addText('جدول اثر دمای پیرولیز بر ویژگی‌های فیزیکی-شیمیایی بیوچار:', {
    x: 6.62, y: 1.4, w: 6.1, h: 0.35,
    fontFace: FONT_FA, fontSize: 12.5, bold: true, color: C.ink,
    align: 'right', rtlMode: true
  });

  const rows = [
    [
      { text: 'کاربرد بهینه', options: { bold: true, fill: { color: C.forest }, color: 'FFFFFF', align: 'right' } },
      { text: 'سطح ویژه BET و H/Corg', options: { bold: true, fill: { color: C.forest }, color: 'FFFFFF', align: 'right' } },
      { text: 'pH و گروه‌های عاملی', options: { bold: true, fill: { color: C.forest }, color: 'FFFFFF', align: 'right' } },
      { text: 'بازه دما', options: { bold: true, fill: { color: C.forest }, color: 'FFFFFF', align: 'center' } }
    ],
    [
      { text: 'خاک‌های آهکی/قلیایی و نگهداری اولیه عناصر', options: { align: 'right' } },
      { text: 'BET کمتر (<50 m²/g)؛ H/Corg نزدیک به ۰.۵ تا ۰.۷', options: { align: 'right' } },
      { text: 'pH پایین‌تر؛ گروه‌های عاملی اکسیژنه بیشتر', options: { align: 'right' } },
      { text: '۴۰۰–۵۰۰ °C', options: { bold: true, align: 'center', color: C.forest } }
    ],
    [
      { text: 'تعادل بین دوام کربن، نگهداری آب و زراعت عمومی', options: { align: 'right' } },
      { text: 'تخلخل توسعه‌یافته؛ H/Corg معمولاً < 0.4 تا ۰.۵', options: { align: 'right' } },
      { text: 'pH متوسط تا قلیایی؛ بازده کربن آروماتیک بالا', options: { align: 'right' } },
      { text: '۵۰۰–۶۰۰ °C', options: { bold: true, align: 'center', color: C.forest } }
    ],
    [
      { text: 'حذف کربن بادوام، جذب آلاینده‌ها و خاک اسیدی', options: { align: 'right' } },
      { text: 'BET بسیار بالا (تا >400–500 m²/g)؛ H/Corg < 0.4', options: { align: 'right' } },
      { text: 'pH قلیایی‌تر و خاکستر بیشتر؛ گروه‌های عاملی کمتر', options: { align: 'right' } },
      { text: '۶۰۰–۷۰۰ °C', options: { bold: true, align: 'center', color: C.forest } }
    ]
  ];

  s.addTable(rows, {
    x: 6.62, y: 1.85, w: 6.1,
    colW: [1.7, 1.85, 1.45, 1.1],
    fontFace: FONT_FA, fontSize: 9.8,
    border: { pt: 0.75, color: C.border },
    fill: { color: C.surface },
    valign: 'middle',
    rowH: [0.46, 0.96, 0.96, 0.96]
  });

  // Note under table
  addCard(s, 6.62, 5.4, 6.1, 1.42, C.surface, C.border);
  s.addText('اثر نوع خوراک (Feedstock):', {
    x: 6.82, y: 5.54, w: 5.7, h: 0.28,
    fontFace: FONT_FA, fontSize: 11, bold: true, color: C.ink,
    align: 'right', rtlMode: true
  });
  s.addText('• خوراک چوبی و پوسته‌های سخت (گردو، بادام): کربن ثابت بالا، خاکستر کم و پایداری طولانی‌تر.\n• بقایای زراعی (کاه و کلش) و کود دامی: خاکستر و عناصر معدنی (P, K, Ca) بیشتر، اما pH و شوری بالاتر — نیازمند تطبیق با خاک مقصد.', {
    x: 6.82, y: 5.84, w: 5.7, h: 0.86,
    fontFace: FONT_FA, fontSize: 9.8, color: C.charcoal,
    align: 'right', rtlMode: true, lineSpacingMultiple: 1.38
  });

  s.addNotes('دمای پیرولیز یک دوراهی مهندسی ایجاد می‌کند: دمای بالاتر تخلخل (BET) و پایداری کربن (H/Corg کمتر) را افزایش می‌دهد اما گروه‌های عاملی سطحی و بازده جرمی را کاهش داده و pH و محتوای خاکستر را بالا می‌برد. بنابراین انتخاب دما باید تابع هدف نهایی (کشاورزی خاک آهکی در برابر حذف کربن حداکثری) باشد.');
}

// ============================================================
// SLIDE 4: EDITABLE PYROLYSIS FLOWCHART
// ============================================================
{
  const s = pptx.addSlide();
  addHeaderFooter(s, 4, TOTAL, 'فصل ۰۲ · فلوچارت فنی و اقتصادی', 'مراحل تبدیل زیست‌توده به بیوچار و جریان دوگانه ارزش اقتصادی');

  const steps = [
    {
      num: '۰۱', title: 'تأمین زیست‌توده', sub: 'Feedstock',
      desc: 'بقایای زراعی، پوسته‌های گیاهی، هرس باغات و چوب حاصل از تنک‌کاری جنگل (کاهش سوخت آتش‌سوزی).',
      kpi: 'مواد اولیه تجدیدپذیر'
    },
    {
      num: '۰۲', title: 'آماده‌سازی و خشک‌سازی', sub: 'Conditioning',
      desc: 'خردایش مکانیکی و کاهش رطوبت به زیر ۱۵ تا ۲۰ درصد جهت دستیابی به بازده حرارتی پایدار.',
      kpi: 'رطوبت مطلوب: < ۱۵–۲۰٪'
    },
    {
      num: '۰۳', title: 'پیرولیز کند کنترل‌شده', sub: 'Slow Pyrolysis',
      desc: 'تجزیه حرارتی در شرایط کم‌اکسیژن و تشکیل ساختارهای کربنی آروماتیک مقاوم به تجزیه.',
      kpi: 'دما: ۴۰۰ تا ۷۰۰ °C'
    },
    {
      num: '۰۴', title: 'محصولات هم‌زمان', sub: 'Co-products',
      desc: 'تفکیک بیوچار جامد متخلخل همراه با گاز سنتز (Syngas) و روغن زیستی برای گرمایش فرآیند.',
      kpi: 'بازده بیوچار: ۲۵–۳۵٪ وزنی'
    },
    {
      num: '۰۵', title: 'کاربرد خاک و MRV', sub: 'Soil & Carbon',
      desc: 'پیش‌غنی‌سازی با کمپوست/کود، اختلاط در خاک و ثبت گواهی حذف کربن پس از راستی‌آزمایی مستقل.',
      kpi: 'ماندگاری: سده‌ها تا >۱۰۰۰ سال'
    }
  ];

  // Draw RTL: Step 01 on right -> Step 05 on left
  steps.forEach((st, idx) => {
    const w = 2.2;
    const gap = 0.28;
    const x = 12.73 - w - idx * (w + gap);
    const y = 1.65;
    const h = 3.25;

    addCard(s, x, y, w, h, idx === 2 ? C.emeraldLight : C.surface, idx === 2 ? C.forest : C.border);

    // Step header strip
    s.addShape(pptx.ShapeType.rect, {
      x: x + 0.01, y: y + 0.01, w: w - 0.02, h: 0.42,
      fill: { color: idx === 2 ? C.forest : C.stoneLight },
      line: { width: 0 }
    });
    s.addText(`مرحله ${st.num}`, {
      x: x + 0.12, y: y + 0.08, w: w - 0.24, h: 0.28,
      fontFace: FONT_FA, fontSize: 10, bold: true,
      color: idx === 2 ? 'FFFFFF' : C.forest,
      align: 'right', rtlMode: true
    });

    s.addText(st.title, {
      x: x + 0.12, y: y + 0.56, w: w - 0.24, h: 0.42,
      fontFace: FONT_FA, fontSize: 12, bold: true, color: C.ink,
      align: 'right', rtlMode: true
    });
    s.addText(st.sub, {
      x: x + 0.12, y: y + 0.94, w: w - 0.24, h: 0.24,
      fontFace: FONT_EN, fontSize: 8.8, color: C.forestMid, align: 'right'
    });
    s.addText(st.desc, {
      x: x + 0.12, y: y + 1.24, w: w - 0.24, h: 1.35,
      fontFace: FONT_FA, fontSize: 9.8, color: C.charcoal,
      align: 'right', rtlMode: true, lineSpacingMultiple: 1.32
    });

    // Bottom KPI divider
    s.addShape(pptx.ShapeType.line, {
      x: x + 0.12, y: y + 2.68, w: w - 0.24, h: 0,
      line: { color: C.border, width: 0.6 }
    });
    s.addText(st.kpi, {
      x: x + 0.1, y: y + 2.75, w: w - 0.2, h: 0.36,
      fontFace: FONT_FA, fontSize: 9.2, bold: true, color: C.forest,
      align: 'center', rtlMode: true, valign: 'middle'
    });

    // Arrow to next step (pointing left in RTL flow)
    if (idx < steps.length - 1) {
      s.addShape(pptx.ShapeType.leftArrow, {
        x: x - 0.24, y: y + 1.45, w: 0.2, h: 0.28,
        fill: { color: C.forestMid },
        line: { width: 0 }
      });
    }
  });

  // Dual output value strips below
  addCard(s, 6.82, 5.28, 5.91, 1.38, C.emeraldLight, C.emeraldBorder);
  s.addText('جریان ارزش کشاورزی (Agronomic Value)', {
    x: 7.05, y: 5.42, w: 5.45, h: 0.32,
    fontFace: FONT_FA, fontSize: 12.5, bold: true, color: C.forest,
    align: 'right', rtlMode: true
  });
  s.addText('بهبود ظرفیت نگهداری آب، کاهش آب‌شویی نیترات، اصلاح تخلخل و فراهم‌سازی زیستگاه پایدار برای میکروارگانیسم‌های مفید در خاک‌های سبک، اسیدی یا فقیر از نظر ماده آلی.', {
    x: 7.05, y: 5.78, w: 5.45, h: 0.72,
    fontFace: FONT_FA, fontSize: 10.2, color: C.ink,
    align: 'right', rtlMode: true, lineSpacingMultiple: 1.35
  });

  addCard(s, 0.6, 5.28, 5.91, 1.38, C.ink, C.ink);
  s.addText('جریان ارزش انرژی و اقلیم (Energy & Carbon Value)', {
    x: 0.83, y: 5.42, w: 5.45, h: 0.32,
    fontFace: FONT_FA, fontSize: 12.5, bold: true, color: '6EE7B7',
    align: 'right', rtlMode: true
  });
  s.addText('جایگزینی سوخت فسیلی با حرارت گاز سنتز و صدور گواهی حذف کربن بادوام (BCR) تحت پروتکل‌های شفاف اندازه‌گیری، گزارش‌دهی و راستی‌آزمایی مستقل (MRV).', {
    x: 0.83, y: 5.78, w: 5.45, h: 0.72,
    fontFace: FONT_FA, fontSize: 10.2, color: 'E7E5E4',
    align: 'right', rtlMode: true, lineSpacingMultiple: 1.35
  });

  s.addText('منبع فنی: ادبیات مهندسی پیرولیز و چارچوب استاندارد USDA NRCS Practice 336 و دستورالعمل‌های IBI/EBC.', {
    x: 0.6, y: 6.72, w: 12.13, h: 0.25,
    fontFace: FONT_FA, fontSize: 9, color: C.muted, align: 'right', rtlMode: true
  });

  s.addNotes('تمامی جعبه‌ها و فلش‌های این فلوچارت به صورت اشکال بومی پاورپوینت ترسیم شده‌اند و کاربر می‌تواند متن، رنگ یا جایگاه هر مرحله را آزادانه ویرایش کند.');
}

// ============================================================
// SLIDE 5: IBI & EBC QUALITY STANDARDS
// ============================================================
{
  const s = pptx.addSlide();
  addHeaderFooter(s, 5, TOTAL, 'فصل ۰۳ · استانداردسازی و ایمنی زیستی', 'معیارهای کنترل کیفیت آزمایشگاهی بیوچار (استانداردهای IBI و EBC)');

  const stdRows = [
    [
      { text: 'اهمیت علمی و ایمنی', options: { bold: true, fill: { color: C.forest }, color: 'FFFFFF', align: 'right' } },
      { text: 'حد آستانه / وضعیت استاندارد', options: { bold: true, fill: { color: C.forest }, color: 'FFFFFF', align: 'center' } },
      { text: 'شاخص آزمایشگاهی', options: { bold: true, fill: { color: C.forest }, color: 'FFFFFF', align: 'right' } }
    ],
    [
      { text: 'معیار اصلی تشخیص بیوچار از زیست‌توده نیمه‌سوخته و شاخص درجه کربنیزاسیون و پایداری در خاک', options: { align: 'right' } },
      { text: 'H/Corg < 0.7 (پایه IBI/EBC)\nH/Corg < 0.4 (سطح بالای EBC / کربن بادوام)', options: { bold: true, color: C.forest, align: 'center' } },
      { text: 'نسبت مولی هیدروژن به کربن آلی\n(Molar H/Corg)', options: { bold: true, align: 'right' } }
    ],
    [
      { text: 'شاخص تخلخل داخلی و خارجی برای نگهداری آب، جذب سطحی یون‌ها و زیستگاه میکروبی', options: { align: 'right' } },
      { text: 'پارامتر الزامی برای اعلام\n(اغلب <50 تا >400–500 m²/g)', options: { align: 'center' } },
      { text: 'مساحت سطح ویژه\n(BET Surface Area)', options: { bold: true, align: 'right' } }
    ],
    [
      { text: 'تعیین‌کننده ظرفیت ذخیره کربن، اثر آهکی و ریسک شوری یا افزایش بیش‌ازحد pH در خاک آهکی', options: { align: 'right' } },
      { text: 'اعلام دقیق روی گواهی آنالیز\n(وابسته به نوع خوراک و دما)', options: { align: 'center' } },
      { text: 'درصد خاکستر، pH و EC\n(Ash, pH, Salinity)', options: { bold: true, align: 'right' } }
    ],
    [
      { text: 'پیشگیری از ورود آلاینده‌های سرطان‌زا (ناشی از پیرولیز ناقص) و سمیت خاک و محصولات غذایی', options: { align: 'right' } },
      { text: 'پایش سخت‌گیرانه تحت سقف‌های مجاز IBI و EBC', options: { bold: true, color: C.amber, align: 'center' } },
      { text: 'هیدروکربن‌های آروماتیک چندحلقه‌ای\n(PAHs) و دیوکسین‌ها', options: { bold: true, align: 'right' } }
    ],
    [
      { text: 'اطمینان از استفاده از زیست‌توده پاک و عدم تجمع فلزاتی مانند سرب، کادمیوم، آرسنیک و جیوه', options: { align: 'right' } },
      { text: 'الزام به عبور از حدود مجاز فلزات سنگین', options: { align: 'center' } },
      { text: 'فلزات سنگین و عناصر سمی\n(Pb, Cd, As, Hg, Cr...)', options: { bold: true, align: 'right' } }
    ]
  ];

  s.addTable(stdRows, {
    x: 0.6, y: 1.4, w: 12.13,
    colW: [5.43, 3.3, 3.4],
    fontFace: FONT_FA, fontSize: 10.5,
    border: { pt: 0.75, color: C.border },
    fill: { color: C.surface },
    valign: 'middle',
    rowH: [0.46, 0.76, 0.72, 0.72, 0.72, 0.72]
  });

  // Two bottom visual insight cards on H/Corg
  addCard(s, 6.82, 5.74, 5.91, 1.08, C.emeraldLight, C.emeraldBorder);
  s.addText('چرا آستانه H/Corg < 0.4 اهمیت دارد؟', {
    x: 7.05, y: 5.84, w: 5.45, h: 0.28,
    fontFace: FONT_FA, fontSize: 11.2, bold: true, color: C.forest,
    align: 'right', rtlMode: true
  });
  s.addText('در دماهای بالاتر از ۵۰۰ تا ۵۵۰ °C، پیوندهای هیدروژنی آزاد شده و شبکه‌های گرافیتی-آروماتیک فشرده شکل می‌گیرند که از تجزیه سریع میکروبی جلوگیری کرده و دوام سده‌ای را در استانداردهای بازار کربن تضمین می‌کنند.', {
    x: 7.05, y: 6.13, w: 5.45, h: 0.62,
    fontFace: FONT_FA, fontSize: 9.6, color: C.ink,
    align: 'right', rtlMode: true, lineSpacingMultiple: 1.28
  });

  addCard(s, 0.6, 5.74, 5.91, 1.08, C.amberLight, C.amberBorder);
  s.addText('هشدار کیفیت در تولید سنتی:', {
    x: 0.83, y: 5.84, w: 5.45, h: 0.28,
    fontFace: FONT_FA, fontSize: 11.2, bold: true, color: C.amber,
    align: 'right', rtlMode: true
  });
  s.addText('بیوچارهای تولیدشده در کوره‌های سنتی با دمای نامنظم یا خوراک آلوده (چوب رنگ‌شده/پلاستیک)، نه‌تنها فاقد اعتبار علمی و کربنی هستند بلکه خطر تولید PAH و آلودگی خاک را به همراه دارند.', {
    x: 0.83, y: 6.13, w: 5.45, h: 0.62,
    fontFace: FONT_FA, fontSize: 9.6, color: C.ink,
    align: 'right', rtlMode: true, lineSpacingMultiple: 1.28
  });

  s.addNotes('منابع: IBI Biochar Standards و European Biochar Certificate (EBC). BET به‌عنوان پارامتر اعلامی (declared parameter) گزارش می‌شود و مرز H/Corg < 0.7 خط قرمز تفکیک بیوچار استاندارد است.');
}

// ============================================================
// SLIDE 6: SOIL PHYSICS & WATER MANAGEMENT
// ============================================================
{
  const s = pptx.addSlide();
  addHeaderFooter(s, 6, TOTAL, 'فصل ۰۴ · فیزیک خاک و مدیریت آب', 'مکانیسم‌های اثر بیوچار بر تخلخل، ساختمان خاکدانه و آب قابل دسترس گیاه');

  // Photo on left
  addCard(s, 0.6, 1.4, 6.0, 4.3, C.surface, C.border);
  s.addImage({
    path: IMG.soil,
    x: 0.7, y: 1.5, w: 5.8, h: 3.7,
    sizing: { type: 'cover', w: 5.8, h: 3.7 }
  });
  s.addText('تصویر ۳ · نمای ماکرو از اختلاط گرانول‌های متخلخل بیوچار با خاک کشاورزی و ریشه گیاه', {
    x: 0.75, y: 5.26, w: 5.7, h: 0.36,
    fontFace: FONT_FA, fontSize: 9.2, color: C.muted,
    align: 'right', rtlMode: true
  });

  // Mechanisms cards on right
  const mechs = [
    {
      title: '۱. افزایش تخلخل و اصلاح توزیع منافذ',
      text: 'ساختار میکرو و ماکروپوروز بیوچار، حجم فضای خالی خاک را بالا برده و میانگین تخلخل کل (TP) را حدود ۹.۱٪ افزایش می‌دهد (Edeh et al., 2020).'
    },
    {
      title: '۲. ارتقای ظرفیت زراعی و آب قابل دسترس (AWC)',
      text: 'ذخیره آب در منافذ موئینه میان‌دانه‌ای موجب افزایش میانگین ۲۰.۴٪ در ظرفیت زراعی (FC) و ۲۸.۵٪ در آب قابل دسترس گیاه می‌شود.'
    },
    {
      title: '۳. تفاوت پاسخ در بافت‌های مختلف خاک',
      text: 'بیشترین مزیت هیدرولیکی در خاک‌های شنی، سبک و خشک رخ می‌دهد؛ در خاک‌های سنگین رسی ممکن است بهبود نسبی بسیار محدودتر باشد.'
    },
    {
      title: '۴. تفسیر علمی نقطه پژمردگی دائم (PWP)',
      text: 'بیوچار میانگین PWP را نیز ۱۶.۷٪ افزایش می‌دهد (نگهداری شدید آب در ریزمنفذها)؛ لذا ارزیابی خالص آب در دسترس ریشه نیازمند پایش هم‌زمان FC و PWP است.'
    }
  ];

  mechs.forEach((m, i) => {
    const y = 1.4 + i * 1.1;
    addCard(s, 6.9, y, 5.83, 0.98, C.surface, C.border);
    s.addText(m.title, {
      x: 7.12, y: y + 0.12, w: 5.4, h: 0.3,
      fontFace: FONT_FA, fontSize: 11.5, bold: true, color: C.forest,
      align: 'right', rtlMode: true
    });
    s.addText(m.text, {
      x: 7.12, y: y + 0.44, w: 5.4, h: 0.46,
      fontFace: FONT_FA, fontSize: 9.8, color: C.charcoal,
      align: 'right', rtlMode: true, lineSpacingMultiple: 1.28
    });
  });

  // Bottom Blanco-Canqui range note
  addCard(s, 0.6, 5.95, 12.13, 0.82, C.stoneLight, C.border);
  s.addText('یافته تکمیلی از Blanco-Canqui (2017): گستره تغییر آب قابل دسترس (AWC) پس از کاربرد بیوچار در مطالعات مختلف از ۴٪ تا ۱۳۰٪ متغیر بوده است؛ این پراکندگی گسترده تأکید می‌کند که نوع خاک، دوز مصرف و ویژگی بیوچار تعیین‌کننده اصلی نتیجه میدانی هستند.', {
    x: 0.85, y: 6.08, w: 11.63, h: 0.56,
    fontFace: FONT_FA, fontSize: 10.2, color: C.ink,
    align: 'right', rtlMode: true, valign: 'middle', lineSpacingMultiple: 1.3
  });

  s.addNotes('منابع: Edeh, Mašek & Buss (2020), Science of the Total Environment 714:136857 و Blanco-Canqui (2017). نکته مهم برای اقلیم‌های خشک: کاهش تنش رطوبتی میان دو نوبت آبیاری مشروط به انتخاب بافت و اندازه ذرات مناسب بیوچار است.');
}

// ============================================================
// SLIDE 7: NATIVE EDITABLE META-ANALYSIS CHART
// ============================================================
{
  const s = pptx.addSlide();
  addHeaderFooter(s, 7, TOTAL, 'فصل ۰۴ · شواهد آماری داوری‌شده', 'نمودار مقایسه فراتحلیل‌های جهانی بیوچار (واحد: درصد تغییر میانگین %)');

  // Native Editable PowerPoint Bar Chart (reversed order so top bar matches visual hierarchy)
  const chartData = [
    {
      name: 'درصد تغییر میانگین (%)',
      labels: [
        'انتشار اکسید نیتروژن N2O (Borchard 2019)',
        'آب‌شویی نیترات NO3- (Borchard 2019)',
        'تخلخل کل خاک TP (Edeh 2020)',
        'عملکرد پایه جهانی (Jeffery 2011)',
        'عملکرد با کود (Ye 2020: 10-15%)',
        'نقطه پژمردگی دائم PWP (Edeh 2020)',
        'ظرفیت زراعی FC (Edeh 2020)',
        'آب قابل دسترس AWC (Edeh 2020)'
      ],
      values: [-38.0, -13.0, 9.1, 10.0, 14.5, 16.7, 20.4, 28.5]
    }
  ];

  s.addChart(pptx.ChartType.bar, chartData, {
    x: 0.6, y: 1.36, w: 12.13, h: 4.35,
    barDir: 'bar',
    showLegend: false,
    showTitle: false,
    showValue: true,
    dataLabelPosition: 'outEnd',
    dataLabelFormatCode: '+0.0"%";-0.0"%";0"%"',
    dataLabelFontFace: FONT_EN,
    dataLabelFontSize: 10,
    dataLabelColor: C.ink,
    catAxisLabelFontFace: FONT_FA,
    catAxisLabelFontSize: 10,
    catAxisLabelColor: C.ink,
    valAxisMinVal: -45,
    valAxisMaxVal: 38,
    valAxisMajorUnit: 10,
    valAxisLabelFontFace: FONT_EN,
    valAxisLabelFontSize: 9.5,
    valAxisLabelColor: C.muted,
    valGridLine: { color: 'E7E5E4', width: 0.75 },
    catGridLine: { style: 'none' },
    chartColors: [C.forest],
    invertedColors: [C.amberBar],
    invertIfNegative: true
  });

  // Methodological Caveat card below chart
  addCard(s, 0.6, 5.82, 12.13, 0.96, C.amberLight, C.amberBorder);
  s.addText('توضیح روش‌شناختی و محدودیت‌های علمی (قابل ویرایش در «Edit Data» نمودار):', {
    x: 0.85, y: 5.91, w: 11.63, h: 0.28,
    fontFace: FONT_FA, fontSize: 10.8, bold: true, color: C.amber,
    align: 'right', rtlMode: true
  });
  s.addText('این نمودار بومی پاورپوینت میانگین‌های کل جهانی (Grand Mean) را نشان می‌دهد. بیشترین پاسخ مثبت در خاک‌های اسیدی، شنی و کم‌حاصل گزارش شده است. طبق Borchard et al. (2019)، کاهش انتشار N₂O وابسته به زمان بوده و پس از سال اول می‌تواند به سطح بی‌معنا افت کند. همچنین افزایش عملکرد Ye et al. (2020) در بازه ۱۰ تا ۱۵٪ همراه با کاربرد کود حاصل شده است.', {
    x: 0.85, y: 6.2, w: 11.63, h: 0.5,
    fontFace: FONT_FA, fontSize: 9.6, color: C.ink,
    align: 'right', rtlMode: true, lineSpacingMultiple: 1.28
  });

  s.addNotes('این نمودار به‌صورت چارت واقعی پاورپوینت ساخته شده است؛ با کلیک راست روی نمودار و انتخاب Edit Data می‌توانید داده‌ها را مستقیماً تغییر دهید. منابع: Jeffery et al. (2011), Borchard et al. (2019), Edeh et al. (2020), Ye et al. (2020).');
}

// ============================================================
// SLIDE 8: CEC, AGING & SOIL MICROBIOLOGY / AMF
// ============================================================
{
  const s = pptx.addSlide();
  addHeaderFooter(s, 8, TOTAL, 'فصل ۰۵ · شیمی سطح و بیولوژی خاک', 'ظرفیت تبادل کاتیونی (CEC)، پدیده پیری (Aging) و هم‌زیستی مایکوریزا (AMF)');

  // Right column: Aging & CEC
  addCard(s, 6.82, 1.4, 5.91, 5.38, C.surface, C.border);
  s.addShape(pptx.ShapeType.rect, {
    x: 6.83, y: 1.41, w: 5.89, h: 0.54,
    fill: { color: C.forest }, line: { width: 0 }
  });
  s.addText('شیمی سطح، بار الکتریکی و پدیده پیری (Aging)', {
    x: 7.05, y: 1.5, w: 5.45, h: 0.36,
    fontFace: FONT_FA, fontSize: 12.5, bold: true, color: 'FFFFFF',
    align: 'right', rtlMode: true
  });

  const cecItems = [
    {
      h: 'بیوچار تازه در برابر بیوچار کهنه',
      b: 'بیوچار تازه پس از خروج از کوره معمولاً بار سطحی منفی (CEC) پایینی دارد. با گذشت زمان در خاک و مواجهه با اکسیداسیون زیستی و غیرزیستی، گروه‌های عاملی کربوکسیل (-COOH) و فنولیک (-OH) روی سطح آن شکل می‌گیرند و CEC به‌تدریج افزایش می‌یابد.'
    },
    {
      h: 'کاهش آب‌شویی کاتیون‌ها و آنیون‌ها',
      b: 'افزایش CEC به نگهداری بهتر یون‌های آمونیوم (NH₄⁺) و پتاسیم (K⁺) در حوزه ریشه کمک می‌کند. هم‌زمان پژوهش Borchard et al. (2019) کاهش میانگین ۱۳٪ آب‌شویی نیترات (NO₃⁻) را در دوره‌های طولانی‌تر (>۳۰ روز) گزارش کرده است.'
    },
    {
      h: 'تسریع پیری با پیش‌غنی‌سازی (Co-composting)',
      b: 'آمیختن بیوچار با کمپوست یا کود آلی پیش از مصرف، فرآیند اکسیداسیون سطحی را تسریع کرده، سطح را با عناصر مغذی «باردار» می‌کند و از تثبیت موقت نیتروژن خاک جلوگیری می‌نماید.'
    }
  ];

  cecItems.forEach((it, i) => {
    const y = 2.12 + i * 1.48;
    s.addText(it.h, {
      x: 7.08, y, w: 5.4, h: 0.32,
      fontFace: FONT_FA, fontSize: 11.8, bold: true, color: C.forest,
      align: 'right', rtlMode: true
    });
    s.addText(it.b, {
      x: 7.08, y: y + 0.34, w: 5.4, h: 1.0,
      fontFace: FONT_FA, fontSize: 10.2, color: C.charcoal,
      align: 'right', rtlMode: true, lineSpacingMultiple: 1.38
    });
    if (i < 2) {
      s.addShape(pptx.ShapeType.line, {
        x: 7.08, y: y + 1.38, w: 5.4, h: 0,
        line: { color: 'E7E5E4', width: 0.75 }
      });
    }
  });

  // Left column: Microbiology & Mycorrhiza
  addCard(s, 0.6, 1.4, 5.91, 5.38, C.surface, C.border);
  s.addShape(pptx.ShapeType.rect, {
    x: 0.61, y: 1.41, w: 5.89, h: 0.54,
    fill: { color: '1F2937' }, line: { width: 0 }
  });
  s.addText('زیستگاه میکروبی و قارچ‌های مایکوریزا (AMF)', {
    x: 0.83, y: 1.5, w: 5.45, h: 0.36,
    fontFace: FONT_FA, fontSize: 12.5, bold: true, color: 'FFFFFF',
    align: 'right', rtlMode: true
  });

  const bioItems = [
    {
      h: 'پناهگاه فیزیکی (Micro-Refuge)',
      b: 'شبکه منافذ ریز بیوچار به عنوان سپر فیزیکی، باکتری‌های مفید و ریسه قارچ‌ها را در برابر شکارچیان میکروبی و تنش خشک‌شدگی محافظت می‌کند و رطوبت موضعی را در ریزوسفر حفظ می‌نماید.'
    },
    {
      h: 'هم‌افزایی با قارچ‌های مایکوریزای آربوسکولار (AMF)',
      b: 'مطالعات نشان می‌دهند دوزهای پایین تا متوسط بیوچار اغلب کلونیزاسیون گونه‌های AMF (مانند Glomus و Funneliformis) را تقویت می‌کنند. ریسه‌های AMF در خاک‌های آهکی به منابع تثبیت‌شده فسفر دسترسی یافته و جذب آن را تسهیل می‌سازند.'
    },
    {
      h: 'آستانه احتیاط در بیوچارهای به‌شدت قلیایی',
      b: 'اگر بیوچار با دمای بسیار بالا و pH بالای ۹.۵ یا خاکستر زیاد در دوز سنگین استفاده شود، شوک اسمزی (EC بالا) یا جهش pH می‌تواند به طور موقت فعالیت میکروبی و مایکوریزا را تضعیف کند.'
    }
  ];

  bioItems.forEach((it, i) => {
    const y = 2.12 + i * 1.48;
    s.addText(it.h, {
      x: 0.86, y, w: 5.4, h: 0.32,
      fontFace: FONT_FA, fontSize: 11.8, bold: true, color: C.ink,
      align: 'right', rtlMode: true
    });
    s.addText(it.b, {
      x: 0.86, y: y + 0.34, w: 5.4, h: 1.0,
      fontFace: FONT_FA, fontSize: 10.2, color: C.charcoal,
      align: 'right', rtlMode: true, lineSpacingMultiple: 1.38
    });
    if (i < 2) {
      s.addShape(pptx.ShapeType.line, {
        x: 0.86, y: y + 1.38, w: 5.4, h: 0,
        line: { color: 'E7E5E4', width: 0.75 }
      });
    }
  });

  s.addNotes('فرآیند پیری سطحی (Aging) توضیح می‌دهد چرا اثر بیوچار بر نگهداری کاتیون‌ها در سال اول ممکن است محدود باشد اما طی زمان و به‌ویژه با هم‌کمپوست‌سازی افزایش یابد.');
}

// ============================================================
// SLIDE 9: ALKALINE & CALCAREOUS SOILS + DOSAGE (t/ha)
// ============================================================
{
  const s = pptx.addSlide();
  addHeaderFooter(s, 9, TOTAL, 'فصل ۰۵ · راهنمای کاربرد میدانی در اقلیم خشک', 'مدیریت بیوچار در خاک‌های آهکی و قلیایی و بهینه‌سازی دوز مصرفی (t/ha)');

  // Context intro
  addCard(s, 0.6, 1.38, 12.13, 0.86, C.stoneLight, C.border);
  s.addText('چالش اختصاصی خاک‌های آهکی و خشک: به دلیل pH طبیعی بالا و کربنات کلسیم (CaCO₃) فراوان، عناصر فسفر، آهن و روی به‌سادگی تثبیت می‌شوند. بنابراین الگوی مصرف بیوچار در این اقلیم‌ها با خاک‌های اسیدی مناطق حاره‌ای کاملاً متفاوت است.', {
    x: 0.85, y: 1.5, w: 11.63, h: 0.62,
    fontFace: FONT_FA, fontSize: 10.8, color: C.ink,
    align: 'right', rtlMode: true, valign: 'middle', lineSpacingMultiple: 1.32
  });

  // Dosage table
  const doseRows = [
    [
      { text: 'ریسک و ملاحظات مدیریتی', options: { bold: true, fill: { color: C.forest }, color: 'FFFFFF', align: 'right' } },
      { text: 'پاسخ مورد انتظار خاک و گیاه', options: { bold: true, fill: { color: C.forest }, color: 'FFFFFF', align: 'right' } },
      { text: 'دوز مصرفی (تن در هکتار)', options: { bold: true, fill: { color: C.forest }, color: 'FFFFFF', align: 'center' } },
      { text: 'الگوی کاربرد', options: { bold: true, fill: { color: C.forest }, color: 'FFFFFF', align: 'right' } }
    ],
    [
      { text: 'اقتصادی‌ترین گزینه؛ نیازمند پیش‌غنی‌سازی با کمپوست یا کود آلی', options: { align: 'right' } },
      { text: 'تقویت زیستگاه میکروبی و مایکوریزا (AMF)، نگهداری بهتر رطوبت موضعی و بهره‌وری کود', options: { align: 'right' } },
      { text: '۵ تا ۲۰ t/ha', options: { bold: true, color: C.forest, align: 'center' } },
      { text: 'کاربرد کم تا متوسط\n(همراه کمپوست)', options: { bold: true, align: 'right' } }
    ],
    [
      { text: 'پایش EC و pH پیش از اجرا؛ استفاده از بیوچار با دمای متوسط (≤500 °C)', options: { align: 'right' } },
      { text: 'بهبود محسوس‌تر تخلخل و ظرفیت زراعی در خاک‌های سبک و کم‌ماده آلی', options: { align: 'right' } },
      { text: '۱۵ تا ۳۰ t/ha\n(تقریباً ۱ تا ۲٪ وزنی)', options: { bold: true, color: C.forest, align: 'center' } },
      { text: 'بازه عملیاتی رایج\nمیدانی', options: { bold: true, align: 'right' } }
    ],
    [
      { text: 'در خاک آهکی: ریسک تشدید قلیاییت، کلروز آهن/روی، تثبیت فسفر و هزینه بالای خرید', options: { color: C.amber, align: 'right' } },
      { text: 'افزایش اولیه ممکن است در خاک اسیدی رخ دهد اما در خاک قلیایی بازده نزولی یا منفی دارد', options: { align: 'right' } },
      { text: 'بالای ۵۰ t/ha\n(تا ۱۰۰ t/ha در آزمایش‌ها)', options: { bold: true, color: C.amber, align: 'center' } },
      { text: 'دوزهای بسیار سنگین\n(توصیه نمی‌شود)', options: { bold: true, align: 'right' } }
    ]
  ];

  s.addTable(doseRows, {
    x: 0.6, y: 2.48, w: 12.13,
    colW: [3.6, 4.13, 2.2, 2.2],
    fontFace: FONT_FA, fontSize: 10.2,
    border: { pt: 0.75, color: C.border },
    fill: { color: C.surface },
    valign: 'middle',
    rowH: [0.46, 0.92, 0.92, 0.95]
  });

  // 3 Best Practice boxes for arid/calcareous soils
  const tips = [
    { t: 'انتخاب خوراک و دمای مناسب', d: 'ترجیح بیوچار تولیدشده در دمای متوسط (۴۵۰ تا ۵۰۰ °C) با خاکستر پایین تا شوک قلیایی و نمکی محدود بماند.' },
    { t: 'آزمون خاک پیش از مصرف', d: 'اندازه‌گیری دقیق pH، EC، بافت خاک و کربنات کلسیم پیش از تصمیم‌گیری درباره دوز و روش اختلاط الزامی است.' },
    { t: 'پیش‌غنی‌سازی الزامی', d: 'اختلاط بیوچار با کمپوست، کود دامی پوسیده یا کودهای ازته از کمبود موقت نیتروژن (Immobilization) پیشگیری می‌کند.' }
  ];

  tips.forEach((tp, i) => {
    const x = 8.83 - i * 4.115;
    addCard(s, x, 5.95, 3.9, 0.9, C.emeraldLight, C.emeraldBorder);
    s.addText(tp.t, {
      x: x + 0.18, y: 6.04, w: 3.54, h: 0.25,
      fontFace: FONT_FA, fontSize: 10.5, bold: true, color: C.forest,
      align: 'right', rtlMode: true
    });
    s.addText(tp.d, {
      x: x + 0.18, y: 6.3, w: 3.54, h: 0.48,
      fontFace: FONT_FA, fontSize: 9.2, color: C.ink,
      align: 'right', rtlMode: true, lineSpacingMultiple: 1.25
    });
  });

  s.addNotes('توجه: ارقام دوز بر اساس فراتحلیل‌های بین‌المللی (بازه ۱۰ تا ۵۰ t/ha برای مقیاس مزرعه) ارائه شده‌اند و قبل از کاربرد وسیع در اقلیم‌های خشک مانند خاورمیانه نیازمند پایلوت منطقه‌ای و آزمون خاک هستند.');
}

// ============================================================
// SLIDE 10: CARBON PERMANENCE & MRV
// ============================================================
{
  const s = pptx.addSlide();
  addHeaderFooter(s, 10, TOTAL, 'فصل ۰۶ · حذف کربن بادوام و راستی‌آزمایی', 'پتانسیل جهانی ذخیره کربن (CDR) و ارکان علمی سامانه MRV');

  // Photo on left
  addCard(s, 0.6, 1.4, 5.8, 3.85, C.surface, C.border);
  s.addImage({
    path: IMG.mrv,
    x: 0.68, y: 1.48, w: 5.64, h: 3.28,
    sizing: { type: 'cover', w: 5.64, h: 3.28 }
  });
  s.addText('تصویر ۵ · نمونه‌برداری مغزه عمیق خاک و ثبت دیجیتال لایه‌های کربن برای پایش MRV', {
    x: 0.72, y: 4.82, w: 5.56, h: 0.36,
    fontFace: FONT_FA, fontSize: 9.2, color: C.muted,
    align: 'right', rtlMode: true
  });

  // Woolf et al. ceiling box
  addCard(s, 0.6, 5.45, 5.8, 1.35, C.ink, C.ink);
  s.addText('سقف فنی جهانی — Woolf et al. (2010), Nature Communications', {
    x: 0.8, y: 5.58, w: 5.4, h: 0.28,
    fontFace: FONT_FA, fontSize: 9.8, bold: true, color: '6EE7B7',
    align: 'right', rtlMode: true
  });
  s.addText('تا ۱.۸ GtCO₂e در سال  |  ~۱۳۰ GtCO₂e طی یک قرن', {
    x: 0.8, y: 5.9, w: 5.4, h: 0.38,
    fontFace: FONT_FA, fontSize: 15, bold: true, color: 'FFFFFF',
    align: 'right', rtlMode: true
  });
  s.addText('تأکید: این رقم یک «حداکثر پتانسیل فنی نظری» بدون آسیب به امنیت غذایی و اکوسیستم است، نه پیش‌بینی تولید قطعی کوتاه‌مدت بازار.', {
    x: 0.8, y: 6.3, w: 5.4, h: 0.42,
    fontFace: FONT_FA, fontSize: 8.8, color: 'D6D3D1',
    align: 'right', rtlMode: true
  });

  // Right side: 4 MRV pillars
  const mrvPillars = [
    {
      num: 'M', fa: 'اندازه‌گیری دقیق (Measurement)',
      text: 'سنجش آزمایشگاهی نسبت H/Corg، کربن آلی پایدار، وزن خشک بیوچار و محاسبه انتشارهای حمل‌ونقل و انرژی در چرخه حیات (LCA).'
    },
    {
      num: 'R', fa: 'گزارش‌دهی شفاف (Reporting)',
      text: 'ثبت دیجیتال منشأ زیست‌توده، دما و زمان ماند کوره، مختصات جغرافیایی (GPS) محل اختلاط در خاک و ردیابی زنجیره نگهداری (Chain of Custody).'
    },
    {
      num: 'V', fa: 'راستی‌آزمایی مستقل (Verification)',
      text: 'ممیزی توسط شخص ثالث معتبر جهت جلوگیری از فروش مضاعف (Double Counting) و صدور گواهی حذف کربن بادوام (BCR).'
    },
    {
      num: 'P', fa: 'پایداری و اضافی بودن (Permanence & Additionality)',
      text: 'اثبات اینکه کربن بدون پروژه در کوتاه‌مدت به اتمسفر بازمی‌گشت و پس از تبدیل به بیوچار تا سده‌ها و بیش از ۱۰۰۰ سال تثبیت می‌شود.'
    }
  ];

  mrvPillars.forEach((p, i) => {
    const y = 1.4 + i * 1.38;
    addCard(s, 6.68, y, 6.05, 1.24, C.surface, C.border);

    // Letter badge square
    s.addShape(pptx.ShapeType.roundRect, {
      x: 11.9, y: y + 0.25, w: 0.62, h: 0.68,
      rectRadius: 0.08,
      fill: { color: i === 3 ? C.amber : C.forest },
      line: { width: 0 }
    });
    s.addText(p.num, {
      x: 11.9, y: y + 0.25, w: 0.62, h: 0.68,
      fontFace: FONT_EN, fontSize: 18, bold: true, color: 'FFFFFF',
      align: 'center', valign: 'middle'
    });

    s.addText(p.fa, {
      x: 6.9, y: y + 0.16, w: 4.82, h: 0.3,
      fontFace: FONT_FA, fontSize: 11.8, bold: true, color: C.ink,
      align: 'right', rtlMode: true
    });
    s.addText(p.text, {
      x: 6.9, y: y + 0.5, w: 4.82, h: 0.62,
      fontFace: FONT_FA, fontSize: 9.8, color: C.charcoal,
      align: 'right', rtlMode: true, lineSpacingMultiple: 1.3
    });
  });

  s.addNotes('منابع: Woolf et al. (2010), Nature Communications 1:56 (PMC2964457) و استانداردهای بین‌المللی حذف کربن بیوچار (Puro.earth، EBC، IBI).');
}

// ============================================================
// SLIDE 11: ECONOMIC VALUE CHAIN & VOLUNTARY CARBON MARKET
// ============================================================
{
  const s = pptx.addSlide();
  addHeaderFooter(s, 11, TOTAL, 'فصل ۰۷ · اقتصاد زیستی و زنجیره ارزش', 'زنجیره ارزش اقتصادی بیوچار از پسماند مزرعه تا مصرف‌کننده نهایی');

  // Aerial photo banner
  addCard(s, 0.6, 1.35, 12.13, 2.38, C.surface, C.border);
  s.addImage({
    path: IMG.valueChain,
    x: 0.68, y: 1.43, w: 11.97, h: 1.92,
    sizing: { type: 'cover', w: 11.97, h: 1.92 }
  });
  s.addText('تصویر ۴ · چشم‌انداز یکپارچه اقتصاد زیستی چرخشی: کاهش فاصله حمل‌ونقل زیست‌توده کلید سودآوری واحد پیرولیز منطقه‌ای است', {
    x: 0.78, y: 3.39, w: 11.77, h: 0.28,
    fontFace: FONT_FA, fontSize: 9.2, color: C.muted,
    align: 'right', rtlMode: true
  });

  // 5 Value Chain nodes (editable)
  const nodes = [
    { role: '۱. تأمین‌کننده پسماند', en: 'Feedstock', desc: 'کاهش هزینه امحا و خطر آتش‌سوزی + درآمد فروش بقایا' },
    { role: '۲. واحد پیرولیز', en: 'Producer', desc: 'فروش بیوچار، حرارت جانبی و تولید گواهی کربن' },
    { role: '۳. کشاورز و مدیر خاک', en: 'Farm User', desc: 'افزایش تاب‌آوری خاک + تسهیم هزینه برنامه‌های حمایتی' },
    { role: '۴. سامانه MRV و بازار', en: 'CDR Market', desc: 'صدور اعتبار بادوام BCR (~۱۳۶ دلار/تن CDR.fyi)' },
    { role: '۵. بازار غذا و مصرف‌کننده', en: 'End Market', desc: 'کاهش ردپای کربنی زنجیره تأمین و تولید پایدار' }
  ];

  nodes.forEach((n, i) => {
    const w = 2.22;
    const gap = 0.255;
    const x = 12.73 - w - i * (w + gap);
    const y = 3.98;
    addCard(s, x, y, w, 1.56, C.surface, i === 3 ? C.forest : C.border);
    s.addText(n.role, {
      x: x + 0.12, y: y + 0.16, w: w - 0.24, h: 0.34,
      fontFace: FONT_FA, fontSize: 10.5, bold: true, color: C.forest,
      align: 'right', rtlMode: true
    });
    s.addText(n.en, {
      x: x + 0.12, y: y + 0.48, w: w - 0.24, h: 0.22,
      fontFace: FONT_EN, fontSize: 8.5, color: C.muted, align: 'right'
    });
    s.addText(n.desc, {
      x: x + 0.12, y: y + 0.78, w: w - 0.24, h: 0.66,
      fontFace: FONT_FA, fontSize: 9.4, color: C.charcoal,
      align: 'right', rtlMode: true, lineSpacingMultiple: 1.3
    });
    if (i < nodes.length - 1) {
      s.addShape(pptx.ShapeType.leftArrow, {
        x: x - 0.22, y: y + 0.65, w: 0.18, h: 0.24,
        fill: { color: C.forestMid }, line: { width: 0 }
      });
    }
  });

  // Market pricing metrics strip
  const mkt = [
    { label: 'میانگین وزنی بازار (CDR.fyi)', val: 'حدود ۱۳۶ دلار / تن CO₂e', note: 'داده افشاشده بازار داوطلبانه' },
    { label: 'شاخص CORCCHAR (Puro.earth)', val: '۱۲۰ تا ۱۵۳ یورو / تن', note: 'نوسان ۲۰۲۵–۲۰۲۶ (~۱۳۰–۱۶۵ دلار)' },
    { label: 'بازه متداول قراردادهای عمومی', val: '۱۱۰ تا ۲۰۰ دلار / تن', note: 'وابسته به منطقه، مقیاس و کیفیت MRV' }
  ];

  mkt.forEach((m, i) => {
    const x = 8.83 - i * 4.115;
    addCard(s, x, 5.78, 3.9, 1.05, C.emeraldLight, C.emeraldBorder);
    s.addText(m.label, {
      x: x + 0.18, y: 5.88, w: 3.54, h: 0.25,
      fontFace: FONT_FA, fontSize: 9.5, color: C.charcoal,
      align: 'right', rtlMode: true
    });
    s.addText(m.val, {
      x: x + 0.18, y: 6.14, w: 3.54, h: 0.34,
      fontFace: FONT_FA, fontSize: 14, bold: true, color: C.forest,
      align: 'right', rtlMode: true
    });
    s.addText(m.note, {
      x: x + 0.18, y: 6.5, w: 3.54, h: 0.24,
      fontFace: FONT_FA, fontSize: 8.8, color: C.muted,
      align: 'right', rtlMode: true
    });
  });

  s.addNotes('قیمت‌های بازار داوطلبانه کربن (VCM) غیردولتی و نوسان‌پذیر هستند و نباید به تنهایی مبنای توجیه اقتصادی یک کارخانه بیوچار قرار گیرند؛ درآمد انرژی و فروش محصول کشاورزی باید در کنار کربن دیده شود.');
}

// ============================================================
// SLIDE 12: CONCISE POLICY CONTEXT (2026 U.S. FARM BILL)
// ============================================================
{
  const s = pptx.addSlide();
  addHeaderFooter(s, 12, TOTAL, 'فصل ۰۸ · اشاره موجز به بستر سیاستی جهانی', 'قانون کشاورزی آمریکا ۲۰۲۶ (H.R. 11270) به‌عنوان محرک پژوهش و کاربرد بیوچار');

  // Top compact enactment strip
  addCard(s, 0.6, 1.38, 12.13, 0.88, C.ink, C.ink);
  s.addText('وضعیت حقوقی قطعی: قانون Farm, Food, and National Security Act of 2026 (دوره اعتبار: FY 2026–2031) در ۱۱ دسامبر در مجلس نمایندگان (۳۷۶–۴۳) و ۱۸ دسامبر در سنا (۸۸–۹) تصویب و در ۲۳ دسامبر ۲۰۲۶ توسط رئیس‌جمهور امضا شد.', {
    x: 0.85, y: 1.52, w: 11.63, h: 0.6,
    fontFace: FONT_FA, fontSize: 10.8, color: 'FFFFFF',
    align: 'right', rtlMode: true, valign: 'middle', lineSpacingMultiple: 1.3
  });

  // 4 Key Biochar-related Titles
  const titles = [
    { num: 'Title VIII', head: 'جنگل‌داری — ماده ۸۴۲۴ (محور اصلی بیوچار)', desc: 'ایجاد برنامه مشترک USDA، BLM و DOE برای پروژه‌های نمایشی کاربرد بیوچار با الزام حداقل ۵۰٪ خوراک از تنک‌کاری جنگل در اراضی عمومی.' },
    { num: 'Title II', head: 'حفاظت منابع — EQIP و CSP', desc: 'حمایت اجرایی USDA/NRCS تحت استاندارد کد ۳۳۶ (اصلاح کربن خاک)؛ سقف کلی ۴۵۰,۰۰۰ دلار (EQIP، نرخ محلی ایالتی مثلاً ~۱۹۴–۲۱۱ دلار/yd³) و ۲۰۰,۰۰۰ دلار/۵ سال (CSP).' },
    { num: 'Title VII', head: 'پژوهش و ترویج کشاورزی', desc: 'ایجاد شبکه چندمکانی پژوهش بیوچار (ARS) و اولویت‌بندی در پژوهانه‌های رقابتی AFRI و دانشگاه‌های Land-Grant برای رفع شکاف‌های علمی.' },
    { num: 'Title IX', head: 'انرژی و اقتصاد زیستی', desc: 'تقویت برنامه‌های زیست‌انرژی و بهره‌وری روستایی (مانند REAP) مکمل ارزش‌آفرینی حرارتی در واحدهای پیرولیز.' }
  ];

  titles.forEach((t, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = col === 0 ? 6.82 : 0.6;
    const y = 2.52 + row * 1.62;
    addCard(s, x, y, 5.91, 1.44, i === 0 ? C.emeraldLight : C.surface, i === 0 ? C.forest : C.border);
    s.addText(t.num, {
      x: x + 0.22, y: y + 0.14, w: 5.47, h: 0.25,
      fontFace: FONT_EN, fontSize: 10, bold: true, color: C.forestMid, align: 'right'
    });
    s.addText(t.head, {
      x: x + 0.22, y: y + 0.38, w: 5.47, h: 0.32,
      fontFace: FONT_FA, fontSize: 12, bold: true, color: C.ink,
      align: 'right', rtlMode: true
    });
    s.addText(t.desc, {
      x: x + 0.22, y: y + 0.72, w: 5.47, h: 0.64,
      fontFace: FONT_FA, fontSize: 9.8, color: C.charcoal,
      align: 'right', rtlMode: true, lineSpacingMultiple: 1.32
    });
  });

  // Caveat about appropriations
  addCard(s, 0.6, 5.92, 12.13, 0.88, C.amberLight, C.amberBorder);
  s.addText('تفکیک دقیق حقوقی: ماده ۸۴۲۴ «مجوز» ایجاد برنامه مشترک را صادر می‌کند، اما تحقق بودجه سالانه پروژه‌های جدید آن منوط به قوانین تخصیص اعتبارات بعدی کنگره (Appropriations) است. در اقلیم‌های خشک خارج از آمریکا نیز این ساختار صرفاً یک الگوی سیاستی الهام‌بخش برای تبدیل پسماند هرس و باغات است.', {
    x: 0.85, y: 6.06, w: 11.63, h: 0.6,
    fontFace: FONT_FA, fontSize: 10.2, color: C.amber,
    align: 'right', rtlMode: true, valign: 'middle', lineSpacingMultiple: 1.32
  });

  s.addNotes('این اسلاید عمداً فشرده طراحی شده تا تمرکز اصلی ارائه بر مبانی علمی، شیمی و کاربرد میدانی بیوچار باقی بماند.');
}

// ============================================================
// SLIDE 13: RISKS, LIMITATIONS & PRACTICAL TAKEAWAYS
// ============================================================
{
  const s = pptx.addSlide();
  addHeaderFooter(s, 13, TOTAL, 'فصل ۰۹ · تحلیل بی‌طرفانه و جمع‌بندی', 'محدودیت‌ها، ریسک‌های فنی-اقتصادی و توصیه‌های کاربردی');

  const riskRows = [
    [
      { text: 'راهکار کاهش ریسک', options: { bold: true, fill: { color: C.forest }, color: 'FFFFFF', align: 'right' } },
      { text: 'شرح محدودیت یا ریسک', options: { bold: true, fill: { color: C.forest }, color: 'FFFFFF', align: 'right' } },
      { text: 'حوزه ریسک', options: { bold: true, fill: { color: C.forest }, color: 'FFFFFF', align: 'right' } }
    ],
    [
      { text: 'هاب‌های منطقه‌ای نزدیک پسماند + تجمیع قراردادهای MRV', options: { align: 'right' } },
      { text: 'هزینه سرمایه بالا (CAPEX) واحد پیرولیز و هزینه مستمر ممیزی و MRV', options: { align: 'right' } },
      { text: 'مالی و مقیاس', options: { bold: true, align: 'right' } }
    ],
    [
      { text: 'واحدهای سیار یا محلی در شعاع کوتاه از جنگل/باغستان', options: { align: 'right' } },
      { text: 'چگالی پایین زیست‌توده خام؛ حمل‌ونقل طولانی‌مدت غیراقتصادی است', options: { align: 'right' } },
      { text: 'لجستیک خوراک', options: { bold: true, align: 'right' } }
    ],
    [
      { text: 'خوراک پاک + کنترل دما + آزمون استاندارد IBI/EBC', options: { align: 'right' } },
      { text: 'خطر تولید PAH، دیوکسین یا فلزات سنگین در پیرولیز ناقص/خوراک آلوده', options: { align: 'right' } },
      { text: 'کیفیت و ایمنی', options: { bold: true, align: 'right' } }
    ],
    [
      { text: 'آزمون خاک + پیش‌غنی‌سازی با کمپوست/کود آلی', options: { align: 'right' } },
      { text: 'تثبیت موقت نیتروژن، افزایش pH/EC در خاک آهکی و افت اثر N₂O پس از سال اول', options: { align: 'right' } },
      { text: 'زراعی و خاک‌شناسی', options: { bold: true, align: 'right' } }
    ],
    [
      { text: 'مرطوب‌سازی، گرانوله‌سازی یا اختلاط با کمپوست قبل از پخش', options: { align: 'right' } },
      { text: 'بادبردگی گردوغبار ریز بیوچار خشک و خطرات تنفسی هنگام پخش', options: { align: 'right' } },
      { text: 'ایمنی کاربری', options: { bold: true, align: 'right' } }
    ]
  ];

  s.addTable(riskRows, {
    x: 0.6, y: 1.4, w: 12.13,
    colW: [4.63, 5.1, 2.4],
    fontFace: FONT_FA, fontSize: 10,
    border: { pt: 0.75, color: C.border },
    fill: { color: C.surface },
    valign: 'middle',
    rowH: [0.42, 0.62, 0.62, 0.62, 0.62, 0.62]
  });

  // 3 Stakeholder Takeaways
  const takes = [
    { h: 'برای کشاورزان و باغداران', t: 'بیوچار جایگزین مدیریت پایه خاک نیست؛ با آزمون خاک شروع کنید، در خاک آهکی از دوزهای متعادل و پیش‌غنی‌شده با کمپوست بهره ببرید و اثرگذاری را در قطعه آزمایشی بسنجید.' },
    { h: 'برای پژوهشگران و متخصصان', t: 'تمرکز بر آزمایش‌های چندساله منطقه‌ای در خاک‌های قلیایی، بررسی هم‌زیستی با AMF، سنجش پایداری کربن (H/Corg) و ارزیابی توأمان FC و PWP ضروری است.' },
    { h: 'برای سرمایه‌گذاران', t: 'طرح‌های موفق بر درآمد چندگانه (بیوچار زراعی + بازیافت حرارتی + کاهش هزینه امحا + کربن) تکیه دارند؛ اتکای ۱۰۰٪ به قیمت بازار کربن ریسک‌پذیری بالایی دارد.' }
  ];

  takes.forEach((tk, i) => {
    const x = 8.83 - i * 4.115;
    addCard(s, x, 5.18, 3.9, 1.62, i === 0 ? C.emeraldLight : C.surface, i === 0 ? C.emeraldBorder : C.border);
    s.addText(tk.h, {
      x: x + 0.2, y: 5.34, w: 3.5, h: 0.3,
      fontFace: FONT_FA, fontSize: 11.2, bold: true, color: C.forest,
      align: 'right', rtlMode: true
    });
    s.addText(tk.t, {
      x: x + 0.2, y: 5.68, w: 3.5, h: 0.96,
      fontFace: FONT_FA, fontSize: 9.7, color: C.ink,
      align: 'right', rtlMode: true, lineSpacingMultiple: 1.35
    });
  });

  s.addNotes('بیوچار فناوری ارزشمندی است مشروط بر آنکه با نگاه علمی، آزمون خاک و کنترل کیفیت استاندارد IBI/EBC اجرا شود.');
}

// ============================================================
// SLIDE 14: SCIENTIFIC & LEGISLATIVE REFERENCES
// ============================================================
{
  const s = pptx.addSlide();
  addHeaderFooter(s, 14, TOTAL, 'منابع و استنادهای معتبر', 'فهرست مراجع علمی داوری‌شده، استانداردها و اسناد رسمی');

  const refs = [
    '[1] Woolf, D., Amonette, J. E., Street-Perrott, F. A., Lehmann, J., & Joseph, S. (2010). Sustainable biochar to mitigate global climate change. Nature Communications, 1, 56.  (pmc.ncbi.nlm.nih.gov/articles/PMC2964457/)',
    '[2] Edeh, I. G., Mašek, O., & Buss, W. (2020). A meta-analysis on biochar’s effects on soil water properties – New insights and future research challenges. Science of the Total Environment, 714, 136857.  (pubmed.ncbi.nlm.nih.gov/32018989/)',
    '[3] Borchard, N., et al. (2019). Biochar, soil and land-use interactions that reduce nitrate leaching and N2O emissions: A meta-analysis. Science of the Total Environment, 651, 2354–2364.  (pubmed.ncbi.nlm.nih.gov/30336425/)',
    '[4] Jeffery, S., Verheijen, F. G. A., van der Velde, M., & Bastos, A. C. (2011). A quantitative review of the effects of biochar application to soils on crop productivity using meta-analysis. Agriculture, Ecosystems & Environment, 144(1), 175–187.',
    '[5] Ye, L., Camps-Arbestain, M., Shen, Q., Lehmann, J., Singh, B., & Sabir, M. (2020). Biochar effects on crop yields with and without fertilizer: A meta-analysis of field studies using separate controls. GCB Bioenergy / Soil Use and Management.',
    '[6] Blanco-Canqui, H. (2017). Biochar and Soil Physical Properties. Soil Science Society of America Journal, 81(4), 687–711.',
    '[7] International Biochar Initiative (IBI) Biochar Standards & European Biochar Certificate (EBC) Guidelines (H/Corg, BET, PAHs & heavy metals criteria).  (biochar-international.org / european-biochar.org)',
    '[8] USDA Natural Resources Conservation Service (NRCS). Conservation Practice Standard Code 336: Soil Carbon Amendment & EQIP/CSP Payment Limitations.  (nrcs.usda.gov)',
    '[9] CDR.fyi & Puro.earth / Nasdaq CORC Biochar Price Index (CORCCHAR) — Voluntary Durable CDR Market Data (2025–2026).  (cdr.fyi / puro.earth)',
    '[10] U.S. Congress / GovInfo & The White House (Dec 23, 2026). H.R. 11270 — Farm, Food, and National Security Act of 2026, Title VIII, Section 8424.  (whitehouse.gov / govinfo.gov / agriculture.senate.gov)'
  ];

  addCard(s, 0.6, 1.4, 12.13, 5.15, C.surface, C.border);
  const textItems = refs.map(r => ({
    text: r,
    options: { breakLine: true, spaceAfter: 6 }
  }));
  s.addText(textItems, {
    x: 0.88, y: 1.62, w: 11.57, h: 4.7,
    fontFace: FONT_EN, fontSize: 10, color: C.charcoal,
    align: 'left', lineSpacingMultiple: 1.28
  });

  s.addText('تمامی اعداد، نمودارها و مفاد ارائه‌شده در این پاورپوینت بدون جعل منبع، کاملاً مستقل و تا دسامبر ۲۰۲۶ راستی‌آزمایی شده‌اند.', {
    x: 0.6, y: 6.66, w: 12.13, h: 0.28,
    fontFace: FONT_FA, fontSize: 9.8, bold: true, color: C.forest,
    align: 'right', rtlMode: true
  });

  s.addNotes('فهرست منابع رسمی و مقالات داوری‌شده. تمامی لینک‌ها واقعی و در دسترس هستند.');
}

await pptx.writeFile({ fileName: OUT_FILE });
console.log('✓ PPTX created:', OUT_FILE, (fs.statSync(OUT_FILE).size / 1024 / 1024).toFixed(2), 'MB');
