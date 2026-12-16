import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ImageOff, Phone } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { GallerySection } from './components/GallerySection';
import { BookingSection } from './components/BookingSection';
import {
  CLINIC_INFO,
  Language,
  PATIENT_OUTCOMES,
  SPECIALISTS,
  TREATMENTS,
  UI_COPY,
} from './data/clinicData';

const LANG_STORAGE_KEY = 'smile_gallery_lang_v1';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>('veneers');
  const [heroImgError, setHeroImgError] = useState(false);
  const [suiteImgError, setSuiteImgError] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors cleanly
    }
  }, [lang]);

  const scrollToBooking = (treatmentId?: string) => {
    if (treatmentId) {
      setSelectedTreatmentId(treatmentId);
    }
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const DirectionalArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        onBookClick={() => scrollToBooking()}
      />

      <main>
        {/* 1. Split Hero Section */}
        <section className="bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
            {/* Hero Language Switch Toolbar (keeps Top Bar strictly 3 zones) */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
              <p className="text-sm font-medium text-[#0F766E]">
                {UI_COPY.hero.locationLine[lang]}
              </p>

              <div
                role="group"
                aria-label="Language selection"
                className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
              >
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === 'en'
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLang('ar')}
                  aria-pressed={lang === 'ar'}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === 'ar'
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  العربية
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Proposition & Primary CTA */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <h1
                  className="font-display font-semibold tracking-tight text-[#0F172A] text-balance leading-[1.12]"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
                >
                  {UI_COPY.hero.headline[lang]}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 mt-5 leading-relaxed max-w-xl">
                  {UI_COPY.hero.subheadline[lang]}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToBooking()}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
                  >
                    <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
                    <DirectionalArrow className="w-4 h-4" />
                  </button>

                  <a
                    href="#gallery"
                    className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {UI_COPY.hero.ctaSecondary[lang]}
                  </a>
                </div>
              </div>

              {/* Matched-height Hero Clinic Photograph */}
              <div className="lg:col-span-6">
                <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                  {heroImgError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                      <ImageOff className="w-8 h-8 text-slate-400 mb-2" />
                      <p className="font-display text-lg font-semibold text-slate-700">
                        {CLINIC_INFO.name[lang]}
                      </p>
                      <p className="text-sm text-slate-500 mt-1">
                        {CLINIC_INFO.fullAddress[lang]}
                      </p>
                    </div>
                  ) : (
                    <img
                      src={CLINIC_INFO.heroImage}
                      alt={UI_COPY.hero.heroAlt[lang]}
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
                <p className="text-xs font-medium text-slate-500">
                  {UI_COPY.hero.strip.locLabel[lang]}
                </p>
                <p className="font-display text-base sm:text-lg font-semibold text-[#0F172A] mt-1">
                  {UI_COPY.hero.strip.locValue[lang]}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {UI_COPY.hero.strip.phoneLabel[lang]}
                </p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  dir="ltr"
                  className="inline-flex items-center gap-1.5 font-display text-base sm:text-lg font-semibold text-[#0F766E] hover:text-[#115E59] transition-colors mt-1 tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {UI_COPY.hero.strip.hoursLabel[lang]}
                </p>
                <p className="font-display text-base sm:text-lg font-semibold text-[#0F172A] mt-1 tabular-nums">
                  {UI_COPY.hero.strip.hoursValue[lang]}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {UI_COPY.hero.strip.techLabel[lang]}
                </p>
                <p className="font-display text-base sm:text-lg font-semibold text-[#0F172A] mt-1">
                  {UI_COPY.hero.strip.techValue[lang]}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Clinical Capabilities / Treatments Asymmetric Bento */}
        <section id="treatments" className="py-20 lg:py-24 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-medium text-[#0F766E]">
                {UI_COPY.treatments.kicker[lang]}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A] mt-2 text-balance">
                {UI_COPY.treatments.heading[lang]}
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                {UI_COPY.treatments.intro[lang]}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Featured Marquee Treatment */}
              <article className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#0F766E] tabular-nums">
                      {TREATMENTS[0].index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{TREATMENTS[0].category[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{TREATMENTS[0].duration[lang]}</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#0F172A] mt-3">
                    {TREATMENTS[0].title[lang]}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed max-w-2xl">
                    {TREATMENTS[0].summary[lang]}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                    {TREATMENTS[0].outcomes.map((outcome) => (
                      <li
                        key={outcome.en}
                        className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80"
                      >
                        {outcome[lang]}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200/80 flex items-center justify-between gap-4">
                  <a
                    href="#gallery"
                    className="text-sm font-medium text-slate-600 hover:text-[#0F172A] transition-colors"
                  >
                    {UI_COPY.treatments.inspectGallery[lang]}
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToBooking(TREATMENTS[0].id)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F766E] hover:text-[#115E59] transition-colors cursor-pointer"
                  >
                    <span>{UI_COPY.treatments.bookSmileDesign[lang]}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>

              {/* Digital Scanning Suite Visual Card */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
                <div className="relative aspect-[4/3] w-full bg-slate-100">
                  {suiteImgError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 p-6 text-center">
                      <ImageOff className="w-6 h-6 text-slate-400 mb-2" />
                      <p className="text-sm font-medium text-slate-700">
                        {UI_COPY.treatments.techTitle[lang]}
                      </p>
                    </div>
                  ) : (
                    <img
                      src={CLINIC_INFO.suiteImage}
                      alt={UI_COPY.treatments.suiteAlt[lang]}
                      referrerPolicy="no-referrer"
                      onError={() => setSuiteImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#0F766E]">
                      {UI_COPY.treatments.techKicker[lang]}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-[#0F172A] mt-1">
                      {UI_COPY.treatments.techTitle[lang]}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {UI_COPY.treatments.techDesc[lang]}
                    </p>
                  </div>
                </div>
              </div>

              {/* Remaining 3 Treatments */}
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
                      <span>{treatment.category[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{treatment.duration[lang]}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#0F172A] mt-3">
                      {treatment.title[lang]}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {treatment.summary[lang]}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500 truncate">
                      {treatment.outcomes[0][lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToBooking(treatment.id)}
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#0F766E] hover:text-[#115E59] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{UI_COPY.treatments.bookShort[lang]}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Before-and-After Photo Galleries */}
        <GallerySection
          lang={lang}
          onSelectTreatmentForBooking={(id) => scrollToBooking(id)}
        />

        {/* 4. Clinical Specialists & Patient Outcomes */}
        <section id="specialists" className="py-20 lg:py-24 bg-[#F8FAFC] border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div>
              <div className="max-w-2xl mb-10">
                <p className="text-sm font-medium text-[#0F766E]">
                  {UI_COPY.specialists.kicker[lang]}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A] mt-2 text-balance">
                  {UI_COPY.specialists.heading[lang]}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {SPECIALISTS.map((doc) => (
                  <article
                    key={doc.id}
                    className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#0F766E]">{doc.role[lang]}</p>
                      <h3 className="font-display text-xl font-semibold text-[#0F172A] mt-1.5">
                        {doc.name[lang]}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">{doc.credentials[lang]}</p>
                      <p className="text-sm text-slate-600 mt-4 leading-relaxed">
                        {doc.focus[lang]}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                      <span>
                        {UI_COPY.specialists.languagesPrefix[lang]} {doc.languages[lang]}
                      </span>
                      <button
                        type="button"
                        onClick={() => scrollToBooking()}
                        className="font-medium text-[#0F766E] hover:text-[#115E59] cursor-pointer"
                      >
                        {UI_COPY.specialists.requestVisit[lang]}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Attributable Patient Outcomes */}
            <div className="pt-12 border-t border-slate-200/80">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4">
                  <p className="text-sm font-medium text-[#0F766E]">
                    {UI_COPY.specialists.outcomesKicker[lang]}
                  </p>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#0F172A] mt-2 text-balance">
                    {UI_COPY.specialists.outcomesHeading[lang]}
                  </h3>
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                    {UI_COPY.specialists.outcomesIntro[lang]}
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
                          <span className="font-medium text-[#0F766E]">
                            {story.treatment[lang]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{story.neighborhood[lang]}</span>
                        </div>
                        <p className="text-xs text-slate-500">
                          <span className="font-medium text-slate-700">
                            {UI_COPY.specialists.beforeWord[lang]}
                          </span>{' '}
                          {story.beforeContext[lang]}
                        </p>
                        <p className="text-sm text-[#0F172A] leading-relaxed">
                          “{story.outcome[lang]}”
                        </p>
                      </div>

                      <footer className="mt-5 pt-4 border-t border-slate-200/80 text-xs font-medium text-slate-700">
                        {story.patientName[lang]} · {UI_COPY.specialists.verifiedPatient[lang]}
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
          lang={lang}
          selectedTreatmentId={selectedTreatmentId}
          onChangeTreatmentId={setSelectedTreatmentId}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-semibold text-[#0F172A]">
              {CLINIC_INFO.name[lang]}
            </p>
            <p className="text-sm text-slate-500 mt-1">
              {CLINIC_INFO.fullAddress[lang]} ·{' '}
              <a
                href={CLINIC_INFO.phoneHref}
                dir="ltr"
                className="inline-block text-[#0F172A] hover:text-[#0F766E] tabular-nums"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
            <a href="#treatments" className="hover:text-[#0F172A] transition-colors">
              {UI_COPY.nav.treatments[lang]}
            </a>
            <a href="#gallery" className="hover:text-[#0F172A] transition-colors">
              {UI_COPY.nav.gallery[lang]}
            </a>
            <a href="#specialists" className="hover:text-[#0F172A] transition-colors">
              {UI_COPY.nav.specialists[lang]}
            </a>
            <a href="#booking" className="hover:text-[#0F172A] transition-colors">
              {UI_COPY.nav.bookBtn[lang]}
            </a>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="font-medium text-[#0F766E] hover:text-[#115E59] transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
