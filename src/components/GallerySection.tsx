import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  GALLERY_CASES,
  GALLERY_CATEGORIES,
  GalleryCase,
  GalleryCategoryKey,
  Language,
  UI_COPY,
} from '../data/clinicData';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { ClinicalComparisonDiagram } from './ClinicalComparisonDiagram';

interface GallerySectionProps {
  lang: Language;
  onSelectTreatmentForBooking: (treatmentId: string) => void;
}

export function GallerySection({
  lang,
  onSelectTreatmentForBooking,
}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryKey>('all');
  const [lightboxCase, setLightboxCase] = useState<GalleryCase | null>(null);

  const visibleCases =
    activeCategory === 'all'
      ? GALLERY_CASES
      : GALLERY_CASES.filter((item) => item.categoryKey === activeCategory);

  useEffect(() => {
    if (!lightboxCase) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxCase(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxCase]);

  return (
    <section id="gallery" className="py-20 lg:py-24 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0F766E]">{UI_COPY.gallery.kicker[lang]}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A] mt-2 text-balance">
              {UI_COPY.gallery.heading[lang]}
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              {UI_COPY.gallery.intro[lang]}
            </p>
          </div>

          {/* Interactive category filter buttons */}
          <div
            role="tablist"
            aria-label={UI_COPY.gallery.heading[lang]}
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.key;
              return (
                <button
                  key={category.key}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                    isActive
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {category.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {visibleCases.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between bg-[#F8FAFC] border border-slate-200 rounded-2xl p-5 sm:p-6"
            >
              <div>
                {item.kind === 'photo' && item.beforeImage && item.afterImage ? (
                  <BeforeAfterSlider
                    lang={lang}
                    beforeSrc={item.beforeImage}
                    afterSrc={item.afterImage}
                    beforeAlt={item.beforeAlt ? item.beforeAlt[lang] : item.title[lang]}
                    afterAlt={item.afterAlt ? item.afterAlt[lang] : item.title[lang]}
                    title={item.title[lang]}
                    onInspect={() => setLightboxCase(item)}
                  />
                ) : (
                  <ClinicalComparisonDiagram
                    lang={lang}
                    variant={item.svgVariant || 'whitening'}
                    title={item.title[lang]}
                  />
                )}

                <div className="mt-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-[#0F766E]">{item.category[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.visits[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.timeline[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.clinician[lang]}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#0F172A] mt-2">
                    {item.title[lang]}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {item.summary[lang]}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-slate-500 max-w-sm">
                  <span className="font-medium text-slate-700">
                    {UI_COPY.gallery.outcomeLabel[lang]}
                  </span>{' '}
                  {item.afterNotes[lang]}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTreatmentForBooking(item.treatmentId)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F766E] hover:text-[#115E59] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded-sm py-1"
                >
                  <span>{UI_COPY.gallery.bookConsultation[lang]}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxCase && lightboxCase.beforeImage && lightboxCase.afterImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-[#0F172A]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxCase(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full p-5 sm:p-8 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-[#0F766E]">
                    {lightboxCase.category[lang]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{lightboxCase.visits[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lightboxCase.clinician[lang]}</span>
                </div>
                <h3
                  id="lightbox-title"
                  className="font-display text-2xl font-semibold text-[#0F172A] mt-1"
                >
                  {lightboxCase.title[lang]}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxCase(null)}
                aria-label={UI_COPY.gallery.close[lang]}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <BeforeAfterSlider
              lang={lang}
              beforeSrc={lightboxCase.beforeImage}
              afterSrc={lightboxCase.afterImage}
              beforeAlt={lightboxCase.beforeAlt ? lightboxCase.beforeAlt[lang] : ''}
              afterAlt={lightboxCase.afterAlt ? lightboxCase.afterAlt[lang] : ''}
              title={lightboxCase.title[lang]}
              tall
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 pt-5 border-t border-slate-200">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {UI_COPY.gallery.initialPresentation[lang]}
                </p>
                <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                  {lightboxCase.beforeNotes[lang]}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#0F766E]">
                  {UI_COPY.gallery.postResult[lang]}
                </p>
                <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                  {lightboxCase.afterNotes[lang]}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setLightboxCase(null)}
                className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              >
                {UI_COPY.gallery.close[lang]}
              </button>
              <button
                type="button"
                onClick={() => {
                  const treatmentId = lightboxCase.treatmentId;
                  setLightboxCase(null);
                  onSelectTreatmentForBooking(treatmentId);
                }}
                className="px-5 py-2.5 text-sm font-medium text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors cursor-pointer"
              >
                {UI_COPY.gallery.bookSimilar[lang]}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
