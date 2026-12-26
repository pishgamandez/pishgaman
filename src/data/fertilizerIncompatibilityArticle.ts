import { Article } from '../types';

export const fertilizerIncompatibilityArticle: Article = {
  id: 'fertilizer-incompatibility-mixing-guide',
  slug: 'fertilizer-incompatibility-mixing-guide',
  aliases: ['fertilizer-incompatibility', 'fertilizer-mixing-compatibility'],
  imageUrl: '/images/fertilizer-compat/cover-lab-fertigation.jpg',
  ogImageUrl: '/images/fertilizer-compat/cover-lab-fertigation.jpg',
  imageAlt:
    'آزمایشگاه شیمی کشاورزی و پایش علمی سازگاری محلول‌های کود آبیاری در ظروف شفاف آزمایشگاهی با تجهیزات تزریق دقیق',
  googleTrendKeyword: {
    fa: 'ناسازگاری کودهای کشاورزی، اختلاط کودها و آزمون جار (Jar Test)',
    en: 'Fertilizer Incompatibility, Tank Mixing & Fertigation Jar Test Guide',
    ar: 'عدم توافق الأسمدة الزراعية وخلطها في التسميد والرش الورقي',
    ur: 'زرعی کھادوں کی عدم مطابقت اور مکسنگ گائیڈ'
  },
  fa: {
    title: 'بررسی علمی ناسازگاری و اختلاط کودهای کشاورزی',
    seoTitle: 'بررسی علمی ناسازگاری و اختلاط کودهای کشاورزی | راهنمای فنی و آزمون جار',
    category: 'تغذیه گیاه و شیمی کودآبیاری',
    readTime: '۱۵ دقیقه',
    date: 'دی ۱۴۰۵ (دسامبر ۲۰۲۶)',
    lastModified: '2026-12-26',
    publishedIso: '2026-12-26T08:00:00+03:30',
    modifiedIso: '2026-12-26T08:00:00+03:30',
    author: 'واحد تحقیقاتی شرکت پیشگامان پایدار فلات نیک',
    authorType: 'Organization',
    isEditorialIndependent: true,
    showTableOfContents: true,
    editorialNotice:
      'این مقاله علمی و فنی توسط واحد تحقیقاتی شرکت پیشگامان پایدار فلات نیک به‌صورت بی‌طرفانه، مبتنی بر شیمی محلول‌های کودآبیاری و بدون وابستگی تبلیغاتی به محصول یا برند خاص تدوین شده است. تمامی واکنش‌های وابسته به فرمولاسیون با مرزبندی دقیق علمی از ناسازگاری‌های شیمیایی قطعی تفکیک شده‌اند.',
    summary:
      'بررسی علمی و کاربردی پنج ترکیب مهم کودآبیاری (نیترات کلسیم، سولفات پتاسیم، گوگرد مایع، هیومیک اسید، فسفیت کلسیم، آهن، 10-52-10 و کلسیم‌بور)، پروتکل ۵ مرحله‌ای آزمون جار، تفکیک مخازن A/B/C و ملاحظات واقعی کیفیت آب.',
    abstract:
      'اختلاط غیراصولی کودهای محلول در مخزن مادر یا خط تزریق کودآبیاری می‌تواند به تشکیل رسوب‌های نامحلول، کدورت، لخته‌شدن، افت دسترس‌پذیری عناصر غذایی و گرفتگی فیلترها و قطره‌چکان‌ها منجر شود. این مقاله علمی پنج ترکیب پرتکرار و چالش‌برانگیز را بر اساس شیمی یونی، نوع فرمولاسیون، pH محلول، کیفیت آب و غلظت کاری بررسی می‌کند و با تفکیک دقیق میان «ناسازگاری‌های شیمیایی مهم و شناخته‌شده» و «ناسازگاری‌های احتمالی وابسته به فرمولاسیون»، چارچوب عملی آزمون جار (Jar Test) و تفکیک مخازن A، B و C را در اختیار کارشناسان و بهره‌برداران قرار می‌دهد.',
    metaDescription:
      'تحلیل علمی ناسازگاری و اختلاط کودهای کشاورزی شامل نیترات کلسیم و سولفات پتاسیم، گوگرد مایع، هیومیک اسید، فسفیت کلسیم و آهن، 10-52-10 و کلسیم‌بور همراه با جدول خلاصه، پروتکل آزمون جار و فایل PDF.',
    targetKeyword: 'ناسازگاری کودهای کشاورزی',
    secondaryKeywords: [
      'اختلاط کودهای کشاورزی',
      'نیترات کلسیم و سولفات پتاسیم',
      'گوگرد مایع و کلسیم',
      'هیومیک اسید و نیترات کلسیم',
      'فسفیت کلسیم و کود آهن',
      '10-52-10 و کلسیم بور',
      'آزمون جار (Jar Test)',
      'تفکیک مخزن A و B',
      'کودآبیاری و گرفتگی قطره‌چکان'
    ],
    contentSections: [
      {
        id: 'section-intro-principles',
        heading: 'مقدمه و اصول پایه شیمی محلول‌ها در کودآبیاری',
        text: `در سامانه‌های مدرن کودآبیاری (Fertigation) و محلول‌پاشی، حفظ پایداری فیزیکی و شیمیایی محلول شرط نخست انتقال کامل عناصر غذایی به ریشه یا برگ است. بسیاری از خسارات اجرایی مزارع و باغات — از افت فشار ناگهانی در شبکه آبیاری تا گرفتگی قطره‌چکان‌ها و جذب ناقص عناصر پرمصرف و کم‌مصرف — نه به دلیل ضعف کیفیت ذاتی کود، بلکه در نتیجه اختلاط هم‌زمان ترکیباتی رخ می‌دهد که در غلظت‌های بالا با یکدیگر واکنش رسوبی، ژله‌ای یا تبادلی می‌دهند.

نکته بنیادی آن است که رفتار دو کود در «مخزن مادر غلیظ» با رفتار آن‌ها در «آب آبیاری رقیق‌شده» و در «کیفیت‌های متفاوت آب» یکسان نیست. غلظت یونی، سختی کل آب، سطح بی‌کربنات، pH، دما و حضور مواد پایدارکننده یا کلات‌کننده‌های اختصاصی در فرمولاسیون تجاری، همگی می‌توانند نتیجه اختلاط را از پایدار به ناپایدار تغییر دهند.`,
        callout: {
          label: 'قاعده طلایی تفکیک علمی',
          text: 'در بررسی سازگاری کودها باید میان «ناسازگاری شیمیایی قطعی در غلظت بالا» (مانند یون‌های آزاد کلسیم با سولفات یا فسفات) و «ناسازگاری احتمالی وابسته به فرمولاسیون» (مانند گوگرد مایع، ترکیبات هیومیکی یا فسفیت با کلات‌های مختلف آهن) تمایز قائل شد و از صدور حکم مطلق برای کل یک خانواده کودی خودداری کرد.',
          tone: 'info'
        }
      },
      {
        id: 'section-combo-1',
        heading: '۱. نیترات کلسیم + سولفات پتاسیم',
        text: `وضعیت: ناسازگاری شیمیایی مهم، به‌ویژه در محلول‌های غلیظ

علت ناسازگاری: واکنش مستقیم یون کلسیم آزاد (Ca²⁺) موجود در نیترات کلسیم با یون سولفات (SO₄²⁻) موجود در سولفات پتاسیم در غلظت‌های بالاتر از حد انحلال‌پذیری سولفات کلسیم:

Ca(NO₃)₂ + K₂SO₄ → CaSO₄·2H₂O ↓ (رسوب سولفات کلسیم / گچ) + 2KNO₃

پیامد اجرایی: تشکیل رسوب سفیدرنگ و کم‌محلول سولفات کلسیم (گچ)، خروج بخشی از کلسیم و گوگرد از فاز محلول، کدورت شدید و احتمال گرفتگی فیلترهای دیسکی و توری، شیرآلات و قطره‌چکان‌های آبیاری قطره‌ای.

توصیه فنی: این دو کود به‌هیچ‌وجه نباید در یک مخزن مادر مشترک یا به‌صورت محلول غلیظ با یکدیگر مخلوط شوند. الگوی ایمن، نگهداری در دو مخزن جداگانه (نیترات کلسیم در مخزن A و سولفات پتاسیم در مخزن B) یا تزریق در نوبت‌های مجزا همراه با شست‌وشوی کامل خطوط با آب خالص بین دو تزریق است.`,
        image: {
          src: '/images/fertilizer-compat/calcium-nitrate-potassium-sulfate.jpg',
          alt: 'تشکیل رسوب سفیدرنگ سولفات کلسیم (گچ) در ظرف آزمایشگاهی هنگام اختلاط محلول غلیظ نیترات کلسیم و سولفات پتاسیم',
          caption: 'مقایسه آزمایشگاهی دو محلول شفاف پایه و رسوب سفید سولفات کلسیم (CaSO₄·2H₂O) ناشی از اختلاط غلیظ نیترات کلسیم با سولفات پتاسیم.',
          figureNumber: 'تصویر ۱'
        },
        callout: {
          label: 'تفاوت مخزن مادر و آب آبیاری رقیق',
          text: 'در آب آبیاری بسیار رقیق و فاقد سولفات یا کلسیم زمینه بالا، ممکن است غلظت یون‌ها پایین‌تر از حاصل‌ضرب انحلال‌پذیری گچ باقی بماند؛ اما این به معنای بی‌خطر بودن اختلاط در مخزن غلیظ یا تزریق هم‌زمان با دبی بالا نیست. اگر آب چاه خود دارای سولفات یا سختی بالا باشد، ریسک رسوب حتی پس از رقیق‌سازی افزایش می‌یابد.',
          tone: 'caution'
        }
      },
      {
        id: 'section-combo-2',
        heading: '۲. کودهای کلسیمی + گوگرد مایع',
        text: `وضعیت: وابسته به نوع ترکیب گوگرد و فرمولاسیون محصول

اصطلاح «گوگرد مایع» در بازار کشاورزی به چند دسته شیمیایی کاملاً متفاوت اطلاق می‌شود و به همین دلیل نمی‌توان درباره سازگاری همه آن‌ها با کودهای کلسیمی یک حکم یکسان صادر کرد.

علت احتمالی ناسازگاری: اگر منبع گوگرد مایع حاوی یون سولفات (SO₄²⁻) باشد، در مجاورت کلسیم محلول امکان تشکیل رسوب سولفات کلسیم (گچ) وجود دارد. در فرآورده‌های تیوسولفاتی یا سوسپانسیون‌های گوگرد عنصری (S⁰) نیز نوع ماده مؤثره، سیستم دیسپرس‌کننده و پایدارکننده‌ها، pH و غلظت مصرف تعیین‌کننده پایداری مخلوط هستند. برای نمونه، در منابع فنی محصولات تیوسولفات کلسیم (مانند CaTs)، اختلاط مستقیم آن با سولفات‌ها، فسفات‌ها و آمونیوم تیوسولفات (ATS) نامناسب دانسته می‌شود و اسیدی‌کردن مخلوط به زیر pH ۶.۰ می‌تواند پایداری تیوسولفات را کاهش دهد.

پیامد اجرایی: احتمال ایجاد کدورت، دوفاز شدن، لخته‌شدن، رسوب‌گذاری، کاهش پایداری سوسپانسیون یا گرفتگی نازل‌ها و قطره‌چکان‌ها.

توصیه فنی: پیش از هرگونه اختلاط، برگه مشخصات فنی (TDS)، ترکیب شیمیایی دقیق گوگرد مایع، pH و دستورالعمل سازنده بررسی شود. در صورت نبود تأیید فنی مستند، مصرف جداگانه ایمن‌ترین راهکار است.`,
        image: {
          src: '/images/fertilizer-compat/calcium-liquid-sulfur.jpg',
          alt: 'بررسی آزمایشگاهی کدورت و دوفاز شدن مخلوط کود کلسیمی با انواع مختلف گوگرد مایع در ظروف شیشه‌ای',
          caption: 'پایداری اختلاط کودهای کلسیمی با «گوگرد مایع» بسته به شیمیایی بودن محصول (سولفاته، تیوسولفاتی یا سوسپانسیون گوگرد عنصری) کاملاً متفاوت است.',
          figureNumber: 'تصویر ۲'
        },
        table: {
          title: 'جدول ۱ · تفکیک سه نوع رایج «گوگرد مایع» و ریسک اختلاط با کودهای کلسیمی',
          caption: 'بررسی بر اساس برچسب و برگه مشخصات فنی (TDS) هر محصول تجاری الزامی است.',
          headers: ['نوع گوگرد مایع', 'شکل شیمیایی غالب', 'ملاحظات اصلی در برابر کود کلسیمی', 'سطح احتیاط'],
          rows: [
            [
              'گوگردهای سولفاته',
              'SO₄²⁻',
              'ریسک بالای واکنش با Ca²⁺ آزاد و تشکیل رسوب گچ (CaSO₄) در غلظت‌های بالا',
              'بالا — مصرف جداگانه'
            ],
            [
              'تیوسولفات‌ها (ATS / CaTs)',
              'S₂O₃²⁻',
              'حساس به کاهش pH (زیر ۶.۰)؛ منابع فنی CaTs اختلاط آن با سولفات‌ها، فسفات‌ها و ATS را منع می‌کنند',
              'متوسط تا بالا — نیاز به بررسی TDS'
            ],
            [
              'سوسپانسیون گوگرد عنصری',
              'S⁰ (میکرونیزه)',
              'وابسته به عوامل پخش‌کننده و پایدارکننده؛ احتمال لخته‌شدن یا ته‌نشینی در برابر کاتیون‌های دوظرفیتی',
              'وابسته به فرمولاسیون — آزمون جار'
            ]
          ],
          source: 'منبع: جمع‌بندی علمی راهنماهای فنی Tessenderlo Kerley (CaTs Guide) و استانداردهای کنترل فرمولاسیون کودهای مایع.'
        }
      },
      {
        id: 'section-combo-3',
        heading: '۳. هیومیک اسید + نیترات کلسیم',
        text: `وضعیت: ناسازگاری احتمالی؛ وابسته به غلظت و نوع فرمولاسیون

علت ناسازگاری: مولکول‌های اسید هیومیک دارای گروه‌های عاملی با بار منفی (عمدتاً گروه‌های کربوکسیلی و فنولی) هستند. یون دوظرفیتی کلسیم (Ca²⁺) می‌تواند میان این گروه‌های دارای بار منفی برهم‌کنش الکترواستاتیک برقرار کرده و باعث پدیده «پل‌زنی کاتیونی» (Cation Bridging)، تجمع مولکولی و خروج کلوئیدهای هیومیکی از حالت پایدار شود. هرچه غلظت کلسیم آزاد یا نسبت اختلاط در مخزن مادر بالاتر باشد، احتمال این برهم‌کنش افزایش می‌یابد.

پیامد اجرایی: تشکیل لخته (Flocculation)، لایه ژل‌مانند، کدورت شدید، ته‌نشینی ذرات تیره و کاهش پایداری محلول در مخزن یا شبکه قطره‌ای.

توصیه فنی: از اختلاط غلیظ و تهیه محلول مادر مشترک میان هیومیک اسید و نیترات کلسیم خودداری شود. چنانچه دستورالعمل سازنده فرمولاسیون خاصی اجازه اختلاط رقیق را می‌دهد، حتماً پیش از مصرف میدانی، آزمون جار با آب واقعی مزرعه و همان غلظت و نسبت واقعی مصرف انجام گیرد.`,
        image: {
          src: '/images/fertilizer-compat/humic-acid-calcium-nitrate.jpg',
          alt: 'نمایش آزمایشگاهی تشکیل لخته و ژل تیره ناشی از پل‌زنی کاتیونی کلسیم با مولکول‌های هیومیک اسید',
          caption: 'پدیده پل‌زنی کاتیونی یون Ca²⁺ با گروه‌های عاملی دارای بار منفی در اسید هیومیک می‌تواند در غلظت‌های بالا موجب تجمع، ژل‌شدن و ته‌نشینی گردد.',
          figureNumber: 'تصویر ۳'
        }
      },
      {
        id: 'section-combo-4',
        heading: '۴. فسفیت کلسیم + کودهای آهن',
        text: `وضعیت: وابسته به نوع فسفیت، شکل آهن و pH محلول

علت احتمالی ناسازگاری: پایداری یون آهن در محلول‌های غذایی به شکل شیمیایی آن (کلاته یا غیرکلاته)، نوع عامل کلات‌کننده، pH محلول، قدرت یونی و ترکیبات همراه در فرآورده فسفیت وابسته است. در برخی فرمولاسیون‌ها، به‌ویژه اگر آهن به‌صورت غیرکلاته یا با کلات ضعیف‌تر در pH نامناسب باشد، احتمال برهم‌کنش، کاهش پایداری آهن و خروج بخشی از آن از فاز محلول وجود دارد.

پیامد اجرایی: احتمال کدورت، تغییر رنگ، کاهش پایداری و افت کارایی آهن در برخی ترکیب‌های تجاری.

توصیه فنی: نوع دقیق کود آهن (نمک معدنی غیرکلاته یا کلات مصنوعی)، نوع کلات (EDTA، DTPA یا EDDHA)، pH محلول و دستورالعمل سازنده بررسی شود. از اختلاط غلیظ بدون آزمون سازگاری خودداری کنید.`,
        image: {
          src: '/images/fertilizer-compat/calcium-phosphite-iron.jpg',
          alt: 'آزمایش پایداری محلول فسفیت کلسیم با انواع کودهای آهن کلاته در محدوده‌های مختلف pH',
          caption: 'تفاوت رفتار پایداری ترکیبات آهن در برابر فرآورده‌های فسفیت کلسیم بسته به نوع کلات (EDTA، DTPA، EDDHA) و pH محلول.',
          figureNumber: 'تصویر ۴'
        },
        callout: {
          label: 'تأکید علمی مهم: فسفیت (PO₃³⁻) با فسفات (PO₄³⁻) یکسان نیست',
          text: 'از نظر شیمی معدنی، آنیون فسفیت یک اتم اکسیژن کمتر از فسفات دارد و خواص انحلال‌پذیری، رفتار اسید–باز و واکنش‌پذیری آن با کاتیون‌ها با فسفات متفاوت است. بنابراین نباید واکنش‌های رسوبی شناخته‌شده مربوط به کودهای فسفاته را بدون تفکیک علمی و بررسی فرمولاسیون واقعی به فسفیت تعمیم داد.',
          tone: 'verified'
        },
        table: {
          title: 'جدول ۲ · محدوده تقریبی پایداری کلات‌های رایج آهن در برابر pH محلول و خاک',
          caption: 'بازه دقیق پایداری بسته به حضور یون‌های رقیب (به‌ویژه Ca²⁺) و درصد ایزومر فعال در فرآورده تجاری تغییر می‌کند.',
          headers: ['نوع کلات آهن', 'محدوده تقریبی پایداری pH', 'ویژگی کاربردی اصلی'],
          rows: [
            ['Fe-EDTA', '۴.۰ تا ۶.۰–۶.۵', 'مناسب محلول‌های اسیدی و محلول‌پاشی؛ در pH بالاتر توسط کلسیم جابه‌جا می‌شود'],
            ['Fe-DTPA', '۴.۰ تا ۷.۰–۷.۵', 'پایداری میانی؛ رایج در محلول‌های هیدروپونیک و آب‌های نسبتاً خنثی'],
            ['Fe-EDDHA', '۳.۰ تا ۹.۰–۱۰.۵ (وابسته به کسر ortho-ortho)', 'بیشترین پایداری در آب‌ها و خاک‌های قلیایی و آهکی با کلسیم بالا']
          ],
          source: 'منابع: Michigan State University Extension (MSU) و راهنماهای علمی کلات‌های ریزمغذی.'
        }
      },
      {
        id: 'section-combo-5',
        heading: '۵. کود کامل 10-52-10 + کلسیم‌بور',
        text: `وضعیت: ناسازگاری احتمالی مهم، به‌ویژه در محلول‌های غلیظ

علت ناسازگاری: کود کامل 10-52-10 (پایه مونوآمونیوم فسفات / MAP) سرشار از آنیون فسفات (PO₄³⁻) است. در صورت حضور کلسیم آزاد یا محلول در فرآورده کلسیم‌بور، واکنش میان فسفات و کلسیم می‌تواند به تشکیل ترکیبات فسفات کلسیم کم‌محلول (مانند دی‌کلسیم فسفات یا هیدروکسی‌آپاتیت بسته به pH) منجر شود.

نکته کلیدی شیمیایی: عامل اصلی این ناسازگاری، «کلسیم آزاد/محلول» است و نه عنصر «بور»؛ مگر آنکه خود فرمولاسیون کلسیم‌بور حاوی افزودنی‌ها یا پایدارکننده‌های خاص ناسازگار باشد. همچنین در برخی محصولات بسیار کلات‌شده یا کمپلکس‌شده کلسیم، ممکن است سرعت واکنش کندتر یا آستانه تحمل متفاوت باشد.

پیامد اجرایی: تشکیل رسوب سفید متراکم یا ژل‌مانند در مخزن، کاهش هم‌زمان فسفر و کلسیم قابل جذب گیاه و انسداد سریع صافی‌ها و قطره‌چکان‌ها.

توصیه فنی: این دو کود به‌ویژه در محلول مادر مشترک مخلوط نشوند. مصرف جداگانه از مخازن مجزا یا در نوبت‌های جداگانه همراه با شست‌وشوی خط توصیه می‌شود و در صورت نیاز به اختلاط رقیق، تأیید سازنده و آزمون جار الزامی است.`,
        image: {
          src: '/images/fertilizer-compat/map-10-52-10-calcium-boron.jpg',
          alt: 'مقایسه محلول‌های 10-52-10 و کلسیم‌بور و تشکیل رسوب متراکم فسفات کلسیم پس از اختلاط غلیظ',
          caption: 'واکنش فسفات موجود در کود 10-52-10 با یون کلسیم آزاد موجود در برخی فرمولاسیون‌های کلسیم‌بور منجر به تشکیل رسوب‌های کم‌محلول فسفات کلسیم می‌شود.',
          figureNumber: 'تصویر ۵'
        }
      },
      {
        id: 'section-summary-table',
        heading: 'جدول جمع‌بندی سریع سازگاری پنج ترکیب کودی',
        text: `برای مراجعه سریع در مزرعه، گلخانه یا دفتر برنامه‌ریزی تغذیه، جمع‌بندی علمی پنج ترکیب بررسی‌شده در جدول زیر ارائه شده است. دقت نمایید که ستون «توصیه» ناظر بر شرایط عمومی است و پیش از مصرف صنعتی، بررسی برگه مشخصات فنی (TDS) برند و کیفیت آب واقعی مزرعه ضروری باقی می‌ماند.`,
        table: {
          title: 'جدول ۳ · خلاصه وضعیت، عامل اصلی و توصیه اجرایی پنج ترکیب بررسی‌شده',
          caption: 'طبقه‌بندی بر اساس تفکیک میان ناسازگاری شیمیایی شناخته‌شده و موارد وابسته به فرمولاسیون تنظیم شده است.',
          headers: ['ترکیب کودی', 'طبقه‌بندی وضعیت', 'عامل اصلی مشکل', 'توصیه'],
          rows: [
            [
              'نیترات کلسیم + سولفات پتاسیم',
              'ناسازگاری شیمیایی مهم (به‌ویژه در غلیظ)',
              'واکنش Ca²⁺ با SO₄²⁻ و تشکیل گچ (CaSO₄)',
              'عدم اختلاط در مخزن مشترک؛ مخازن مجزا و شست‌وشوی خطوط'
            ],
            [
              'کودهای کلسیمی + گوگرد مایع',
              'وابسته به نوع گوگرد و فرمولاسیون',
              'نوع ترکیب گوگرد (سولفاته / تیوسولفات / عنصری) و pH',
              'بررسی دقیق ترکیب و TDS؛ در نبود تأیید فنی مصرف جداگانه'
            ],
            [
              'هیومیک اسید + نیترات کلسیم',
              'ناسازگاری احتمالی (وابسته به غلظت)',
              'پل‌زنی کاتیونی Ca²⁺ با گروه‌های منفی هیومیک',
              'پرهیز از مخزن مادر مشترک؛ آزمون جار در غلظت واقعی مصرف'
            ],
            [
              'فسفیت کلسیم + کودهای آهن',
              'وابسته به نوع فسفیت، شکل آهن و pH',
              'نوع کلات آهن، پایداری در pH و فرمولاسیون فسفیت',
              'بررسی شکل آهن و دستور سازنده؛ پرهیز از اختلاط غلیظ بدون آزمون'
            ],
            [
              'کود کامل 10-52-10 + کلسیم‌بور',
              'ناسازگاری احتمالی مهم (به‌ویژه در غلیظ)',
              'واکنش فسفات با کلسیم آزاد (نه عنصر بور)',
              'عدم اختلاط در مخزن مادر؛ تزریق مجزا و شست‌وشوی خطوط'
            ]
          ],
          source: 'منبع: واحد تحقیقاتی شرکت پیشگامان پایدار فلات نیک (بر پایه UF/IFAS EDIS، e-GRO، FAO و Tessenderlo Kerley).'
        }
      },
      {
        id: 'section-tank-allocation',
        heading: 'الگوی استاندارد تفکیک مخازن مادر (A / B / C)',
        text: `در طراحی سامانه‌های کودآبیاری چندمخزنه، جداسازی شیمیایی کودها بر اساس کاتیون‌ها و آنیون‌های واکنش‌دهنده ساده‌ترین و مطمئن‌ترین راه جلوگیری از رسوب درون مخزن است. جدول زیر ساختار پایه و پرکاربرد برای تفکیک مخازن را نشان می‌دهد:`,
        table: {
          title: 'جدول ۴ · راهنمای عمومی تفکیک کودها در سیستم مخازن مادر (A / B / C)',
          caption: 'پیش از افزودن هر کود خاص یا محرک رشد زیستی، سازگاری آن با سایر اجزای همان مخزن باید از طریق TDS و آزمون جار تأیید شود.',
          headers: ['مخزن', 'گروه ترکیبات مجاز و رایج', 'ترکیبات ناسازگار (ممنوع در این مخزن)', 'ملاحظه اجرایی'],
          rows: [
            [
              'مخزن A',
              'نیترات کلسیم، نیترات منیزیم، نیترات پتاسیم، نیترات آمونیوم و کلات‌های آهن سازگار (مانند DTPA/EDDHA)',
              'سولفات‌ها، فسفات‌ها، پلی‌فسفات‌ها و اغلب هیومیک اسیدهای غلیظ',
              'محلول غلیظ حاوی کلسیم آزاد همیشه جدا از آنیون‌های رسوب‌زا نگهداری شود.'
            ],
            [
              'مخزن B',
              'سولفات پتاسیم، مونوآمونیوم فسفات (10-52-10)، مونوپتاسیم فسفات (MKP)، سولفات منیزیم، کودهای NPK فاقد کلسیم',
              'نیترات کلسیم، کلرید کلسیم، کلسیم‌بور دارای کلسیم آزاد',
              'کنترل pH و انحلال کامل پودرها پیش از ورود به مدار تزریق ضروری است.'
            ],
            [
              'مخزن C (کمکی)',
              'اسیدها (اسید نیتریک / فسفریک برای تنظیم pH) یا ترکیبات ویژه نظیر هیومیک اسید و فرآورده‌های گوگردی',
              'اختلاط مستقیم اسید غلیظ با تیوسولفات‌ها یا مواد حساس به pH پایین',
              'اسید همیشه به‌صورت کنترل‌شده به آب اضافه شود؛ هرگز آب را روی اسید غلیظ نریزید.'
            ]
          ],
          source: 'منبع: راهنماهای مهندسی کودآبیاری FAO و UF/IFAS Extension.'
        }
      },
      {
        id: 'section-technical-notes',
        heading: '۶ نکته فنی ضروری پیش از اختلاط کودها',
        text: `رعایت این شش اصل کلیدی از بروز خطاهای پرهزینه میدانی و برداشت‌های نادرست درباره سازگاری کودها جلوگیری می‌کند:`,
        subsections: [
          {
            id: 'note-1-tank-vs-inject',
            heading: '۱. اختلاط مخزنی با تزریق جداگانه متفاوت است',
            text: `ممنوعیت مخلوط‌کردن دو کود در مخزن مادر غلیظ لزوماً به معنای امکان‌ناپذیر بودن مصرف هر دو عنصر در یک برنامه تغذیه‌ای نیست. می‌توان آن‌ها را از مخازن جداگانه یا در نوبت‌های مجزای آبیاری با شست‌وشوی خط میان نوبت‌ها به‌شکل کاملاً ایمن به گیاه رساند.`
          },
          {
            id: 'note-2-water-quality',
            heading: '۲. کیفیت آب نتیجه اختلاط را تغییر می‌دهد',
            text: `سختی کل آب (مقدار کلسیم و منیزیم زمینه)، بی‌کربنات، سطح سولفات محلول، pH، دما و غلظت نهایی مصرف همگی مستقیماً روی مرز رسوب‌گذاری اثر می‌گذارند. ممکن است یک ترکیب در آب سبک بدون مشکل باشد ولی در آب شور و سنگین همان منطقه بلافاصله کدر یا رسوب‌دار شود.`
          },
          {
            id: 'note-3-jar-real-ratio',
            heading: '۳. آزمون جار باید با آب واقعی و نسبت واقعی انجام شود',
            text: `انجام تست سازگاری با آب مقطر یا با نسبت‌های تصادفی و غیردقیق، نتیجه واقعی مزرعه را بازتاب نمی‌دهد. همیشه از آب اصلی آبیاری یا محلول‌پاشی همان مزرعه و متناسب با دوز واقعی تزریق یا پاشش استفاده کنید.`
          },
          {
            id: 'note-4-jar-limitation',
            heading: '۴. محدودیت آزمون جار: فقط بررسی سازگاری فیزیکی',
            text: `آزمون جار تنها نشان می‌دهد که آیا مخلوط از نظر فیزیکی (رسوب، کدورت، ژل، دوفاز شدن یا گرمازایی) پایدار است یا خیر؛ این آزمون به هیچ عنوان تضمین‌کننده نبود گیاه‌سوزی (Phytotoxicity)، تغییر نکردن جذب برگی یا حفظ کارایی بیولوژیکی ترکیبات نیست.`
          },
          {
            id: 'note-5-tds-check',
            heading: '۵. فرمولاسیون برند سازنده تعیین‌کننده است',
            text: `وجود افزودنی‌های کمکی، سورفکتانت‌ها، عوامل کلات‌کننده و سیستم بافری باعث می‌شود دو محصول با نام عمومی مشابه رفتار کاملاً متفاوتی نشان دهند. پیش از مصرف، برگه مشخصات فنی (TDS) و راهنمای سازگاری درج‌شده روی برچسب محصول باید ملاک قرار گیرد.`
          },
          {
            id: 'note-6-flushing-time',
            heading: '۶. برای زمان فاصله بین تزریق‌ها عدد ثابت جهانی وجود ندارد',
            text: `اعلام یک عدد ثابت (مثلاً «۱۰ دقیقه صبر کنید») بدون دانستن حجم واقعی شبکه لوله‌ها، دبی پمپ و طول خطوط آبیاری از نظر مهندسی دقیق نیست. معیار صحیح، تخلیه کامل حجم خط و شست‌وشوی مؤثر با آب خالص پیش از شروع تزریق کود بعدی است.`
          }
        ]
      },
      {
        id: 'section-jar-test-protocol',
        heading: 'پروتکل ۵ مرحله‌ای آزمون جار (Jar Test)',
        text: `برای ارزیابی عملی و سریع سازگاری فیزیکی دو یا چند محصول پیش از اختلاط در حجم بالا، این پنج مرحله ساده و استاندارد را اجرا کنید:`,
        table: {
          title: 'جدول ۵ · مراحل اجرای استاندارد آزمون جار پیش از کودآبیاری یا محلول‌پاشی',
          caption: 'همراه با استفاده از دستکش و عینک ایمنی مناسب هنگام کار با کودهای غلیظ یا اسیدی.',
          headers: ['مرحله', 'اقدام عملی', 'معیار کنترل / مشاهده'],
          rows: [
            ['۱. آماده‌سازی', 'یک ظرف شیشه‌ای شفاف (مثلاً یک‌لیتری) را تا نیمه یا دوسوم از آب واقعی مزرعه پر کنید.', 'آب باید نماینده دقیق منبع آبیاری یا چاه در دمای معمول کاری باشد.'],
            ['۲. محاسبه نسبت', 'مقدار دقیق هر کود را دقیقاً متناسب با غلظت مخزن مادر یا نسبت محلول‌پاشی اندازه‌گیری کنید.', 'عدم استفاده از مقادیر تقریبی؛ استفاده از سرنگ یا ترازوی دقیق.'],
            ['۳. ترتیب افزودن', 'محصولات را به همان ترتیب واقعی مزرعه، به‌صورت جداگانه اضافه کرده و پس از هر افزودن کاملاً هم بزنید.', 'ابتدا پودرهای محلول و کلات‌ها کاملاً حل شوند و سپس مایعات افزوده شوند.'],
            ['۴. تکمیل حجم و پایش', 'حجم را با آب تا نشان نهایی تکمیل کنید، در ظرف را ببندید، تکان دهید و ۱۵ تا ۳۰ دقیقه در سکون قرار دهید (و در صورت امکان ۱۲–۲۴ ساعت برای محلول‌های مادر بررسی شود).', 'بررسی گرمای غیرعادی، گازدهی، کف پایدار یا تغییر رنگ ناگهانی.'],
            ['۵. داوری نهایی', 'دیواره و کف ظرف را زیر نور مناسب بررسی کنید.', 'وجود هرگونه کدورت ماندگار، لخته، لایه ژل، دوفاز شدن یا رسوب دانه/پودر یعنی «عدم سازگاری فیزیکی».']
          ],
          source: 'منبع: اقتباس علمی از راهنماهای ترویجی e-GRO و پروتکل‌های رایج تست اختلاط مزرعه.'
        }
      },
      {
        id: 'section-conclusion',
        heading: 'جمع‌بندی',
        text: `مدیریت علمی اختلاط کودهای کشاورزی، یکی از کم‌هزینه‌ترین و مؤثرترین راهکارها برای جلوگیری از هدررفت سرمایه، محافظت از سامانه آبیاری قطره‌ای و تضمین جذب کامل عناصر غذایی است. از میان پنج ترکیب بررسی‌شده، اختلاط غلیظ نیترات کلسیم با سولفات پتاسیم و اختلاط غلیظ 10-52-10 با کلسیم‌بور دارای ریسک شیمیایی بالای رسوب‌گذاری هستند؛ در حالی که ترکیباتی نظیر کودهای کلسیمی با گوگرد مایع، هیومیک اسید با نیترات کلسیم و فسفیت کلسیم با کودهای آهن به‌شدت به نوع ترکیب دقیق، کلات، pH و فرمولاسیون برند وابسته‌اند. تفکیک مخازن مادر، توجه به کیفیت آب، پرهیز از تعمیم بی‌رویه (به‌ویژه یکسان فرض نکردن فسفیت و فسفات) و انجام آزمون جار استاندارد پیش از مصرف در حجم بالا، ایمن‌ترین رویکرد علمی برای مزارع و باغات است.

تهیه و تدوین در واحد تحقیقاتی شرکت پیشگامان پایدار فلات نیک`
      }
    ],
    faqs: [
      {
        question: 'آیا می‌توان نیترات کلسیم و سولفات پتاسیم را در یک مخزن مادر مشترک حل کرد؟',
        answer:
          'خیر. در محلول غلیظ مشترک، یون کلسیم آزاد (Ca²⁺) با یون سولفات (SO₄²⁻) واکنش داده و رسوب سفید و کم‌محلول سولفات کلسیم (گچ: CaSO₄·2H₂O) تشکیل می‌دهد که موجب افت عناصر محلول و گرفتگی فیلترها و قطره‌چکان‌ها می‌شود. این دو کود باید در مخازن جداگانه (A و B) یا در نوبت‌های مجزا همراه با شست‌وشوی کامل خطوط مصرف شوند.'
      },
      {
        question: 'چرا درباره اختلاط «گوگرد مایع» با کودهای کلسیمی یک حکم قطعی واحد وجود ندارد؟',
        answer:
          'زیرا در بازار کشاورزی نام «گوگرد مایع» برای چند گروه شیمیایی متفاوت استفاده می‌شود: ترکیبات سولفاته (ریسک بالای رسوب گچ)، تیوسولفات‌ها مانند CaTs و ATS (حساس به pH زیر ۶ و برخی آنیون‌ها) و سوسپانسیون‌های گوگرد عنصری (وابسته به دیسپرس‌کننده‌ها و پایدارکننده‌ها). بنابراین بررسی TDS و دستورالعمل دقیق سازنده پیش از هرگونه اختلاط ضروری است.'
      },
      {
        question: 'آیا واکنش‌های مربوط به کودهای فسفاته را می‌توان مستقیماً به فسفیت کلسیم تعمیم داد؟',
        answer:
          'خیر. آنیون فسفیت (PO₃³⁻) یک اتم اکسیژن کمتر از فسفات (PO₄³⁻) دارد و از نظر شیمیایی با آن یکسان نیست. رفتار فسفیت کلسیم در کنار کودهای آهن به نوع فرآورده فسفیت، شکل شیمیایی آهن (کلاته یا غیرکلاته)، نوع کلات (EDTA، DTPA یا EDDHA) و pH محلول وابسته است.'
      },
      {
        question: 'در ترکیب 10-52-10 و کلسیم‌بور، کدام عنصر عامل اصلی رسوب‌گذاری است؟',
        answer:
          'عامل اصلی ناسازگاری، واکنش فسفات موجود در کود 10-52-10 با یون کلسیم آزاد/محلول موجود در فرآورده کلسیم‌بور و تشکیل فسفات‌های کم‌محلول کلسیم است؛ عنصر بور عامل اصلی این رسوب نیست، مگر در شرایط وجود افزودنی‌های ناسازگار خاص در فرمولاسیون.'
      },
      {
        question: 'آیا عبور موفق از آزمون جار (Jar Test) به‌معنای ایمنی کامل برای محلول‌پاشی روی گیاه است؟',
        answer:
          'خیر. آزمون جار فقط سازگاری فیزیکی محلول (نبود رسوب، کدورت، ژل، دوفاز شدن یا گرمازایی) را نشان می‌دهد. ایمنی گیاه در برابر گیاه‌سوزی (Phytotoxicity) و حفظ کارایی تغذیه‌ای نیازمند رعایت دوز توصیه‌شده، شرایط دمایی مناسب و آزمایش در سطح محدود پیش از مصرف وسیع است.'
      },
      {
        question: 'بین تزریق دو کود ناسازگار از یک سیستم، دقیقاً چند دقیقه باید صبر کرد؟',
        answer:
          'یک زمان ثابت جهانی وجود ندارد. زمان صحیح به حجم آب درون خطوط آبیاری، طول لوله، دبی پمپ و سرعت حرکت آب بستگی دارد. معیار درست این است که پیش از تزریق کود دوم، حجم کامل خط آبیاری تخلیه و با آب خالص شست‌وشو شود تا محلول‌های غلیظ با یکدیگر تماس نیابند.'
      }
    ],
    references: [
      'University of Florida IFAS Extension (EDIS). Fertigation & Microirrigation Fertilizer Compatibility Guidelines. https://edis.ifas.ufl.edu/',
      'e-GRO (Electronic Grower Resources Online). Greenhouse Fertigation Tank A/B Separation and Jar Testing Protocols. https://www.e-gro.org/',
      'Food and Agriculture Organization of the United Nations (FAO). Fertigation: a tool for efficient fertilizer management — FAO Knowledge Repository. https://www.fao.org/',
      'Tessenderlo Kerley, Inc. CaTs® (Calcium Thiosulfate 6-0-0, 10% Ca) Technical Guide & Fertilizer Compatibility Precautions. https://www.tessenderlokerley.com/',
      'Michigan State University Extension (MSU). Selecting Chelated Iron Sources by Soil & Solution pH Stability (EDTA, DTPA, EDDHA). https://www.canr.msu.edu/',
      'Yara International. Tank Mixing, Compatibility & Jar Testing Best Practice Guidelines. https://www.yara.co.uk/',
      'PubMed Central (PMC / NCBI). Peer-reviewed studies on humic acid aggregation and calcium (Ca²⁺) cation bridging mechanisms. https://pmc.ncbi.nlm.nih.gov/'
    ],
    structuredReferences: [
      {
        title: 'UF/IFAS Extension (EDIS) — Fertigation Compatibility',
        citation: 'University of Florida IFAS Extension. Microirrigation and fertigation management guidelines, including calcium nitrate and sulfate/phosphate separation.',
        url: 'https://edis.ifas.ufl.edu/',
        sourceType: 'government'
      },
      {
        title: 'FAO Knowledge Repository — Fertigation Manuals',
        citation: 'Food and Agriculture Organization of the United Nations (FAO). Technical manuals on pressurized irrigation and fertilizer management.',
        url: 'https://www.fao.org/',
        sourceType: 'government'
      },
      {
        title: 'e-GRO Extension — Tank A/B & Jar Test Protocol',
        citation: 'Electronic Grower Resources Online (e-GRO). Standardized jar testing observation windows and stock tank segregation for fertigation.',
        url: 'https://www.e-gro.org/',
        sourceType: 'peer-reviewed'
      },
      {
        title: 'Tessenderlo Kerley — CaTs® Compatibility Guide',
        citation: 'Calcium Thiosulfate (CaTs®) technical precautions regarding sulfates, phosphates, ATS, and minimum safe pH (≥ 6.0).',
        url: 'https://www.tessenderlokerley.com/',
        sourceType: 'market'
      },
      {
        title: 'MSU Extension — Iron Chelate pH Stability',
        citation: 'Michigan State University Extension. Effective pH ranges and calcium displacement behavior of Fe-EDTA, Fe-DTPA, and Fe-EDDHA chelates.',
        url: 'https://www.canr.msu.edu/',
        sourceType: 'government'
      },
      {
        title: 'PubMed Central (PMC) — Humic–Ca²⁺ Cation Bridging',
        citation: 'Peer-reviewed aquatic and soil chemistry literature characterizing electrostatic bridging and aggregation between Ca²⁺ and negatively charged humic acid functional groups.',
        url: 'https://pmc.ncbi.nlm.nih.gov/',
        sourceType: 'peer-reviewed'
      },
      {
        title: 'Yara International — Fertilizer Mixing Guidelines',
        citation: 'Practical field guidelines on solubility limits, sequential mixing order, and pre-application compatibility verification.',
        url: 'https://www.yara.co.uk/',
        sourceType: 'market'
      }
    ],
    downloads: [
      {
        label: 'گزارش علمی کامل و مصور (PDF)',
        description: '۱۰ صفحه A4 شامل ۶ تصویر اختصاصی آزمایشگاهی، جداول مقایسه‌ای، پروتکل آزمون جار و منابع راستی‌آزمایی‌شده',
        url: '/downloads/fertilizer-incompatibility-scientific-report.pdf',
        format: 'pdf',
        sizeNote: '4.3 MB'
      }
    ],
    relatedProducts: [],
    relatedArticles: [
      'desalination-calcium-salinity-soil',
      'humic-fulvic-acid-root-rhizosphere',
      'chelating-agents-iron-chlorosis',
      'spray-water-ph-conditioning'
    ]
  },
  en: {
    title: 'Scientific Review of Agricultural Fertilizer Incompatibility and Mixing',
    seoTitle: 'Scientific Review of Agricultural Fertilizer Incompatibility & Jar Test Guide',
    category: 'Plant Nutrition & Fertigation Chemistry',
    readTime: '15 min',
    date: 'December 2026',
    lastModified: '2026-12-26',
    publishedIso: '2026-12-26T08:00:00+03:30',
    modifiedIso: '2026-12-26T08:00:00+03:30',
    author: 'Research Unit, Pishgaman Paydar Falat Nik',
    authorType: 'Organization',
    isEditorialIndependent: true,
    showTableOfContents: true,
    editorialNotice:
      'Prepared by the Research Unit of Pishgaman Paydar Falat Nik as an objective scientific and technical reference on fertigation solution chemistry, distinguishing confirmed ionic incompatibilities from formulation-dependent behaviors.',
    summary:
      'Technical analysis of five common fertilizer combinations (calcium nitrate + potassium sulfate, calcium + liquid sulfur, humic acid + calcium nitrate, calcium phosphite + iron, and 10-52-10 + calcium-boron), Tank A/B/C separation, and the 5-step jar test protocol.',
    abstract:
      'Improper mixing of soluble fertilizers in concentrated stock tanks or injection lines can trigger precipitation, gel formation, nutrient lock-up, and emitter clogging. This review examines five widely used combinations by ion chemistry, formulation type, solution pH, and water quality.',
    metaDescription:
      'Scientific review of agricultural fertilizer incompatibility covering calcium nitrate + potassium sulfate, liquid sulfur, humic acid, calcium phosphite + iron, 10-52-10 + calcium-boron, and the jar test.',
    targetKeyword: 'fertilizer incompatibility mixing guide',
    contentSections: [
      {
        id: 'section-combo-1',
        heading: '1. Calcium Nitrate + Potassium Sulfate',
        text: 'Confirmed chemical incompatibility in concentrated stock solutions. Free Ca²⁺ reacts with SO₄²⁻ to precipitate sparingly soluble calcium sulfate (gypsum, CaSO₄·2H₂O), reducing soluble nutrients and risking clogged filters and emitters. Keep in separate stock tanks (A and B) and flush lines between injections.',
        image: {
          src: '/images/fertilizer-compat/calcium-nitrate-potassium-sulfate.jpg',
          alt: 'Laboratory comparison showing white calcium sulfate precipitate from concentrated calcium nitrate and potassium sulfate',
          caption: 'White calcium sulfate (gypsum) precipitation formed when concentrated calcium nitrate and potassium sulfate are combined.',
          figureNumber: 'Fig. 1'
        }
      },
      {
        id: 'section-combo-2',
        heading: '2. Calcium Fertilizers + Liquid Sulfur',
        text: 'Formulation-dependent. "Liquid sulfur" covers sulfate-based liquids (high gypsum risk), thiosulfates such as CaTs/ATS (sensitive below pH 6.0 and incompatible with sulfates/phosphates), and elemental sulfur suspensions (dependent on dispersants and stabilizers). Always verify product TDS before mixing.',
        image: {
          src: '/images/fertilizer-compat/calcium-liquid-sulfur.jpg',
          alt: 'Glass beakers testing turbidity of calcium fertilizer mixed with different liquid sulfur formulations',
          caption: 'Physical stability depends strongly on whether the liquid sulfur is sulfate, thiosulfate, or elemental suspension.',
          figureNumber: 'Fig. 2'
        }
      },
      {
        id: 'section-combo-3',
        heading: '3. Humic Acid + Calcium Nitrate',
        text: 'Potential incompatibility depending on concentration and formulation. Divalent Ca²⁺ ions bridge negatively charged carboxylate and phenolic groups on humic acid molecules, leading to flocculation, gel formation, or dark sedimentation. Avoid combining in concentrated stock tanks.',
        image: {
          src: '/images/fertilizer-compat/humic-acid-calcium-nitrate.jpg',
          alt: 'Dark flocculation and gel formation between humic acid and calcium nitrate in a lab beaker',
          caption: 'Cation bridging by Ca²⁺ can destabilize concentrated humic acid solutions.',
          figureNumber: 'Fig. 3'
        }
      },
      {
        id: 'section-combo-4',
        heading: '4. Calcium Phosphite + Iron Fertilizers',
        text: 'Depends on the phosphite formulation, iron source (chelated vs. non-chelated), chelate type (Fe-EDTA up to pH ~6.0–6.5, Fe-DTPA ~7.0–7.5, Fe-EDDHA ~9.0–10.5 depending on ortho-ortho fraction), and solution pH. Note: phosphite (PO₃³⁻) is chemically distinct from phosphate (PO₄³⁻), so phosphate precipitation rules must not be blindly generalized.',
        image: {
          src: '/images/fertilizer-compat/calcium-phosphite-iron.jpg',
          alt: 'Stability testing of calcium phosphite combined with different iron chelates across pH ranges',
          caption: 'Iron stability varies according to chelate strength, solution pH, and phosphite product composition.',
          figureNumber: 'Fig. 4'
        }
      },
      {
        id: 'section-combo-5',
        heading: '5. 10-52-10 (MAP) + Calcium-Boron',
        text: 'High potential incompatibility in concentrated solutions. Phosphate (PO₄³⁻) reacts with free/soluble calcium to form low-solubility calcium phosphate precipitates. The primary driver is calcium—not boron. Never mix together in concentrated stock tanks.',
        image: {
          src: '/images/fertilizer-compat/map-10-52-10-calcium-boron.jpg',
          alt: 'Dense calcium phosphate precipitate formed by mixing concentrated 10-52-10 and calcium-boron solutions',
          caption: 'Free calcium reacts with phosphate in 10-52-10 to form dense precipitates in concentrated stock mixes.',
          figureNumber: 'Fig. 5'
        }
      }
    ],
    references: [
      'UF/IFAS Extension (EDIS). Fertigation & Microirrigation Guidelines. https://edis.ifas.ufl.edu/',
      'e-GRO Extension. Stock Tank Separation & Jar Testing Protocols. https://www.e-gro.org/',
      'FAO Knowledge Repository. Fertigation Manuals. https://www.fao.org/',
      'Tessenderlo Kerley, Inc. CaTs® Compatibility Guide. https://www.tessenderlokerley.com/',
      'MSU Extension. Iron Chelate pH Stability. https://www.canr.msu.edu/',
      'PubMed Central (PMC). Humic Acid–Ca²⁺ Cation Bridging Literature. https://pmc.ncbi.nlm.nih.gov/'
    ],
    downloads: [
      {
        label: 'Full Scientific Report (PDF — Persian)',
        description: '10 A4 pages with 6 lab visuals, comparison tables, jar test protocol, and verified references',
        url: '/downloads/fertilizer-incompatibility-scientific-report.pdf',
        format: 'pdf',
        sizeNote: '4.3 MB'
      }
    ],
    relatedProducts: [],
    relatedArticles: [
      'desalination-calcium-salinity-soil',
      'humic-fulvic-acid-root-rhizosphere',
      'chelating-agents-iron-chlorosis'
    ]
  },
  ar: {
    title: 'دراسة علمية حول عدم توافق وخلط الأسمدة الزراعية',
    seoTitle: 'دراسة علمية حول عدم توافق الأسمدة الزراعية واختبار البرطمان (Jar Test)',
    category: 'تغذية النبات وكيمياء التسميد',
    readTime: '١٥ دقيقة',
    date: 'ديسمبر ٢٠٢٦',
    lastModified: '2026-12-26',
    publishedIso: '2026-12-26T08:00:00+03:30',
    modifiedIso: '2026-12-26T08:00:00+03:30',
    author: 'وحدة البحوث في شركة بيشكامان بايیدار فلات نيك',
    authorType: 'Organization',
    isEditorialIndependent: true,
    showTableOfContents: true,
    editorialNotice:
      'أُعدّ هذا المقال العلمي والفني من قِبل وحدة البحوث في شركة بيشكامان بايیدار فلات نيك كمرجع علمي موضوعي حول كيمياء محاليل التسميد، مع التمييز الدقيق بين التفاعلات الكيميائية المؤكدة والحالات المعتمدة على التركيبة.',
    summary:
      'تحليل علمي لخمسة تركيبات سمادية شائعة (نترات الكالسيوم + سلفات البوتاسيوم، الكالسيوم + الكبريت السائل، الهيوميك أسيد + نترات الكالسيوم، فوسفيت الكالسيوم + الحديد، و10-52-10 + الكالسيوم-بورون) مع خطوات اختبار البرطمان وفصل الخزانات A وB وC.',
    abstract:
      'قد يؤدي الخلط غير السليم للأسمدة الذائبة في خزانات التحضير المركزة إلى ترسبات غير ذائبة وعكارة وتخثر وانسداد النقاطات. تستعرض هذه الدراسة خمسة خلطات رئيسية مع التفرقة العلمية بين عدم التوافق الكيميائي المؤكد والحالات المعتمدة على التركيبة ودرجة الحموضة وجودة المياه.',
    metaDescription:
      'مراجعة علمية لعدم توافق وخلط الأسمدة الزراعية تشمل نترات الكالسيوم وسلفات البوتاسيوم والكبريت السائل والهيوميك أسيد وفوسفيت الكالسيوم والحديد و10-52-10 والكالسيوم بورون.',
    targetKeyword: 'عدم توافق الأسمدة الزراعية',
    contentSections: [
      {
        id: 'section-combo-1',
        heading: '١. نترات الكالسيوم + سلفات البوتاسيوم',
        text: 'عدم توافق كيميائي مهم خاصة في المحاليل المركزة؛ حيث يتفاعل أيون الكالسيوم الحر (Ca²⁺) مع أيون الكبريتات (SO₄²⁻) مكوناً راسب كبريتات الكالسيوم (الجبس)، مما يؤدي إلى انسداد الفلاتر والنقاطات. يُنصح بفصلهما في خزانين مستقلين وغسل الخطوط بين الحقن.',
        image: {
          src: '/images/fertilizer-compat/calcium-nitrate-potassium-sulfate.jpg',
          alt: 'راسب كبريتات الكالسيوم الأبيض الناتج عن خلط نترات الكالسيوم مع سلفات البوتاسيوم',
          caption: 'تكوّن راسب كبريتات الكالسيوم (الجبس) عند خلط المحاليل المركزة لنترات الكالسيوم وسلفات البوتاسيوم.',
          figureNumber: 'شكل ١'
        }
      },
      {
        id: 'section-combo-2',
        heading: '٢. الأسمدة الكلسية + الكبريت السائل',
        text: 'يعتمد التوافق على نوع مركب الكبريت وتركيبته التجارية؛ لأن مصطلح «الكبريت السائل» يشمل المركبات الكبريتية (خطر عالٍ لتكوين الجبس)، والثيوسلفات (حساسة لانخفاض pH)، ومعلقات الكبريت العنصري (تعتمد على المثبتات). يجب مراجعة النشرة الفنية لكل منتج.',
        image: {
          src: '/images/fertilizer-compat/calcium-liquid-sulfur.jpg',
          alt: 'اختبار ثبات خلط الأسمدة الكلسية مع أنواع مختلفة من الكبريت السائل',
          caption: 'تختلف درجة الثبات الفيزيائي تبعاً لنوع الكبريت السائل وتركيبته.',
          figureNumber: 'شكل ٢'
        }
      },
      {
        id: 'section-combo-3',
        heading: '٣. الهيوميك أسيد + نترات الكالسيوم',
        text: 'عدم توافق محتمل يعتمد على التركيز والتركيبة؛ إذ يعمل الكالسيوم الثنائي التكافؤ على تكوين جسور كاتيونية مع المجموعات السالبة في الأحماض الهيومية مما يسبب التكتل أو الهلام أو الترسب. تجنب خلطهما في خزان مركّز مشترك.',
        image: {
          src: '/images/fertilizer-compat/humic-acid-calcium-nitrate.jpg',
          alt: 'تكون كتل وهلام داكن عند خلط الهيوميك أسيد مع نترات الكالسيوم',
          caption: 'تفاعل الكالسيوم مع المجموعات السالبة في الهيوميك أسيد قد يؤدي إلى التكتل والترسب.',
          figureNumber: 'شكل ٣'
        }
      },
      {
        id: 'section-combo-4',
        heading: '٤. فوسفيت الكالسيوم + أسمدة الحديد',
        text: 'يعتمد على نوع الفوسفيت وشكل الحديد (مخلبي أو غير مخلبي) ونوع المخلب (EDTA أو DTPA أو EDDHA) ودرجة الحموضة pH. ملاحظة علمية مهمة: الفوسفيت (PO₃³⁻) يختلف كيميائياً عن الفوسفات (PO₄³⁻) ولا يجوز تعميم تفاعلات الفوسفات عليه دون تحقق.',
        image: {
          src: '/images/fertilizer-compat/calcium-phosphite-iron.jpg',
          alt: 'اختبار ثبات فوسفيت الكالسيوم مع أنواع الحديد المخلبي عند درجات pH مختلفة',
          caption: 'يتوقف ثبات الحديد على نوع المخلب ودرجة الحموضة وتركيبة منتج الفوسفيت.',
          figureNumber: 'شكل ٤'
        }
      },
      {
        id: 'section-combo-5',
        heading: '٥. سماد 10-52-10 + الكالسيوم-بورون',
        text: 'عدم توافق محتمل مهم خاصة في المحاليل المركزة؛ حيث يتفاعل الفوسفات مع الكالسيوم الحر (وليس البورون) مكوناً فوسفات الكالسيوم قليلة الذوبان. لا يجب خلطهما في خزان التحضير المركز.',
        image: {
          src: '/images/fertilizer-compat/map-10-52-10-calcium-boron.jpg',
          alt: 'تكوّن راسب كثيف عند خلط المحاليل المركزة من 10-52-10 والكالسيوم بورون',
          caption: 'تفاعل الفوسفات في سماد 10-52-10 مع الكالسيوم الحر يؤدي إلى تكوّن رواسب فوسفات الكالسيوم.',
          figureNumber: 'شكل ٥'
        }
      }
    ],
    references: [
      'UF/IFAS Extension (EDIS). https://edis.ifas.ufl.edu/',
      'e-GRO Extension. https://www.e-gro.org/',
      'FAO Knowledge Repository. https://www.fao.org/',
      'Tessenderlo Kerley CaTs® Guide. https://www.tessenderlokerley.com/',
      'MSU Extension. https://www.canr.msu.edu/',
      'PubMed Central (PMC). https://pmc.ncbi.nlm.nih.gov/'
    ],
    downloads: [
      {
        label: 'التقرير العلمي الكامل (PDF — فارسي)',
        description: '١٠ صفحات A4 مع ٦ صور مخبرية وجداول مقارنة وبروتوكول اختبار البرطمان',
        url: '/downloads/fertilizer-incompatibility-scientific-report.pdf',
        format: 'pdf',
        sizeNote: '4.3 MB'
      }
    ],
    relatedProducts: [],
    relatedArticles: [
      'desalination-calcium-salinity-soil',
      'humic-fulvic-acid-root-rhizosphere',
      'chelating-agents-iron-chlorosis'
    ]
  }
};
