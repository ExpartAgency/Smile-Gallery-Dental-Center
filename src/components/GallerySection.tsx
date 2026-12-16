import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { GALLERY_CASES, GalleryCase } from '../data/clinicData';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { ClinicalComparisonDiagram } from './ClinicalComparisonDiagram';

interface GallerySectionProps {
  onSelectTreatmentForBooking: (treatmentId: string) => void;
}

const CATEGORIES: Array<'All Cases' | GalleryCase['category']> = [
  'All Cases',
  'Porcelain Veneers',
  'Clear Aligners',
  'Whitening & Shade',
  'Implant Restoration',
];

export function GallerySection({ onSelectTreatmentForBooking }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All Cases' | GalleryCase['category']>(
    'All Cases',
  );
  const [lightboxCase, setLightboxCase] = useState<GalleryCase | null>(null);

  const visibleCases =
    activeCategory === 'All Cases'
      ? GALLERY_CASES
      : GALLERY_CASES.filter((item) => item.category === activeCategory);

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
            <p className="text-sm font-medium text-[#0F766E]">Clinical Results Archive</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A] mt-2 text-balance">
              Before-and-After Smile Galleries
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Drag the clinical comparison handle across each case to inspect real enamel texture,
              gum symmetry, and bite alignment achieved at our Salmiya center.
            </p>
          </div>

          {/* Interactive category filter buttons */}
          <div
            role="tablist"
            aria-label="Filter clinical gallery cases"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                    isActive
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {category}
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
                    beforeSrc={item.beforeImage}
                    afterSrc={item.afterImage}
                    beforeAlt={item.beforeAlt || `${item.title} before`}
                    afterAlt={item.afterAlt || `${item.title} after`}
                    title={item.title}
                    onInspect={() => setLightboxCase(item)}
                  />
                ) : (
                  <ClinicalComparisonDiagram
                    variant={item.svgVariant || 'whitening'}
                    title={item.title}
                  />
                )}

                <div className="mt-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-[#0F766E]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.visits}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.timeline}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.clinician}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#0F172A] mt-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.summary}</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-slate-500 max-w-sm">
                  <span className="font-medium text-slate-700">Outcome:</span> {item.afterNotes}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTreatmentForBooking(item.treatmentId)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F766E] hover:text-[#115E59] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded-sm py-1"
                >
                  <span>Book Consultation</span>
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
                  <span className="font-medium text-[#0F766E]">{lightboxCase.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lightboxCase.visits}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lightboxCase.clinician}</span>
                </div>
                <h3
                  id="lightbox-title"
                  className="font-display text-2xl font-semibold text-[#0F172A] mt-1"
                >
                  {lightboxCase.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxCase(null)}
                aria-label="Close case inspection"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <BeforeAfterSlider
              beforeSrc={lightboxCase.beforeImage}
              afterSrc={lightboxCase.afterImage}
              beforeAlt={lightboxCase.beforeAlt || ''}
              afterAlt={lightboxCase.afterAlt || ''}
              title={lightboxCase.title}
              tall
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 pt-5 border-t border-slate-200">
              <div>
                <p className="text-xs font-medium text-slate-500">Initial Presentation</p>
                <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                  {lightboxCase.beforeNotes}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#0F766E]">Post-Treatment Result</p>
                <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                  {lightboxCase.afterNotes}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setLightboxCase(null)}
                className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              >
                Close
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
                Book Similar Treatment
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
