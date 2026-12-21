import React, { useEffect, useState } from 'react';
import { Contrast, Minus, Plus, RotateCcw, Phone, ShieldCheck } from 'lucide-react';

const SCALE_STEPS = [0.9, 1, 1.1, 1.2];

const LABELS = {
  en: {
    skip: 'Skip to main content',
    decrease: 'Decrease text size',
    reset: 'Reset text size',
    increase: 'Increase text size',
    contrast: 'High contrast mode',
    helpdesk: 'Student Helpdesk',
    verified: 'Verified Exam Resources',
  },
  hi: {
    skip: 'मुख्य सामग्री पर जाएं',
    decrease: 'टेक्स्ट आकार घटाएं',
    reset: 'टेक्स्ट आकार रीसेट करें',
    increase: 'टेक्स्ट आकार बढ़ाएं',
    contrast: 'हाई कॉन्ट्रास्ट मोड',
    helpdesk: 'स्टूडेंट हेल्पडेस्क',
    verified: 'सत्यापित परीक्षा संसाधन',
  },
};

export default function AccessibilityBar({ lang = 'en', mainContentId = 'home' }) {
  const [scaleIdx, setScaleIdx] = useState(1);
  const [highContrast, setHighContrast] = useState(false);
  const t = LABELS[lang] || LABELS.en;

  useEffect(() => {
    document.documentElement.style.setProperty('--a11y-scale', String(SCALE_STEPS[scaleIdx]));
  }, [scaleIdx]);

  useEffect(() => {
    document.documentElement.classList.toggle('a11y-high-contrast', highContrast);
  }, [highContrast]);

  return (
    <>
      <a
        href={`#${mainContentId}`}
        className="a11y-skip-link"
        onClick={(e) => {
          e.preventDefault();
          const el = document.getElementById(mainContentId);
          if (el) el.scrollIntoView({ block: 'start' });
          el?.focus?.();
        }}
      >
        {t.skip}
      </a>

      <div className="block bg-[#081322] text-[#D9C69C] border-b border-[#1C3A52] relative z-50">
        <div className="editorial-container flex items-center justify-between gap-2 h-8 text-[10.5px] font-bold tracking-wide overflow-x-auto khadi-scrollbar">
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-[#7FD19A] whitespace-nowrap">
              <ShieldCheck className="w-3 h-3 shrink-0" />
              <span className="hidden xs:inline sm:inline">{t.verified}</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[#D9C69C]/80 whitespace-nowrap">
              <Phone className="w-3 h-3 shrink-0" />
              {t.helpdesk}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="flex items-center gap-1" role="group" aria-label="Text size">
              <button
                type="button"
                onClick={() => setScaleIdx((i) => Math.max(0, i - 1))}
                aria-label={t.decrease}
                title={t.decrease}
                className="w-5 h-5 inline-flex items-center justify-center border border-[#1C3A52] hover:border-[#1A5FA8] hover:text-[#1A5FA8] transition shrink-0"
              >
                <Minus className="w-2.5 h-2.5" />
              </button>
              <button
                type="button"
                onClick={() => setScaleIdx(1)}
                aria-label={t.reset}
                title={t.reset}
                className="w-5 h-5 inline-flex items-center justify-center border border-[#1C3A52] hover:border-[#1A5FA8] hover:text-[#1A5FA8] transition shrink-0"
              >
                <RotateCcw className="w-2.5 h-2.5" />
              </button>
              <button
                type="button"
                onClick={() => setScaleIdx((i) => Math.min(SCALE_STEPS.length - 1, i + 1))}
                aria-label={t.increase}
                title={t.increase}
                className="w-5 h-5 inline-flex items-center justify-center border border-[#1C3A52] hover:border-[#1A5FA8] hover:text-[#1A5FA8] transition shrink-0"
              >
                <Plus className="w-2.5 h-2.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setHighContrast((v) => !v)}
              aria-pressed={highContrast}
              title={t.contrast}
              className={`inline-flex items-center gap-1 px-2 h-5 border transition shrink-0 whitespace-nowrap ${
                highContrast
                  ? 'bg-[#FFFF00] text-black border-[#FFFF00]'
                  : 'border-[#1C3A52] hover:border-[#1A5FA8] hover:text-[#1A5FA8]'
              }`}
            >
              <Contrast className="w-2.5 h-2.5 shrink-0" />
              <span className="hidden lg:inline">{t.contrast}</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
