import React, { useRef, useState } from 'react';
import { MoveHorizontal, Maximize2, ImageOff } from 'lucide-react';
import { Language, UI_COPY } from '../data/clinicData';

interface BeforeAfterSliderProps {
  lang: Language;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  title: string;
  onInspect?: () => void;
  tall?: boolean;
}

export function BeforeAfterSlider({
  lang,
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  title,
  onInspect,
  tall = false,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [beforeError, setBeforeError] = useState(false);
  const [afterError, setAfterError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(2, Math.min(98, Math.round(raw)));
    setPosition(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 5));
    }
  };

  return (
    <div className="space-y-3">
      {/* Keep slider physical coordinates LTR for predictable pointer drag in both EN and AR */}
      <div
        ref={containerRef}
        dir="ltr"
        role="slider"
        tabIndex={0}
        aria-label={title}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={position}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className={`relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 select-none touch-none cursor-ew-resize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
          tall ? 'aspect-[4/3] lg:aspect-[16/11]' : 'aspect-[4/3]'
        }`}
      >
        {/* After layer */}
        {afterError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600 p-6 text-center">
            <ImageOff className="w-6 h-6 mb-2 text-slate-400" />
            <p className="text-sm font-medium text-slate-700">{UI_COPY.gallery.afterLabel[lang]}</p>
            <p className="text-xs text-slate-500 mt-1">{title}</p>
          </div>
        ) : (
          <img
            src={afterSrc}
            alt={afterAlt}
            referrerPolicy="no-referrer"
            onError={() => setAfterError(true)}
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Before layer */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          {beforeError ? (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-200 to-slate-300 text-slate-600 p-6 text-center">
              <ImageOff className="w-6 h-6 mb-2 text-slate-500" />
              <p className="text-sm font-medium text-slate-700">
                {UI_COPY.gallery.beforeLabel[lang]}
              </p>
              <p className="text-xs text-slate-500 mt-1">{title}</p>
            </div>
          ) : (
            <img
              src={beforeSrc}
              alt={beforeAlt}
              referrerPolicy="no-referrer"
              onError={() => setBeforeError(true)}
              draggable={false}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Contrast scrim & labels */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex items-end justify-between px-4 pb-3">
          <span className="text-xs font-medium tracking-wide text-white">
            {UI_COPY.gallery.beforeLabel[lang]}
          </span>
          <span className="text-xs font-medium tracking-wide text-white">
            {UI_COPY.gallery.afterLabel[lang]}
          </span>
        </div>

        {/* Divider handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(15,23,42,0.5)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#0F172A] shadow-md border border-slate-200 flex items-center justify-center">
            <MoveHorizontal className="w-4 h-4 text-[#0F766E]" />
          </div>
        </div>

        {/* Fullscreen inspect trigger */}
        {onInspect && (
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onInspect();
            }}
            aria-label={`${UI_COPY.gallery.inspect[lang]} ${title}`}
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#0F172A]/80 hover:bg-[#0F172A] rounded-lg backdrop-blur-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>{UI_COPY.gallery.inspect[lang]}</span>
          </button>
        )}
      </div>

      {/* Quick comparison controls */}
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setPosition(100)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              position >= 90
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            {UI_COPY.gallery.beforeLabel[lang]}
          </button>
          <button
            type="button"
            onClick={() => setPosition(50)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              position > 10 && position < 90
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            {UI_COPY.gallery.splitView[lang]}
          </button>
          <button
            type="button"
            onClick={() => setPosition(0)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              position <= 10
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            {UI_COPY.gallery.afterLabel[lang]}
          </button>
        </div>

        <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
          {UI_COPY.gallery.dragHint[lang]} · {100 - position}% {UI_COPY.gallery.afterLabel[lang]}
        </span>
      </div>
    </div>
  );
}
