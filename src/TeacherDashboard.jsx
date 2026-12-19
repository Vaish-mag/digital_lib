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
    ? { backgroundColor: '#0B1D30', color: '#FAF6EE' }
    : { backgroundColor: '#FAF6EE', color: '#101C2C' };

  const panelStyle = darkMode
    ? { backgroundColor: '#10263F', color: '#FAF6EE', borderColor: '#1C3A52' }
    : { backgroundColor: '#FFFFFF', color: '#101C2C', borderColor: '#E2D6BC' };

  const inputStyle = darkMode
    ? { backgroundColor: '#0B1D30', color: '#FAF6EE', borderColor: '#1C3A52' }
    : { backgroundColor: '#FAF6EE', color: '#101C2C', borderColor: '#E2D6BC' };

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
    <div
      style={pageStyle}
      className={`min-h-screen flex flex-col lg:flex-row transition-colors ${
        darkMode ? 'khadi-dark-bg' : 'khadi-weave-bg'
      }`}
    >
      <aside
        style={panelStyle}
        className="w-full lg:w-72 border-b lg:border-b-0 lg:border-r p-4 flex flex-col justify-between shrink-0"
      >
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#4F7861] via-[#2E5C8A] to-[#10263F] text-[#FFFFFF] shadow-md">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#8CB4DE]">
              Teacher Portal
            </div>
            <div className="font-serif text-base font-bold mt-0.5">{user.name}</div>
            <div className="text-[11px] text-[#FAF6EE]/85">ID: {user.id}</div>
          </div>

          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto text-xs khadi-scrollbar">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.id);
                    setSavedMsg('');
                  }}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl font-bold whitespace-nowrap transition ${
                    isActive
                      ? 'bg-gradient-to-r from-[#4F7861] to-[#10263F] text-[#FFFFFF] shadow-sm'
                      : 'hover:bg-[#101C2C]/10'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#A8C4AE]' : ''}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 mt-4 border-t border-[#E2D6BC] dark:border-[#1C3A52] flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#2E5C8A] to-[#2E5C8A] hover:brightness-110 text-[#081322] font-extrabold transition shadow-sm"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'हिंदी' : 'ENG'}</span>
          </button>
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full border border-[#E2D6BC] dark:border-[#1C3A52] hover:border-[#2E5C8A] transition"
            title="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-[#2E5C8A]" /> : <Moon className="w-4 h-4 text-[#101C2C]" />}
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#c14545] to-[#7F1D1D] hover:brightness-110 text-[#FFFFFF] font-bold transition shadow-sm"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Exit</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 sm:p-[2.5%] space-y-6 text-xs">
        <div style={panelStyle} className="rounded-3xl border p-5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold">Teacher Workspace</h1>
            <p className="opacity-80 mt-0.5 font-medium">
              Lectures: {videos.length} • Question Banks: {questionBanks.length} • Attendance Logs:{' '}
              {attendanceRecords.length}
            </p>
          </div>
          {savedMsg && (
            <span className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#4F7861] to-[#10263F] text-[#FFFFFF] font-bold shadow-sm flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#2E5C8A]" />
              <span>{savedMsg}</span>
            </span>
          )}
        </div>

        {activeNav === 'overview' && (
          <div className="grid sm:grid-cols-3 gap-4">
            <div style={panelStyle} className="rounded-3xl border border-l-4 border-l-[#4F7861] p-5 shadow-sm">
              <div className="opacity-80 font-bold">Total Lectures</div>
              <div className="font-serif text-2xl font-bold mt-1 text-[#4F7861]">{videos.length}</div>
            </div>
            <div style={panelStyle} className="rounded-3xl border border-l-4 border-l-[#4F7861] p-5 shadow-sm">
              <div className="opacity-80 font-bold">Question Banks</div>
              <div className="font-serif text-2xl font-bold mt-1 text-[#4F7861]">{questionBanks.length}</div>
            </div>
            <div style={panelStyle} className="rounded-3xl border border-l-4 border-l-[#4F7861] p-5 shadow-sm">
              <div className="opacity-80 font-bold">Attendance Entries</div>
              <div className="font-serif text-2xl font-bold mt-1 text-[#4F7861]">{attendanceRecords.length}</div>
            </div>
          </div>
        )}

        {activeNav === 'attendance' && (
          <form onSubmit={handleAttendanceSubmit} style={panelStyle} className="rounded-3xl border p-6 space-y-4 max-w-xl shadow-sm">
            <h2 className="font-serif text-lg font-bold">Mark Batch Attendance</h2>
            <div>
              <label className="block font-bold mb-1">Batch</label>
              <input
                type="text"
                value={batch}
                onChange={(e) => setBatch(e.target.value)}
                style={inputStyle}
                className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#2E5C8A]"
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
                className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#2E5C8A]"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                style={inputStyle}
                className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#2E5C8A]"
              >
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
              </select>
            </div>
            <button type="submit" className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#4F7861] to-[#10263F] hover:brightness-110 text-[#FFFFFF] font-extrabold transition shadow-sm">
              Save Attendance
            </button>
          </form>
        )}

        {activeNav === 'lectures' && (
          <form onSubmit={handleVideoSubmit} style={panelStyle} className="rounded-3xl border p-6 space-y-4 max-w-xl shadow-sm">
            <h2 className="font-serif text-lg font-bold">Add Lecture / YouTube Link</h2>
            <div>
              <label className="block font-bold mb-1">Lecture Title *</label>
              <input
                type="text"
                value={vidTitle}
                onChange={(e) => setVidTitle(e.target.value)}
                style={inputStyle}
                placeholder="Enter lecture title"
                className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#2E5C8A]"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Exam Tag</label>
              <input
                type="text"
                value={vidExam}
                onChange={(e) => setVidExam(e.target.value)}
                style={inputStyle}
                className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#2E5C8A]"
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
                className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#2E5C8A]"
              />
            </div>
            <button type="submit" className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#4F7861] to-[#10263F] hover:brightness-110 text-[#FFFFFF] font-extrabold transition shadow-sm">
              Publish Lecture
            </button>
          </form>
        )}

        {activeNav === 'qbs' && (
          <form onSubmit={handleQbSubmit} style={panelStyle} className="rounded-3xl border p-6 space-y-4 max-w-xl shadow-sm">
            <h2 className="font-serif text-lg font-bold">Upload Question Bank (Multiple Files)</h2>
            <div>
              <label className="block font-bold mb-1">Question Bank Title *</label>
              <input
                type="text"
                value={qbTitle}
                onChange={(e) => setQbTitle(e.target.value)}
                style={inputStyle}
                placeholder="e.g., MPSC Polity & Geography QB"
                className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#2E5C8A]"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Exam Category</label>
              <input
                type="text"
                value={qbExam}
                onChange={(e) => setQbExam(e.target.value)}
                style={inputStyle}
                className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#2E5C8A]"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Select Multiple Files</label>
              <input
                type="file"
                multiple
                onChange={(e) => setQbFiles(e.target.files || [])}
                style={inputStyle}
                className="w-full px-3.5 py-2 rounded-2xl border outline-none focus:border-[#2E5C8A]"
              />
            </div>
            <button type="submit" className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#4F7861] to-[#10263F] hover:brightness-110 text-[#FFFFFF] font-extrabold transition shadow-sm">
              Upload Question Bank
            </button>
          </form>
        )}
      </main>
    </div>
  );
}