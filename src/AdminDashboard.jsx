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
    ? { backgroundColor: '#0B1D30', color: '#FAF6EE' }
    : { backgroundColor: '#FAF6EE', color: '#101C2C' };

  const panelStyle = darkMode
    ? { backgroundColor: '#10263F', color: '#FAF6EE', borderColor: '#1C3A52' }
    : { backgroundColor: '#FFFFFF', color: '#101C2C', borderColor: '#E2D6BC' };

  const inputStyle = darkMode
    ? { color: '#FAF6EE', borderColor: '#1C3A52' }
    : { color: '#101C2C', borderColor: '#E2D6BC' };

  const fieldClass =
    'w-full px-0 py-2.5 border-0 border-b-2 bg-transparent outline-none focus:border-[#2E5C8A] transition';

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
        className="w-full lg:w-80 border-b lg:border-b-0 lg:border-r p-6 flex flex-col justify-between shrink-0"
      >
        <div className="space-y-8">
          <div
            className="p-5 bg-gradient-to-br from-[#4F7861] via-[#4F7861] to-[#0B1D30] text-[#8CB4DE] shadow-md"
            style={{ borderRadius: '1.75rem 1.75rem 1.75rem 0' }}
          >
            <div className="text-[10px] font-extrabold uppercase tracking-[0.2em]">Admin Control</div>
            <div className="font-serif text-lg font-bold text-[#FFFFFF] mt-1">{user.name}</div>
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
                    setBannerMsg('');
                  }}
                  className={`flex items-center gap-3 px-3 py-3 font-bold whitespace-nowrap transition border-l-2 ${
                    isActive
                      ? 'border-l-[#2E5C8A] text-[#2E5C8A]'
                      : 'border-l-transparent opacity-70 hover:opacity-100 hover:border-l-[#4F7861]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-5 mt-5 border-t border-[#E2D6BC] dark:border-[#1C3A52] flex items-center justify-between gap-2 text-xs">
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
            className="p-2 border border-[#E2D6BC] dark:border-[#1C3A52] hover:border-[#2E5C8A] transition"
            title="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-[#2E5C8A]" /> : <Moon className="w-4 h-4 text-[#101C2C]" />}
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
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#E2D6BC] dark:border-[#1C3A52]">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold">Admin Content & Certificate Studio</h1>
            <p className="opacity-80 mt-1 font-medium">
              E-Books: {ebooks.length} • Question Banks: {questionBanks.length} • Videos: {videos.length} • Certificates: {certificates.length}
            </p>
          </div>
          {bannerMsg && (
            <span className="px-3.5 py-1.5 rounded-full bg-[#4F7861] text-[#FFFFFF] font-bold flex items-center gap-1.5 shadow-sm">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{bannerMsg}</span>
            </span>
          )}
        </div>

        {activeNav === 'overview' && (
          <div className="divide-y divide-[#E2D6BC] dark:divide-[#1C3A52] border-t border-b border-[#E2D6BC] dark:border-[#1C3A52]">
            <div className="flex items-center justify-between py-5">
              <div className="opacity-80 font-bold uppercase tracking-wide text-[11px]">E-Books</div>
              <div className="font-serif text-3xl font-bold text-[#4F7861]">{ebooks.length}</div>
            </div>
            <div className="flex items-center justify-between py-5">
              <div className="opacity-80 font-bold uppercase tracking-wide text-[11px]">Question Banks</div>
              <div className="font-serif text-3xl font-bold text-[#4F7861]">{questionBanks.length}</div>
            </div>
            <div className="flex items-center justify-between py-5">
              <div className="opacity-80 font-bold uppercase tracking-wide text-[11px]">Videos & YT Links</div>
              <div className="font-serif text-3xl font-bold text-[#4F7861]">{videos.length}</div>
            </div>
            <div className="flex items-center justify-between py-5">
              <div className="opacity-80 font-bold uppercase tracking-wide text-[11px]">Certificates Issued</div>
              <div className="font-serif text-3xl font-bold text-[#2E5C8A]">{certificates.length}</div>
            </div>
          </div>
        )}

        {activeNav === 'ebooks' && (
          <form onSubmit={handleEbookSubmit} className="space-y-6 max-w-2xl">
            <h2 className="font-serif text-xl font-bold flex items-center gap-2.5 pb-4 border-b border-[#E2D6BC] dark:border-[#1C3A52]">
              <Upload className="w-4 h-4 text-[#2E5C8A]" />
              <span>Upload E-Book with Cover Image & Multiple Files</span>
            </h2>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block font-bold mb-1">Book Title *</label>
                <input
                  type="text"
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  style={inputStyle}
                  placeholder="e.g., NCERT & Balbharati Geography Set"
                  className={fieldClass}
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Subject / Category</label>
                <input
                  type="text"
                  value={bookCategory}
                  onChange={(e) => setBookCategory(e.target.value)}
                  style={inputStyle}
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 items-center">
              <div className="space-y-3">
                <label className="block font-bold">Book Cover Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverFileChange}
                  style={inputStyle}
                  className={fieldClass}
                />
                <input
                  type="text"
                  value={coverPreview}
                  onChange={(e) => setCoverPreview(e.target.value)}
                  style={inputStyle}
                  placeholder="Or paste cover image URL"
                  className={fieldClass}
                />
              </div>

              <div className="flex justify-center">
                <img
                  src={coverPreview || DEFAULT_COVER}
                  alt="Cover Preview"
                  className="w-28 h-36 object-cover border-2 border-[#2E5C8A]/70"
                  style={{ borderRadius: '1rem 1rem 1rem 0' }}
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
                className={fieldClass}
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
              className="px-6 py-3 bg-[#4F7861] hover:bg-[#3D6350] text-[#FFFFFF] font-extrabold transition"
            >
              Publish E-Book to Student Library
            </button>
          </form>
        )}

        {activeNav === 'qbs' && (
          <form onSubmit={handleQbSubmit} className="space-y-6 max-w-xl">
            <h2 className="font-serif text-xl font-bold pb-4 border-b border-[#E2D6BC] dark:border-[#1C3A52]">
              Upload Question Bank (Multiple Files)
            </h2>
            <div>
              <label className="block font-bold mb-1">Question Bank Title *</label>
              <input
                type="text"
                value={qbTitle}
                onChange={(e) => setQbTitle(e.target.value)}
                style={inputStyle}
                placeholder="e.g., Combined Prelims PYQ Bank"
                className={fieldClass}
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Exam Tag</label>
              <input
                type="text"
                value={qbExamTag}
                onChange={(e) => setQbExamTag(e.target.value)}
                style={inputStyle}
                className={fieldClass}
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
                className={fieldClass}
              />
            </div>
            <button type="submit" className="px-6 py-3 bg-[#4F7861] hover:bg-[#3D6350] text-[#FFFFFF] font-extrabold transition">
              Publish Question Bank
            </button>
          </form>
        )}

        {activeNav === 'videos' && (
          <form onSubmit={handleVideoSubmit} className="space-y-6 max-w-xl">
            <h2 className="font-serif text-xl font-bold pb-4 border-b border-[#E2D6BC] dark:border-[#1C3A52]">
              Add Video or YouTube Link
            </h2>
            <div>
              <label className="block font-bold mb-1">Title *</label>
              <input
                type="text"
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
                style={inputStyle}
                placeholder="Enter video / lecture title"
                className={fieldClass}
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block font-bold mb-1">Source Type</label>
                <select
                  value={videoType}
                  onChange={(e) => setVideoType(e.target.value)}
                  style={inputStyle}
                  className={fieldClass}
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
                  className={fieldClass}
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
                className={fieldClass}
              />
            </div>
            <button type="submit" className="px-6 py-3 bg-[#4F7861] hover:bg-[#3D6350] text-[#FFFFFF] font-extrabold transition">
              Save Video / YouTube Link
            </button>
          </form>
        )}

        {activeNav === 'certificates' && (
          <form onSubmit={handleCertificateSubmit} className="space-y-6 max-w-xl">
            <h2 className="font-serif text-xl font-bold pb-4 border-b border-[#E2D6BC] dark:border-[#1C3A52]">
              Generate Certificate for Student
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block font-bold mb-1">Student Name *</label>
                <input
                  type="text"
                  value={certStudentName}
                  onChange={(e) => setCertStudentName(e.target.value)}
                  style={inputStyle}
                  className={fieldClass}
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Student ID *</label>
                <input
                  type="text"
                  value={certStudentId}
                  onChange={(e) => setCertStudentId(e.target.value)}
                  style={inputStyle}
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block font-bold mb-1">Course / Exam Title *</label>
                <input
                  type="text"
                  value={certCourse}
                  onChange={(e) => setCertCourse(e.target.value)}
                  style={inputStyle}
                  className={fieldClass}
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Issue Date</label>
                <input
                  type="date"
                  value={certDate}
                  onChange={(e) => setCertDate(e.target.value)}
                  style={inputStyle}
                  className={fieldClass}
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
                className={fieldClass}
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 bg-[#2E5C8A] hover:bg-[#101C2C] text-[#FFFFFF] font-extrabold transition"
            >
              Generate & Send Certificate
            </button>
          </form>
        )}
      </main>
    </div>
  );
}