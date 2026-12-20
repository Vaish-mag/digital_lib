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
    : { backgroundColor: '#FFFFFF', color: '#101C2C', borderColor: '#D9C69C' };

  const inputStyle = darkMode
    ? { color: '#FAF6EE', borderColor: '#1C3A52' }
    : { color: '#101C2C', borderColor: '#D9C69C' };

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

  const fieldClass =
    'w-full px-0 py-2.5 border-0 border-b-2 bg-transparent outline-none focus:border-[#1A5FA8] transition';

  return (
    <div
      style={pageStyle}
      className={`min-h-screen flex flex-col lg:flex-row transition-colors ${
        darkMode ? 'khadi-dark-bg' : 'khadi-weave-bg'
      }`}
    >
      <aside
        style={panelStyle}
        className="w-full lg:w-80 border-b lg:border-b-0 lg:border-r p-6 flex flex-col justify-between shrink-0"
      >
        <div className="space-y-8">
          <div
            className="p-5 bg-gradient-to-br from-[#2F6B4C] via-[#1A5FA8] to-[#10263F] text-[#FFFFFF] shadow-md"
            style={{ borderRadius: '1.75rem 1.75rem 1.75rem 0' }}
          >
            <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#7FD19A]">
              Teacher Portal
            </div>
            <div className="font-serif text-lg font-bold mt-1">{user.name}</div>
            <div className="text-[11px] text-[#FAF6EE]/85">ID: {user.id}</div>
          </div>

          <nav className="flex lg:flex-col gap-1 overflow-x-auto text-xs khadi-scrollbar">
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
                  className={`flex items-center gap-3 px-3 py-3 font-bold whitespace-nowrap transition border-l-2 ${
                    isActive
                      ? 'border-l-[#1A5FA8] text-[#1A5FA8]'
                      : 'border-l-transparent opacity-70 hover:opacity-100 hover:border-l-[#2F6B4C]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-5 mt-5 border-t border-[#D9C69C] dark:border-[#1C3A52] flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="underline-grow flex items-center gap-1 font-extrabold"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'हिंदी' : 'ENG'}</span>
          </button>
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 border border-[#D9C69C] dark:border-[#1C3A52] hover:border-[#1A5FA8] transition"
            title="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-[#1A5FA8]" /> : <Moon className="w-4 h-4 text-[#101C2C]" />}
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="underline-grow flex items-center gap-1 font-bold text-[#991B1B]"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Exit</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 sm:p-10 space-y-8 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#D9C69C] dark:border-[#1C3A52]">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold">Teacher Workspace</h1>
            <p className="opacity-80 mt-1 font-medium">
              Lectures: {videos.length} • Question Banks: {questionBanks.length} • Attendance Logs:{' '}
              {attendanceRecords.length}
            </p>
          </div>
          {savedMsg && (
            <span className="px-3.5 py-1.5 rounded-full bg-[#2F6B4C] text-[#FFFFFF] font-bold shadow-sm flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>{savedMsg}</span>
            </span>
          )}
        </div>

        {activeNav === 'overview' && (
          <div className="divide-y divide-[#D9C69C] dark:divide-[#1C3A52] border-t border-b border-[#D9C69C] dark:border-[#1C3A52]">
            <div className="flex items-center justify-between py-5">
              <div className="opacity-80 font-bold uppercase tracking-wide text-[11px]">Total Lectures</div>
              <div className="font-serif text-3xl font-bold text-[#2F6B4C]">{videos.length}</div>
            </div>
            <div className="flex items-center justify-between py-5">
              <div className="opacity-80 font-bold uppercase tracking-wide text-[11px]">Question Banks</div>
              <div className="font-serif text-3xl font-bold text-[#2F6B4C]">{questionBanks.length}</div>
            </div>
            <div className="flex items-center justify-between py-5">
              <div className="opacity-80 font-bold uppercase tracking-wide text-[11px]">Attendance Entries</div>
              <div className="font-serif text-3xl font-bold text-[#2F6B4C]">{attendanceRecords.length}</div>
            </div>
          </div>
        )}

        {activeNav === 'attendance' && (
          <form onSubmit={handleAttendanceSubmit} className="space-y-6 max-w-xl">
            <h2 className="font-serif text-xl font-bold pb-4 border-b border-[#D9C69C] dark:border-[#1C3A52]">
              Mark Batch Attendance
            </h2>
            <div>
              <label className="block font-bold mb-1">Batch</label>
              <input
                type="text"
                value={batch}
                onChange={(e) => setBatch(e.target.value)}
                style={inputStyle}
                className={fieldClass}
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
                className={fieldClass}
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                style={inputStyle}
                className={fieldClass}
              >
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
              </select>
            </div>
            <button type="submit" className="px-6 py-3 bg-[#2F6B4C] hover:bg-[#3D6350] text-[#FFFFFF] font-extrabold transition">
              Save Attendance
            </button>
          </form>
        )}

        {activeNav === 'lectures' && (
          <form onSubmit={handleVideoSubmit} className="space-y-6 max-w-xl">
            <h2 className="font-serif text-xl font-bold pb-4 border-b border-[#D9C69C] dark:border-[#1C3A52]">
              Add Lecture / YouTube Link
            </h2>
            <div>
              <label className="block font-bold mb-1">Lecture Title *</label>
              <input
                type="text"
                value={vidTitle}
                onChange={(e) => setVidTitle(e.target.value)}
                style={inputStyle}
                placeholder="Enter lecture title"
                className={fieldClass}
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Exam Tag</label>
              <input
                type="text"
                value={vidExam}
                onChange={(e) => setVidExam(e.target.value)}
                style={inputStyle}
                className={fieldClass}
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
                className={fieldClass}
              />
            </div>
            <button type="submit" className="px-6 py-3 bg-[#2F6B4C] hover:bg-[#3D6350] text-[#FFFFFF] font-extrabold transition">
              Publish Lecture
            </button>
          </form>
        )}

        {activeNav === 'qbs' && (
          <form onSubmit={handleQbSubmit} className="space-y-6 max-w-xl">
            <h2 className="font-serif text-xl font-bold pb-4 border-b border-[#D9C69C] dark:border-[#1C3A52]">
              Upload Question Bank (Multiple Files)
            </h2>
            <div>
              <label className="block font-bold mb-1">Question Bank Title *</label>
              <input
                type="text"
                value={qbTitle}
                onChange={(e) => setQbTitle(e.target.value)}
                style={inputStyle}
                placeholder="e.g., MPSC Polity & Geography QB"
                className={fieldClass}
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Exam Category</label>
              <input
                type="text"
                value={qbExam}
                onChange={(e) => setQbExam(e.target.value)}
                style={inputStyle}
                className={fieldClass}
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Select Multiple Files</label>
              <input
                type="file"
                multiple
                onChange={(e) => setQbFiles(e.target.files || [])}
                style={inputStyle}
                className={fieldClass}
              />
            </div>
            <button type="submit" className="px-6 py-3 bg-[#2F6B4C] hover:bg-[#3D6350] text-[#FFFFFF] font-extrabold transition">
              Upload Question Bank
            </button>
          </form>
        )}
      </main>
    </div>
  );
}