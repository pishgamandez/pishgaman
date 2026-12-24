import React from 'react';
import {
  Leaf,
  Trees,
  FlaskConical,
  Zap,
  ShieldCheck,
  TrendingUp,
  Droplets,
  Flame,
  ArrowLeft,
  ArrowDown,
  Factory,
  Sprout,
  Scale,
  ShoppingBag,
  BarChart3
} from 'lucide-react';

interface VisualProps {
  isRtl?: boolean;
}

const farmBillTitles = [
  { num: 'I', en: 'Commodities', fa: 'کالاها و شبکه ایمنی درآمد', highlight: false },
  {
    num: 'II',
    en: 'Conservation',
    fa: 'حفاظت منابع طبیعی (EQIP / CSP / CRP)',
    note: 'کد ۳۳۶ اصلاح کربن خاک (بیوچار و کمپوست)',
    highlight: true
  },
  { num: 'III', en: 'Trade', fa: 'تجارت خارجی و کمک‌های غذایی', highlight: false },
  { num: 'IV', en: 'Nutrition', fa: 'تغذیه داخلی (برنامه SNAP)', highlight: false },
  { num: 'V', en: 'Credit', fa: 'اعتبارات و وام‌های کشاورزی (FSA)', highlight: false },
  { num: 'VI', en: 'Rural Development', fa: 'توسعه روستایی و زیرساخت‌ها', highlight: false },
  {
    num: 'VII',
    en: 'Research & Extension',
    fa: 'پژوهش، آموزش و ترویج کشاورزی',
    note: 'شبکه ملی پژوهش بیوچار و برنامه‌های AFRI',
    highlight: true
  },
  {
    num: 'VIII',
    en: 'Forestry',
    fa: 'جنگل‌داری و مدیریت زیست‌توده چوبی',
    note: 'ماده ۸۴۲۴: پروژه نمایشی کاربرد بیوچار',
    highlight: true,
    primary: true
  },
  {
    num: 'IX',
    en: 'Energy',
    fa: 'انرژی‌های تجدیدپذیر و اقتصاد زیستی',
    note: 'برنامه REAP و صنایع زیست‌انرژی',
    highlight: true
  },
  { num: 'X', en: 'Horticulture & Reform', fa: 'باغبانی، محصولات ویژه و مقررات', highlight: false },
  { num: 'XI', en: 'Crop Insurance', fa: 'بیمه محصولات کشاورزی (FCIC)', highlight: false },
  { num: 'XII', en: 'Miscellaneous', fa: 'مقررات عمومی و دامپروری', highlight: false }
];

