import React from 'react';
import { BookMarked, PlayCircle, ListChecks, User, Trophy, History, Bot } from 'lucide-react';

const TYPE_ICON = {
  book: BookMarked,
  video: PlayCircle,
  quiz: ListChecks,
  profile: User,
  milestone: Trophy,
  ai: Bot,
};

function formatWhen(iso, lang) {
  return new Date(iso).toLocaleString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function RecentActivity({ activities, lang, theme }) {
  const { panelStyle, subStyle, mutedText, dividerColor } = theme;

  return (
    <div style={panelStyle} className="rounded-3xl border p-5 space-y-3 shadow-sm text-xs">
      <h2 className="font-serif text-lg font-bold flex items-center gap-2">
        <History className="w-4 h-4" style={{ color: 'var(--edb-forest)' }} />
        {lang === 'hi' ? 'हाल की गतिविधियां' : 'Recent Activity Timeline'}
      </h2>

      {activities.length === 0 ? (
        <p style={{ color: mutedText }} className="font-semibold">
          {lang === 'hi' ? 'अभी तक कोई गतिविधि नहीं है।' : 'Your activity will appear here as you use EduBharat.'}
        </p>
      ) : (
        <div className="relative pl-5 space-y-3" style={{ borderLeft: `2px solid ${dividerColor}` }}>
          {activities.map((a) => {
            const Icon = TYPE_ICON[a.type] || History;
            return (
              <div key={a.id} className="relative">
                <span
                  style={{ backgroundColor: 'var(--edb-terracotta)' }}
                  className="absolute -left-[26px] top-0.5 w-3.5 h-3.5 rounded-full flex items-center justify-center"
                />
                <div style={subStyle} className="p-3 rounded-2xl border">
                  <div className="flex items-center gap-2 font-bold">
                    <Icon className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--edb-terracotta)' }} />
                    <span className="truncate">{a.title}</span>
                  </div>
                  {a.detail && (
                    <div style={{ color: mutedText }} className="font-medium mt-0.5">
                      {a.detail}
                    </div>
                  )}
                  <div style={{ color: mutedText }} className="font-bold mt-1">
                    {formatWhen(a.timestamp, lang)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
