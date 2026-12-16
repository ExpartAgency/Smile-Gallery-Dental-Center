import { useState } from 'react';

interface ClinicalComparisonDiagramProps {
  variant: 'whitening' | 'implant';
  title: string;
}

export function ClinicalComparisonDiagram({
  variant,
  title,
}: ClinicalComparisonDiagramProps) {
  const [stage, setStage] = useState<'before' | 'after'>('after');

  if (variant === 'whitening') {
    const shades = [
      { code: 'B1', hex: '#FAF8F2', label: 'Target Result' },
      { code: 'A1', hex: '#F5F0DF', label: 'Natural Bright' },
      { code: 'A2', hex: '#EFE5C8', label: 'Mid Tone' },
      { code: 'A3', hex: '#E5D5AC', label: 'Warm Enamel' },
      { code: 'A3.5', hex: '#D8C290', label: 'Baseline' },
    ];

    return (
      <div className="space-y-3">
        <div
          aria-label={title}
          className="aspect-[4/3] w-full rounded-xl border border-slate-200 bg-white p-5 sm:p-6 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
            <div>
              <p className="text-xs font-medium text-slate-500">VITA Classical Shade Mapping</p>
              <p className="text-sm font-semibold text-[#0F172A] mt-0.5 tabular-nums">
                {stage === 'before' ? 'Baseline Shade: A3.5' : 'Post-Laser Result: B1 (+6 Shades)'}
              </p>
            </div>
            <span className="text-xs font-medium text-[#0F766E] tabular-nums">
              480nm Diode Protocol
            </span>
          </div>

          {/* Tooth crown shade visual */}
          <div className="flex items-center justify-center gap-6 py-4">
            <svg
              viewBox="0 0 220 96"
              className="w-full max-w-[260px] h-auto"
              role="img"
              aria-label={
                stage === 'before'
                  ? 'Dental shade diagram showing baseline A3.5 enamel tone'
                  : 'Dental shade diagram showing whitened B1 enamel tone'
              }
            >
              {/* Subtle gumline arc */}
              <path
                d="M14 26 Q60 12 110 22 Q160 12 206 26 L206 10 L14 10 Z"
                fill="#F4CFD4"
                opacity="0.7"
              />
              {/* Four anterior crowns */}
              {[
                { x: 24, w: 38, h: 58 },
                { x: 66, w: 42, h: 64 },
                { x: 112, w: 42, h: 64 },
                { x: 158, w: 38, h: 58 },
              ].map((t, i) => (
                <rect
                  key={i}
                  x={t.x}
                  y={22}
                  width={t.w}
                  height={t.h}
                  rx={10}
                  fill={stage === 'before' ? '#D8C290' : '#FAF8F2'}
                  stroke="#CBD5E1"
                  strokeWidth="1.5"
                  className="transition-colors duration-300"
                />
              ))}
            </svg>
          </div>

          {/* Shade gradient strip */}
          <div className="grid grid-cols-5 gap-2">
            {shades.map((s) => {
              const active =
                (stage === 'before' && s.code === 'A3.5') ||
                (stage === 'after' && s.code === 'B1');
              return (
                <div
                  key={s.code}
                  className={`rounded-lg p-2 border text-center transition-colors ${
                    active ? 'border-[#0F766E] bg-[#0F766E]/5' : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div
                    className="w-full h-4 rounded-sm border border-slate-300/70 mb-1.5"
                    style={{ backgroundColor: s.hex }}
                  />
                  <span className="block text-xs font-semibold text-[#0F172A] tabular-nums">
                    {s.code}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setStage('before')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                stage === 'before'
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              Before (A3.5)
            </button>
            <button
              type="button"
              onClick={() => setStage('after')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                stage === 'after'
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              After (B1)
            </button>
          </div>
          <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
            Clinical Shade Check
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div
        aria-label={title}
        className="aspect-[4/3] w-full rounded-xl border border-slate-200 bg-white p-5 sm:p-6 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
          <div>
            <p className="text-xs font-medium text-slate-500">CBCT Guided Implant Diagram</p>
            <p className="text-sm font-semibold text-[#0F172A] mt-0.5">
              {stage === 'before'
                ? 'Initial Edentulous Space (#46)'
                : 'Integrated Fixture & Zirconia Crown'}
            </p>
          </div>
          <span className="text-xs font-medium text-[#0F766E] tabular-nums">12-Week Protocol</span>
        </div>

        <div className="flex items-center justify-center py-2">
          <svg
            viewBox="0 0 260 130"
            className="w-full max-w-[280px] h-auto"
            role="img"
            aria-label={
              stage === 'before'
                ? 'Anatomical diagram showing missing molar space between healthy teeth'
                : 'Anatomical diagram showing guided dental implant and zirconia crown restoration'
            }
          >
            {/* Alveolar bone base */}
            <path d="M12 72 Q130 66 248 72 L248 124 L12 124 Z" fill="#F1F5F9" />
            <path
              d="M12 72 Q130 66 248 72"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            {/* Adjacent healthy molar left */}
            <rect
              x="28"
              y="28"
              width="54"
              height="44"
              rx="10"
              fill="#FAF8F2"
              stroke="#94A3B8"
              strokeWidth="1.5"
            />
            <path d="M40 72 L46 110 M68 72 L64 110" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />

            {/* Adjacent healthy premolar right */}
            <rect
              x="178"
              y="32"
              width="48"
              height="40"
              rx="10"
              fill="#FAF8F2"
              stroke="#94A3B8"
              strokeWidth="1.5"
            />
            <path d="M202 72 L202 108" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />

            {/* Center restoration */}
            {stage === 'after' ? (
              <g>
                {/* Implant screw */}
                <rect x="121" y="72" width="18" height="40" rx="3" fill="#64748B" />
                <line x1="120" y1="80" x2="140" y2="80" stroke="#F8FAFC" strokeWidth="1.5" />
                <line x1="120" y1="88" x2="140" y2="88" stroke="#F8FAFC" strokeWidth="1.5" />
                <line x1="120" y1="96" x2="140" y2="96" stroke="#F8FAFC" strokeWidth="1.5" />
                <line x1="120" y1="104" x2="140" y2="104" stroke="#F8FAFC" strokeWidth="1.5" />
                {/* Zirconia abutment + crown */}
                <rect x="123" y="60" width="14" height="12" fill="#0F766E" opacity="0.85" />
                <rect
                  x="102"
                  y="24"
                  width="56"
                  height="44"
                  rx="11"
                  fill="#FFFFFF"
                  stroke="#0F766E"
                  strokeWidth="2"
                />
              </g>
            ) : (
              <g>
                <line
                  x1="102"
                  y1="48"
                  x2="158"
                  y2="48"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <text
                  x="130"
                  y="42"
                  textAnchor="middle"
                  fill="#64748B"
                  fontSize="10"
                  fontFamily="sans-serif"
                >
                  8.5 mm gap
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-3">
          <span>3D Surgical Guide</span>
          <span aria-hidden="true">·</span>
          <span>Monolithic Zirconia</span>
          <span aria-hidden="true">·</span>
          <span>Occlusal Balanced</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setStage('before')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              stage === 'before'
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            Before Scan
          </button>
          <button
            type="button"
            onClick={() => setStage('after')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              stage === 'after'
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            Final Crown
          </button>
        </div>
        <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
          Toggle Diagnostic Stage
        </span>
      </div>
    </div>
  );
}