export const FarmBillStructureInfographic: React.FC<VisualProps> = ({ isRtl = true }) => {
  return (
    <figure className="my-8 bg-stone-50 border border-stone-200 rounded-2xl p-5 sm:p-7 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-stone-200">
        <div>
          <p className="text-[11px] text-stone-500 font-medium tracking-wide">
            اینفوگرافیک ۱ · ساختار ۱۲ بخشی قانون کشاورزی آمریکا ۲۰۲۶ (H.R. 11270)
          </p>
          <h3 className="text-base sm:text-lg font-extrabold text-stone-900 mt-1">
            عناوین اصلی قانون Farm, Food, and National Security Act of 2026
          </h3>
        </div>
        <span className="text-[11px] text-stone-600 tabular-nums shrink-0">
          دوره اعتبار: سال‌های مالی ۲۰۲۶ تا ۲۰۳۱
        </span>
      </div>

      {/* Key legislative status bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-5 text-xs">
        <div className="bg-white border border-stone-200 rounded-xl p-3">
          <span className="text-stone-500 block">تصویب مجلس نمایندگان</span>
          <strong className="text-stone-900 font-bold tabular-nums mt-0.5 block">۱۱ دسامبر ۲۰۲۶ · رأی ۳۷۶ به ۴۳</strong>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-3">
          <span className="text-stone-500 block">تصویب مجلس سنا</span>
          <strong className="text-stone-900 font-bold tabular-nums mt-0.5 block">۱۸ دسامبر ۲۰۲۶ · رأی ۸۸ به ۹</strong>
        </div>
        <div className="bg-emerald-950 text-white border border-emerald-900 rounded-xl p-3">
          <span className="text-emerald-200 block">امضای نهایی رئیس‌جمهور</span>
          <strong className="text-white font-bold tabular-nums mt-0.5 block">۲۳ دسامبر ۲۰۲۶ · تبدیل به قانون</strong>
        </div>
      </div>

      {/* 12 Titles Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {farmBillTitles.map((item) => (
          <div
            key={item.num}
            className={`rounded-xl p-3.5 border transition-colors ${
              item.primary
                ? 'bg-emerald-900 text-white border-emerald-800'
                : item.highlight
                ? 'bg-emerald-50/70 text-stone-900 border-emerald-200'
                : 'bg-white text-stone-800 border-stone-200'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`text-xs font-extrabold font-mono tabular-nums ${
                  item.primary ? 'text-emerald-200' : item.highlight ? 'text-emerald-800' : 'text-stone-500'
                }`}
              >
                Title {item.num}
              </span>
              <span
                className={`text-[11px] font-medium ${
                  item.primary ? 'text-emerald-100' : 'text-stone-500'
                }`}
                dir="ltr"
              >
                {item.en}
              </span>
            </div>
            <p className={`text-xs sm:text-[13px] font-bold mt-1.5 leading-snug ${item.primary ? 'text-white' : 'text-stone-900'}`}>
              {item.fa}
            </p>
            {item.note && (
              <p
                className={`text-[11px] mt-1.5 pt-1.5 border-t leading-relaxed ${
                  item.primary
                    ? 'border-emerald-700/80 text-emerald-100'
                    : 'border-emerald-200/80 text-emerald-900'
                }`}
              >
                {item.note}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Legend + Source */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mt-5 pt-4 border-t border-stone-200 text-[11px] text-stone-600">
        <div className={`flex flex-wrap items-center gap-4 ${isRtl ? 'text-right' : 'text-left'}`}>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded-sm bg-emerald-900 border border-emerald-800" />
            <span>بخش محوری بیوچار (ماده ۸۴۲۴)</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded-sm bg-emerald-50 border border-emerald-300" />
            <span>سایر بخش‌های مرتبط با خاک، پژوهش و انرژی</span>
          </span>
        </div>
        <span className="text-stone-500">
          منبع: White House · House/Senate Agriculture Committees · CBO / GovInfo (دسامبر ۲۰۲۶)
        </span>
      </div>
    </figure>
  );
};

export const PyrolysisFlowchart: React.FC<VisualProps> = () => {
  const stages = [
    {
      step: '۰۱',
      icon: Trees,
      title: 'تأمین زیست‌توده (Feedstock)',
      subtitle: 'بقایای کشاورزی و جنگلی',
      detail: 'کاه و کلش، پوسته‌های گیاهی، شاخه‌های هرس و چوب‌های حاصل از تنک‌کردن جنگل برای کاهش خطر آتش‌سوزی (حداقل ۵۰٪ در پروژه‌های ماده ۸۴۲۴).',
      metric: 'مواد اولیه تجدیدپذیر'
    },
    {
      step: '۰۲',
      icon: Droplets,
      title: 'آماده‌سازی و خشک‌سازی',
      subtitle: 'کنترل رطوبت و اندازه ذرات',
      detail: 'خردکردن مکانیکی و کاهش رطوبت زیست‌توده به زیر ۱۵ تا ۲۰ درصد جهت دستیابی به بازده حرارتی مناسب و جلوگیری از اتلاف انرژی.',
      metric: 'رطوبت مطلوب: < ۱۵–۲۰٪'
    },
    {
      step: '۰۳',
      icon: Flame,
      title: 'پیرولیز کند (Slow Pyrolysis)',
      subtitle: 'تجزیه حرارتی بدون اکسیژن',
      detail: 'حرارت‌دهی کنترل‌شده در دمای تقریبی ۴۰۰ تا ۷۰۰ درجه سانتی‌گراد در شرایط کم‌اکسیژن؛ تولید ساختار کربنی آروماتیک و پایدار.',
      metric: 'دما: ۴۰۰ تا ۷۰۰ °C'
    },
    {
      step: '۰۴',
      icon: Zap,
      title: 'محصولات هم‌زمان',
      subtitle: 'بیوچار + انرژی زیستی',
      detail: 'تولید بیوچار جامد متخلخل همراه با گاز سنتز (Syngas) و روغن زیستی (Bio-oil) که برای تأمین حرارت فرآیند یا گرمایش صنعتی بازیافت می‌شوند.',
      metric: 'بازده بیوچار: حدود ۲۵–۳۵٪ وزنی'
    },
    {
      step: '۰۵',
      icon: ShieldCheck,
      title: 'کاربرد خاک و ارزش کربن',
      subtitle: 'بهره‌وری زراعی + MRV',
      detail: 'آمیختن بیوچار با کود/کمپوست، کاربرد در خاک، افزایش ظرفیت نگهداری آب و ثبت گواهی حذف کربن بادوام پس از راستی‌آزمایی مستقل.',
      metric: 'ماندگاری: سده‌ها تا بیش از ۱۰۰۰ سال'
    }
  ];

  return (
    <figure className="my-8 bg-stone-50 border border-stone-200 rounded-2xl p-5 sm:p-7 overflow-hidden">
      <div className="pb-4 border-b border-stone-200">
        <p className="text-[11px] text-stone-500 font-medium tracking-wide">
          اینفوگرافیک ۲ · فلوچارت فنی و اقتصادی تبدیل زیست‌توده
        </p>
        <h3 className="text-base sm:text-lg font-extrabold text-stone-900 mt-1">
          مراحل تبدیل بقایای کشاورزی و جنگلی به بیوچار و جریان ارزش اقتصادی
        </h3>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-5 gap-3 items-stretch">
        {stages.map((st, idx) => {
          const Icon = st.icon;
          return (
            <div key={st.step} className="flex flex-col lg:flex-row items-stretch gap-2">
              <div className="flex-1 bg-white border border-stone-200 rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold font-mono text-emerald-800 tabular-nums">
                      مرحله {st.step}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-stone-100 text-emerald-900 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h4 className="text-xs sm:text-[13px] font-extrabold text-stone-900 leading-snug">
                    {st.title}
                  </h4>
                  <p className="text-[11px] text-emerald-800 font-medium mt-0.5">
                    {st.subtitle}
                  </p>
                  <p className="text-[11px] text-stone-600 leading-relaxed mt-2.5">
                    {st.detail}
                  </p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-stone-100 text-[11px] font-semibold text-stone-800 tabular-nums">
                  {st.metric}
                </div>
              </div>

              {idx < stages.length - 1 && (
                <>
                  <div className="hidden lg:flex items-center justify-center text-stone-400 shrink-0 -mx-1">
                    <ArrowLeft className="w-4 h-4" />
                  </div>
                  <div className="flex lg:hidden items-center justify-center text-stone-400 py-0.5">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Dual Value Output strip */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-emerald-950">
            <Sprout className="w-4 h-4 text-emerald-800" />
            <span>جریان ارزش کشاورزی (Agronomic Value)</span>
          </div>
          <p className="text-stone-700 mt-1 leading-relaxed text-[11px]">
            بهبود ساختار خاک، نگهداری رطوبت و کاهش آب‌شویی نیترات در خاک‌های فقیر، شنی یا اسیدی (وابسته به نوع خاک و دوز مصرف).
          </p>
        </div>
        <div className="bg-stone-900 text-stone-100 border border-stone-800 rounded-xl p-3.5 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-white">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span>جریان ارزش اقلیمی (Carbon &amp; Energy Value)</span>
          </div>
          <p className="text-stone-300 mt-1 leading-relaxed text-[11px]">
            جایگزینی سوخت‌های فسیلی با حرارت جانبی پیرولیز و ایجاد اعتبار حذف کربن بادوام (BCR) تحت پروتکل‌های راستی‌آزمایی مستقل (MRV).
          </p>
        </div>
      </div>

      <figcaption className="mt-4 pt-3 border-t border-stone-200 text-[11px] text-stone-500">
        منبع فنی: ادبیات مهندسی پیرولیز و چارچوب استاندارد NRCS Conservation Practice Standard Code 336 و IBI/EBC.
      </figcaption>
    </figure>
  );
};

interface MetaDatum {
  label: string;
  sublabel: string;
  value: number;
  unit: string;
  source: string;
  category: 'increase' | 'reduction';
}

const metaAnalysisData: MetaDatum[] = [
  {
    label: 'آب قابل دسترس گیاه (AWC)',
    sublabel: 'Available Water Content',
    value: 28.5,
    unit: '%',
    source: 'Edeh et al. (2020)',
    category: 'increase'
  },
  {
    label: 'ظرفیت زراعی خاک (FC)',
    sublabel: 'Field Capacity',
    value: 20.4,
    unit: '%',
    source: 'Edeh et al. (2020)',
    category: 'increase'
  },
  {
    label: 'نقطه پژمردگی دائم (PWP)',
    sublabel: 'Permanent Wilting Point',
    value: 16.7,
    unit: '%',
    source: 'Edeh et al. (2020)',
    category: 'increase'
  },
  {
    label: 'عملکرد محصول (مزارع با کود)',
    sublabel: 'Crop Yield (Field Meta-Analysis)',
    value: 14.5,
    unit: '%',
    source: 'Ye et al. (2020) — بازه ۱۰ تا ۱۵٪',
    category: 'increase'
  },
  {
    label: 'عملکرد محصول (میانگین پایه جهانی)',
    sublabel: 'Global Mean Crop Yield',
    value: 10.0,
    unit: '%',
    source: 'Jeffery et al. (2011)',
    category: 'increase'
  },
  {
    label: 'تخلخل کل خاک (TP)',
    sublabel: 'Total Soil Porosity',
    value: 9.1,
    unit: '%',
    source: 'Edeh et al. (2020)',
    category: 'increase'
  },
  {
    label: 'آب‌شویی نیترات (NO₃⁻)',
    sublabel: 'Nitrate Leaching Change',
    value: -13.0,
    unit: '%',
    source: 'Borchard et al. (2019)',
    category: 'reduction'
  },
  {
    label: 'انتشار اکسید نیتروژن (N₂O)',
    sublabel: 'Cumulative N₂O Emissions Change',
    value: -38.0,
    unit: '%',
    source: 'Borchard et al. (2019)',
    category: 'reduction'
  }
];

export const BiocharMetaAnalysisChart: React.FC<VisualProps> = () => {
  const maxAbs = 40;

  return (
    <figure className="my-8 bg-stone-50 border border-stone-200 rounded-2xl p-5 sm:p-7 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-stone-200">
        <div>
          <p className="text-[11px] text-stone-500 font-medium tracking-wide flex items-center gap-1.5">
            <BarChart3 className="w-3.5 h-3.5 text-emerald-800" />
            <span>نمودار ۱ · مقایسه فراتحلیل‌های علمی داوری‌شده (واحد: درصد تغییر میانگین)</span>
          </p>
          <h3 className="text-base sm:text-lg font-extrabold text-stone-900 mt-1">
            میانگین درصد تغییرات گزارش‌شده بیوچار بر آب، عملکرد محصول و چرخه نیتروژن
          </h3>
        </div>
        <div className="flex items-center gap-4 text-[11px] shrink-0">
          <span className="inline-flex items-center gap-1.5 text-emerald-900 font-medium">
            <span className="inline-block w-3 h-3 rounded-xs bg-emerald-800" />
            <span>افزایش شاخص (+)</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-amber-900 font-medium">
            <span className="inline-block w-3 h-3 rounded-xs bg-amber-700" />
            <span>کاهش اتلاف/انتشار (−)</span>
          </span>
        </div>
      </div>

      {/* Diverging horizontal bar chart (accessible HTML/CSS with exact tabular data) */}
      <div className="mt-6 space-y-4">
        <div className="hidden sm:grid grid-cols-12 gap-3 text-[11px] text-stone-500 px-1 border-b border-stone-200 pb-2">
          <div className="col-span-4 font-semibold text-stone-700">شاخص کشاورزی / زیست‌محیطی</div>
          <div className="col-span-6 flex justify-between font-mono tabular-nums" dir="ltr">
            <span>-40%</span>
            <span>-20%</span>
            <span>0%</span>
            <span>+20%</span>
            <span>+40%</span>
          </div>
          <div className="col-span-2 text-left font-semibold text-stone-700">مقدار و منبع</div>
        </div>

        {metaAnalysisData.map((d) => {
          const isPositive = d.value >= 0;
          const widthPct = (Math.abs(d.value) / maxAbs) * 50; // each half is 50% of track
          const formatted = `${isPositive ? '+' : '−'}${Math.abs(d.value).toFixed(1)}%`;

          return (
            <div key={d.label} className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-3 items-center py-1">
              <div className="sm:col-span-4">
                <div className="text-xs font-bold text-stone-900 leading-snug">{d.label}</div>
                <div className="text-[10px] text-stone-500 font-mono" dir="ltr">
                  {d.sublabel}
                </div>
              </div>

              <div className="sm:col-span-6">
                <div className="relative h-7 bg-stone-200/70 rounded-md overflow-hidden border border-stone-200" dir="ltr">
                  {/* Center zero line */}
                  <div className="absolute top-0 bottom-0 left-1/2 w-px bg-stone-500 z-10" />
                  {/* Grid reference lines at -20% and +20% */}
                  <div className="absolute top-0 bottom-0 left-1/4 w-px bg-stone-300/70" />
                  <div className="absolute top-0 bottom-0 left-3/4 w-px bg-stone-300/70" />

                  {isPositive ? (
                    <div
                      className="h-full bg-emerald-800 rounded-r-sm transition-all flex items-center justify-end pr-1.5"
                      style={{
                        position: 'absolute',
                        left: '50%',
                        width: `${widthPct}%`
                      }}
                      aria-label={`${d.label}: ${formatted}`}
                    />
                  ) : (
                    <div
                      className="h-full bg-amber-700 rounded-l-sm transition-all flex items-center justify-start pl-1.5"
                      style={{
                        position: 'absolute',
                        right: '50%',
                        width: `${widthPct}%`
                      }}
                      aria-label={`${d.label}: ${formatted}`}
                    />
                  )}
                </div>
              </div>

              <div className="sm:col-span-2 flex sm:flex-col items-center sm:items-end justify-between gap-0.5">
                <span
                  className={`text-xs font-extrabold font-mono tabular-nums ${
                    isPositive ? 'text-emerald-900' : 'text-amber-900'
                  }`}
                  dir="ltr"
                >
                  {formatted}
                </span>
                <span className="text-[10px] text-stone-500 text-left">{d.source}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Scientific Caveat Box */}
      <div className="mt-5 bg-white border border-stone-200 rounded-xl p-3.5 text-[11px] text-stone-700 leading-relaxed">
        <strong className="text-stone-900">توضیح روش‌شناختی و محدودیت‌ها: </strong>
        این اعداد میانگین‌های کل جهانی (Grand Mean) هستند و برای همه خاک‌ها تضمین‌شده نیستند. بیشترین بهبود در خاک‌های اسیدی، شنی و فقیر از نظر ماده آلی گزارش شده است؛ در خاک‌های سنگین، آهکی یا حاصلخیز ممکن است پاسخ عملکرد خنثی یا جزئی باشد. همچنین طبق Borchard et al. (2019)، کاهش انتشار N₂O وابسته به زمان بوده و پس از سال اول می‌تواند به سطح بی‌معنا برسد؛ ضمن آن‌که افزایش نقطه پژمردگی دائم (PWP) باید در کنار ظرفیت زراعی تفسیر شود.
      </div>

      <figcaption className="mt-3 pt-3 border-t border-stone-200 text-[11px] text-stone-500 leading-relaxed">
        منابع داده: Jeffery et al. (2011), Agric. Ecosyst. Environ. · Borchard et al. (2019), Sci. Total Environ. · Edeh et al. (2020), Sci. Total Environ. · Ye et al. (2020), GCB Bioenergy.
      </figcaption>
    </figure>
  );
};

export const BiocharValueChainDiagram: React.FC<VisualProps> = () => {
  const nodes = [
    {
      idx: '۱',
      icon: Leaf,
      role: 'تأمین‌کننده مواد اولیه',
      en: 'Feedstock Supplier',
      desc: 'کشاورزان، باغداران و بهره‌برداران جنگل‌های عمومی و خصوصی (بقایای زراعی و چوب تنک‌کاری).',
      econ: 'کاهش هزینه امحا و خطر آتش‌سوزی + درآمد فروش پسماند'
    },
    {
      idx: '۲',
      icon: Factory,
      role: 'تولیدکننده بیوچار',
      en: 'Pyrolysis Producer',
      desc: 'تأسیسات پیرولیز کنترل‌شده با استانداردهای کیفیت و ردیابی کامل زنجیره تأمین زیست‌توده.',
      econ: 'فروش بیوچار، انرژی حرارتی جانبی و تولید گواهی حذف کربن'
    },
    {
      idx: '۳',
      icon: Sprout,
      role: 'کشاورز و مدیر خاک',
      en: 'Farm & Soil Manager',
      desc: 'استفاده در مزارع و باغات همراه با کمپوست یا کود؛ امکان بهره‌مندی از برنامه‌های EQIP کد ۳۳۶ و CSP.',
      econ: 'تسهیم هزینه دولتی (تا سقف‌های ایالتی NRCS) + پایداری خاک'
    },
    {
      idx: '۴',
      icon: Scale,
      role: 'سامانه MRV و بازار کربن',
      en: 'MRV & CDR Market',
      desc: 'اندازه‌گیری، گزارش‌دهی و راستی‌آزمایی مستقل برای ثبت اعتبار حذف کربن بادوام (BCR).',
      econ: 'میانگین وزنی CDR.fyi حدود ۱۳۶ دلار/تن (بازه معمول ۱۱۰–۲۰۰ دلار)'
    },
    {
      idx: '۵',
      icon: ShoppingBag,
      role: 'بازار غذا و مصرف‌کننده',
      en: 'Market & Consumer',
      desc: 'زنجیره تأمین مواد غذایی کم‌کربن و مصرف‌کنندگان نهایی علاقه‌مند به تولید کشاورزی پایدار.',
      econ: 'کاهش ردپای کربنی زنجیره تأمین و انطباق با اهداف پایداری'
    }
  ];

  return (
    <figure className="my-8 bg-stone-50 border border-stone-200 rounded-2xl p-5 sm:p-7 overflow-hidden">
      <div className="pb-4 border-b border-stone-200">
        <p className="text-[11px] text-stone-500 font-medium tracking-wide">
          اینفوگرافیک ۳ · ساختار زنجیره ارزش اقتصادی بیوچار
        </p>
        <h3 className="text-base sm:text-lg font-extrabold text-stone-900 mt-1">
          جریان ارزش، درآمد و مشوق‌های سیاستی از پسماند مزرعه تا مصرف‌کننده نهایی
        </h3>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 items-stretch">
        {nodes.map((n, i) => {
          const Icon = n.icon;
          return (
            <div key={n.idx} className="flex flex-col lg:flex-row items-stretch gap-2">
              <div className="flex-1 bg-white border border-stone-200 rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-stone-100">
                    <span className="text-xs font-extrabold text-emerald-900 tabular-nums">
                      حلقه {n.idx}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-900 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h4 className="text-xs sm:text-[13px] font-extrabold text-stone-900 mt-3 leading-snug">
                    {n.role}
                  </h4>
                  <p className="text-[10px] font-mono text-stone-500 mt-0.5" dir="ltr">
                    {n.en}
                  </p>
                  <p className="text-[11px] text-stone-600 mt-2 leading-relaxed">
                    {n.desc}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-stone-100 bg-stone-50/70 -mx-4 -mb-4 px-4 py-3 rounded-b-xl">
                  <span className="text-[10px] font-semibold text-stone-500 block">منبع ارزش اقتصادی</span>
                  <span className="text-[11px] font-bold text-stone-900 leading-snug block mt-0.5">
                    {n.econ}
                  </span>
                </div>
              </div>

              {i < nodes.length - 1 && (
                <>
                  <div className="hidden lg:flex items-center justify-center text-stone-400 shrink-0 -mx-1">
                    <ArrowLeft className="w-4 h-4" />
                  </div>
                  <div className="flex lg:hidden items-center justify-center text-stone-400 py-0.5">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Reference economics strip */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="bg-white border border-stone-200 rounded-xl p-3">
          <span className="text-stone-500 text-[11px] block">سقف کلی قراردادهای EQIP (فصل قانون)</span>
          <strong className="text-stone-900 font-bold tabular-nums mt-0.5 block">تا ۴۵۰,۰۰۰ دلار (کد ۳۳۶ بر اساس نرخ ایالتی)</strong>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-3">
          <span className="text-stone-500 text-[11px] block">سقف کلی برنامه ۵ ساله CSP</span>
          <strong className="text-stone-900 font-bold tabular-nums mt-0.5 block">۴۰,۰۰۰ دلار/سال · ۲۰۰,۰۰۰ دلار/۵ سال</strong>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-3">
          <span className="text-stone-500 text-[11px] block">شاخص قیمت بازار داوطلبانه کربن بیوچار</span>
          <strong className="text-stone-900 font-bold tabular-nums mt-0.5 block">حدود ۱۲۰–۱۵۳ یورو (CORCCHAR) / ~۱۳۶ دلار (CDR.fyi)</strong>
        </div>
      </div>

      <figcaption className="mt-4 pt-3 border-t border-stone-200 text-[11px] text-stone-500 leading-relaxed">
        منابع: USDA NRCS (EQIP/CSP Payment Limitations &amp; Practice 336) · CDR.fyi · Puro.earth Nasdaq CORC Biochar Index (داده‌های بازار ۲۰۲۵–۲۰۲۶). اعداد بازار کربن نوسان‌پذیر و غیردولتی هستند.
      </figcaption>
    </figure>
  );
};
