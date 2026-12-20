import React, { useState } from 'react';
import { User, Mail, BookOpen, CalendarDays, Pencil, Camera, Settings, X, ChevronDown } from 'lucide-react';
import { EXAM_OPTIONS } from '../../data/examOptions';

const AVATAR_COLORS = ['#9C4A32', '#1F3A2E', '#C69B42', '#66603A', '#5D5137', '#3D6350'];

export default function StudentProfileCard({ user, lang, theme, onUpdateProfile }) {
  const { panelStyle, subStyle, innerRowStyle, mutedText, dividerColor, darkMode } = theme;
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    selectedExam: user?.selectedExam || '',
    avatarColor: user?.avatarColor || AVATAR_COLORS[0],
  });

  const initials = (user?.name || '?')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const t = {
    viewProfile: lang === 'hi' ? 'प्रोफाइल देखें' : 'View Profile',
    editProfile: lang === 'hi' ? 'प्रोफाइल संपादित करें' : 'Edit Profile',
    changePic: lang === 'hi' ? 'तस्वीर बदलें' : 'Change Picture',
    manageExams: lang === 'hi' ? 'परीक्षा अपडेट करें' : 'Update Exam',
    settings: lang === 'hi' ? 'सेटिंग्स' : 'Settings',
    save: lang === 'hi' ? 'परिवर्तन सहेजें' : 'Save Changes',
    cancel: lang === 'hi' ? 'रद्द करें' : 'Cancel',
    completeProfile: lang === 'hi' ? 'अपनी प्रोफाइल पूरी करें' : 'Complete your profile',
  };

  const handleSave = () => {
    onUpdateProfile(form);
    setEditing(false);
  };

  const handleExamChange = (value) => {
    setForm((f) => ({ ...f, selectedExam: value }));
    onUpdateProfile({ selectedExam: value });
  };

  return (
    <div style={panelStyle} className="rounded-3xl border p-5 space-y-4 text-xs">
      <div className="flex items-center gap-4">
        <div
          style={{ backgroundColor: user?.avatarColor || AVATAR_COLORS[0] }}
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-[#FFF8E9] font-serif text-xl font-bold shrink-0"
        >
          {initials}
        </div>
        <div className="min-w-0">
          <div className="font-serif text-lg font-bold truncate">{user?.name || t.completeProfile}</div>
          <div style={{ color: mutedText }} className="font-bold">
            {lang === 'hi' ? 'छात्र पहचान क्रमांक' : 'Student ID'}: {user?.id || '—'}
          </div>
        </div>
      </div>

      <div style={subStyle} className="rounded-2xl border divide-y" >
        <div className="flex items-center gap-2 p-3" style={{ borderColor: dividerColor }}>
          <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: mutedText }} />
          <span className="truncate">{user?.email || t.completeProfile}</span>
        </div>
        <div className="relative flex items-center gap-2 p-3" style={{ borderColor: dividerColor }}>
          <BookOpen className="w-3.5 h-3.5 shrink-0" style={{ color: mutedText }} />
          <select
            value={EXAM_OPTIONS.includes(user?.selectedExam) ? user.selectedExam : ''}
            onChange={(e) => handleExamChange(e.target.value)}
            aria-label={t.manageExams}
            className="w-full appearance-none bg-transparent truncate pr-5 outline-none cursor-pointer font-medium"
          >
            {!EXAM_OPTIONS.includes(user?.selectedExam) && (
              <option value="" disabled={!user?.selectedExam}>
                {user?.selectedExam || t.completeProfile}
              </option>
            )}
            {EXAM_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 shrink-0 absolute right-3 pointer-events-none" style={{ color: mutedText }} />
        </div>
        <div className="flex items-center gap-2 p-3" style={{ borderColor: dividerColor }}>
          <CalendarDays className="w-3.5 h-3.5 shrink-0" style={{ color: mutedText }} />
          <span>
            {lang === 'hi' ? 'सदस्य' : 'Member since'}:{' '}
            {user?.registeredAt
              ? new Date(user.registeredAt).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })
              : '—'}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setEditing(true)}
          style={innerRowStyle}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-bold"
        >
          <Pencil className="w-3.5 h-3.5" />
          {t.editProfile}
        </button>
        <button
          type="button"
          onClick={() => setEditing(true)}
          style={innerRowStyle}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-bold"
        >
          <Camera className="w-3.5 h-3.5" />
          {t.changePic}
        </button>
        <button
          type="button"
          onClick={() => setEditing(true)}
          style={innerRowStyle}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-bold"
        >
          <Settings className="w-3.5 h-3.5" />
          {t.manageExams}
        </button>
      </div>

      {editing && (
        <div
          onClick={() => setEditing(false)}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={panelStyle}
            className="w-full max-w-sm rounded-3xl border-2 p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-base font-bold flex items-center gap-2">
                <User className="w-4 h-4" />
                {t.editProfile}
              </h3>
              <button type="button" onClick={() => setEditing(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="font-bold block mb-1">{lang === 'hi' ? 'पूरा नाम' : 'Full Name'}</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  style={innerRowStyle}
                  className="w-full p-2 rounded-xl border"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">{lang === 'hi' ? 'ईमेल' : 'Email'}</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  style={innerRowStyle}
                  className="w-full p-2 rounded-xl border"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">
                  {lang === 'hi' ? 'चयनित परीक्षा' : 'Selected Examination'}
                </label>
                <select
                  value={EXAM_OPTIONS.includes(form.selectedExam) ? form.selectedExam : ''}
                  onChange={(e) => setForm((f) => ({ ...f, selectedExam: e.target.value }))}
                  style={innerRowStyle}
                  className="w-full p-2 rounded-xl border"
                >
                  {!EXAM_OPTIONS.includes(form.selectedExam) && (
                    <option value="" disabled>
                      {form.selectedExam || (lang === 'hi' ? 'परीक्षा चुनें' : 'Select an exam')}
                    </option>
                  )}
                  {EXAM_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-bold block mb-2">{t.changePic}</label>
                <div className="flex gap-2">
                  {AVATAR_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, avatarColor: c }))}
                      style={{
                        backgroundColor: c,
                        outline: form.avatarColor === c ? `2px solid ${darkMode ? '#F6EBD5' : '#3D3019'}` : 'none',
                        outlineOffset: '2px',
                      }}
                      className="w-7 h-7 rounded-full shrink-0"
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={handleSave}
                className="flex-1 py-2 rounded-xl bg-[#3D3019] hover:bg-[#524123] text-[#FFF8E9] font-bold"
              >
                {t.save}
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                style={innerRowStyle}
                className="flex-1 py-2 rounded-xl border font-bold"
              >
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
