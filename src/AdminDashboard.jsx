import React, { useState } from 'react';
import {
  LayoutDashboard,
  BookMarked,
  FileQuestion,
  Video,
  Award,
  Sun,
  Moon,
  Globe,
  LogOut,
  Upload,
  CheckCircle2,
} from 'lucide-react';

const DEFAULT_COVER =
  'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80';

export default function AdminDashboard({
  user = { name: 'Admin Desk', id: 'ADM301' },
  lang = 'en',
  setLang = () => {},
  darkMode = false,
  setDarkMode = () => {},
  ebooks = [],
  questionBanks = [],
  videos = [],
  certificates = [],
  onAddEbook = () => {},
  onAddQuestionBank = () => {},
  onAddVideo = () => {},
  onGenerateCertificate = () => {},
  onLogout = () => {},
}) {
  const [activeNav, setActiveNav] = useState('ebooks');
  const [bannerMsg, setBannerMsg] = useState('');

  // E-Book Upload State (Title + Cover Image + Multiple Files)
  const [bookTitle, setBookTitle] = useState('');
  const [bookCategory, setBookCategory] = useState('General Studies');
  const [coverPreview, setCoverPreview] = useState(DEFAULT_COVER);
  const [bookFiles, setBookFiles] = useState([]);

  // Question Bank Upload State (Multiple Files)
  const [qbTitle, setQbTitle] = useState('');
  const [qbExamTag, setQbExamTag] = useState('UPSC / MPSC');
  const [qbFiles, setQbFiles] = useState([]);

  // Video & YouTube Link State
  const [videoTitle, setVideoTitle] = useState('');
  const [videoExam, setVideoExam] = useState('MPSC & UPSC');
  const [videoType, setVideoType] = useState('youtube');
  const [videoUrl, setVideoUrl] = useState('');
  const [videoDuration, setVideoDuration] = useState('45 mins');

  // Certificate Generator State
  const [certStudentName, setCertStudentName] = useState('Aarav Kulkarni');
  const [certStudentId, setCertStudentId] = useState('STU101');
  const [certCourse, setCertCourse] = useState('MPSC Rajyaseva & Current Affairs');
  const [certDate, setCertDate] = useState(new Date().toISOString().slice(0, 10));
  const [certRemarks, setCertRemarks] = useState('Successfully completed course & assessments.');

  const navItems = [
    { id: 'overview', label: 'Admin Overview', icon: LayoutDashboard },
    { id: 'ebooks', label: 'Upload E-Books (Multi-File)', icon: BookMarked },
    { id: 'qbs', label: 'Upload Question Banks', icon: FileQuestion },
    { id: 'videos', label: 'Videos & YouTube Links', icon: Video },
    { id: 'certificates', label: 'Generate Certificate', icon: Award },
  ];

  const pageStyle = darkMode
    ? { backgroundColor: '#1B150B', color: '#F6EBD5' }
    : { backgroundColor: '#F6EBD5', color: '#3D3019' };

  const panelStyle = darkMode
    ? { backgroundColor: '#251D10', color: '#F6EBD5', borderColor: '#4D412A' }
    : { backgroundColor: '#FFF8E9', color: '#3D3019', borderColor: '#D9C8A5' };

  const inputStyle = darkMode
    ? { backgroundColor: '#1B150B', color: '#F6EBD5', borderColor: '#4D412A' }
    : { backgroundColor: '#F6EBD5', color: '#3D3019', borderColor: '#D9C8A5' };

  const mapUploadedFiles = (fileList, prefix) =>
    Array.from(fileList).map((file, idx) => ({
      id: `${prefix}-${Date.now()}-${idx}`,
      name: file.name,
      size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      type: file.type || (file.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : ''),
      previewUrl: URL.createObjectURL(file),
    }));

  const handleCoverFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverPreview(URL.createObjectURL(file));
  };

  const handleEbookSubmit = (e) => {
    e.preventDefault();
    if (!bookTitle.trim()) return;

    const mappedFiles = mapUploadedFiles(bookFiles, 'ef');

    onAddEbook({
      id: `bk-${Date.now()}`,
      title: bookTitle.trim(),
      category: bookCategory.trim() || 'General Studies',
      coverImage: coverPreview || DEFAULT_COVER,
      files:
        mappedFiles.length > 0
          ? mappedFiles
          : [{ id: `ef-default-${Date.now()}`, name: `${bookTitle.trim()}_Volume_1.pdf`, size: '1.8 MB' }],
    });

    setBookTitle('');
    setBookFiles([]);
    setBannerMsg('E-Book with cover image and multiple files published to Student Library.');
  };

  const handleQbSubmit = (e) => {
    e.preventDefault();
    if (!qbTitle.trim()) return;

    const mappedFiles = mapUploadedFiles(qbFiles, 'qbf');

    onAddQuestionBank({
      id: `qb-${Date.now()}`,
      title: qbTitle.trim(),
      examTag: qbExamTag.trim() || 'General',
      files:
        mappedFiles.length > 0
          ? mappedFiles
          : [{ id: `qbf-def-${Date.now()}`, name: `${qbTitle.trim()}_PYQ_Set.pdf`, size: '2.1 MB' }],
    });

    setQbTitle('');
    setQbFiles([]);
    setBannerMsg('Question Bank uploaded and visible to students.');
  };

  const handleVideoSubmit = (e) => {
    e.preventDefault();
    if (!videoTitle.trim() || !videoUrl.trim()) return;

    onAddVideo({
      id: `vid-${Date.now()}`,
      title: videoTitle.trim(),
      examTag: videoExam.trim() || 'All Exams',
      sourceType: videoType,
      url: videoUrl.trim(),
      duration: videoDuration.trim() || '30 mins',
    });

    setVideoTitle('');
    setVideoUrl('');
    setBannerMsg('Video / YouTube link added to Student Courses.');
  };

  const handleCertificateSubmit = (e) => {
    e.preventDefault();
    if (!certStudentName.trim() || !certCourse.trim()) return;

    const newCert = {
      id: `CERT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      studentName: certStudentName.trim(),
      studentId: certStudentId.trim() || 'STU101',
      courseOrExam: certCourse.trim(),
      issueDate: certDate,
      remarks: certRemarks.trim(),
    };

    onGenerateCertificate(newCert);
    setBannerMsg(`Certificate ${newCert.id} generated for ${newCert.studentName}.`);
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
          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#6d28d9] via-[#4338ca] to-[#312e81] text-[#e9d5ff] shadow-md">
            <div className="text-[10px] font-extrabold uppercase tracking-wider">Admin Control</div>
            <div className="font-serif text-base font-bold text-[#FFF8E9] mt-0.5">{user.name}</div>
            <div className="text-[11px] text-[#F6EBD5]/85">ID: {user.id}</div>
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
                    setBannerMsg('');
                  }}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl font-bold whitespace-nowrap transition ${
                    isActive
                      ? 'bg-gradient-to-r from-[#6d28d9] to-[#312e81] text-[#FFF8E9] shadow-sm'
                      : 'hover:bg-[#3D3019]/10'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#C69B42]' : ''}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 mt-4 border-t border-[#D9C8A5] dark:border-[#4D412A] flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'mr' : 'en')}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#e5b94e] to-[#C69B42] hover:brightness-110 text-[#2A200F] font-extrabold transition shadow-sm"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'मराठी' : 'ENG'}</span>
          </button>
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full border border-[#D9C8A5] dark:border-[#4D412A] hover:border-[#C69B42] transition"
            title="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-[#C69B42]" /> : <Moon className="w-4 h-4 text-[#3D3019]" />}
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#c14545] to-[#7F1D1D] hover:brightness-110 text-[#FFF8E9] font-bold transition shadow-sm"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Exit</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 sm:p-[2.5%] space-y-6 text-xs">
        <div style={panelStyle} className="rounded-3xl border p-5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold">Admin Content & Certificate Studio</h1>
            <p className="opacity-80 mt-0.5 font-medium">
              E-Books: {ebooks.length} • Question Banks: {questionBanks.length} • Videos: {videos.length} • Certificates: {certificates.length}
            </p>
          </div>
          {bannerMsg && (
            <span className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#2f8a5b] to-[#1f3a2e] text-[#FFF8E9] font-bold flex items-center gap-1.5 shadow-sm">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-[#C69B42]" />
              <span>{bannerMsg}</span>
            </span>
          )}
        </div>

        {activeNav === 'overview' && (
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div style={panelStyle} className="rounded-3xl border border-l-4 border-l-[#6d28d9] p-5 shadow-sm">
              <div className="opacity-80 font-bold">E-Books</div>
              <div className="font-serif text-2xl font-bold mt-1 text-[#6d28d9]">{ebooks.length}</div>
            </div>
            <div style={panelStyle} className="rounded-3xl border border-l-4 border-l-[#d97706] p-5 shadow-sm">
              <div className="opacity-80 font-bold">Question Banks</div>
              <div className="font-serif text-2xl font-bold mt-1 text-[#d97706]">{questionBanks.length}</div>
            </div>
            <div style={panelStyle} className="rounded-3xl border border-l-4 border-l-[#0d9488] p-5 shadow-sm">
              <div className="opacity-80 font-bold">Videos & YT Links</div>
              <div className="font-serif text-2xl font-bold mt-1 text-[#0d9488]">{videos.length}</div>
            </div>
            <div style={panelStyle} className="rounded-3xl border border-l-4 border-l-[#C69B42] p-5 shadow-sm">
              <div className="opacity-80 font-bold">Certificates Issued</div>
              <div className="font-serif text-2xl font-bold mt-1 text-[#C69B42]">{certificates.length}</div>
            </div>
          </div>
        )}

        {activeNav === 'ebooks' && (
          <form onSubmit={handleEbookSubmit} style={panelStyle} className="rounded-3xl border p-6 space-y-4 max-w-2xl shadow-sm">
            <h2 className="font-serif text-lg font-bold flex items-center gap-2">
              <Upload className="w-4 h-4 text-[#C69B42]" />
              <span>Upload E-Book with Cover Image & Multiple Files</span>
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold mb-1">Book Title *</label>
                <input
                  type="text"
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  style={inputStyle}
                  placeholder="e.g., NCERT & Balbharati Geography Set"
                  className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Subject / Category</label>
                <input
                  type="text"
                  value={bookCategory}
                  onChange={(e) => setBookCategory(e.target.value)}
                  style={inputStyle}
                  className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 items-center">
              <div className="space-y-2">
                <label className="block font-bold">Book Cover Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverFileChange}
                  style={inputStyle}
                  className="w-full px-3 py-2 rounded-2xl border outline-none focus:border-[#C69B42]"
                />
                <input
                  type="text"
                  value={coverPreview}
                  onChange={(e) => setCoverPreview(e.target.value)}
                  style={inputStyle}
                  placeholder="Or paste cover image URL"
                  className="w-full px-3 py-2 rounded-2xl border outline-none focus:border-[#C69B42]"
                />
              </div>

              <div className="flex justify-center">
                <img
                  src={coverPreview || DEFAULT_COVER}
                  alt="Cover Preview"
                  className="w-28 h-36 object-cover rounded-2xl border-2 border-[#C69B42]/70"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold mb-1">
                Upload Multiple Files (PDFs, Notes, Chapters) *
              </label>
              <input
                type="file"
                accept=".pdf,application/pdf,image/*,.doc,.docx"
                multiple
                onChange={(e) => setBookFiles(e.target.files || [])}
                style={inputStyle}
                className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
              />
              {bookFiles.length > 0 && (
                <div className="mt-2 text-[11px] font-semibold opacity-80">
                  Selected {bookFiles.length} file(s):{' '}
                  {Array.from(bookFiles)
                    .map((f) => f.name)
                    .join(', ')}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#6d28d9] to-[#312e81] hover:brightness-110 text-[#FFF8E9] font-extrabold transition shadow-sm"
            >
              Publish E-Book to Student Library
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
                placeholder="e.g., Combined Prelims PYQ Bank"
                className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Exam Tag</label>
              <input
                type="text"
                value={qbExamTag}
                onChange={(e) => setQbExamTag(e.target.value)}
                style={inputStyle}
                className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Upload Multiple QB Files</label>
              <input
                type="file"
                accept=".pdf,application/pdf,image/*,.doc,.docx"
                multiple
                onChange={(e) => setQbFiles(e.target.files || [])}
                style={inputStyle}
                className="w-full px-3.5 py-2 rounded-2xl border outline-none focus:border-[#C69B42]"
              />
            </div>
            <button type="submit" className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#6d28d9] to-[#312e81] hover:brightness-110 text-[#FFF8E9] font-extrabold transition shadow-sm">
              Publish Question Bank
            </button>
          </form>
        )}

        {activeNav === 'videos' && (
          <form onSubmit={handleVideoSubmit} style={panelStyle} className="rounded-3xl border p-6 space-y-4 max-w-xl shadow-sm">
            <h2 className="font-serif text-lg font-bold">Add Video or YouTube Link</h2>
            <div>
              <label className="block font-bold mb-1">Title *</label>
              <input
                type="text"
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
                style={inputStyle}
                placeholder="Enter video / lecture title"
                className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold mb-1">Source Type</label>
                <select
                  value={videoType}
                  onChange={(e) => setVideoType(e.target.value)}
                  style={inputStyle}
                  className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
                >
                  <option value="youtube">YouTube Link</option>
                  <option value="video">Video URL / Stream</option>
                </select>
              </div>
              <div>
                <label className="block font-bold mb-1">Exam Tag</label>
                <input
                  type="text"
                  value={videoExam}
                  onChange={(e) => setVideoExam(e.target.value)}
                  style={inputStyle}
                  className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
                />
              </div>
            </div>
            <div>
              <label className="block font-bold mb-1">YouTube / Video URL *</label>
              <input
                type="url"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                style={inputStyle}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
              />
            </div>
            <button type="submit" className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#6d28d9] to-[#312e81] hover:brightness-110 text-[#FFF8E9] font-extrabold transition shadow-sm">
              Save Video / YouTube Link
            </button>
          </form>
        )}

        {activeNav === 'certificates' && (
          <form onSubmit={handleCertificateSubmit} style={panelStyle} className="rounded-3xl border p-6 space-y-4 max-w-xl shadow-sm">
            <h2 className="font-serif text-lg font-bold">Generate Certificate for Student</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold mb-1">Student Name *</label>
                <input
                  type="text"
                  value={certStudentName}
                  onChange={(e) => setCertStudentName(e.target.value)}
                  style={inputStyle}
                  className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Student ID *</label>
                <input
                  type="text"
                  value={certStudentId}
                  onChange={(e) => setCertStudentId(e.target.value)}
                  style={inputStyle}
                  className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold mb-1">Course / Exam Title *</label>
                <input
                  type="text"
                  value={certCourse}
                  onChange={(e) => setCertCourse(e.target.value)}
                  style={inputStyle}
                  className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Issue Date</label>
                <input
                  type="date"
                  value={certDate}
                  onChange={(e) => setCertDate(e.target.value)}
                  style={inputStyle}
                  className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold mb-1">Remarks</label>
              <input
                type="text"
                value={certRemarks}
                onChange={(e) => setCertRemarks(e.target.value)}
                style={inputStyle}
                className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#e5b94e] to-[#C69B42] hover:brightness-110 text-[#2A200F] font-extrabold transition shadow-sm"
            >
              Generate & Send Certificate
            </button>
          </form>
        )}
      </main>
    </div>
  );
}