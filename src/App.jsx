import React, { useState } from 'react';
import HomePage from './HomePage';
import StudentDashboard from './StudentDashboard';
import TeacherDashboard from './TeacherDashboard';
import AdminDashboard from './AdminDashboard';

const INITIAL_BOOKS = [
  {
    id: 'bk-1',
    title: 'MPSC & UPSC Indian Polity Compendium',
    category: 'Polity & Constitution',
    coverImage:
      'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80',
    files: [
      { id: 'f-1', name: 'Part-I_Union_Executive_Notes.pdf', size: '2.4 MB', type: 'application/pdf' },
      { id: 'f-2', name: 'Part-II_Parliament_State_Legislature.pdf', size: '3.1 MB', type: 'application/pdf' },
      { id: 'f-3', name: 'Constitutional_Amendments_Chart.png', size: '820 KB', type: 'image/png' },
    ],
  },
];

const INITIAL_QBS = [
  {
    id: 'qb-1',
    title: 'MPSC & SSC Previous Year Question Bank (2018–2025)',
    examTag: 'MPSC / SSC',
    files: [
      { id: 'qf-1', name: 'Polity_History_PYQs_SetA.pdf', size: '1.9 MB' },
      { id: 'qf-2', name: 'Geography_Economy_PYQs_SetB.pdf', size: '2.2 MB' },
    ],
  },
];

const INITIAL_VIDEOS = [
  {
    id: 'vid-1',
    title: 'Fundamental Rights & Directive Principles (DPSP)',
    examTag: 'UPSC & MPSC',
    sourceType: 'youtube',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: '42 mins',
  },
];

const INITIAL_ATTENDANCE = [
  { id: 'att-1', date: '2026-12-11', batch: 'MPSC Rajyaseva Batch A', topic: 'Indian Polity - Parliament', status: 'Present' },
  { id: 'att-2', date: '2026-12-10', batch: 'MPSC Rajyaseva Batch A', topic: 'Maharashtra Geography - Rivers', status: 'Present' },
  { id: 'att-3', date: '2026-12-09', batch: 'MPSC Rajyaseva Batch A', topic: 'Modern History - Reformers', status: 'Absent' },
];

const INITIAL_CERTIFICATES = [
  {
    id: 'CERT-2026-8841',
    studentName: 'Aarav Kulkarni',
    studentId: 'STU101',
    courseOrExam: 'MPSC Rajyaseva Foundation & Current Affairs',
    issueDate: '2026-12-11',
    remarks: 'Completed 90%+ syllabus milestones & mock assessments.',
  },
];

export default function App() {
  const [lang, setLang] = useState('en');
  const [darkMode, setDarkMode] = useState(false);
  const [activeRole, setActiveRole] = useState(null); // null | 'student' | 'teacher' | 'admin'
  const [currentUser, setCurrentUser] = useState({ name: 'Aarav Kulkarni', id: 'STU101' });

  const [ebooks, setEbooks] = useState(INITIAL_BOOKS);
  const [questionBanks, setQuestionBanks] = useState(INITIAL_QBS);
  const [videos, setVideos] = useState(INITIAL_VIDEOS);
  const [attendanceRecords, setAttendanceRecords] = useState(INITIAL_ATTENDANCE);
  const [certificates, setCertificates] = useState(INITIAL_CERTIFICATES);

  const handleDemoLogin = (role) => {
    if (role === 'student') {
      setCurrentUser({ name: 'Aarav Kulkarni', id: 'STU101' });
    } else if (role === 'teacher') {
      setCurrentUser({ name: 'Prof. Snehal Deshmukh', id: 'TCH201' });
    } else if (role === 'admin') {
      setCurrentUser({ name: 'Admin Desk', id: 'ADM301' });
    }
    setActiveRole(role);
  };

  const handleRegisterSuccess = (record) => {
    setCurrentUser({
      name: record.fullName || 'New Aspirant',
      id: record.id || 'STU102',
    });
    setActiveRole('student');
  };

  const handleAddEbook = (newBook) => {
    setEbooks((prev) => [newBook, ...prev]);
  };

  const handleAddQuestionBank = (newQb) => {
    setQuestionBanks((prev) => [newQb, ...prev]);
  };

  const handleAddVideo = (newVideo) => {
    setVideos((prev) => [newVideo, ...prev]);
  };

  const handleGenerateCertificate = (cert) => {
    setCertificates((prev) => [cert, ...prev]);
  };

  const handleAddAttendance = (entry) => {
    setAttendanceRecords((prev) => [entry, ...prev]);
  };

  const handleLogout = () => setActiveRole(null);

  if (activeRole === 'student') {
    return (
      <StudentDashboard
        user={currentUser}
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        ebooks={ebooks}
        questionBanks={questionBanks}
        videos={videos}
        attendanceRecords={attendanceRecords}
        certificates={certificates}
        onLogout={handleLogout}
      />
    );
  }

  if (activeRole === 'teacher') {
    return (
      <TeacherDashboard
        user={currentUser}
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        videos={videos}
        questionBanks={questionBanks}
        attendanceRecords={attendanceRecords}
        onAddVideo={handleAddVideo}
        onAddQuestionBank={handleAddQuestionBank}
        onAddAttendance={handleAddAttendance}
        onLogout={handleLogout}
      />
    );
  }

  if (activeRole === 'admin') {
    return (
      <AdminDashboard
        user={currentUser}
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        ebooks={ebooks}
        questionBanks={questionBanks}
        videos={videos}
        certificates={certificates}
        onAddEbook={handleAddEbook}
        onAddQuestionBank={handleAddQuestionBank}
        onAddVideo={handleAddVideo}
        onGenerateCertificate={handleGenerateCertificate}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <HomePage
      lang={lang}
      setLang={setLang}
      darkMode={darkMode}
      setDarkMode={setDarkMode}
      onDemoLogin={handleDemoLogin}
      onRegisterSuccess={handleRegisterSuccess}
    />
  );
}