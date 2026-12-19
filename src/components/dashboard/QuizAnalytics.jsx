import React, { useMemo, useState } from 'react';
import { BarChart3, ChevronDown, ChevronUp } from 'lucide-react';
import { getQuizStats } from '../../services/dashboardService';
import { MiniBarChart, MiniLineChart, MiniDonut } from './charts';

const RANGES = [
  { key: '7d', labelEn: 'Last 7 days', labelMr: 'मागील ७ दिवस' },
  { key: '30d', labelEn: 'Last 30 days', labelMr: 'मागील ३० दिवस' },
  { key: '3m', labelEn: 'Last 3 months', labelMr: 'मागील ३ महिने' },
  { key: 'all', labelEn: 'All time', labelMr: 'सर्व कालावधी' },
];

export default function QuizAnalytics({ studentId, lang, theme, refreshKey }) {
  const { panelStyle, subStyle, innerRowStyle, mutedText, dividerColor, darkMode } = theme;
  const [range, setRange] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  // refreshKey forces recompute right after a new quiz is submitted.
  const stats = useMemo(() => getQuizStats(studentId, range), [studentId, range, refreshKey]);

  const t = {
    heading: lang === 'mr' ? 'क्विझ कामगिरी विश्लेषण' : 'Quiz & Examination Performance',
    attempted: lang === 'mr' ? 'एकूण प्रयत्न' : 'Quizzes Attempted',
    avg: lang === 'mr' ? 'सरासरी गुण' : 'Average Score',
    highest: lang === 'mr' ? 'सर्वोच्च गुण' : 'Highest Score',
    accuracy: lang === 'mr' ? 'एकूण अचूकता' : 'Overall Accuracy',
    perfOverTime: lang === 'mr' ? 'कामगिरी कालांतराने' : 'Performance Over Time',
    subjectWise: lang === 'mr' ? 'विषयनिहाय अचूकता' : 'Subject-wise Accuracy',
    correctSplit: lang === 'mr' ? 'बरोबर वि चूक' : 'Correct vs Incorrect',
    weekly: lang === 'mr' ? 'साप्ताहिक सहभाग' : 'Weekly Quiz Participation',
    recent: lang === 'mr' ? 'अलीकडील प्रयत्न' : 'Recent Quiz Attempts',
    noData: lang === 'mr' ? 'अद्याप कोणतीही क्विझ दिलेली नाही.' : 'No quizzes attempted yet in this range.',
    viewResult: lang === 'mr' ? 'निकाल पहा' : 'View Result',
    weakAreas: lang === 'mr' ? 'कमकुवत क्षेत्रे' : 'Weak Areas & Improvement',
  };

  return (
    <div style={panelStyle} className="rounded-3xl border p-5 space-y-5 shadow-sm text-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-lg font-bold flex items-center gap-2">
          <BarChart3 className="w-4 h-4" style={{ color: 'var(--edb-terracotta)' }} />
          {t.heading}
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {RANGES.map((r) => (
            <button
              key={r.key}
              type="button"
              onClick={() => setRange(r.key)}
              style={range === r.key ? { backgroundColor: 'var(--edb-terracotta)', color: '#FFF8E9' } : innerRowStyle}
              className="px-3 py-1 rounded-full border font-bold text-[11px]"
            >
              {lang === 'mr' ? r.labelMr : r.labelEn}
            </button>
          ))}
        </div>
      </div>

      {stats.totalAttempted === 0 ? (
        <p style={{ color: mutedText }} className="font-semibold">
          {t.noData}
        </p>
      ) : (
        <>
          <div className="grid sm:grid-cols-4 gap-3">
            {[
              { label: t.attempted, value: stats.totalAttempted },
              { label: t.avg, value: `${stats.averageScore}%` },
              { label: t.highest, value: `${stats.highestScore}%` },
              { label: t.accuracy, value: `${stats.overallAccuracy}%` },
            ].map((tile) => (
              <div key={tile.label} style={subStyle} className="p-3 rounded-2xl border">
                <div style={{ color: mutedText }} className="font-bold">
                  {tile.label}
                </div>
                <div className="font-serif text-xl font-bold mt-0.5">{tile.value}</div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div style={subStyle} className="p-4 rounded-2xl border">
              <div className="font-bold mb-2">{t.perfOverTime}</div>
              <MiniLineChart data={stats.performanceOverTime} lineColor="var(--edb-forest)" mutedText={mutedText} />
            </div>
            <div style={subStyle} className="p-4 rounded-2xl border flex flex-col items-center">
              <div className="font-bold mb-2 self-start">{t.correctSplit}</div>
              <MiniDonut correct={stats.totalCorrect} incorrect={stats.totalIncorrect} />
            </div>
            <div style={subStyle} className="p-4 rounded-2xl border">
              <div className="font-bold mb-2">{t.weekly}</div>
              <MiniBarChart data={stats.weeklyParticipation} barColor="var(--edb-gold)" mutedText={mutedText} />
            </div>
          </div>

          {stats.subjectAccuracy.length > 0 && (
            <div style={subStyle} className="p-4 rounded-2xl border">
              <div className="font-bold mb-2">{t.subjectWise}</div>
              <MiniBarChart
                data={stats.subjectAccuracy.map((s) => ({ label: s.subject.slice(0, 6), value: s.accuracy }))}
                barColor="var(--edb-terracotta)"
                mutedText={mutedText}
              />
            </div>
          )}

          {stats.weakSubjects.length > 0 && (
            <div
              style={{ borderColor: 'var(--edb-warning)', backgroundColor: darkMode ? 'rgba(217,154,43,0.12)' : '#FEF6E7' }}
              className="p-3.5 rounded-2xl border space-y-1"
            >
              <div className="font-bold">{t.weakAreas}</div>
              {stats.weakSubjects.map((s) => (
                <p key={s.subject} style={{ color: mutedText }} className="font-medium">
                  {lang === 'mr'
                    ? `${s.subject} मधील तुमची अचूकता सध्या ${s.accuracy}% आहे. संबंधित विषय पुन्हा वाचा.`
                    : `Your accuracy in ${s.subject} is currently ${s.accuracy}%. Consider revising this topic.`}
                </p>
              ))}
            </div>
          )}

          <div className="space-y-2">
            <div className="font-bold">{t.recent}</div>
            {stats.recentAttempts.map((a) => {
              const expanded = expandedId === a.id;
              return (
                <div key={a.id} style={subStyle} className="rounded-2xl border overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setExpandedId(expanded ? null : a.id)}
                    className="w-full p-3 flex items-center justify-between gap-3 text-left"
                  >
                    <div className="min-w-0">
                      <div className="font-bold truncate">{a.title}</div>
                      <div style={{ color: mutedText }} className="font-medium">
                        {a.examTag} ·{' '}
                        {new Date(a.submittedAt).toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN', {
                          day: '2-digit',
                          month: 'short',
                        })}{' '}
                        · {a.score}/{a.total} ({a.percentage}%)
                        {a.timeTakenSeconds != null &&
                          ` · ${Math.floor(a.timeTakenSeconds / 60)}m ${a.timeTakenSeconds % 60}s`}
                      </div>
                    </div>
                    <span className="flex items-center gap-1 font-bold shrink-0" style={{ color: 'var(--edb-terracotta)' }}>
                      {t.viewResult}
                      {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                  {expanded && (
                    <div className="px-3 pb-3 overflow-x-auto">
                      <table className="w-full text-[11px] border-collapse">
                        <thead>
                          <tr style={{ color: mutedText }} className="text-left">
                            <th className="py-1 pr-2 font-bold">{lang === 'mr' ? 'विषय' : 'Subject'}</th>
                            <th className="py-1 px-2 font-bold text-center">{lang === 'mr' ? 'एकूण' : 'Total'}</th>
                            <th className="py-1 px-2 font-bold text-center">{lang === 'mr' ? 'बरोबर' : 'Correct'}</th>
                            <th className="py-1 pl-2 font-bold text-center">{lang === 'mr' ? 'चूक' : 'Incorrect'}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {a.subjectRows.map((row) => (
                            <tr key={row.subject} style={{ borderTop: `1px solid ${dividerColor}` }}>
                              <td className="py-1 pr-2 font-bold">{row.subject}</td>
                              <td className="py-1 px-2 text-center">{row.total}</td>
                              <td className="py-1 px-2 text-center" style={{ color: '#2F8A5B' }}>
                                {row.correct}
                              </td>
                              <td className="py-1 pl-2 text-center" style={{ color: '#C14545' }}>
                                {row.incorrect}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
