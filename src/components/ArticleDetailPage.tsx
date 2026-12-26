import React, { useEffect, useState } from 'react';
import { Article, ArticleContentSection, ArticleFaqItem, ArticleDosageRow, Product } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { companyInfo } from '../data/company';
import { 
  BookOpen, Clock, Calendar, ArrowRight, ArrowLeft, 
  Sparkles, TrendingUp, CheckCircle2, Copy, Check, 
  Phone, MessageCircle, MapPin, Share2, ChevronRight,
  ExternalLink, Layers, Award, ShieldCheck, List, AlertCircle,
  Download, FileText, Presentation
} from 'lucide-react';
import {
  FarmBillStructureInfographic,
  PyrolysisFlowchart,
  BiocharMetaAnalysisChart,
  BiocharValueChainDiagram
} from './BiocharArticleVisuals';

interface Props {
  article: Article;
  allArticles: Article[];
  products: Product[];
  onBackToArticles: () => void;
  onNavigateToArticle: (slug: string) => void;
  onNavigateToProduct?: (slug: string) => void;
  onSelectProductByName?: (name: string) => void;
  onOpenConsult?: () => void;
}

export const ArticleDetailPage: React.FC<Props> = ({
  article,
  allArticles,
  products,
  onBackToArticles,
  onNavigateToArticle,
  onNavigateToProduct,
  onSelectProductByName,
  onOpenConsult
}) => {
  const { language, setLanguage, t, isRtl } = useLanguage();
  const [copiedRefs, setCopiedRefs] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  const content = (language === 'ur' ? article.ur || article.fa : article[language]) || article.fa;
  const isGhPages = typeof window !== 'undefined' && window.location.pathname.startsWith('/pishgaman');
  const basePath = isGhPages ? '/pishgaman' : '';
  const isEditorial = Boolean(content.isEditorialIndependent);

  const resolveImgSrc = (src: string) => (src.startsWith('/') ? `${basePath}${src}` : src);
  const absoluteHeroImg = article.imageUrl.startsWith('/')
    ? `https://pishgamandez.github.io/pishgaman${article.imageUrl}`
    : article.imageUrl;

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (max <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const renderVisualComponent = (key?: string) => {
    switch (key) {
      case 'farm-bill-structure':
        return <FarmBillStructureInfographic isRtl={isRtl} />;
      case 'pyrolysis-flowchart':
        return <PyrolysisFlowchart isRtl={isRtl} />;
      case 'meta-analysis-chart':
        return <BiocharMetaAnalysisChart isRtl={isRtl} />;
      case 'value-chain-diagram':
        return <BiocharValueChainDiagram isRtl={isRtl} />;
      default:
        return null;
    }
  };

  const getProductHref = (slug: string) => {
    return language === 'en'
      ? `${basePath}/en/products/${slug}/`
      : language === 'ar'
      ? `${basePath}/ar/products/${slug}/`
      : language === 'ur'
      ? `${basePath}/ur/products/${slug}/`
      : `${basePath}/products/${slug}/`;
  };

  // Natural inline linking from article narrative to standalone product pages (skipped for independent editorial articles)
  const renderTextWithProductLinks = (text: string) => {
    if (!text) return text;
    if (isEditorial) return text;
    const productNamesRegex = /(چلنجر|هیومی فارم|جامپر|فول شارژر|ردفول|دوپینگ|سیلیگارد|استورمی|فیکشن|تاپ استار|تایگر K High|تایگر P High|سول مکس|سالت استاپ|آنجلا|پی‌اچ بست|PH Best)/g;
    const parts = text.split(productNamesRegex);
    return parts.map((part, i) => {
      const matched = products.find(p => 
        p.nameFa === part || 
        (part === 'سول مکس' && (p.slug === 'sol-max' || p.id === 'sulmax')) ||
        (part === 'ردفول' && (p.slug === 'redfol' || p.id === 'red-full')) ||
        (part === 'تایگر K High' && (p.slug === 'tiger-k-high' || p.id === 'tiger-k')) ||
        (part === 'تایگر P High' && (p.slug === 'tiger-p-high' || p.id === 'tiger-p')) ||
        (part === 'پی‌اچ بست' && (p.slug === 'ph-best' || p.id === 'ph-best')) ||
        (part === 'PH Best' && (p.slug === 'ph-best' || p.id === 'ph-best'))
      );

      if (matched) {
        return (
          <a
            key={i}
            href={getProductHref(matched.slug)}
            onClick={(e) => {
              e.preventDefault();
              if (onNavigateToProduct) {
                onNavigateToProduct(matched.slug);
              } else if (onSelectProductByName) {
                onSelectProductByName(matched.nameFa);
              }
            }}
            className="text-emerald-800 font-bold hover:underline decoration-emerald-600 underline-offset-4 cursor-pointer inline-flex items-center gap-0.5 mx-0.5"
            title={`مشاهده صفحه محصول ${matched.nameFa}`}
          >
            {part}
          </a>
        );
      }
      return part;
    });
  };

  // Canonical full URL
  const canonicalPath = language === 'en' 
    ? `https://pishgamandez.github.io/pishgaman/en/articles/${article.slug}/`
    : language === 'ar'
    ? `https://pishgamandez.github.io/pishgaman/ar/articles/${article.slug}/`
    : `https://pishgamandez.github.io/pishgaman/articles/${article.slug}/`;

  // Dynamically update document title, meta tags, and structured schemas
  useEffect(() => {
    // 1. Update document title
    const prevTitle = document.title;
    const resolvedTitle = content.seoTitle || content.title;
    document.title = isEditorial ? resolvedTitle : `${resolvedTitle} | پیشگامان پایدار فلات نیک`;

    // 2. Update meta description
    let metaDesc = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    const prevDesc = metaDesc?.getAttribute('content') || '';
    const descText = content.metaDescription || content.summary || content.abstract;
    if (metaDesc) {
      metaDesc.setAttribute('content', descText);
    }

    // 2b. Update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]') as HTMLMetaElement | null;
    const createdKeywords = !metaKeywords;
    const prevKeywords = metaKeywords?.getAttribute('content') || '';
    const allKeywords = [content.targetKeyword, ...(content.secondaryKeywords || [])].filter(Boolean).join(', ');
    if (allKeywords) {
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.name = 'keywords';
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.setAttribute('content', allKeywords);
    }

    // 3. Update canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    const prevCanonical = canonicalLink?.getAttribute('href') || '';
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalPath);
    }

    // 4. Update OpenGraph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', resolvedTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', descText);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalPath);
    const ogImg = document.querySelector('meta[property="og:image"]');
    if (ogImg) ogImg.setAttribute('content', absoluteHeroImg);

    // 5. Inject / Update Schema.org Article, FAQPage, BreadcrumbList
    const articleSchemaId = 'schema-article-jsonld';
    let scriptTag = document.getElementById(articleSchemaId) as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = articleSchemaId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    const publishedDate = content.publishedIso || '2024-10-01T08:00:00+03:30';
    const modifiedDate = content.modifiedIso || `${content.lastModified || '2026-10-11'}T10:00:00+03:30`;

    const schemas: any[] = [
      // Article or BlogPosting Schema
      {
        '@context': 'https://schema.org',
        '@type': isEditorial ? 'Article' : 'BlogPosting',
        'headline': resolvedTitle,
        'description': descText,
        'image': [absoluteHeroImg],
        'keywords': allKeywords || undefined,
        'datePublished': publishedDate,
        'dateModified': modifiedDate,
        'inLanguage': language === 'en' ? 'en-US' : language === 'ar' ? 'ar' : language === 'ur' ? 'ur' : 'fa-IR',
        'author': {
          '@type': content.authorType || 'Organization',
          'name': content.author || 'تحریریه علمی و پژوهشی',
          'url': 'https://pishgamandez.github.io/pishgaman/'
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'پیشگامان پایدار فلات نیک',
          'logo': {
            '@type': 'ImageObject',
            'url': 'https://pishgamandez.github.io/pishgaman/logo.png'
          }
        },
        'mainEntityOfPage': {
          '@type': 'WebPage',
          '@id': canonicalPath
        }
      },
      // BreadcrumbList Schema
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': language === 'en' ? 'Home' : language === 'ar' ? 'الرئيسية' : 'صفحه اصلی',
            'item': 'https://pishgamandez.github.io/pishgaman/'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': language === 'en' ? 'Agronomy Articles' : language === 'ar' ? 'المقالات التخصصية' : 'مقالات تخصصی کشاورزی',
            'item': 'https://pishgamandez.github.io/pishgaman/articles/'
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': content.title,
            'item': canonicalPath
          }
        ]
      }
    ];

    // Add FAQPage Schema if faqs exist
    if (content.faqs && content.faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': content.faqs.map((faq: any) => ({
          '@type': 'Question',
          'name': faq.question,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.answer
          }
        }))
      } as any);
    }

    scriptTag.textContent = JSON.stringify(schemas, null, 2);

    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      if (canonicalLink && prevCanonical) canonicalLink.setAttribute('href', prevCanonical);
      if (metaKeywords) {
        if (createdKeywords && metaKeywords.parentNode) {
          metaKeywords.parentNode.removeChild(metaKeywords);
        } else if (prevKeywords) {
          metaKeywords.setAttribute('content', prevKeywords);
        }
      }
      if (scriptTag && scriptTag.parentNode) {
        scriptTag.parentNode.removeChild(scriptTag);
      }
    };
  }, [article, content, language, canonicalPath, isEditorial, absoluteHeroImg]);

  // Copy references to clipboard
  const handleCopyReferences = () => {
    if (!content.references || content.references.length === 0) return;
    const text = content.references.map((r: string, i: number) => `[${i + 1}] ${r}`).join('\n\n');
    navigator.clipboard.writeText(text);
    setCopiedRefs(true);
    setTimeout(() => setCopiedRefs(false), 2500);
  };

  // Copy article link
  const handleCopyLink = () => {
    navigator.clipboard.writeText(canonicalPath);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // Resolve related articles
  const relatedArticlesList = allArticles
    .filter(a => a.id !== article.id)
    .filter(a => {
      if (content.relatedArticles && content.relatedArticles.includes(a.slug)) return true;
      const c = (language === 'ur' ? a.ur || a.fa : a[language]) || a.fa;
      return c.category === content.category || (article.region && a.region);
    })
    .slice(0, 3);

  const trendTag = article.googleTrendKeyword ? (article.googleTrendKeyword as any)[language] || article.googleTrendKeyword.fa : null;

  return (
    <article className={`min-h-screen bg-stone-50 text-stone-800 flex flex-col font-sans ${isRtl ? 'text-right' : 'text-left'}`}>
      
      {/* 1. Breadcrumbs & Top Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-sm border-b border-stone-200 sticky top-20 z-30">
        {/* Subtle reading progress bar */}
        <div className="h-0.5 w-full bg-stone-100">
          <div
            className="h-full bg-emerald-800 transition-transform duration-150 origin-right"
            style={{ transform: `scaleX(${readProgress / 100})`, transformOrigin: isRtl ? 'right' : 'left' }}
          />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
          
          {/* Breadcrumb Path */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-stone-500 overflow-x-auto no-scrollbar">
            <button
              onClick={onBackToArticles}
              className="hover:text-emerald-800 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              {language === 'en' ? 'Home' : language === 'ar' ? 'الرئيسية' : 'صفحه اصلی'}
            </button>
            <span>/</span>
            <button
              onClick={onBackToArticles}
              className="hover:text-emerald-800 transition-colors cursor-pointer shrink-0 font-medium text-emerald-800 whitespace-nowrap"
            >
              {t.scientificArticles}
            </button>
            <span>/</span>
            <span className="text-stone-800 font-bold truncate max-w-[160px] sm:max-w-md">
              {content.title}
            </span>
          </nav>

          {/* Action buttons: Share + Back */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium transition-colors cursor-pointer border border-stone-200 whitespace-nowrap shrink-0"
              title="اشتراک‌گذاری لینک صفحه"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5 text-stone-500" />}
              <span className="hidden sm:inline">{copiedLink ? 'کپی شد' : 'اشتراک‌گذاری'}</span>
            </button>

            <button
              onClick={onBackToArticles}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
              <span>{t.articlesBackToHome}</span>
            </button>
          </div>

        </div>
      </div>

      {/* 2. Main Article Header & Hero Visual */}
      <header className="relative bg-stone-950 text-white overflow-hidden py-12 sm:py-16 border-b border-stone-800">
        <div
          className="absolute inset-0 opacity-25 bg-cover bg-center"
          style={{ backgroundImage: `url(${resolveImgSrc(article.imageUrl)})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/75 to-stone-950/60" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          
          {/* Clean unboxed metadata kicker */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-300 font-medium">
            <span className="text-emerald-300 font-bold">{content.category}</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>{content.references?.length || 3} {t.articlesRefCount}</span>
            {article.region && (
              <>
                <span aria-hidden="true" className="text-stone-600">·</span>
                <span className="inline-flex items-center gap-1 text-amber-300">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{article.region.provinceFa} ({article.region.cropFa})</span>
                </span>
              </>
            )}
            {isEditorial && (
              <>
                <span aria-hidden="true" className="text-stone-600">·</span>
                <span className="inline-flex items-center gap-1 text-stone-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{language === 'en' ? 'Independent Verified Analysis' : language === 'ar' ? 'تحليل علمي مستقل' : 'تحلیل مستقل و راستی‌آزمایی‌شده'}</span>
                </span>
              </>
            )}
          </div>

          {/* H1: Exactly One Unique H1 per Page */}
          <h1 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-black text-white leading-tight tracking-tight" style={{ textWrap: 'balance' }}>
            {content.title}
          </h1>

          {/* Subheader and Publication Meta */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-stone-300 pt-4 border-t border-white/15 font-medium">
            <span>{t.articlesAuthor}: <strong className="text-white">{content.author}</strong></span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span className="inline-flex items-center gap-1.5 text-stone-300">
              <Calendar className="w-3.5 h-3.5 text-stone-400" />
              <span>{t.articlesDate}: {content.date}</span>
            </span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span className="inline-flex items-center gap-1.5 text-stone-300">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t.articlesReadTime}: {content.readTime}</span>
            </span>
            {content.lastModified && (
              <>
                <span aria-hidden="true" className="text-stone-600">·</span>
                <span className="text-emerald-300 font-mono text-[11px] tabular-nums">
                  {language === 'en' ? 'Updated:' : language === 'ar' ? 'تحديث:' : 'آخرین بررسی:'} {content.lastModified}
                </span>
              </>
            )}
          </div>

        </div>
      </header>

      {/* 3. Main Content Container */}
      <main className={`${isEditorial ? 'max-w-5xl' : 'max-w-4xl'} mx-auto px-4 sm:px-6 py-10 space-y-10 flex-1 w-full`}>
        
        {/* Featured Photographic Asset */}
        <figure className="space-y-2.5">
          <div className="relative rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 aspect-[16/9]">
            <img
              src={resolveImgSrc(article.imageUrl)}
              alt={article.imageAlt || content.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <figcaption className="text-xs text-stone-600 leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
            <span>
              {isEditorial ? 'تصویر ۱ · ' : ''}
              {content.summary}
            </span>
          </figcaption>
        </figure>

        {/* Independent Editorial Notice */}
        {content.editorialNotice && (
          <div className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-xs text-stone-700 leading-relaxed">
            <ShieldCheck className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
            <p>{content.editorialNotice}</p>
          </div>
        )}

        {/* Downloadable Scientific Presentation & PDF Report */}
        {content.downloads && content.downloads.length > 0 && (
          <section
            aria-label={language === 'en' ? 'Downloadable files' : language === 'ar' ? 'ملفات قابلة للتنزيل' : 'دانلود نسخه علمی ارائه و PDF'}
            className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-3"
          >
            <div className="flex items-center gap-2 text-sm font-extrabold text-stone-900">
              <Download className="w-4 h-4 text-emerald-800" />
              <span>
                {language === 'en'
                  ? 'Download Expanded Scientific Edition (Editable PPTX & PDF)'
                  : language === 'ar'
                  ? 'تحميل النسخة العلمية الموسعة (PPTX و PDF)'
                  : 'دانلود نسخه علمی تکمیلی (پاورپوینت قابل ویرایش و PDF)'}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {content.downloads.map((dl, idx) => {
                const isPptx = dl.format === 'pptx';
                const href = resolveImgSrc(dl.url);
                return (
                  <a
                    key={idx}
                    href={href}
                    download
                    className={`flex items-start gap-3 p-4 rounded-xl border transition-colors no-underline ${
                      isPptx
                        ? 'bg-emerald-50/70 border-emerald-200 hover:bg-emerald-50 hover:border-emerald-400'
                        : 'bg-stone-50 border-stone-200 hover:bg-stone-100 hover:border-stone-400'
                    }`}
                  >
                    <div
                      className={`p-2 rounded-lg shrink-0 ${
                        isPptx ? 'bg-emerald-900 text-white' : 'bg-stone-900 text-white'
                      }`}
                    >
                      {isPptx ? <Presentation className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-[13px] font-bold text-stone-900 leading-snug">
                          {dl.label}
                        </span>
                        {dl.sizeNote && (
                          <span className="text-[10px] font-mono text-stone-500 shrink-0 tabular-nums" dir="ltr">
                            {dl.sizeNote}
                          </span>
                        )}
                      </div>
                      {dl.description && (
                        <p className="text-[11px] text-stone-600 leading-relaxed">
                          {dl.description}
                        </p>
                      )}
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        )}

        {/* Abstract / Scientific Executive Summary */}
        <section className="bg-emerald-50/60 border border-emerald-200/90 p-6 sm:p-7 rounded-2xl space-y-2.5">
          <h2 className="text-xs sm:text-sm font-extrabold text-emerald-950 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-emerald-800" />
            <span>{language === 'en' ? 'Executive Summary & Key Findings' : language === 'ar' ? 'ملخص تنفيذي والأسس العلمية' : 'چکیده تحلیلی و مبانی علمی'}</span>
          </h2>
          <p className="text-sm text-stone-800 leading-8">
            {renderTextWithProductLinks(content.abstract)}
          </p>
        </section>

        {/* Table of Contents (TOC) */}
        {content.showTableOfContents && content.contentSections.length > 0 && (
          <nav
            aria-label="فهرست مطالب مقاله"
            className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-3"
          >
            <div className="flex items-center gap-2 text-sm font-extrabold text-stone-900 pb-2 border-b border-stone-100">
              <List className="w-4 h-4 text-emerald-800" />
              <span>{language === 'en' ? 'Table of Contents' : language === 'ar' ? 'فهرس المحتويات' : 'فهرست مطالب'}</span>
            </div>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-[13px]">
              {content.contentSections.map((sec: ArticleContentSection, idx: number) => {
                const secId = sec.id || `section-${idx + 1}`;
                return (
                  <li key={secId}>
                    <a
                      href={`#${secId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(secId);
                      }}
                      className="text-stone-700 hover:text-emerald-900 hover:underline underline-offset-4 transition-colors flex items-baseline gap-2 py-0.5"
                    >
                      <span className="font-mono text-emerald-800 font-bold tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className="leading-snug">{sec.heading}</span>
                    </a>
                  </li>
                );
              })}
              {(content.faqs && content.faqs.length > 0) && (
                <li>
                  <a
                    href="#section-faq"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('section-faq');
                    }}
                    className="text-stone-700 hover:text-emerald-900 hover:underline underline-offset-4 transition-colors flex items-baseline gap-2 py-0.5"
                  >
                    <span className="font-mono text-emerald-800 font-bold tabular-nums shrink-0">
                      {String(content.contentSections.length + 1).padStart(2, '0')}.
                    </span>
                    <span>{language === 'en' ? 'Frequently Asked Questions' : 'پرسش‌های متداول'}</span>
                  </a>
                </li>
              )}
              {(content.references && content.references.length > 0) && (
                <li>
                  <a
                    href="#section-references"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('section-references');
                    }}
                    className="text-stone-700 hover:text-emerald-900 hover:underline underline-offset-4 transition-colors flex items-baseline gap-2 py-0.5"
                  >
                    <span className="font-mono text-emerald-800 font-bold tabular-nums shrink-0">
                      {String(content.contentSections.length + (content.faqs?.length ? 2 : 1)).padStart(2, '0')}.
                    </span>
                    <span>{t.articlesReferences}</span>
                  </a>
                </li>
              )}
            </ol>
          </nav>
        )}

        {/* Detailed Semantic Article Sections (H2, H3, Figures, Infographics, Tables, Callouts) */}
        <div className="space-y-12 divide-y divide-stone-200/80">
          {content.contentSections.map((sec: ArticleContentSection, idx: number) => {
            const secId = sec.id || `section-${idx + 1}`;
            return (
              <section key={secId} id={secId} className={`${idx > 0 ? 'pt-10' : ''} space-y-5 scroll-mt-32`}>
                <h2 className="text-xl sm:text-2xl lg:text-[1.7rem] font-extrabold text-stone-900 tracking-tight leading-snug" style={{ textWrap: 'balance' }}>
                  <span className="text-emerald-800 font-mono text-base sm:text-lg ml-2 tabular-nums">
                    {idx + 1}.
                  </span>
                  {sec.heading}
                </h2>

                <div className="text-sm sm:text-[15px] text-stone-700 leading-8 whitespace-pre-line space-y-4">
                  {renderTextWithProductLinks(sec.text)}
                </div>

                {/* Inline H3 Subsections */}
                {sec.subsections && sec.subsections.length > 0 && (
                  <div className="space-y-6 pt-2">
                    {sec.subsections.map((sub, sIdx) => (
                      <div key={sub.id || `${secId}-sub-${sIdx}`} id={sub.id} className="space-y-2.5">
                        <h3 className="text-base sm:text-lg font-bold text-stone-900 leading-snug">
                          {idx + 1}.{sIdx + 1}. {sub.heading}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-stone-700 leading-8 whitespace-pre-line">
                          {renderTextWithProductLinks(sub.text)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Editorial Callout */}
                {sec.callout && (
                  <div
                    className={`rounded-2xl p-5 border text-xs sm:text-sm leading-7 flex items-start gap-3 ${
                      sec.callout.tone === 'caution'
                        ? 'bg-amber-50/70 border-amber-200 text-stone-800'
                        : 'bg-emerald-50/50 border-emerald-200 text-stone-800'
                    }`}
                  >
                    <AlertCircle
                      className={`w-5 h-5 shrink-0 mt-0.5 ${
                        sec.callout.tone === 'caution' ? 'text-amber-800' : 'text-emerald-800'
                      }`}
                    />
                    <div className="space-y-1">
                      <strong className="block font-extrabold text-stone-900">
                        {sec.callout.label}
                      </strong>
                      <p className="text-stone-700">{sec.callout.text}</p>
                    </div>
                  </div>
                )}

                {/* Inline Editorial Image Figure */}
                {sec.image && (
                  <figure className="my-6 space-y-2.5">
                    <div className="rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 aspect-[16/9]">
                      <img
                        src={resolveImgSrc(sec.image.src)}
                        alt={sec.image.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <figcaption className="text-xs text-stone-600 leading-relaxed px-1">
                      <strong className="text-stone-800">{sec.image.figureNumber} · </strong>
                      {sec.image.caption}
                    </figcaption>
                  </figure>
                )}

                {/* Custom Responsive Infographic / Chart */}
                {sec.visualComponent && renderVisualComponent(sec.visualComponent)}

                {/* Structured Responsive Data Table */}
                {sec.table && (
                  <figure className="my-6 space-y-3">
                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-base font-extrabold text-stone-900">
                        {sec.table.title}
                      </h3>
                      {sec.table.caption && (
                        <p className="text-xs text-stone-500">{sec.table.caption}</p>
                      )}
                    </div>
                    <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
                      <table className={`w-full text-xs sm:text-[13px] border-collapse ${isRtl ? 'text-right' : 'text-left'}`}>
                        <thead className="bg-stone-100 text-stone-900 font-bold border-b border-stone-200">
                          <tr>
                            {sec.table.headers.map((h, hIdx) => (
                              <th key={hIdx} className="p-3.5 whitespace-nowrap sm:whitespace-normal">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-200">
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-stone-50/80 transition-colors align-top">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`p-3.5 leading-relaxed tabular-nums ${
                                    cIdx === 0 ? 'font-bold text-stone-900' : 'text-stone-700'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {sec.table.source && (
                      <figcaption className="text-[11px] text-stone-500 px-1">
                        {sec.table.source}
                      </figcaption>
                    )}
                  </figure>
                )}
              </section>
            );
          })}
        </div>

        {/* Dosage and Application Schedule Table */}
        {content.dosageTable && content.dosageTable.length > 0 && (
          <section className="space-y-4 pt-6">
            <div className="flex items-center gap-2 border-b border-stone-200 pb-2">
              <Layers className="w-5 h-5 text-emerald-700" />
              <h2 className="text-base sm:text-xl font-black text-stone-900">
                جدول دوز و زمان‌بندی مصرف در منطقه
              </h2>
            </div>
            
            <div className="overflow-x-auto rounded-2xl border border-stone-200 shadow-2xs">
              <table className="w-full text-xs text-right border-collapse">
                <thead className="bg-stone-100 text-stone-700 font-bold border-b border-stone-200">
                  <tr>
                    <th className="p-3.5">مرحله رشد</th>
                    <th className="p-3.5">محصول / گیاه</th>
                    <th className="p-3.5">مقدار و دوز مصرف</th>
                    <th className="p-3.5">نحوه و زمان مصرف</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {content.dosageTable.map((row: ArticleDosageRow, rIdx: number) => (
                    <tr key={rIdx} className="hover:bg-stone-50/80 transition-colors">
                      <td className="p-3.5 font-bold text-stone-900">{row.stage}</td>
                      <td className="p-3.5 text-stone-600">{row.crop}</td>
                      <td className="p-3.5 font-bold text-emerald-800 bg-emerald-50/40">{row.rate}</td>
                      <td className="p-3.5 text-stone-600">{row.timing}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* FAQ Section with FAQ Schema Compliance */}
        {content.faqs && content.faqs.length > 0 && (
          <section id="section-faq" className="space-y-4 pt-8 border-t border-stone-200 scroll-mt-32">
            <div className="flex items-center gap-2 border-b border-stone-200 pb-2">
              <Award className="w-5 h-5 text-emerald-800" />
              <h2 className="text-base sm:text-xl font-black text-stone-900">
                {isEditorial ? 'پرسش‌های متداول علمی و سیاستی' : 'سوالات متداول کشاورزان و باغداران'}
              </h2>
            </div>

            <div className="space-y-3 pt-2">
              {content.faqs.map((faq: ArticleFaqItem, fIdx: number) => (
                <div key={fIdx} className="bg-white p-5 rounded-2xl border border-stone-200 space-y-2">
                  <h3 className="text-sm font-bold text-stone-900 flex items-start gap-2.5 leading-snug">
                    <span className="font-mono text-emerald-800 text-xs font-bold shrink-0 mt-0.5 tabular-nums">
                      {String(fIdx + 1).padStart(2, '0')}.
                    </span>
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-700 leading-7 pr-7">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Formulations Callout (hidden for independent non-commercial editorial articles) */}
        {!isEditorial && content.relatedProducts && content.relatedProducts.length > 0 && (
          <section className="p-6 sm:p-7 rounded-3xl bg-stone-100 border border-stone-200 space-y-4">
            <div>
              <h2 className="text-sm sm:text-base font-black text-stone-900">
                محصولات ۱۶گانه استراتژیک مرتبط با این مقاله:
              </h2>
              <p className="text-xs text-stone-500 mt-1">
                برای مشاهده کاتالوگ آنالیز، دوز و مشاوره تخصصی هر فرمولاسیون کلیک کنید:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {content.relatedProducts.map((pName: string, pIdx: number) => {
                const matchedProduct = products.find(p => 
                  p.nameFa.includes(pName) || pName.includes(p.nameFa) ||
                  (pName.includes('سول') && (p.slug === 'sol-max' || p.id === 'sulmax')) ||
                  (pName.includes('سالت') && p.slug === 'salt-stop') ||
                  (pName.includes('آهن') && (p.slug === 'redfol' || p.id === 'red-full')) ||
                  (pName.includes('چلنجر') && p.slug === 'challenger') ||
                  (pName.includes('تایگر K') && (p.slug === 'tiger-k-high' || p.id === 'tiger-k')) ||
                  (pName.includes('تایگر P') && (p.slug === 'tiger-p-high' || p.id === 'tiger-p')) ||
                  (pName.includes('سیلیگارد') && p.slug === 'siligard') ||
                  (pName.includes('شارژر') && p.slug === 'full-charger') ||
                  (pName.includes('جامپر') && p.slug === 'jumper') ||
                  (pName.includes('دوپینگ') && p.slug === 'doping') ||
                  (pName.includes('استورمی') && p.slug === 'stormy') ||
                  (pName.includes('فیکشن') && p.slug === 'fiction') ||
                  (pName.includes('تاپ استار') && p.slug === 'top-star') ||
                  (pName.includes('آنجلا') && p.slug === 'angela') ||
                  (pName.includes('هیومی') && p.slug === 'humifarm') ||
                  (pName.includes('PH') && p.slug === 'ph-best')
                );
                const pSlug = matchedProduct ? matchedProduct.slug : 'challenger';
                const pLabel = matchedProduct ? matchedProduct.nameFa : pName;
                return (
                  <a
                    key={pIdx}
                    href={getProductHref(pSlug)}
                    onClick={(e) => {
                      e.preventDefault();
                      if (matchedProduct && onNavigateToProduct) {
                        onNavigateToProduct(matchedProduct.slug);
                      } else if (onSelectProductByName) {
                        onSelectProductByName(pName);
                      }
                    }}
                    className="p-3.5 bg-white border border-stone-300 hover:border-emerald-600 hover:text-emerald-800 rounded-2xl text-xs font-bold transition-all shadow-2xs cursor-pointer flex items-center justify-between group text-right no-underline text-inherit"
                    title={`مشاهده صفحه محصول ${pLabel}`}
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="font-bold">{pLabel}</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-stone-400 group-hover:text-emerald-600 shrink-0" />
                  </a>
                );
              })}
            </div>
          </section>
        )}

        {/* High-Impact Consultation & Direct WhatsApp Call-to-Action (hidden for independent editorial articles) */}
        {!isEditorial && (
          <section className="bg-gradient-to-l from-emerald-900 to-stone-900 text-white p-7 sm:p-9 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-emerald-700/50">
            <div className="space-y-2 text-center md:text-right">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-400/30">
                مشاوره رایگان و مستقیم کشاورزی
              </span>
              <h3 className="text-lg sm:text-2xl font-black text-white">
                نیاز به نسخه تغذیه اختصاصی برای مزرعه یا باغ خود دارید؟
              </h3>
              <p className="text-xs text-stone-300 font-light max-w-xl">
                تیم علمی شرکت پیشگامان پایدار فلات نیک آماده بررسی برگه آزمایش آب و خاک و ارائه برنامه اصلاحی متناسب با اقلیم شما هستند.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              <a
                href={`https://wa.me/989128247415?text=${encodeURIComponent(`سلام، در مورد مقاله «${content.title}» و سفارش محصولات راهنمایی می‌خواستم.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-stone-950 font-black text-xs transition-colors shadow-lg cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>مشاوره در واتس‌اپ</span>
              </a>

              <a
                href={`tel:${companyInfo.phone}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-colors border border-white/20 cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>تماس مستقیم: {companyInfo.phoneFormatted}</span>
              </a>
            </div>
          </section>
        )}

        {/* Scientific References & Peer-Reviewed Citations */}
        {((content.structuredReferences && content.structuredReferences.length > 0) || (content.references && content.references.length > 0)) && (
          <section id="section-references" className="pt-8 border-t border-stone-200 space-y-4 bg-white p-6 sm:p-7 rounded-2xl border border-stone-200 scroll-mt-32">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-emerald-900 text-white rounded-lg">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm sm:text-base font-black text-stone-900">
                    {isEditorial ? 'منابع رسمی، اسناد قانونی و مقالات داوری‌شده' : t.articlesReferences}
                  </h2>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    {isEditorial ? 'تمامی لینک‌ها به منابع معتبر قانونی، دولتی، علمی یا داده بازار ارجاع دارند.' : t.articlesReferencesNotice}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  onClick={handleCopyReferences}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-50 border border-stone-200 hover:border-emerald-700 text-stone-700 hover:text-emerald-800 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap"
                  title={t.articlesCopyReferences}
                >
                  {copiedRefs ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span className="text-emerald-800">{t.articlesCopiedReferences}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-stone-500" />
                      <span>{t.articlesCopyReferences}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {content.structuredReferences && content.structuredReferences.length > 0 ? (
              <ul className="space-y-3 pt-1">
                {content.structuredReferences.map((ref, idx) => {
                  const typeLabel =
                    ref.sourceType === 'legislation'
                      ? 'سند قانونی کنگره'
                      : ref.sourceType === 'government'
                      ? 'نهاد رسمی دولتی'
                      : ref.sourceType === 'peer-reviewed'
                      ? 'مقاله علمی داوری‌شده'
                      : 'گزارش داده بازار';
                  return (
                    <li
                      key={idx}
                      className="p-4 rounded-xl border border-stone-200 bg-stone-50/50 text-xs text-stone-700 leading-relaxed flex items-start gap-3 hover:border-emerald-400 transition-colors"
                    >
                      <span className="font-mono text-emerald-900 font-bold text-xs shrink-0 tabular-nums mt-0.5">
                        [{idx + 1}]
                      </span>
                      <div className="flex-1 space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <a
                            href={ref.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-emerald-900 hover:underline underline-offset-4 inline-flex items-center gap-1"
                            dir="ltr"
                          >
                            <span>{ref.title}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                          <span aria-hidden="true" className="text-stone-400">·</span>
                          <span className="text-[11px] text-stone-500 font-medium">{typeLabel}</span>
                        </div>
                        <p className="text-[11px] sm:text-xs text-stone-600 leading-relaxed" dir="ltr">
                          {ref.citation}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <ul className="space-y-3 pt-2">
                {content.references.map((ref: string, idx: number) => {
                  const isFao = ref.includes('FAO');
                  const isJournal = ref.includes('Journal') || ref.includes('Sciences') || ref.includes('Plant') || ref.includes('Soil') || ref.includes('Botany') || ref.includes('Press');
                  return (
                    <li
                      key={idx}
                      className="bg-stone-50 p-4 rounded-xl border border-stone-200 text-xs text-stone-700 leading-relaxed font-mono flex items-start gap-3 hover:border-emerald-400 transition-colors"
                    >
                      <span className="font-bold text-emerald-900 text-xs shrink-0 tabular-nums mt-0.5">
                        [{idx + 1}]
                      </span>
                      <div className="flex-1 space-y-1.5">
                        <p className="text-stone-800 font-sans sm:font-mono text-[11px] sm:text-xs">
                          {ref}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-stone-500 font-sans">
                          {isFao && <span>FAO Technical Paper ·</span>}
                          {isJournal && <span>Peer-Reviewed Academic Citation ·</span>}
                          <span>
                            {language === 'fa' ? 'استناد علمی تاییدشده' : language === 'ar' ? 'مرجع علمي معتمد' : 'Verified Citation'}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        )}

        {/* Related Articles Cards */}
        {relatedArticlesList.length > 0 && (
          <section className="space-y-4 pt-8 border-t border-stone-200">
            <h2 className="text-base sm:text-xl font-black text-stone-900">
              مقالات تخصصی و مرتبط دیگر:
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedArticlesList.map(rel => {
                const relContent = (language === 'ur' ? rel.ur || rel.fa : rel[language]) || rel.fa;
                return (
                  <div
                    key={rel.id}
                    onClick={() => onNavigateToArticle(rel.slug)}
                    className="p-4 rounded-2xl bg-white border border-stone-200 hover:border-emerald-600 transition-all shadow-2xs hover:shadow-md cursor-pointer flex flex-col justify-between group"
                  >
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                        {relContent.category}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-stone-900 group-hover:text-emerald-800 transition-colors line-clamp-2">
                        {relContent.title}
                      </h4>
                    </div>
                    <div className="pt-3 text-[11px] font-bold text-emerald-800 flex items-center justify-between border-t border-stone-100 mt-3">
                      <span>مطالعه مقاله</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Last Modified Date & Copyright Footer */}
        <div className="pt-8 text-center text-xs text-stone-400 border-t border-stone-200 space-y-1">
          <p>
            کلیه حقوق این محتوای تخصصی متعلق به شرکت پیشگامان پایدار فلات نیک (برند پرواز نهاده) می‌باشد.
          </p>
          <p className="font-mono text-[11px]">
            آخرین بازنگری علمی و به‌روزرسانی محتوا: {content.lastModified || '2026-10-11'} | رفرنس‌های داوری‌شده
          </p>
        </div>

      </main>

    </article>
  );
};
