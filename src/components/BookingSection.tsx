import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  Navigation,
  Phone,
  Trash2,
} from 'lucide-react';
import {
  CHECKUP_TREATMENT,
  CLINIC_INFO,
  Language,
  SPECIALISTS,
  TIME_SLOTS,
  TREATMENTS,
  UI_COPY,
} from '../data/clinicData';

export interface BookedAppointment {
  id: string;
  reference: string;
  treatmentId: string;
  treatmentTitle: string;
  specialistId: string;
  specialistName: string;
  date: string;
  timeSlot: string;
  patientName: string;
  phone: string;
  email: string;
  notes: string;
  createdAt: string;
}

const STORAGE_KEY = 'smile_gallery_appointments_v1';

function formatLocalIsoDate(dt: Date): string {
  const year = dt.getFullYear();
  const month = String(dt.getMonth() + 1).padStart(2, '0');
  const day = String(dt.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getNextAvailableDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  if (date.getDay() === 5) {
    date.setDate(date.getDate() + 1);
  }
  return formatLocalIsoDate(date);
}

function getTodayIso(): string {
  return formatLocalIsoDate(new Date());
}

function isFriday(isoDate: string): boolean {
  if (!isoDate) return false;
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getDay() === 5;
}

function normalizeKuwaitPhone(raw: string): string {
  return raw.replace(/[\s\-()+]/g, '').replace(/^965/, '');
}

function getTreatmentLabel(treatmentId: string, fallback: string, lang: Language): string {
  if (treatmentId === CHECKUP_TREATMENT.id) return CHECKUP_TREATMENT.title[lang];
  const found = TREATMENTS.find((t) => t.id === treatmentId);
  return found ? found.title[lang] : fallback;
}

function getSpecialistLabel(specialistId: string, fallback: string, lang: Language): string {
  if (specialistId === 'any') return UI_COPY.booking.anySpecialist[lang];
  const found = SPECIALISTS.find((s) => s.id === specialistId);
  return found ? found.name[lang] : fallback;
}

function getTimeSlotLabel(slotId: string, lang: Language): string {
  const found = TIME_SLOTS.find((s) => s.id === slotId);
  return found ? found[lang] : slotId;
}

interface BookingSectionProps {
  lang: Language;
  selectedTreatmentId: string;
  onChangeTreatmentId: (id: string) => void;
}

export function BookingSection({
  lang,
  selectedTreatmentId,
  onChangeTreatmentId,
}: BookingSectionProps) {
  const [specialistId, setSpecialistId] = useState<string>('any');
  const [date, setDate] = useState<string>(getNextAvailableDate);
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[1].id);
  const [patientName, setPatientName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [appointments, setAppointments] = useState<BookedAppointment[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as BookedAppointment[]) : [];
    } catch {
      return [];
    }
  });
  const [justConfirmed, setJustConfirmed] = useState<BookedAppointment | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [appointments]);

  const bookedSlotsForDate = useMemo(() => {
    return new Set(
      appointments.filter((a) => a.date === date).map((a) => a.timeSlot),
    );
  }, [appointments, date]);

  useEffect(() => {
    if (bookedSlotsForDate.has(timeSlot)) {
      const nextFree = TIME_SLOTS.find((s) => !bookedSlotsForDate.has(s.id));
      if (nextFree) setTimeSlot(nextFree.id);
    }
  }, [bookedSlotsForDate, timeSlot]);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_INFO.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!patientName.trim() || patientName.trim().length < 2) {
      nextErrors.patientName = UI_COPY.booking.errors.name[lang];
    }

    const digits = normalizeKuwaitPhone(phone);
    if (!/^[24569]\d{7}$/.test(digits)) {
      nextErrors.phone = UI_COPY.booking.errors.phone[lang];
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = UI_COPY.booking.errors.email[lang];
    }

    if (!date) {
      nextErrors.date = UI_COPY.booking.errors.dateRequired[lang];
    } else if (date < getTodayIso()) {
      nextErrors.date = UI_COPY.booking.errors.datePast[lang];
    } else if (isFriday(date)) {
      nextErrors.date = UI_COPY.booking.errors.dateFriday[lang];
    }

    if (bookedSlotsForDate.size >= TIME_SLOTS.length) {
      nextErrors.timeSlot = UI_COPY.booking.errors.allSlotsTaken[lang];
    } else if (bookedSlotsForDate.has(timeSlot)) {
      nextErrors.timeSlot = UI_COPY.booking.errors.slotTaken[lang];
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const treatmentObj =
      selectedTreatmentId === CHECKUP_TREATMENT.id
        ? CHECKUP_TREATMENT
        : TREATMENTS.find((t) => t.id === selectedTreatmentId) || TREATMENTS[0];

    const specialistObj =
      specialistId === 'any'
        ? { id: 'any', name: UI_COPY.booking.anySpecialist }
        : SPECIALISTS.find((s) => s.id === specialistId) || {
            id: 'any',
            name: UI_COPY.booking.anySpecialist,
          };

    const refDigits = Math.floor(1000 + Math.random() * 9000);
    const newBooking: BookedAppointment = {
      id: `${Date.now()}`,
      reference: `SG-${refDigits}`,
      treatmentId: treatmentObj.id,
      treatmentTitle: treatmentObj.title[lang],
      specialistId: specialistObj.id,
      specialistName: specialistObj.name[lang],
      date,
      timeSlot,
      patientName: patientName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    setAppointments((prev) => [newBooking, ...prev]);
    setJustConfirmed(newBooking);
    setNotes('');
    setErrors({});
  };

  const handleCancelBooking = (id: string) => {
    setAppointments((prev) => prev.filter((item) => item.id !== id));
    if (justConfirmed?.id === id) {
      setJustConfirmed(null);
    }
  };

  return (
    <section
      id="booking"
      className="py-20 lg:py-24 bg-[#F8FAFC] border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#0F766E]">{UI_COPY.booking.kicker[lang]}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A] mt-2 text-balance">
            {UI_COPY.booking.heading[lang]}
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            {UI_COPY.booking.introPrefix[lang]}{' '}
            <a
              href={CLINIC_INFO.phoneHref}
              dir="ltr"
              className="inline-block font-medium text-[#0F172A] underline decoration-[#0F766E]/60 underline-offset-4 hover:text-[#0F766E] tabular-nums"
            >
              {CLINIC_INFO.phoneDisplay}
            </a>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Online Booking Form or Confirmed Pass */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            {justConfirmed ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3 pb-5 border-b border-slate-200">
                  <CheckCircle2 className="w-6 h-6 text-[#0F766E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-[#0F766E]">
                      {UI_COPY.booking.confirmedKicker[lang]}{' '}
                      <span dir="ltr" className="tabular-nums">
                        {justConfirmed.reference}
                      </span>
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#0F172A] mt-1">
                      {UI_COPY.booking.confirmedTitle[lang]}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      {UI_COPY.booking.confirmedSms1[lang]}{' '}
                      <span dir="ltr" className="inline-block font-medium text-[#0F172A] tabular-nums">
                        {justConfirmed.phone}
                      </span>{' '}
                      {UI_COPY.booking.confirmedSms2[lang]}
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/80">
                    <dt className="text-xs text-slate-500">{UI_COPY.booking.treatmentLabel[lang]}</dt>
                    <dd className="font-medium text-[#0F172A] mt-1">
                      {getTreatmentLabel(
                        justConfirmed.treatmentId,
                        justConfirmed.treatmentTitle,
                        lang,
                      )}
                    </dd>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/80">
                    <dt className="text-xs text-slate-500">{UI_COPY.booking.specialistLabel[lang]}</dt>
                    <dd className="font-medium text-[#0F172A] mt-1">
                      {getSpecialistLabel(
                        justConfirmed.specialistId,
                        justConfirmed.specialistName,
                        lang,
                      )}
                    </dd>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/80">
                    <dt className="text-xs text-slate-500">{UI_COPY.booking.dateTimeLabel[lang]}</dt>
                    <dd className="font-medium text-[#0F172A] mt-1 tabular-nums">
                      <span dir="ltr">{justConfirmed.date}</span> ·{' '}
                      {getTimeSlotLabel(justConfirmed.timeSlot, lang)}
                    </dd>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/80">
                    <dt className="text-xs text-slate-500">{UI_COPY.booking.patientLabel[lang]}</dt>
                    <dd className="font-medium text-[#0F172A] mt-1">
                      {justConfirmed.patientName}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="text-sm font-medium text-slate-600 hover:text-[#0F172A] transition-colors"
                  >
                    {UI_COPY.booking.reschedulePrompt[lang]}{' '}
                    <span dir="ltr" className="tabular-nums">
                      {CLINIC_INFO.phoneDisplay}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setJustConfirmed(null)}
                    className="px-5 py-2.5 text-sm font-medium text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors cursor-pointer"
                  >
                    {UI_COPY.booking.bookAnother[lang]}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Treatment & Specialist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-treatment"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      {UI_COPY.booking.formTreatment[lang]}
                    </label>
                    <select
                      id="booking-treatment"
                      value={selectedTreatmentId}
                      onChange={(e) => onChangeTreatmentId(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-[#0F766E]"
                    >
                      {TREATMENTS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.title[lang]}
                        </option>
                      ))}
                      <option value={CHECKUP_TREATMENT.id}>
                        {CHECKUP_TREATMENT.title[lang]}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-specialist"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      {UI_COPY.booking.formSpecialist[lang]}
                    </label>
                    <select
                      id="booking-specialist"
                      value={specialistId}
                      onChange={(e) => setSpecialistId(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-[#0F766E]"
                    >
                      <option value="any">{UI_COPY.booking.anySpecialist[lang]}</option>
                      {SPECIALISTS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name[lang]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date Picker */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-sm font-medium text-[#0F172A] mb-1.5"
                  >
                    {UI_COPY.booking.formDate[lang]}
                  </label>
                  <div className="relative">
                    <input
                      id="booking-date"
                      type="date"
                      min={getTodayIso()}
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                        if (errors.date) setErrors((prev) => ({ ...prev, date: '' }));
                      }}
                      className={`w-full h-11 px-3.5 rounded-lg border bg-white text-sm text-[#0F172A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0F766E] ${
                        errors.date ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                  </div>
                  {errors.date && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.date}</span>
                    </p>
                  )}
                </div>

                {/* Time Slots */}
                <div>
                  <span className="block text-sm font-medium text-[#0F172A] mb-2">
                    {UI_COPY.booking.formTime[lang]}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {TIME_SLOTS.map((slot) => {
                      const isTaken = bookedSlotsForDate.has(slot.id);
                      const isSelected = timeSlot === slot.id && !isTaken;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          disabled={isTaken}
                          onClick={() => {
                            setTimeSlot(slot.id);
                            if (errors.timeSlot) {
                              setErrors((prev) => ({ ...prev, timeSlot: '' }));
                            }
                          }}
                          className={`h-11 px-3 rounded-lg border text-xs font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                            isTaken
                              ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed line-through'
                              : isSelected
                                ? 'border-[#0F766E] bg-[#0F766E] text-white cursor-pointer'
                                : 'border-slate-300 bg-white text-slate-700 hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer'
                          }`}
                        >
                          {slot[lang]}
                        </button>
                      );
                    })}
                  </div>
                  {errors.timeSlot && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.timeSlot}</span>
                    </p>
                  )}
                </div>

                {/* Patient Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      {UI_COPY.booking.formName[lang]}
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      placeholder={UI_COPY.booking.formNamePlaceholder[lang]}
                      value={patientName}
                      onChange={(e) => {
                        setPatientName(e.target.value);
                        if (errors.patientName) {
                          setErrors((prev) => ({ ...prev, patientName: '' }));
                        }
                      }}
                      className={`w-full h-11 px-3.5 rounded-lg border bg-white text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E] ${
                        errors.patientName ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.patientName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.patientName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      {UI_COPY.booking.formPhone[lang]}
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      dir="ltr"
                      placeholder={UI_COPY.booking.formPhonePlaceholder[lang]}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: '' }));
                        }
                      }}
                      className={`w-full h-11 px-3.5 rounded-lg border bg-white text-sm text-[#0F172A] placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0F766E] ${
                        lang === 'ar' ? 'text-right' : 'text-left'
                      } ${errors.phone ? 'border-red-600' : 'border-slate-300'}`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="patient-email"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      {UI_COPY.booking.formEmail[lang]}
                    </label>
                    <input
                      id="patient-email"
                      type="email"
                      dir="ltr"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: '' }));
                        }
                      }}
                      className={`w-full h-11 px-3.5 rounded-lg border bg-white text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E] ${
                        lang === 'ar' ? 'text-right' : 'text-left'
                      } ${errors.email ? 'border-red-600' : 'border-slate-300'}`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="patient-notes"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      {UI_COPY.booking.formNotes[lang]}
                    </label>
                    <input
                      id="patient-notes"
                      type="text"
                      placeholder={UI_COPY.booking.formNotesPlaceholder[lang]}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                    />
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    {UI_COPY.booking.noPrepay[lang]}{' '}
                    <a
                      href={CLINIC_INFO.phoneHref}
                      dir="ltr"
                      className="inline-block font-medium text-[#0F172A] tabular-nums underline underline-offset-2"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                    .
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
                  >
                    {UI_COPY.booking.submitBtn[lang]}
                  </button>
                </div>
              </form>
            )}

            {/* Saved Appointments List */}
            {appointments.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-200">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-[#0F172A]">
                    {UI_COPY.booking.savedTitle[lang]} ({appointments.length})
                  </h4>
                  <span className="text-xs text-slate-500">
                    {UI_COPY.booking.savedDevice[lang]}
                  </span>
                </div>
                <div className="divide-y divide-slate-200/80 border border-slate-200 rounded-xl overflow-hidden">
                  {appointments.map((appt) => (
                    <div
                      key={appt.id}
                      className="p-3.5 sm:p-4 bg-[#F8FAFC] flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span dir="ltr" className="font-semibold text-[#0F766E] tabular-nums">
                            {appt.reference}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            <span dir="ltr">{appt.date}</span> ·{' '}
                            {getTimeSlotLabel(appt.timeSlot, lang)}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-[#0F172A] truncate mt-0.5">
                          {getTreatmentLabel(appt.treatmentId, appt.treatmentTitle, lang)} —{' '}
                          {appt.patientName}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCancelBooking(appt.id)}
                        aria-label={`${UI_COPY.booking.cancel[lang]} ${appt.reference}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{UI_COPY.booking.cancel[lang]}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right 5 columns: Salmiya Arabian Gulf St Location & Direct Phone */}
          <aside
            id="location"
            className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div>
              <p className="text-xs font-medium text-[#0F766E]">
                {UI_COPY.booking.location.kicker[lang]}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#0F172A] mt-1">
                {UI_COPY.booking.location.title[lang]}
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {UI_COPY.booking.location.desc[lang]}
              </p>
            </div>

            {/* Clean Architectural Salmiya Street Orientation SVG */}
            <div dir="ltr" className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <svg
                viewBox="0 0 360 150"
                className="w-full h-auto"
                role="img"
                aria-label={CLINIC_INFO.fullAddress[lang]}
              >
                <path
                  d="M0 0 L360 0 L360 44 Q240 54 120 42 Q50 36 0 46 Z"
                  fill="#0F766E"
                  opacity="0.14"
                />
                <text
                  x="22"
                  y="25"
                  fill="#0F766E"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="sans-serif"
                >
                  {lang === 'ar' ? 'الواجهة البحرية للخليج العربي' : 'Arabian Gulf Waterfront'}
                </text>

                <path
                  d="M0 64 Q180 72 360 58"
                  fill="none"
                  stroke="#0F172A"
                  strokeWidth="8"
                  opacity="0.12"
                />
                <path
                  d="M0 64 Q180 72 360 58"
                  fill="none"
                  stroke="#64748B"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                />
                <text
                  x="16"
                  y="83"
                  fill="#334155"
                  fontSize="9.5"
                  fontWeight="500"
                  fontFamily="sans-serif"
                >
                  {lang === 'ar'
                    ? 'شارع الخليج العربي (الطريق الساحلي)'
                    : 'Arabian Gulf Street (Route 30 / Coastal Rd)'}
                </text>

                <line x1="105" y1="68" x2="105" y2="146" stroke="#CBD5E1" strokeWidth="3" />
                <line x1="265" y1="63" x2="265" y2="146" stroke="#CBD5E1" strokeWidth="3" />
                <text x="112" y="138" fill="#64748B" fontSize="9" fontFamily="sans-serif">
                  {lang === 'ar' ? 'السالمية · قطعة 10' : 'Salmiya Block 10'}
                </text>

                <circle cx="195" cy="96" r="14" fill="#0F766E" opacity="0.15" />
                <circle cx="195" cy="96" r="6" fill="#0F766E" />
                <rect
                  x="208"
                  y="84"
                  width="138"
                  height="26"
                  rx="6"
                  fill="#FFFFFF"
                  stroke="#CBD5E1"
                  strokeWidth="1"
                />
                <text
                  x="277"
                  y="100"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="9"
                  fontWeight="600"
                  fontFamily="sans-serif"
                >
                  {lang === 'ar' ? 'مركز سمايل جاليري' : 'Smile Gallery Dental Center'}
                </text>
              </svg>
            </div>

            {/* Address & Phone Block */}
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0F766E] shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-[#0F172A]">{CLINIC_INFO.fullAddress[lang]}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {UI_COPY.booking.location.floorNote[lang]}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#0F766E] shrink-0" />
                  <div>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      dir="ltr"
                      className="inline-block font-display text-lg font-semibold text-[#0F172A] hover:text-[#0F766E] transition-colors tabular-nums"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                    <p className="text-xs text-slate-500 tabular-nums">
                      {UI_COPY.booking.location.intlLabel[lang]}{' '}
                      <span dir="ltr" className="inline-block">
                        {CLINIC_INFO.phoneIntl}
                      </span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0F766E]" />
                      <span>{UI_COPY.booking.location.copied[lang]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{UI_COPY.booking.location.copy[lang]}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="pt-4 border-t border-slate-200 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <Clock className="w-3.5 h-3.5 text-[#0F766E]" />
                <span>{UI_COPY.booking.location.hoursHeading[lang]}</span>
              </div>
              <dl className="space-y-2 text-sm">
                {CLINIC_INFO.hours.map((row) => (
                  <div key={row.day.en} className="flex items-center justify-between gap-4">
                    <dt className="text-slate-600">{row.day[lang]}</dt>
                    <dd
                      className={`font-medium text-[#0F172A] tabular-nums ${
                        lang === 'ar' ? 'text-left' : 'text-right'
                      }`}
                    >
                      {row.time[lang]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Direct Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span dir="ltr" className="tabular-nums">
                  {UI_COPY.booking.location.callBtn[lang]}
                </span>
              </a>
              <a
                href={CLINIC_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 text-[#0F766E]" />
                <span>{UI_COPY.booking.location.directionsBtn[lang]}</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
