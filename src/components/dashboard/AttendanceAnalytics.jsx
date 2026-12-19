import React from 'react';
import { CalendarCheck2, Timer } from 'lucide-react';
import { getAttendanceStats } from '../../services/dashboardService';

export default function AttendanceAnalytics({ attendanceRecords, lang, theme }) {
  const { panelStyle, subStyle, mutedText, dividerColor } = theme;
  const stats = getAttendanceStats(attendanceRecords);

  const t = {
    heading: lang === 'hi' ? 'उपस्थिति व समयपालन' : 'Attendance & Punctuality',
    scheduled: lang === 'hi' ? 'निर्धारित सत्र' : 'Scheduled Sessions',
    attended: lang === 'hi' ? 'उपस्थित' : 'Attended',
    missed: lang === 'hi' ? 'अनुपस्थित' : 'Missed',
    percentage: lang === 'hi' ? 'उपस्थिति प्रतिशत' : 'Attendance %',
    punctuality: lang === 'hi' ? 'समयपालन' : 'Punctuality',
    notTracked: lang === 'hi'
      ? 'समयपालन अभी ट्रैक नहीं किया गया है — सत्रों में शामिल होने का समय दर्ज होते ही यह जानकारी यहां दिखाई देगी।'
      : 'Punctuality is not yet tracked for your sessions — this will populate once join-times are recorded.',
    noSessions: lang === 'hi'
      ? 'अभी तक कोई निर्धारित सत्र दर्ज नहीं हुआ है।'
      : 'No scheduled sessions recorded yet.',
  };

  return (
    <div style={panelStyle} className="rounded-3xl border p-5 space-y-4 shadow-sm text-xs">
      <h2 className="font-serif text-lg font-bold flex items-center gap-2">
        <CalendarCheck2 className="w-4 h-4" style={{ color: 'var(--edb-forest)' }} />
        {t.heading}
      </h2>

      {stats.total === 0 ? (
        <p style={{ color: mutedText }} className="font-semibold">
          {t.noSessions}
        </p>
      ) : (
        <>
          <div className="grid sm:grid-cols-4 gap-3">
            <div style={subStyle} className="p-3 rounded-2xl border">
              <div style={{ color: mutedText }} className="font-bold">
                {t.scheduled}
              </div>
              <div className="font-serif text-xl font-bold mt-0.5">{stats.total}</div>
            </div>
            <div style={subStyle} className="p-3 rounded-2xl border">
              <div style={{ color: mutedText }} className="font-bold">
                {t.attended}
              </div>
              <div className="font-serif text-xl font-bold mt-0.5" style={{ color: '#2F8A5B' }}>
                {stats.present}
              </div>
            </div>
            <div style={subStyle} className="p-3 rounded-2xl border">
              <div style={{ color: mutedText }} className="font-bold">
                {t.missed}
              </div>
              <div className="font-serif text-xl font-bold mt-0.5" style={{ color: '#C14545' }}>
                {stats.absent}
              </div>
            </div>
            <div style={subStyle} className="p-3 rounded-2xl border">
              <div style={{ color: mutedText }} className="font-bold">
                {t.percentage}
              </div>
              <div className="font-serif text-xl font-bold mt-0.5">{stats.percentage}%</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {attendanceRecords.map((r) => (
              <span
                key={r.id}
                title={`${r.date} · ${r.topic}`}
                style={{
                  backgroundColor: r.status === 'Present' ? '#2F8A5B' : '#C14545',
                  color: '#FFF8E9',
                }}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-[9px] font-bold"
              >
                {new Date(r.date).getDate()}
              </span>
            ))}
          </div>

          <div
            style={{ borderColor: dividerColor }}
            className="p-3.5 rounded-2xl border flex items-start gap-2"
          >
            <Timer className="w-4 h-4 shrink-0 mt-0.5" style={{ color: mutedText }} />
            <div>
              <div className="font-bold">{t.punctuality}</div>
              {stats.hasPunctualityData ? (
                <div className="font-serif text-lg font-bold">{stats.punctualityPercentage}%</div>
              ) : (
                <p style={{ color: mutedText }} className="font-medium">
                  {t.notTracked}
                </p>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
