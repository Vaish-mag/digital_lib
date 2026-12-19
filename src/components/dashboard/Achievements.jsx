import React from 'react';
import { Trophy, Lock } from 'lucide-react';

export default function Achievements({ achievements, lang, theme }) {
  const { panelStyle, subStyle, mutedText, darkMode } = theme;
  const earnedCount = achievements.filter((a) => a.earned).length;

  return (
    <div style={panelStyle} className="rounded-3xl border p-5 space-y-3 shadow-sm text-xs">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-lg font-bold flex items-center gap-2">
          <Trophy className="w-4 h-4" style={{ color: 'var(--edb-gold)' }} />
          {lang === 'hi' ? 'उपलब्धियां व निरंतरता' : 'Achievements & Learning Streaks'}
        </h2>
        <span style={{ color: mutedText }} className="font-bold">
          {earnedCount}/{achievements.length}
        </span>
      </div>

      <div className="grid sm:grid-cols-2 gap-2.5">
        {achievements.map((a) => (
          <div
            key={a.id}
            style={subStyle}
            className={`edb-achievement-card p-3 rounded-2xl border flex items-center gap-2.5 ${
              a.earned ? '' : 'opacity-60'
            }`}
          >
            <div
              style={{
                backgroundColor: a.earned ? 'var(--edb-gold)' : darkMode ? '#3A311C' : '#E9DEC2',
                color: a.earned ? '#2A200F' : mutedText,
              }}
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            >
              {a.earned ? <Trophy className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-bold truncate">{a.label}</div>
              {!a.earned && (
                <div className="edb-progress-track mt-1">
                  <div className="edb-progress-fill" style={{ width: `${(a.progress / a.target) * 100}%` }} />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
