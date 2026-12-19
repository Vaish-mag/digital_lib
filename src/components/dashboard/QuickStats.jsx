import React from 'react';
import { BookOpenCheck, Target, CalendarCheck2, Award } from 'lucide-react';

export default function QuickStats({ lang, theme, stats, onNavigate }) {
  const { panelStyle, mutedText, accentText } = theme;

  const tiles = [
    {
      key: 'ebooks',
      label: lang === 'hi' ? 'पढ़ी गई पुस्तकें' : 'Books Accessed',
      value: stats.booksAccessed,
      icon: BookOpenCheck,
      tab: 'ebooks',
    },
    {
      key: 'quizzes',
      label: lang === 'hi' ? 'औसत क्विज़ स्कोर' : 'Average Quiz Score',
      value: stats.quizAttempted > 0 ? `${stats.averageScore}%` : '—',
      icon: Target,
      tab: 'quizzes',
    },
    {
      key: 'attendance',
      label: lang === 'hi' ? 'उपस्थिति' : 'Attendance',
      value: stats.attendancePercentage !== null ? `${stats.attendancePercentage}%` : 'N/A',
      icon: CalendarCheck2,
      tab: 'attendance',
    },
    {
      key: 'certs',
      label: lang === 'hi' ? 'प्राप्त प्रमाणपत्र' : 'Certificates Earned',
      value: stats.certificates,
      icon: Award,
      tab: 'certificates',
    },
  ];

  return (
    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {tiles.map((tile) => {
        const Icon = tile.icon;
        return (
          <button
            key={tile.key}
            type="button"
            onClick={() => onNavigate(tile.tab)}
            style={panelStyle}
            className="rounded-3xl border p-5 text-left hover:border-[var(--edb-terracotta)] transition shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div style={{ color: mutedText }} className="text-xs font-bold">
                {tile.label}
              </div>
              <Icon className="w-4 h-4" style={{ color: 'var(--edb-terracotta)' }} />
            </div>
            <div style={{ color: accentText }} className="font-serif text-2xl font-bold mt-1">
              {tile.value}
            </div>
          </button>
        );
      })}
    </div>
  );
}
