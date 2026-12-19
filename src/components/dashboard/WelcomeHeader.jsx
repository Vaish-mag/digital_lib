import React from 'react';
import { Flame } from 'lucide-react';

function getGreeting(lang) {
  const hour = new Date().getHours();
  if (lang === 'mr') {
    if (hour < 12) return 'शुभ सकाळ';
    if (hour < 17) return 'शुभ दुपार';
    return 'शुभ संध्याकाळ';
  }
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export default function WelcomeHeader({ user, lang, theme, streak }) {
  const firstName = (user?.name || '').split(' ')[0] || (lang === 'mr' ? 'विद्यार्थी' : 'Student');

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, var(--edb-forest) 0%, var(--edb-forest-light) 100%)',
        color: '#F6EBD5',
      }}
      className="rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm"
    >
      <div>
        <h1 className="font-serif text-2xl font-bold">
          {getGreeting(lang)}, {firstName}!
        </h1>
        <p className="text-xs font-semibold opacity-85 mt-1">
          {lang === 'mr'
            ? 'तुमचा तयारी प्रवास पुढे जात आहे. ही तुमची शिकण्याची माहिती आहे.'
            : "Your preparation journey is progressing. Here's your learning overview."}
        </p>
      </div>
      {streak > 0 && (
        <div
          style={{ backgroundColor: 'rgba(198,155,66,0.2)', borderColor: 'var(--edb-gold)' }}
          className="flex items-center gap-2 px-4 py-2 rounded-2xl border text-xs font-bold"
        >
          <Flame className="w-4 h-4" style={{ color: 'var(--edb-gold-light)' }} />
          <span>
            {streak} {lang === 'mr' ? 'दिवसांची सलगता' : streak === 1 ? 'day streak' : 'day streak'}
          </span>
        </div>
      )}
    </div>
  );
}
