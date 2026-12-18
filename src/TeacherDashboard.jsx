import React, { useState } from 'react';
import {
  LayoutDashboard,
  CalendarCheck,
  Video,
  FileQuestion,
  Sun,
  Moon,
  Globe,
  LogOut,
  CheckCircle2,
} from 'lucide-react';

export default function TeacherDashboard({
  user = { name: 'Prof. Snehal Deshmukh', id: 'TCH201' },
  lang = 'en',
  setLang = () => {},
  darkMode = false,
  setDarkMode = () => {},
  videos = [],
  questionBanks = [],
  attendanceRecords = [],
  onAddVideo = () => {},
  onAddQuestionBank = () => {},
  onAddAttendance = () => {},
  onLogout = () => {},
}) {
  const [activeNav, setActiveNav] = useState('overview');

  // Attendance form
  const [batch, setBatch] = useState('MPSC Rajyaseva Batch A');
  const [topic, setTopic] = useState('');
  const [status, setStatus] = useState('Present');
  const [savedMsg, setSavedMsg] = useState('');

  // Video form
  const [vidTitle, setVidTitle] = useState('');
  const [vidExam, setVidExam] = useState('MPSC & UPSC');
  const [vidUrl, setVidUrl] = useState('');

  // QB form
  const [qbTitle, setQbTitle] = useState('');
  const [qbExam, setQbExam] = useState('MPSC');
  const [qbFiles, setQbFiles] = useState([]);

  const navItems = [
    { id: 'overview', label: 'Teacher Overview', icon: LayoutDashboard },
    { id: 'attendance', label: 'Mark Attendance', icon: CalendarCheck },
    { id: 'lectures', label: 'Lectures & YouTube', icon: Video },
    { id: 'qbs', label: 'Question Banks', icon: FileQuestion },
  ];

  const pageStyle = darkMode
    ? { backgroundColor: '#020617', color: '#f8fafc' }
    : { backgroundColor: '#f8fafc', color: '#0f172a' };

  const panelStyle = darkMode
    ? { backgroundColor: '#0f172a', color: '#f8fafc', borderColor: '#1e293b' }
    : { backgroundColor: '#ffffff', color: '#0f172a', borderColor: '#cbd5e1' };

  const inputStyle = darkMode
    ? { backgroundColor: '#1e293b', color: '#f8fafc', borderColor: '#475569' }
    : { backgroundColor: '#f8fafc', color: '#0f172a', borderColor: '#cbd5e1' };

  const handleAttendanceSubmit = (e) => {
    e.preventDefault();
    if (!topic.trim()) return;
    onAddAttendance({
      id: `att-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      batch,
      topic: topic.trim(),
      status,
    });
    setTopic('');
    setSavedMsg('Attendance updated for student.');
  };

  const handleVideoSubmit = (e) => {
    e.preventDefault();
    if (!vidTitle.trim() || !vidUrl.trim()) return;
    onAddVideo({
      id: `vid-${Date.now()}`,
      title: vidTitle.trim(),
      examTag: vidExam,
      sourceType: 'youtube',
      url: vidUrl.trim(),
      duration: 'Live / Recorded',
    });
    setVidTitle('');
    setVidUrl('');
    setSavedMsg('Lecture link published to student courses.');
  };

  const handleQbSubmit = (e) => {
    e.preventDefault();
    if (!qbTitle.trim()) return;
    const mappedFiles = Array.from(qbFiles).map((file, i) => ({
      id: `qf-${Date.now()}-${i}`,
      name: file.name,
      size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
    }));
    onAddQuestionBank({
      id: `qb-${Date.now()}`,
      title: qbTitle.trim(),
      examTag: qbExam,
      files: mappedFiles.length > 0 ? mappedFiles : [{ id: 'f-def', name: 'Practice_Set.pdf', size: '1.2 MB' }],
    });
    setQbTitle('');
    setQbFiles([]);
    setSavedMsg('Question bank uploaded.');
  };

  return (
    <div style={pageStyle} className="min-h-screen flex flex-col lg:flex-row">
      <aside
        style={panelStyle}
        className="w-full lg:w-72 border-b lg:border-b-0 lg:border-r p-4 flex flex-col justify-between shrink-0"
      >
        <div className="space-y-4">
          <div className="p-3.5 rounded-2xl bg-emerald-950 text-white border border-emerald-400/40">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
              Teacher Portal
            </div>
            <div className="text-sm font-extrabold mt-0.5">{user.name}</div>
            <div className="text-[11px] text-emerald-200">ID: {user.id}</div>
          </div>

          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto text-xs">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.id);
                    setSavedMsg('');
                  }}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl font-bold whitespace-nowrap ${
                    activeNav === item.id ? 'bg-emerald-700 text-white' : 'hover:bg-emerald-700/10'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'mr' : 'en')}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'मराठी' : 'ENG'}</span>
          </button>
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl border border-slate-300"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-rose-500/40 text-rose-600 font-bold"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Exit</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 sm:p-7 space-y-6 text-xs">
        <div style={panelStyle} className="rounded-3xl border-2 p-5 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-extrabold">Teacher Workspace</h1>
            <p className="opacity-75 mt-0.5">
              Lectures: {videos.length} • Question Banks: {questionBanks.length} • Attendance Logs:{' '}
              {attendanceRecords.length}
            </p>
          </div>
          {savedMsg && (
            <span className="px-3 py-1.5 rounded-full bg-emerald-600 text-white font-bold flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>{savedMsg}</span>
            </span>
          )}
        </div>

        {activeNav === 'overview' && (
          <div className="grid sm:grid-cols-3 gap-4">
            <div style={panelStyle} className="rounded-3xl border-2 p-5">
              <div className="opacity-75 font-bold">Total Lectures</div>
              <div className="text-2xl font-extrabold mt-1">{videos.length}</div>
            </div>
            <div style={panelStyle} className="rounded-3xl border-2 p-5">
              <div className="opacity-75 font-bold">Question Banks</div>
              <div className="text-2xl font-extrabold mt-1">{questionBanks.length}</div>
            </div>
            <div style={panelStyle} className="rounded-3xl border-2 p-5">
              <div className="opacity-75 font-bold">Attendance Entries</div>
              <div className="text-2xl font-extrabold mt-1">{attendanceRecords.length}</div>
            </div>
          </div>
        )}

        {activeNav === 'attendance' && (
          <form onSubmit={handleAttendanceSubmit} style={panelStyle} className="rounded-3xl border-2 p-6 space-y-4 max-w-xl">
            <h2 className="text-base font-extrabold">Mark Batch Attendance</h2>
            <div>
              <label className="block font-bold mb-1">Batch</label>
              <input
                type="text"
                value={batch}
                onChange={(e) => setBatch(e.target.value)}
                style={inputStyle}
                className="w-full px-3.5 py-2.5 rounded-2xl border"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Topic Covered *</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                style={inputStyle}
                placeholder="e.g., Indian Constitution - Preamble"
                className="w-full px-3.5 py-2.5 rounded-2xl border"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                style={inputStyle}
                className="w-full px-3.5 py-2.5 rounded-2xl border"
              >
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
              </select>
            </div>
            <button type="submit" className="px-5 py-2.5 rounded-2xl bg-emerald-700 text-white font-extrabold">
              Save Attendance
            </button>
          </form>
        )}

        {activeNav === 'lectures' && (
          <form onSubmit={handleVideoSubmit} style={panelStyle} className="rounded-3xl border-2 p-6 space-y-4 max-w-xl">
            <h2 className="text-base font-extrabold">Add Lecture / YouTube Link</h2>
            <div>
              <label className="block font-bold mb-1">Lecture Title *</label>
              <input
                type="text"
                value={vidTitle}
                onChange={(e) => setVidTitle(e.target.value)}
                style={inputStyle}
                placeholder="Enter lecture title"
                className="w-full px-3.5 py-2.5 rounded-2xl border"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Exam Tag</label>
              <input
                type="text"
                value={vidExam}
                onChange={(e) => setVidExam(e.target.value)}
                style={inputStyle}
                className="w-full px-3.5 py-2.5 rounded-2xl border"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">YouTube / Video Link *</label>
              <input
                type="url"
                value={vidUrl}
                onChange={(e) => setVidUrl(e.target.value)}
                style={inputStyle}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full px-3.5 py-2.5 rounded-2xl border"
              />
            </div>
            <button type="submit" className="px-5 py-2.5 rounded-2xl bg-emerald-700 text-white font-extrabold">
              Publish Lecture
            </button>
          </form>
        )}

        {activeNav === 'qbs' && (
          <form onSubmit={handleQbSubmit} style={panelStyle} className="rounded-3xl border-2 p-6 space-y-4 max-w-xl">
            <h2 className="text-base font-extrabold">Upload Question Bank (Multiple Files)</h2>
            <div>
              <label className="block font-bold mb-1">Question Bank Title *</label>
              <input
                type="text"
                value={qbTitle}
                onChange={(e) => setQbTitle(e.target.value)}
                style={inputStyle}
                placeholder="e.g., MPSC Polity & Geography QB"
                className="w-full px-3.5 py-2.5 rounded-2xl border"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Exam Category</label>
              <input
                type="text"
                value={qbExam}
                onChange={(e) => setQbExam(e.target.value)}
                style={inputStyle}
                className="w-full px-3.5 py-2.5 rounded-2xl border"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Select Multiple Files</label>
              <input
                type="file"
                multiple
                onChange={(e) => setQbFiles(e.target.files || [])}
                style={inputStyle}
                className="w-full px-3.5 py-2 rounded-2xl border"
              />
            </div>
            <button type="submit" className="px-5 py-2.5 rounded-2xl bg-emerald-700 text-white font-extrabold">
              Upload Question Bank
            </button>
          </form>
        )}
      </main>
    </div>
  );
}