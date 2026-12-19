import React from 'react';
import { BookMarked, FileText, PlayCircle, StickyNote, Clock3 } from 'lucide-react';

const TYPE_ICON = {
  book: BookMarked,
  pdf: FileText,
  video: PlayCircle,
  note: StickyNote,
};

function formatTime(iso, lang) {
  return new Date(iso).toLocaleString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function RecentBooks({ materials, lang, theme }) {
  const { panelStyle, subStyle, mutedText } = theme;

  return (
    <div style={panelStyle} className="rounded-3xl border p-5 space-y-3 shadow-sm text-xs">
      <h2 className="font-serif text-lg font-bold flex items-center gap-2">
        <Clock3 className="w-4 h-4" style={{ color: 'var(--edb-forest)' }} />
        {lang === 'hi' ? 'हाल में देखी गई सामग्री' : 'Recently Viewed Materials'}
      </h2>

      {materials.length === 0 ? (
        <p style={{ color: mutedText }} className="font-semibold">
          {lang === 'hi' ? 'अभी तक कुछ नहीं देखा गया — यहां देखने के लिए कोई पुस्तक या व्याख्यान खोलें।' : 'Nothing viewed yet — open a book or lecture to see it here.'}
        </p>
      ) : (
        <div className="space-y-2">
          {materials.map((m) => {
            const Icon = TYPE_ICON[m.type] || FileText;
            return (
              <div key={m.id} style={subStyle} className="p-3 rounded-2xl border flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0" style={{ color: 'var(--edb-terracotta)' }} />
                <div className="min-w-0 flex-1">
                  <div className="font-bold truncate">{m.title}</div>
                  {m.detail && (
                    <div style={{ color: mutedText }} className="font-medium truncate">
                      {m.detail}
                    </div>
                  )}
                </div>
                <div style={{ color: mutedText }} className="font-bold shrink-0">
                  {formatTime(m.timestamp, lang)}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
