import React from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';

function timeAgo(iso, lang) {
  if (!iso) return null;
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return lang === 'mr' ? 'आत्ताच' : 'Just now';
  if (mins < 60) return lang === 'mr' ? `${mins} मिनिटांपूर्वी` : `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return lang === 'mr' ? `${hours} तासांपूर्वी` : `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return lang === 'mr' ? `${days} दिवसांपूर्वी` : `${days}d ago`;
}

export default function LearningProgress({ ebooks, bookActivities, lang, theme, onOpenBook }) {
  const { panelStyle, subStyle, mutedText, dividerColor } = theme;

  const bookMeta = ebooks.map((bk) => {
    const related = bookActivities.filter((a) => a.title === bk.title);
    return {
      ...bk,
      openCount: related.length,
      lastOpened: related[0]?.timestamp || null,
    };
  });

  return (
    <div style={panelStyle} className="rounded-3xl border p-5 space-y-3 shadow-sm text-xs">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-lg font-bold flex items-center gap-2">
          <BookOpen className="w-4 h-4" style={{ color: 'var(--edb-terracotta)' }} />
          {lang === 'mr' ? 'वाचन सुरू ठेवा' : 'Continue Learning'}
        </h2>
      </div>
      <p style={{ color: mutedText }} className="font-medium -mt-2">
        {lang === 'mr'
          ? 'पान-स्तरीय प्रगती अद्याप उपलब्ध नाही — हे तुम्ही अलीकडे उघडलेले आहे.'
          : "Page-level progress tracking isn't available yet — here's what you've recently opened."}
      </p>

      {bookMeta.length === 0 ? (
        <p style={{ color: mutedText }} className="font-semibold">
          {lang === 'mr' ? 'अद्याप कोणतेही पुस्तक उघडलेले नाही.' : 'No books opened yet.'}
        </p>
      ) : (
        bookMeta.map((bk) => (
          <div
            key={bk.id}
            style={subStyle}
            className="p-3.5 rounded-2xl border flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="font-bold truncate">{bk.title}</div>
              <div style={{ color: mutedText }} className="font-medium">
                {bk.lastOpened
                  ? `${lang === 'mr' ? 'शेवटचे उघडले' : 'Last opened'}: ${timeAgo(bk.lastOpened, lang)} · ${bk.openCount} ${
                      lang === 'mr' ? 'वेळा' : 'opens'
                    }`
                  : lang === 'mr'
                    ? 'अद्याप उघडलेले नाही'
                    : 'Not opened yet'}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenBook(bk)}
              className="flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#3D3019] hover:bg-[#524123] text-[#FFF8E9] font-bold shrink-0"
            >
              {lang === 'mr' ? 'सुरू ठेवा' : 'Continue'}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))
      )}
    </div>
  );
}
