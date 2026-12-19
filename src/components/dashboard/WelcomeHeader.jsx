import React from 'react';
import { Flame } from 'lucide-react';

function getGreeting(lang) {
  const hour = new Date().getHours();
  if (lang === 'hi') {
    if (hour < 12) return 'सुप्रभात';
    if (hour < 17) return 'शुभ दोपहर';
    return 'शुभ संध्या';
  }
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export default function WelcomeHeader({ user, lang, theme, streak }) {
  const firstName = (user?.name || '').split(' ')[0] || (lang === 'hi' ? 'छात्र' : 'Student');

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
          {lang === 'hi'
            ? 'आपकी तैयारी की यात्रा आगे बढ़ रही है। यह रही आपकी अध्ययन जानकारी।'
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
            {streak} {lang === 'hi' ? 'दिनों की लगातार' : streak === 1 ? 'day streak' : 'day streak'}
          </span>
        </div>
      )}
    </div>
  );
}
