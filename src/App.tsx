import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ImageOff, Phone } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { GallerySection } from './components/GallerySection';
import { BookingSection } from './components/BookingSection';
import {
  CLINIC_INFO,
  PATIENT_OUTCOMES,
  SPECIALISTS,
  TREATMENTS,
} from './data/clinicData';

export default function App() {
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>('veneers');
  const [heroImgError, setHeroImgError] = useState(false);
  const [suiteImgError, setSuiteImgError] = useState(false);

  const scrollToBooking = (treatmentId?: string) => {
    if (treatmentId) {
      setSelectedTreatmentId(treatmentId);
    }
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onBookClick={() => scrollToBooking()} />

      <main>
        {/* 1. Split Hero Section */}
        <section className="bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left 6 columns: Proposition & Primary CTA */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-medium text-[#0F766E]">
                  Arabian Gulf Street · Salmiya, Kuwait
                </p>

                <h1
                  className="font-display font-semibold tracking-tight text-[#0F172A] mt-3 text-balance leading-[1.08]"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
                >
                  Precision Cosmetic &amp; Restorative Dentistry
                </h1>

                <p className="text-base sm:text-lg text-slate-600 mt-5 leading-relaxed max-w-xl">
                  Digital smile design, ultra-thin porcelain veneers, and clear aligner therapy
                  in a serene waterfront clinic overlooking the Arabian Gulf in Salmiya.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToBooking()}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#gallery"
                    className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    View Before &amp; Afters
                  </a>
                </div>
              </div>

              {/* Right 6 columns: Matched-height Hero Clinic Photograph */}
              <div className="lg:col-span-6">
                <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px] lg:min-h-[430px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                  {heroImgError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                      <ImageOff className="w-8 h-8 text-slate-400 mb-2" />
                      <p className="font-display text-lg font-semibold text-slate-700">
                        Smile Gallery Dental Center
                      </p>
                      <p className="text-sm text-slate-500 mt-1">
                        Arabian Gulf Street, Salmiya, Kuwait
                      </p>
                    </div>
                  ) : (
                    <img
                      src={CLINIC_INFO.heroImage}
                      alt="Smile Gallery Dental Center reception lounge overlooking the Arabian Gulf sea in Salmiya, Kuwait"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Full-width 4-column Clinic Proof & Access Strip */}
            <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              <div>
                <p className="text-xs font-medium text-slate-500">Salmiya Location</p>
                <p className="font-display text-base sm:text-lg font-semibold text-[#0F172A] mt-1">
                  Arabian Gulf Street
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Direct Clinic Line</p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 font-display text-base sm:text-lg font-semibold text-[#0F766E] hover:text-[#115E59] transition-colors mt-1 tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Clinic Hours</p>
                <p className="font-display text-base sm:text-lg font-semibold text-[#0F172A] mt-1 tabular-nums">
                  Sat–Thu · 9 AM – 9 PM
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Digital Workflow</p>
                <p className="font-display text-base sm:text-lg font-semibold text-[#0F172A] mt-1">
                  3D Intraoral Smile Scans
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Clinical Capabilities / Treatments Asymmetric Bento */}
        <section id="treatments" className="py-20 lg:py-24 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-medium text-[#0F766E]">Clinical Specialties</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A] mt-2 text-balance">
                Focused Treatments Built Around Enamel Preservation
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                Every treatment plan starts with radiation-light 3D intraoral imaging so you
                preview tooth proportions and shade outcomes before clinical work begins.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Featured Marquee Treatment (2 columns) */}
              <article className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#0F766E] tabular-nums">
                      {TREATMENTS[0].index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{TREATMENTS[0].category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{TREATMENTS[0].duration}</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#0F172A] mt-3">
                    {TREATMENTS[0].title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed max-w-2xl">
                    {TREATMENTS[0].summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                    {TREATMENTS[0].outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80"
                      >
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200/80 flex items-center justify-between gap-4">
                  <a
                    href="#gallery"
                    className="text-sm font-medium text-slate-600 hover:text-[#0F172A] transition-colors"
                  >
                    Inspect veneer case gallery
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToBooking(TREATMENTS[0].id)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F766E] hover:text-[#115E59] transition-colors cursor-pointer"
                  >
                    <span>Book Smile Design</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>

              {/* Digital Scanning Suite Visual Card (1 column) */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
                <div className="relative aspect-[4/3] w-full bg-slate-100">
                  {suiteImgError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 p-6 text-center">
                      <ImageOff className="w-6 h-6 text-slate-400 mb-2" />
                      <p className="text-sm font-medium text-slate-700">
                        Digital Treatment Suite
                      </p>
                    </div>
                  ) : (
                    <img
                      src={CLINIC_INFO.suiteImage}
                      alt="Modern dental treatment suite with 3D intraoral scanning system at Smile Gallery Dental Center"
                      referrerPolicy="no-referrer"
                      onError={() => setSuiteImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#0F766E]">On-Site Technology</p>
                    <h3 className="font-display text-lg font-semibold text-[#0F172A] mt-1">
                      Digital 3D Intraoral Scanning
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      Zero silicone putty impressions. Optical scans capture micron-level bite
                      geometry in under three minutes.
                    </p>
                  </div>
                </div>
              </div>

              {/* Remaining 3 Treatments across 3 columns */}
              {TREATMENTS.slice(1).map((treatment) => (
                <article
                  key={treatment.id}
                  className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#0F766E] tabular-nums">
                        {treatment.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{treatment.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{treatment.duration}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#0F172A] mt-3">
                      {treatment.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {treatment.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500 truncate">
                      {treatment.outcomes[0]}
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToBooking(treatment.id)}
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#0F766E] hover:text-[#115E59] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Book</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Before-and-After Photo Galleries */}
        <GallerySection onSelectTreatmentForBooking={(id) => scrollToBooking(id)} />

        {/* 4. Clinical Specialists & Patient Outcomes */}
        <section id="specialists" className="py-20 lg:py-24 bg-[#F8FAFC] border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div>
              <div className="max-w-2xl mb-10">
                <p className="text-sm font-medium text-[#0F766E]">Clinical Team</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A] mt-2 text-balance">
                  Salmiya Specialists Leading Every Case
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {SPECIALISTS.map((doc) => (
                  <article
                    key={doc.id}
                    className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#0F766E]">{doc.role}</p>
                      <h3 className="font-display text-xl font-semibold text-[#0F172A] mt-1.5">
                        {doc.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">{doc.credentials}</p>
                      <p className="text-sm text-slate-600 mt-4 leading-relaxed">{doc.focus}</p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                      <span>Languages: {doc.languages}</span>
                      <button
                        type="button"
                        onClick={() => scrollToBooking()}
                        className="font-medium text-[#0F766E] hover:text-[#115E59] cursor-pointer"
                      >
                        Request Visit
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Attributable Patient Outcomes adjacent to team & gallery proof */}
            <div className="pt-12 border-t border-slate-200/80">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4">
                  <p className="text-sm font-medium text-[#0F766E]">Patient Outcomes</p>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#0F172A] mt-2 text-balance">
                    Verified Salmiya &amp; Kuwait Patient Stories
                  </h3>
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                    Every clinical outcome is documented from initial scan through final occlusal
                    follow-up at our Arabian Gulf Street practice.
                  </p>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {PATIENT_OUTCOMES.map((story) => (
                    <blockquote
                      key={story.id}
                      className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-medium text-[#0F766E]">{story.treatment}</span>
                          <span aria-hidden="true">·</span>
                          <span>{story.neighborhood}</span>
                        </div>
                        <p className="text-xs text-slate-500">
                          <span className="font-medium text-slate-700">Before:</span>{' '}
                          {story.beforeContext}
                        </p>
                        <p className="text-sm text-[#0F172A] leading-relaxed">
                          “{story.outcome}”
                        </p>
                      </div>

                      <footer className="mt-5 pt-4 border-t border-slate-200/80 text-xs font-medium text-slate-700">
                        {story.patientName} · Salmiya Clinic Patient
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Online Booking & Arabian Gulf St Location */}
        <BookingSection
          selectedTreatmentId={selectedTreatmentId}
          onChangeTreatmentId={setSelectedTreatmentId}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-semibold text-[#0F172A]">
              {CLINIC_INFO.name}
            </p>
            <p className="text-sm text-slate-500 mt-1">
              {CLINIC_INFO.fullAddress} · Tel:{' '}
              <a
                href={CLINIC_INFO.phoneHref}
                className="text-[#0F172A] hover:text-[#0F766E] tabular-nums"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
            <a href="#treatments" className="hover:text-[#0F172A] transition-colors">
              Treatments
            </a>
            <a href="#gallery" className="hover:text-[#0F172A] transition-colors">
              Before &amp; After
            </a>
            <a href="#specialists" className="hover:text-[#0F172A] transition-colors">
              Specialists
            </a>
            <a href="#booking" className="hover:text-[#0F172A] transition-colors">
              Online Booking
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
