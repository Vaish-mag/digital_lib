import React from 'react';
import { CalendarClock } from 'lucide-react';
import { EXAM_CALENDAR } from '../../data/examCalendar';

export default function UpcomingExams({ lang, theme, selectedExam }) {
  const { panelStyle, subStyle, mutedText } = theme;

  const sorted = [...EXAM_CALENDAR].sort((a, b) => new Date(a.date) - new Date(b.date));
  const relevant = selectedExam
    ? [...sorted].sort((a, b) => {
        const aMatch = selectedExam.toLowerCase().includes(a.examTag.toLowerCase()) ? 0 : 1;
        const bMatch = selectedExam.toLowerCase().includes(b.examTag.toLowerCase()) ? 0 : 1;
        return aMatch - bMatch;
      })
    : sorted;

  return (
    <div style={panelStyle} className="rounded-3xl border p-5 space-y-3 shadow-sm text-xs">
      <h2 className="font-serif text-lg font-bold flex items-center gap-2">
        <CalendarClock className="w-4 h-4" style={{ color: 'var(--edb-terracotta)' }} />
        {lang === 'mr' ? 'आगामी परीक्षा स्मरणपत्रे' : 'Upcoming Examination Reminders'}
      </h2>
      <p style={{ color: mutedText }} className="font-medium -mt-2">
        {lang === 'mr'
          ? 'उदाहरणादाखल तारखा — अधिकृत वेळापत्रकासाठी संबंधित परीक्षा मंडळाची वेबसाइट तपासा.'
          : 'Illustrative dates — check the official exam body website for confirmed schedules.'}
      </p>

      <div className="space-y-2">
        {relevant.slice(0, 5).map((item) => (
          <div key={item.id} style={subStyle} className="p-3 rounded-2xl border flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-[#3D3019] text-[#C69B42] font-bold text-[10px]">
                  {item.examTag}
                </span>
                <span style={{ color: mutedText }} className="font-bold text-[10px]">
                  {item.kind}
                </span>
              </div>
              <div className="font-bold truncate mt-1">{item.title}</div>
            </div>
            <div className="text-right shrink-0">
              <div className="font-serif font-bold">
                {new Date(item.date).toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
