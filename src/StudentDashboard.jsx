import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Newspaper,
  BookMarked,
  Library,
  FileQuestion,
  CalendarCheck,
  Award,
  Sun,
  Moon,
  Globe,
  LogOut,
  FileText,
  PlayCircle,
  X,
  ExternalLink,
  ListChecks,
  CheckCircle2,
  XCircle,
  Clock,
  BarChart3,
  Grid3x3,
  Lock,
  ShieldAlert,
} from 'lucide-react';
import { upscPrelimsQuestions } from './data/upscPrelimsQuestions';
import { sscQuestions } from './data/sscQuestions';
import { bankingQuestions } from './data/bankingQuestions';
import './styles/student-dashboard.css';
import {
  recordQuizAttempt,
  recordActivity,
  getActivities,
  getAchievements,
  getLearningStreak,
  getTodayGoals,
  toggleGoal,
  addCustomGoal,
  getProfileOverrides,
  saveProfileOverrides,
  getAttendanceStats,
  getQuizStats,
} from './services/dashboardService';
import WelcomeHeader from './components/dashboard/WelcomeHeader';
import StudentProfileCard from './components/dashboard/StudentProfileCard';
import QuickStats from './components/dashboard/QuickStats';
import LearningProgress from './components/dashboard/LearningProgress';
import RecentBooks from './components/dashboard/RecentBooks';
import QuizAnalytics from './components/dashboard/QuizAnalytics';
import AttendanceAnalytics from './components/dashboard/AttendanceAnalytics';
import StudyPlanner from './components/dashboard/StudyPlanner';
import RecentActivity from './components/dashboard/RecentActivity';
import Achievements from './components/dashboard/Achievements';
import UpcomingExams from './components/dashboard/UpcomingExams';
import AIStudyAssistant from './components/dashboard/AIStudyAssistant';

const ncertChapters = (code, count, chapterWord = 'Chapter') =>
  Array.from({ length: count }, (_, i) => ({
    name: `${chapterWord} ${i + 1}`,
    url: `https://ncert.nic.in/textbook/pdf/${code}${String(i + 1).padStart(2, '0')}.pdf`,
  }));

const formatClock = (totalSeconds) => {
  const s = Math.max(0, totalSeconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
};

const EXAM_TAG_GRADIENTS = [
  { match: /upsc/i, className: 'bg-gradient-to-r from-[#0A7E46] to-[#0A7E46]' },
  { match: /ssc|रेल्वे|railway/i, className: 'bg-gradient-to-r from-[#0A7E46] to-[#16B364]' },
  { match: /bank|बँकिंग/i, className: 'bg-gradient-to-r from-[#0A7E46] to-[#0A7E46]' },
  { match: /mpsc/i, className: 'bg-gradient-to-r from-[#0A7E46] to-[#0A7E46]' },
  { match: /insurance/i, className: 'bg-gradient-to-r from-[#0A7E46] to-[#07120C]' },
];
const examTagClass = (tag = '') =>
  EXAM_TAG_GRADIENTS.find((g) => g.match.test(tag))?.className ||
  'bg-gradient-to-r from-[#0E1913] to-[#1E3328]';

const LABELS = {
  en: {
    portalTag: 'Student Portal',
    welcome: 'Welcome',
    studentIdPrefix: 'Student ID',
    logout: 'Logout',
    subtitle: 'Central & Maharashtra Exam Preparation • Synchronized Library & LMS',
    certificatesBtn: 'Certificates',
    navDashboard: 'My One Dashboard',
    navCourses: 'My Courses',
    navCurrentAffairs: 'Current Affairs',
    navEbooks: 'E-Books',
    navLibrary: 'Digital Library',
    navQuizzes: 'Quizzes',
    navQuestionBanks: 'Question Banks',
    navAttendance: 'Attendance',
    statEbooks: 'E-Books Available',
    statQbs: 'Question Banks',
    statVideos: 'Video & YT Lessons',
    statCerts: 'Certificates Earned',
    recentEbooksTitle: 'Recent E-Books & Multi-File Sets',
    filesAttached: 'files attached',
    openBtn: 'Open',
    caCertTitle: 'Current Affairs & Certificates',
    viewCertsInCa: 'View Certificates in Current Affairs',
    lecturesTitle: 'Uploaded Lectures & YouTube Links',
    watchBtn: 'Watch',
    caTabAffairs: 'Current Affairs Updates',
    caTabCerts: 'Certificates',
    myCertsHeading: 'My Certificates (Current Affairs Section)',
    noCertsMsg: 'No certificates generated yet.',
    certIdPrefix: 'ID',
    issuedTo: 'Issued to',
    viewCertBtn: 'View Certificate',
    attachedFiles: 'Attached Files',
    viewFileBtn: 'Read',
    qbHeading: 'Question Banks',
    filesCount: 'files',
    quizzesHeading: 'Quizzes',
    quizzesSub: 'Quick multiple-choice quizzes — pick an answer for each question, then submit to see your score',
    questionsWord: 'Questions',
    startQuizBtn: 'Start Quiz',
    backToQuizzesBtn: 'Back to Quizzes',
    scoreLabel: 'Your Score',
    submitQuizBtn: 'Submit Quiz',
    retakeQuizBtn: 'Retake Quiz',
    correctAnswerTag: 'Correct answer',
    yourAnswerTag: 'Your answer',
    timeLeftLabel: 'Time Left',
    autoSubmittedMsg: "Time's up — your quiz was submitted automatically.",
    secureModeLabel: 'Secure Exam Mode',
    violationsLabel: 'Violations',
    violationTabSwitchMsg: 'Warning: switching tabs or windows is not allowed during the exam.',
    violationFullscreenMsg: 'Warning: exiting full-screen mode is not allowed during the exam.',
    actionBlockedMsg: 'This action (copy, right-click or keyboard shortcut) is disabled during the exam.',
    violationTerminatedMsg:
      'Exam auto-submitted: too many security violations (tab switches / exiting full-screen).',
    performanceMatrixHeading: 'Performance Matrix',
    subjectWord: 'Subject',
    totalWord: 'Total',
    correctWord: 'Correct',
    incorrectWord: 'Incorrect',
    unattemptedWord: 'Unattempted',
    accuracyWord: 'Accuracy',
    overallScoreLabel: 'Overall Score',
    timeTakenLabel: 'Time Taken',
    showReviewBtn: 'Show Detailed Answer Review',
    hideReviewBtn: 'Hide Detailed Answer Review',
    jumpToLabel: 'Jump to question',
    answeredWord: 'Answered',
    notAnsweredWord: 'Not answered',
    quizzes: [
      {
        id: 'polity-quiz-1',
        title: 'Indian Polity — Quick Quiz',
        examTag: 'UPSC / MPSC',
        timeLimitMinutes: 10,
        questions: [
          {
            q: 'Who is known as the "Father of the Indian Constitution"?',
            options: ['Mahatma Gandhi', 'Dr. B.R. Ambedkar', 'Jawaharlal Nehru', 'Sardar Patel'],
            correct: 1,
            subject: 'Polity',
          },
          {
            q: 'The Constitution of India was adopted on which date?',
            options: ['26 January 1950', '15 August 1947', '26 November 1949', '26 January 1949'],
            correct: 2,
            subject: 'Polity',
          },
          {
            q: 'How many Fundamental Duties are currently listed in the Constitution?',
            options: ['9', '10', '11', '12'],
            correct: 2,
            subject: 'Polity',
          },
          {
            q: 'Which Article of the Constitution abolished untouchability?',
            options: ['Article 15', 'Article 17', 'Article 19', 'Article 21'],
            correct: 1,
            subject: 'Polity',
          },
          {
            q: 'The Right to Education is a Fundamental Right under which Article?',
            options: ['Article 14', 'Article 19', 'Article 21A', 'Article 32'],
            correct: 2,
            subject: 'Polity',
          },
        ],
      },
      {
        id: 'geography-quiz-1',
        title: 'Indian Geography — Quick Quiz',
        examTag: 'SSC / Railways',
        timeLimitMinutes: 10,
        questions: [
          {
            q: 'Which is the longest river in India?',
            options: ['Godavari', 'Yamuna', 'Narmada', 'Ganga'],
            correct: 3,
            subject: 'Geography',
          },
          {
            q: 'Mount K2 is located in which mountain range?',
            options: ['Himalayas', 'Karakoram', 'Aravalli', 'Western Ghats'],
            correct: 1,
            subject: 'Geography',
          },
          {
            q: 'Which state has the longest coastline in India?',
            options: ['Maharashtra', 'Tamil Nadu', 'Gujarat', 'Andhra Pradesh'],
            correct: 2,
            subject: 'Geography',
          },
          {
            q: 'The Tropic of Cancer passes through how many Indian states?',
            options: ['6', '7', '8', '9'],
            correct: 2,
            subject: 'Geography',
          },
          {
            q: 'Which is the largest desert in India?',
            options: ['Thar', 'Rann of Kutch', 'Deccan', 'Rajasthan'],
            correct: 0,
            subject: 'Geography',
          },
        ],
      },
      {
        id: 'gk-quiz-1',
        title: 'General Knowledge — Quick Quiz',
        examTag: 'Banking / All Exams',
        timeLimitMinutes: 10,
        questions: [
          {
            q: 'The Reserve Bank of India (RBI) was established in which year?',
            options: ['1935', '1947', '1950', '1969'],
            correct: 0,
            subject: 'General Knowledge',
          },
          {
            q: 'Who was the first President of India?',
            options: ['Jawaharlal Nehru', 'Dr. Rajendra Prasad', 'Dr. S. Radhakrishnan', 'Zakir Hussain'],
            correct: 1,
            subject: 'General Knowledge',
          },
          {
            q: 'SEBI regulates which sector in India?',
            options: ['Banking', 'Insurance', 'Securities Market', 'Telecom'],
            correct: 2,
            subject: 'General Knowledge',
          },
          {
            q: 'NITI Aayog replaced which earlier body?',
            options: ['Finance Commission', 'Planning Commission', 'Law Commission', 'Election Commission'],
            correct: 1,
            subject: 'General Knowledge',
          },
          {
            q: 'The headquarters of the United Nations is located in?',
            options: ['Geneva', 'Paris', 'London', 'New York'],
            correct: 3,
            subject: 'General Knowledge',
          },
        ],
      },
      {
        id: 'upsc-prelims-mock-1',
        title: 'UPSC Prelims GS Paper I — Full Length Mock Test',
        examTag: 'UPSC Civil Services',
        timeLimitMinutes: 120,
        secureMode: true,
        questions: upscPrelimsQuestions,
      },
      {
        id: 'ssc-mock-1',
        title: 'SSC CGL / CHSL — Full Length Mock Test',
        examTag: 'SSC',
        timeLimitMinutes: 120,
        secureMode: true,
        questions: sscQuestions,
      },
      {
        id: 'banking-mock-1',
        title: 'Banking (IBPS / SBI PO & Clerk) — Full Length Mock Test',
        examTag: 'Banking',
        timeLimitMinutes: 120,
        secureMode: true,
        questions: bankingQuestions,
      },
    ],
    attendanceHeading: 'Attendance Record',
    presentWord: 'Present',
    absentWord: 'Absent',
    noLiveFileMsg:
      'Sample starter item without a live browser file. Upload a PDF from the Admin dashboard to read it here.',
    closeBtn: 'Close',
    certOfCompletion: 'Certificate of Completion',
    awardedToPrefix: 'Awarded to',
    onDateWord: 'on',
    certIdFull: 'Certificate ID',
    caItems: [
      {
        id: 'ca-1',
        date: '11 Dec 2026',
        tag: 'National & Polity',
        title: 'Union & State Commission Annual Governance & Digital Reforms Briefing',
        summary: 'Key constitutional & administrative updates relevant for UPSC CSE and MPSC Rajyaseva.',
      },
      {
        id: 'ca-2',
        date: '09 Dec 2026',
        tag: 'Maharashtra',
        title: 'Maharashtra Infrastructure, Water Conservation & District Policy Digest',
        summary: 'Important state-specific schemes, budget highlights, and regional developments.',
      },
      {
        id: 'ca-3',
        date: '07 Dec 2026',
        tag: 'Economy & Science',
        title: 'RBI Monetary Policy, Green Energy & Space Mission Monthly Roundup',
        summary: 'Concise factual notes for Prelims MCQs and Mains answer enrichment.',
      },
    ],
    freeResourcesHeading: 'Free Official Resources',
    freeResourcesSub: 'Complete official PDFs — click any chapter/paper to open it directly in a new tab',
    resourceBookSets: [
      {
        category: 'NCERT Class 10 — Complete Textbooks (All Chapters)',
        sets: [
          { title: 'Geography — Contemporary India II', files: ncertChapters('jess1', 7) },
          { title: 'Economics — Understanding Economic Development', files: ncertChapters('jess2', 5) },
          { title: 'History — India & the Contemporary World II', files: ncertChapters('jess3', 5) },
          { title: 'Political Science — Democratic Politics II', files: ncertChapters('jess4', 5) },
          { title: 'Science (Physics, Chemistry & Biology)', files: ncertChapters('jesc1', 13) },
          { title: 'Mathematics', files: ncertChapters('jemh1', 14) },
        ],
      },
      {
        category: 'UPSC Civil Services Exam — Question Bank by Year',
        sets: [
          {
            title: 'Preliminary 2026',
            files: [
              { name: 'General Studies Paper I', url: 'https://www.upsc.gov.in/uploads/2026/07/QP_CSP_2026_GENERAL_STUDIES_PAPER-I_25052026.pdf' },
              { name: 'General Studies Paper II (CSAT)', url: 'https://www.upsc.gov.in/uploads/2026/07/QP_CSP_2026_GENERAL_STUDIES_PAPER-II_25052026.pdf' },
            ],
          },
          {
            title: 'Main 2025',
            files: [
              { name: 'General Studies Paper I', url: 'https://www.upsc.gov.in/uploads/2026/07/general-studies-paper-i-1-1.pdf' },
              { name: 'General Studies Paper II', url: 'https://www.upsc.gov.in/uploads/2026/07/general-studies-paper-ii-1-1.pdf' },
              { name: 'General Studies Paper III', url: 'https://www.upsc.gov.in/uploads/2026/07/general-studies-paper-iii-1-1.pdf' },
              { name: 'General Studies Paper IV', url: 'https://www.upsc.gov.in/uploads/2026/07/general-studies-paper-iv-1-1.pdf' },
            ],
          },
          {
            title: 'Preliminary 2025',
            files: [
              { name: 'General Studies Paper I', url: 'https://www.upsc.gov.in/uploads/2026/07/QP-CSP-25-GENERAL-STUDIES-PAPER-I-26052025.pdf' },
              { name: 'General Studies Paper II (CSAT)', url: 'https://www.upsc.gov.in/uploads/2026/07/QP-CSP-25-GENERAL-STUDIES-PAPER-II-26052025-1.pdf' },
            ],
          },
          {
            title: 'Preliminary 2024',
            files: [
              { name: 'General Studies Paper I', url: 'https://www.upsc.gov.in/uploads/2026/07/general-studies-paper-i-4-1.pdf' },
              { name: 'General Studies Paper II (CSAT)', url: 'https://www.upsc.gov.in/uploads/2026/07/general-studies-paper-ii-4-1.pdf' },
            ],
          },
        ],
      },
      {
        category: 'SSC CGL & CHSL — Question Bank by Year (Shift-wise)',
        sets: [
          {
            title: 'SSC CHSL Tier-I 2023',
            files: [
              { name: '08 Aug 2023 — Shift 1', url: 'https://vault.sscdrishti.com/english_file_uploads/1748943757_SSC-CHSL-Tier-I-Question-Paper-English-08-August-2023-Shift-1.pdf' },
              { name: '08 Aug 2023 — Shift 2', url: 'https://vault.sscdrishti.com/english_file_uploads/1748943760_SSC-CHSL-Tier-I-Question-Paper-English-08-August-2023-Shift-2.pdf' },
              { name: '07 Aug 2023 — Shift 1', url: 'https://vault.sscdrishti.com/english_file_uploads/1748943743_SSC-CHSL-Tier-I-Question-Paper-English-07-August-2023-Shift-1.pdf' },
            ],
          },
          {
            title: 'SSC CGL Tier-I 2021 (Hindi)',
            files: [
              { name: '24 Aug 2021 — Shift 1', url: 'https://vault.sscdrishti.com/english_file_uploads/1765173491_SSC-CGL-Tier-I-Question-Paper-Hindi-24-August-2021-Shift-1.pdf' },
              { name: '23 Aug 2021 — Shift 1', url: 'https://vault.sscdrishti.com/english_file_uploads/1765173327_SSC-CGL-Tier-I-Question-Paper-Hindi-23-August-2021-Shift-1.pdf' },
              { name: '20 Aug 2021 — Shift 1', url: 'https://vault.sscdrishti.com/english_file_uploads/1765173100_SSC-CGL-Tier-I-Question-Paper-Hindi-20-August-2021-Shift-1.pdf' },
            ],
          },
        ],
      },
      {
        category: 'RRB NTPC — Question Bank by Year (Shift-wise)',
        sets: [
          {
            title: 'Graduate Level CBT-2, 2025',
            files: [
              { name: '13 Oct 2025 — Shift I (English)', url: 'https://vault.sscdrishti.com/english_file_uploads/1768643348_RRB-NTPC-Graduate-level-CBT-2-Question-Paper-English-13-10-2025-Shift-I.pdf' },
              { name: '13 Oct 2025 — Shift II (English)', url: 'https://vault.sscdrishti.com/english_file_uploads/1768643348_RRB-NTPC-Graduate-level-CBT-2-Question-Paper-English-13-10-2025-Shift-II.pdf' },
              { name: '13 Oct 2025 — Shift I (Hindi)', url: 'https://vault.sscdrishti.com/english_file_uploads/1768643213_RRB-NTPC-Graduate-level-CBT-2-Question-Paper-Hindi-13-10-2025-Shift-I.pdf' },
            ],
          },
        ],
      },
      {
        category: 'Union Budget & Economic Survey 2026–27',
        sets: [
          {
            title: 'Union Budget Documents',
            files: [
              { name: "Finance Minister's Budget Speech", url: 'https://www.indiabudget.gov.in/doc/Budget_Speech.pdf' },
              { name: 'Budget Highlights (Key Features)', url: 'https://www.indiabudget.gov.in/doc/bh1.pdf' },
            ],
          },
          {
            title: 'Economic Survey',
            files: [{ name: 'Full Report', url: 'https://www.indiabudget.gov.in/economicsurvey/doc/echapter.pdf' }],
          },
        ],
      },
    ],
    resourceGroups: [
      {
        category: 'More NCERT & Digital Libraries',
        links: [
          { name: 'NCERT Textbooks (All Classes & Subjects)', url: 'https://ncert.nic.in/textbook.php' },
          { name: 'ePathshala (NCERT Digital Library)', url: 'https://epathshala.nic.in/' },
          { name: 'NIOS Study Material', url: 'https://www.nios.ac.in/online-course-material.aspx' },
          { name: 'National Digital Library of India', url: 'https://ndl.iitkgp.ac.in/' },
        ],
      },
      {
        category: 'Current Affairs & Govt. Publications',
        links: [
          { name: 'PIB — Press Information Bureau', url: 'https://pib.gov.in/' },
          { name: 'Yojana Magazine', url: 'https://yojana.gov.in/' },
          { name: 'Kurukshetra Magazine', url: 'https://kurukshetra.gov.in/' },
          { name: 'India Code (Constitution & Laws)', url: 'https://www.indiacode.nic.in/' },
          { name: 'PRS Legislative Research', url: 'https://prsindia.org/' },
        ],
      },
    ],
    examSectors: [
      {
        category: 'UPSC — Civil Services',
        links: [
          { name: 'Official Website', url: 'https://upsc.gov.in/' },
          { name: 'Notifications & Exam Calendar', url: 'https://upsc.gov.in/whats-new' },
        ],
      },
      {
        category: 'SSC — Staff Selection Commission',
        links: [{ name: 'Official Website & Notices', url: 'https://ssc.nic.in/' }],
      },
      {
        category: 'Banking',
        links: [
          { name: 'IBPS — Official Website', url: 'https://www.ibps.in/' },
          { name: 'RBI — Recruitment Portal', url: 'https://opportunities.rbi.org.in/' },
        ],
      },
      {
        category: 'Railways',
        links: [{ name: 'RRB — Official Apply Portal', url: 'https://www.rrbapply.gov.in/' }],
      },
      {
        category: 'Defence',
        links: [
          { name: 'Join Indian Army', url: 'https://joinindianarmy.nic.in/' },
          { name: 'Join Indian Navy', url: 'https://www.joinindiannavy.gov.in/' },
          { name: 'Join Indian Air Force', url: 'https://indianairforce.nic.in/' },
        ],
      },
      {
        category: 'Teaching',
        links: [
          { name: 'CTET — Official Website', url: 'https://ctet.nic.in/' },
          { name: 'UGC NET — Official Website', url: 'https://ugcnet.nta.ac.in/' },
          { name: 'Maharashtra TET — Exam Timetable', url: 'https://mahatet.in/Notices/TimeTable/ShowTimeTable' },
        ],
      },
      {
        category: 'Judiciary',
        links: [{ name: 'Department of Justice, Govt. of India', url: 'https://doj.gov.in/' }],
      },
      {
        category: 'State Public Service Commissions',
        links: [
          { name: 'MPSC — Maharashtra (Official, incl. Latest Updates)', url: 'https://mpsc.gov.in/' },
          { name: 'UPPSC — Notifications/Advertisements', url: 'https://uppsc.up.nic.in/CandidatePages/Notifications.aspx' },
          { name: 'RPSC — Event / Exam Calendar', url: 'https://rpsc.rajasthan.gov.in/eventcalendar' },
        ],
      },
      {
        category: 'PSU / Engineering',
        links: [{ name: 'SAIL — Careers & Notifications', url: 'https://sailcareers.com/' }],
      },
      {
        category: 'State Police',
        links: [{ name: 'Maharashtra Police — Recruitment 2024–25', url: 'https://www.mahapolice.gov.in/police-recru.php/' }],
      },
    ],
  },
  hi: {
    portalTag: 'छात्र पोर्टल',
    welcome: 'स्वागत है',
    studentIdPrefix: 'छात्र आईडी',
    logout: 'लॉगआउट',
    subtitle: 'केंद्रीय एवं महाराष्ट्र परीक्षा तैयारी • डिजिटल पुस्तकालय व LMS',
    certificatesBtn: 'प्रमाणपत्र',
    navDashboard: 'मेरा डैशबोर्ड',
    navCourses: 'मेरे पाठ्यक्रम',
    navCurrentAffairs: 'करेंट अफेयर्स',
    navEbooks: 'ई-पुस्तकें',
    navLibrary: 'डिजिटल पुस्तकालय',
    navQuizzes: 'क्विज़',
    navQuestionBanks: 'प्रश्न बैंक',
    navAttendance: 'उपस्थिति रिकॉर्ड',
    statEbooks: 'उपलब्ध ई-पुस्तकें',
    statQbs: 'प्रश्न बैंक',
    statVideos: 'वीडियो व YT क्लास',
    statCerts: 'प्राप्त प्रमाणपत्र',
    recentEbooksTitle: 'हाल की ई-पुस्तकें व संग्रह',
    filesAttached: 'फाइलें जोड़ी गईं',
    openBtn: 'खोलें',
    caCertTitle: 'करेंट अफेयर्स व प्रमाणपत्र',
    viewCertsInCa: 'करेंट अफेयर्स विभाग के प्रमाणपत्र देखें',
    lecturesTitle: 'अपलोड किए गए व्याख्यान व YouTube लिंक',
    watchBtn: 'देखें',
    caTabAffairs: 'करेंट अफेयर्स अपडेट्स',
    caTabCerts: 'प्रमाणपत्र',
    myCertsHeading: 'मेरे प्रमाणपत्र (करेंट अफेयर्स विभाग)',
    noCertsMsg: 'अभी तक कोई प्रमाणपत्र तैयार नहीं हुआ है।',
    certIdPrefix: 'क्रमांक',
    issuedTo: 'नाम',
    viewCertBtn: 'प्रमाणपत्र देखें',
    attachedFiles: 'जोड़ी गई फाइलें',
    viewFileBtn: 'पढ़ें',
    qbHeading: 'प्रश्न बैंक (Question Banks)',
    filesCount: 'फाइलें',
    quizzesHeading: 'क्विज़',
    quizzesSub: 'त्वरित बहुविकल्पीय क्विज़ — प्रत्येक प्रश्न के लिए उत्तर चुनें, फिर सबमिट करके अपना स्कोर देखें',
    questionsWord: 'प्रश्न',
    startQuizBtn: 'क्विज़ शुरू करें',
    backToQuizzesBtn: 'क्विज़ सूची पर वापस जाएं',
    scoreLabel: 'आपका स्कोर',
    submitQuizBtn: 'क्विज़ सबमिट करें',
    retakeQuizBtn: 'पुनः प्रयास करें',
    correctAnswerTag: 'सही उत्तर',
    yourAnswerTag: 'आपका उत्तर',
    timeLeftLabel: 'शेष समय',
    autoSubmittedMsg: 'समय समाप्त — आपकी क्विज़ स्वचालित रूप से सबमिट कर दी गई है।',
    secureModeLabel: 'सुरक्षित परीक्षा मोड',
    violationsLabel: 'उल्लंघन',
    violationTabSwitchMsg: 'चेतावनी: परीक्षा के दौरान टैब या विंडो बदलने की अनुमति नहीं है।',
    violationFullscreenMsg: 'चेतावनी: परीक्षा के दौरान फुल-स्क्रीन मोड से बाहर निकलने की अनुमति नहीं है।',
    actionBlockedMsg: 'यह क्रिया (कॉपी, राइट-क्लिक या कीबोर्ड शॉर्टकट) परीक्षा के दौरान बंद है।',
    violationTerminatedMsg:
      'परीक्षा स्वचालित रूप से सबमिट हो गई: सुरक्षा उल्लंघनों की संख्या अधिक हो गई (टैब बदलना / फुल-स्क्रीन से बाहर निकलना)।',
    performanceMatrixHeading: 'प्रदर्शन विश्लेषण',
    subjectWord: 'विषय',
    totalWord: 'कुल',
    correctWord: 'सही',
    incorrectWord: 'गलत',
    unattemptedWord: 'अनुत्तरित',
    accuracyWord: 'सटीकता',
    overallScoreLabel: 'कुल स्कोर',
    timeTakenLabel: 'लिया गया समय',
    showReviewBtn: 'विस्तृत उत्तर समीक्षा दिखाएं',
    hideReviewBtn: 'विस्तृत उत्तर समीक्षा छुपाएं',
    jumpToLabel: 'प्रश्न पर जाएं',
    answeredWord: 'उत्तर दिया गया',
    notAnsweredWord: 'उत्तर नहीं दिया',
    quizzes: [
      {
        id: 'polity-quiz-1',
        title: 'भारतीय राजव्यवस्था — त्वरित क्विज़',
        examTag: 'UPSC / MPSC',
        timeLimitMinutes: 10,
        questions: [
          {
            q: '"भारतीय संविधान के जनक" के रूप में किसे जाना जाता है?',
            options: ['महात्मा गांधी', 'डॉ. बी.आर. अंबेडकर', 'जवाहरलाल नेहरू', 'सरदार पटेल'],
            correct: 1,
            subject: 'राजव्यवस्था',
          },
          {
            q: 'भारत का संविधान किस तारीख को अपनाया गया था?',
            options: ['26 जनवरी 1950', '15 अगस्त 1947', '26 नवंबर 1949', '26 जनवरी 1949'],
            correct: 2,
            subject: 'राजव्यवस्था',
          },
          {
            q: 'संविधान में वर्तमान में कितने मौलिक कर्तव्य उल्लिखित हैं?',
            options: ['9', '10', '11', '12'],
            correct: 2,
            subject: 'राजव्यवस्था',
          },
          {
            q: 'संविधान के किस अनुच्छेद ने अस्पृश्यता को समाप्त किया?',
            options: ['अनुच्छेद 15', 'अनुच्छेद 17', 'अनुच्छेद 19', 'अनुच्छेद 21'],
            correct: 1,
            subject: 'राजव्यवस्था',
          },
          {
            q: 'शिक्षा का अधिकार किस अनुच्छेद के तहत मौलिक अधिकार है?',
            options: ['अनुच्छेद 14', 'अनुच्छेद 19', 'अनुच्छेद 21क', 'अनुच्छेद 32'],
            correct: 2,
            subject: 'राजव्यवस्था',
          },
        ],
      },
      {
        id: 'geography-quiz-1',
        title: 'भारतीय भूगोल — त्वरित क्विज़',
        examTag: 'SSC / रेलवे',
        timeLimitMinutes: 10,
        questions: [
          {
            q: 'भारत की सबसे लंबी नदी कौन सी है?',
            options: ['गोदावरी', 'यमुना', 'नर्मदा', 'गंगा'],
            correct: 3,
            subject: 'भूगोल',
          },
          {
            q: 'माउंट के2 किस पर्वत श्रृंखला में स्थित है?',
            options: ['हिमालय', 'काराकोरम', 'अरावली', 'पश्चिमी घाट'],
            correct: 1,
            subject: 'भूगोल',
          },
          {
            q: 'भारत में सबसे लंबी समुद्री तटरेखा किस राज्य की है?',
            options: ['महाराष्ट्र', 'तमिलनाडु', 'गुजरात', 'आंध्र प्रदेश'],
            correct: 2,
            subject: 'भूगोल',
          },
          {
            q: 'कर्क रेखा भारत के कितने राज्यों से होकर गुजरती है?',
            options: ['6', '7', '8', '9'],
            correct: 2,
            subject: 'भूगोल',
          },
          {
            q: 'भारत का सबसे बड़ा रेगिस्तान कौन सा है?',
            options: ['थार', 'कच्छ का रण', 'दक्कन', 'राजस्थान'],
            correct: 0,
            subject: 'भूगोल',
          },
        ],
      },
      {
        id: 'gk-quiz-1',
        title: 'सामान्य ज्ञान — त्वरित क्विज़',
        examTag: 'बैंकिंग / सभी परीक्षाएं',
        timeLimitMinutes: 10,
        questions: [
          {
            q: 'भारतीय रिज़र्व बैंक (RBI) की स्थापना किस वर्ष हुई थी?',
            options: ['1935', '1947', '1950', '1969'],
            correct: 0,
            subject: 'सामान्य ज्ञान',
          },
          {
            q: 'भारत के पहले राष्ट्रपति कौन थे?',
            options: ['जवाहरलाल नेहरू', 'डॉ. राजेंद्र प्रसाद', 'डॉ. एस. राधाकृष्णन', 'झाकीर हुसेन'],
            correct: 1,
            subject: 'सामान्य ज्ञान',
          },
          {
            q: 'SEBI भारत में किस क्षेत्र का नियमन करता है?',
            options: ['बैंकिंग', 'बीमा', 'प्रतिभूति बाजार (Securities Market)', 'दूरसंचार'],
            correct: 2,
            subject: 'सामान्य ज्ञान',
          },
          {
            q: 'NITI आयोग ने पहले किस संस्था का स्थान लिया?',
            options: ['वित्त आयोग', 'योजना आयोग', 'विधि आयोग', 'चुनाव आयोग'],
            correct: 1,
            subject: 'सामान्य ज्ञान',
          },
          {
            q: 'संयुक्त राष्ट्र का मुख्यालय कहाँ है?',
            options: ['जिनेवा', 'पेरिस', 'लंदन', 'न्यूयॉर्क'],
            correct: 3,
            subject: 'सामान्य ज्ञान',
          },
        ],
      },
    ],
    attendanceHeading: 'उपस्थिति रिपोर्ट',
    presentWord: 'उपस्थित',
    absentWord: 'अनुपस्थित',
    noLiveFileMsg:
      'यह एक नमूना फाइल है जिसमें कोई लाइव ब्राउज़र फाइल नहीं है। इसे यहां पढ़ने के लिए एडमिन डैशबोर्ड से PDF अपलोड करें।',
    closeBtn: 'बंद करें',
    certOfCompletion: 'पूर्णता प्रमाणपत्र',
    awardedToPrefix: 'प्रदान किया गया',
    onDateWord: 'दिनांक',
    certIdFull: 'प्रमाणपत्र क्रमांक',
    caItems: [
      {
        id: 'ca-1',
        date: '11 दिसंबर 2026',
        tag: 'राष्ट्रीय व संविधान',
        title: 'केंद्रीय व राज्य आयोग प्रशासन व डिजिटल सुधार समीक्षा',
        summary: 'UPSC CSE और MPSC राज्यसेवा परीक्षा के लिए महत्वपूर्ण संवैधानिक व प्रशासनिक घटनाक्रम।',
      },
      {
        id: 'ca-2',
        date: '09 दिसंबर 2026',
        tag: 'महाराष्ट्र',
        title: 'महाराष्ट्र अवसंरचना, जल संरक्षण व जिला नीति संक्षेप',
        summary: 'राज्य की महत्वपूर्ण योजनाएं, बजट से जुड़े मुद्दे और क्षेत्रीय घटनाक्रम।',
      },
      {
        id: 'ca-3',
        date: '07 दिसंबर 2026',
        tag: 'अर्थव्यवस्था व विज्ञान',
        title: 'RBI मौद्रिक नीति, हरित ऊर्जा व अंतरिक्ष मिशन मासिक समीक्षा',
        summary: 'प्रारंभिक व मुख्य परीक्षा के लिए उपयोगी संक्षिप्त तथ्यात्मक नोट्स।',
      },
    ],
    freeResourcesHeading: 'मुफ्त आधिकारिक संसाधन',
    freeResourcesSub: 'पूर्ण आधिकारिक PDF — कोई भी अध्याय/पेपर नए टैब में सीधे खोलने के लिए क्लिक करें',
    resourceBookSets: [
      {
        category: 'NCERT कक्षा 10 — संपूर्ण पाठ्यपुस्तकें (सभी अध्याय)',
        sets: [
          { title: 'भूगोल — समकालीन भारत II', files: ncertChapters('jess1', 7, 'अध्याय') },
          { title: 'अर्थशास्त्र — आर्थिक विकास को समझना', files: ncertChapters('jess2', 5, 'अध्याय') },
          { title: 'इतिहास — भारत एवं समकालीन विश्व II', files: ncertChapters('jess3', 5, 'अध्याय') },
          { title: 'राजनीति विज्ञान — लोकतांत्रिक राजनीति II', files: ncertChapters('jess4', 5, 'अध्याय') },
          { title: 'विज्ञान (भौतिकी, रसायन व जीवविज्ञान)', files: ncertChapters('jesc1', 13, 'अध्याय') },
          { title: 'गणित', files: ncertChapters('jemh1', 14, 'अध्याय') },
        ],
      },
      {
        category: 'UPSC नागरिक सेवा परीक्षा — वर्षवार प्रश्न बैंक',
        sets: [
          {
            title: 'प्रारंभिक 2026',
            files: [
              { name: 'सामान्य अध्ययन पेपर 1', url: 'https://www.upsc.gov.in/uploads/2026/07/QP_CSP_2026_GENERAL_STUDIES_PAPER-I_25052026.pdf' },
              { name: 'सामान्य अध्ययन पेपर 2 (CSAT)', url: 'https://www.upsc.gov.in/uploads/2026/07/QP_CSP_2026_GENERAL_STUDIES_PAPER-II_25052026.pdf' },
            ],
          },
          {
            title: 'मुख्य 2025',
            files: [
              { name: 'सामान्य अध्ययन पेपर 1', url: 'https://www.upsc.gov.in/uploads/2026/07/general-studies-paper-i-1-1.pdf' },
              { name: 'सामान्य अध्ययन पेपर 2', url: 'https://www.upsc.gov.in/uploads/2026/07/general-studies-paper-ii-1-1.pdf' },
              { name: 'सामान्य अध्ययन पेपर 3', url: 'https://www.upsc.gov.in/uploads/2026/07/general-studies-paper-iii-1-1.pdf' },
              { name: 'सामान्य अध्ययन पेपर 4', url: 'https://www.upsc.gov.in/uploads/2026/07/general-studies-paper-iv-1-1.pdf' },
            ],
          },
          {
            title: 'प्रारंभिक 2025',
            files: [
              { name: 'सामान्य अध्ययन पेपर 1', url: 'https://www.upsc.gov.in/uploads/2026/07/QP-CSP-25-GENERAL-STUDIES-PAPER-I-26052025.pdf' },
              { name: 'सामान्य अध्ययन पेपर 2 (CSAT)', url: 'https://www.upsc.gov.in/uploads/2026/07/QP-CSP-25-GENERAL-STUDIES-PAPER-II-26052025-1.pdf' },
            ],
          },
          {
            title: 'प्रारंभिक 2024',
            files: [
              { name: 'सामान्य अध्ययन पेपर 1', url: 'https://www.upsc.gov.in/uploads/2026/07/general-studies-paper-i-4-1.pdf' },
              { name: 'सामान्य अध्ययन पेपर 2 (CSAT)', url: 'https://www.upsc.gov.in/uploads/2026/07/general-studies-paper-ii-4-1.pdf' },
            ],
          },
        ],
      },
      {
        category: 'SSC CGL व CHSL — वर्षवार प्रश्न बैंक (शिफ्ट-वार)',
        sets: [
          {
            title: 'SSC CHSL टियर-I 2023',
            files: [
              { name: '08 अगस्त 2023 — शिफ्ट 1', url: 'https://vault.sscdrishti.com/english_file_uploads/1748943757_SSC-CHSL-Tier-I-Question-Paper-English-08-August-2023-Shift-1.pdf' },
              { name: '08 अगस्त 2023 — शिफ्ट 2', url: 'https://vault.sscdrishti.com/english_file_uploads/1748943760_SSC-CHSL-Tier-I-Question-Paper-English-08-August-2023-Shift-2.pdf' },
              { name: '07 अगस्त 2023 — शिफ्ट 1', url: 'https://vault.sscdrishti.com/english_file_uploads/1748943743_SSC-CHSL-Tier-I-Question-Paper-English-07-August-2023-Shift-1.pdf' },
            ],
          },
          {
            title: 'SSC CGL टियर-I 2021 (हिंदी)',
            files: [
              { name: '24 अगस्त 2021 — शिफ्ट 1', url: 'https://vault.sscdrishti.com/english_file_uploads/1765173491_SSC-CGL-Tier-I-Question-Paper-Hindi-24-August-2021-Shift-1.pdf' },
              { name: '23 अगस्त 2021 — शिफ्ट 1', url: 'https://vault.sscdrishti.com/english_file_uploads/1765173327_SSC-CGL-Tier-I-Question-Paper-Hindi-23-August-2021-Shift-1.pdf' },
              { name: '20 अगस्त 2021 — शिफ्ट 1', url: 'https://vault.sscdrishti.com/english_file_uploads/1765173100_SSC-CGL-Tier-I-Question-Paper-Hindi-20-August-2021-Shift-1.pdf' },
            ],
          },
        ],
      },
      {
        category: 'RRB NTPC — वर्षवार प्रश्न बैंक (शिफ्ट-वार)',
        sets: [
          {
            title: 'ग्रेजुएट लेवल CBT-2, 2025',
            files: [
              { name: '13 अक्टूबर 2025 — शिफ्ट I (अंग्रेज़ी)', url: 'https://vault.sscdrishti.com/english_file_uploads/1768643348_RRB-NTPC-Graduate-level-CBT-2-Question-Paper-English-13-10-2025-Shift-I.pdf' },
              { name: '13 अक्टूबर 2025 — शिफ्ट II (अंग्रेज़ी)', url: 'https://vault.sscdrishti.com/english_file_uploads/1768643348_RRB-NTPC-Graduate-level-CBT-2-Question-Paper-English-13-10-2025-Shift-II.pdf' },
              { name: '13 अक्टूबर 2025 — शिफ्ट I (हिंदी)', url: 'https://vault.sscdrishti.com/english_file_uploads/1768643213_RRB-NTPC-Graduate-level-CBT-2-Question-Paper-Hindi-13-10-2025-Shift-I.pdf' },
            ],
          },
        ],
      },
      {
        category: 'केंद्रीय बजट व आर्थिक सर्वेक्षण 2026–27',
        sets: [
          {
            title: 'बजट दस्तावेज़',
            files: [
              { name: 'वित्त मंत्री का बजट भाषण', url: 'https://www.indiabudget.gov.in/doc/Budget_Speech.pdf' },
              { name: 'बजट मुख्य बिंदु', url: 'https://www.indiabudget.gov.in/doc/bh1.pdf' },
            ],
          },
          {
            title: 'आर्थिक सर्वेक्षण रिपोर्ट',
            files: [{ name: 'पूर्ण रिपोर्ट', url: 'https://www.indiabudget.gov.in/economicsurvey/doc/echapter.pdf' }],
          },
        ],
      },
    ],
    resourceGroups: [
      {
        category: 'अधिक NCERT व डिजिटल पुस्तकालय',
        links: [
          { name: 'NCERT पाठ्यपुस्तकें (सभी कक्षाएं व विषय)', url: 'https://ncert.nic.in/textbook.php' },
          { name: 'ePathshala (NCERT डिजिटल पुस्तकालय)', url: 'https://epathshala.nic.in/' },
          { name: 'NIOS अध्ययन सामग्री', url: 'https://www.nios.ac.in/online-course-material.aspx' },
          { name: 'राष्ट्रीय डिजिटल पुस्तकालय (NDLI)', url: 'https://ndl.iitkgp.ac.in/' },
        ],
      },
      {
        category: 'करेंट अफेयर्स व सरकारी प्रकाशन',
        links: [
          { name: 'PIB — प्रेस सूचना ब्यूरो', url: 'https://pib.gov.in/' },
          { name: 'योजना मासिक', url: 'https://yojana.gov.in/' },
          { name: 'कुरुक्षेत्र मासिक', url: 'https://kurukshetra.gov.in/' },
          { name: 'India Code (संविधान व कानून)', url: 'https://www.indiacode.nic.in/' },
          { name: 'PRS Legislative Research', url: 'https://prsindia.org/' },
        ],
      },
    ],
    examSectors: [
      {
        category: 'UPSC — नागरिक सेवा',
        links: [
          { name: 'आधिकारिक वेबसाइट', url: 'https://upsc.gov.in/' },
          { name: 'सूचनाएं व परीक्षा कैलेंडर', url: 'https://upsc.gov.in/whats-new' },
        ],
      },
      {
        category: 'SSC — कर्मचारी चयन आयोग',
        links: [{ name: 'आधिकारिक वेबसाइट व सूचनाएं', url: 'https://ssc.nic.in/' }],
      },
      {
        category: 'बैंकिंग',
        links: [
          { name: 'IBPS — आधिकारिक वेबसाइट', url: 'https://www.ibps.in/' },
          { name: 'RBI — भर्ती पोर्टल', url: 'https://opportunities.rbi.org.in/' },
        ],
      },
      {
        category: 'रेलवे',
        links: [{ name: 'RRB — आधिकारिक आवेदन पोर्टल', url: 'https://www.rrbapply.gov.in/' }],
      },
      {
        category: 'रक्षा बल (Defence)',
        links: [
          { name: 'भारतीय सेना भर्ती', url: 'https://joinindianarmy.nic.in/' },
          { name: 'भारतीय नौसेना भर्ती', url: 'https://www.joinindiannavy.gov.in/' },
          { name: 'भारतीय वायुसेना भर्ती', url: 'https://indianairforce.nic.in/' },
        ],
      },
      {
        category: 'अध्यापन (Teaching)',
        links: [
          { name: 'CTET — आधिकारिक वेबसाइट', url: 'https://ctet.nic.in/' },
          { name: 'UGC NET — आधिकारिक वेबसाइट', url: 'https://ugcnet.nta.ac.in/' },
          { name: 'महाराष्ट्र TET — परीक्षा समय सारणी', url: 'https://mahatet.in/Notices/TimeTable/ShowTimeTable' },
        ],
      },
      {
        category: 'न्यायपालिका (Judiciary)',
        links: [{ name: 'विधि एवं न्याय मंत्रालय, भारत सरकार', url: 'https://doj.gov.in/' }],
      },
      {
        category: 'राज्य लोक सेवा आयोग',
        links: [
          { name: 'MPSC — महाराष्ट्र (आधिकारिक, ताज़ा सूचनाओं सहित)', url: 'https://mpsc.gov.in/' },
          { name: 'UPPSC — सूचनाएं/विज्ञापन', url: 'https://uppsc.up.nic.in/CandidatePages/Notifications.aspx' },
          { name: 'RPSC — कार्यक्रम/परीक्षा कैलेंडर', url: 'https://rpsc.rajasthan.gov.in/eventcalendar' },
        ],
      },
      {
        category: 'PSU / इंजीनियरिंग',
        links: [{ name: 'SAIL — करियर व सूचनाएं', url: 'https://sailcareers.com/' }],
      },
      {
        category: 'राज्य पुलिस',
        links: [{ name: 'महाराष्ट्र पुलिस — भर्ती 2024–25', url: 'https://www.mahapolice.gov.in/police-recru.php/' }],
      },
    ],
  },
};

export default function StudentDashboard({
  user = { name: 'Aarav Kulkarni', id: 'STU101' },
  lang = 'en',
  setLang = () => {},
  darkMode = false,
  setDarkMode = () => {},
  ebooks = [],
  questionBanks = [],
  videos = [],
  attendanceRecords = [],
  certificates = [],
  onLogout = () => {},
}) {
  const t = LABELS[lang] || LABELS.en;

  const [activeNav, setActiveNav] = useState('dashboard');
  const [caSubTab, setCaSubTab] = useState('affairs');
  const [selectedBook, setSelectedBook] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [activeQuizId, setActiveQuizId] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [attemptRecordedForQuiz, setAttemptRecordedForQuiz] = useState(null);
  const [dashboardVersion, setDashboardVersion] = useState(0);
  const [profileOverrides, setProfileOverrides] = useState(() => getProfileOverrides(user.id));
  const [todayGoals, setTodayGoals] = useState(() => getTodayGoals(user.id));
  const effectiveUser = { ...user, ...profileOverrides };
  const bumpDashboard = () => setDashboardVersion((v) => v + 1);
  const [remainingSeconds, setRemainingSeconds] = useState(null);
  const [quizTotalSeconds, setQuizTotalSeconds] = useState(null);
  const [showDetailedReview, setShowDetailedReview] = useState(false);
  const [autoSubmitReason, setAutoSubmitReason] = useState(null);
  const [activeQuizSecure, setActiveQuizSecure] = useState(false);
  const [secureViolationCount, setSecureViolationCount] = useState(0);
  const [secureNotice, setSecureNotice] = useState(null);

  useEffect(() => {
    if (activeQuizId === null || quizSubmitted || remainingSeconds === null) return undefined;
    if (remainingSeconds <= 0) {
      setQuizSubmitted(true);
      setAutoSubmitReason('time');
      return undefined;
    }
    const timerId = setTimeout(() => setRemainingSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timerId);
  }, [activeQuizId, quizSubmitted, remainingSeconds]);

  useEffect(() => {
    if (!quizSubmitted || !activeQuizId) return;
    if (attemptRecordedForQuiz === activeQuizId) return;
    const quiz = t.quizzes.find((q) => q.id === activeQuizId);
    if (!quiz) return;

    const score = quiz.questions.reduce(
      (acc, q, qi) => acc + (quizAnswers[qi] === q.correct ? 1 : 0),
      0
    );
    const subjectStats = {};
    quiz.questions.forEach((q, qi) => {
      const subj = q.subject || 'General';
      if (!subjectStats[subj]) subjectStats[subj] = { subject: subj, total: 0, correct: 0, incorrect: 0 };
      subjectStats[subj].total += 1;
      const ans = quizAnswers[qi];
      if (ans === q.correct) subjectStats[subj].correct += 1;
      else if (ans !== undefined) subjectStats[subj].incorrect += 1;
    });
    const timeTakenSeconds =
      quizTotalSeconds != null && remainingSeconds != null ? quizTotalSeconds - remainingSeconds : null;

    recordQuizAttempt(user.id, {
      quizId: quiz.id,
      title: quiz.title,
      examTag: quiz.examTag,
      score,
      total: quiz.questions.length,
      subjectRows: Object.values(subjectStats),
      timeTakenSeconds,
    });
    recordActivity(user.id, {
      type: 'quiz',
      title: `Attempted "${quiz.title}"`,
      detail: `Scored ${score}/${quiz.questions.length} (${Math.round((score / quiz.questions.length) * 100)}%)`,
    });
    setAttemptRecordedForQuiz(activeQuizId);
    bumpDashboard();
  }, [quizSubmitted, activeQuizId, quizAnswers, quizTotalSeconds, remainingSeconds, t.quizzes, user.id, attemptRecordedForQuiz]);

  useEffect(() => {
    if (!activeQuizId || !activeQuizSecure || quizSubmitted) return undefined;

    const registerViolation = (kind) => {
      setSecureViolationCount((prev) => {
        const next = prev + 1;
        if (next >= 3) {
          setSecureNotice({ kind: 'terminated', count: next });
          setQuizSubmitted(true);
          setAutoSubmitReason('violation');
        } else {
          setSecureNotice({ kind, count: next });
        }
        return next;
      });
    };

    const handleVisibility = () => {
      if (document.hidden) registerViolation('tabSwitch');
    };
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) registerViolation('fullscreenExit');
    };
    const blockAction = (e) => {
      e.preventDefault();
      setSecureNotice({ kind: 'blocked', count: 0 });
    };
    const handleKeydown = (e) => {
      const k = e.key.toLowerCase();
      const isCtrlCmd = e.ctrlKey || e.metaKey;
      const blockedCombo = isCtrlCmd && ['c', 'v', 'x', 'u', 's', 'p'].includes(k);
      const blockedDevtools = e.key === 'F12' || (isCtrlCmd && e.shiftKey && ['i', 'j', 'c'].includes(k));
      if (blockedCombo || blockedDevtools) {
        e.preventDefault();
        setSecureNotice({ kind: 'blocked', count: 0 });
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('copy', blockAction);
    document.addEventListener('cut', blockAction);
    document.addEventListener('paste', blockAction);
    document.addEventListener('contextmenu', blockAction);
    document.addEventListener('keydown', handleKeydown);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('copy', blockAction);
      document.removeEventListener('cut', blockAction);
      document.removeEventListener('paste', blockAction);
      document.removeEventListener('contextmenu', blockAction);
      document.removeEventListener('keydown', handleKeydown);
    };
  }, [activeQuizId, activeQuizSecure, quizSubmitted]);

  useEffect(() => {
    if (!secureNotice || secureNotice.kind === 'terminated') return undefined;
    const timer = setTimeout(() => setSecureNotice(null), 4000);
    return () => clearTimeout(timer);
  }, [secureNotice]);

  useEffect(() => {
    if (quizSubmitted && typeof document !== 'undefined' && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }, [quizSubmitted]);

  const navItems = [
    { id: 'dashboard', label: t.navDashboard, icon: LayoutDashboard },
    { id: 'courses', label: t.navCourses, icon: BookOpen },
    { id: 'current-affairs', label: t.navCurrentAffairs, icon: Newspaper },
    { id: 'ebooks', label: t.navEbooks, icon: BookMarked },
    { id: 'library', label: t.navLibrary, icon: Library },
    { id: 'quizzes', label: t.navQuizzes, icon: ListChecks },
    { id: 'question-banks', label: t.navQuestionBanks, icon: FileQuestion },
    { id: 'attendance', label: t.navAttendance, icon: CalendarCheck },
  ];

  const presentCount = attendanceRecords.filter((r) => r.status === 'Present').length;
  const attendancePct =
    attendanceRecords.length > 0
      ? Math.round((presentCount / attendanceRecords.length) * 100)
      : 100;

  const pageStyle = darkMode
    ? { backgroundColor: '#0A130E', color: '#F7FAF9' }
    : { backgroundColor: '#F7FAF9', color: '#0C1A12' };

  const panelStyle = darkMode
    ? { backgroundColor: '#0E1913', color: '#F7FAF9', borderColor: '#1E3328' }
    : { backgroundColor: '#FFFFFF', color: '#0C1A12', borderColor: '#CDD9D4' };

  const subStyle = darkMode
    ? { backgroundColor: '#0A130E', color: '#F7FAF9', borderColor: '#1E3328' }
    : { backgroundColor: '#F7FAF9', color: '#0C1A12', borderColor: '#CDD9D4' };

  const innerRowStyle = darkMode
    ? { backgroundColor: '#0E1913', color: '#F7FAF9', borderColor: '#1E3328' }
    : { backgroundColor: '#FFFFFF', color: '#0C1A12', borderColor: '#CDD9D4' };

  const mutedText = darkMode ? '#CDD9D4' : '#5B6B63';
  const accentText = darkMode ? '#16B364' : '#0A7E46';
  const dividerColor = darkMode ? '#1E3328' : '#CDD9D4';

  const emeraldBadgeStyle = darkMode
    ? { backgroundColor: 'rgba(102, 96, 58, 0.25)', color: '#6EE7B7', border: '1px solid #16B364' }
    : { backgroundColor: '#F7FAF9', color: '#0C1A12', border: '1px solid #0A7E46' };

  const bookSetsBlock = t.resourceBookSets && (
    <div style={panelStyle} className="rounded-3xl border p-6 space-y-5 text-xs shadow-sm">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-2xl bg-[#0C1A12] text-[#16B364] flex items-center justify-center shrink-0 border border-[#16B364]/70">
          <FileText className="w-4 h-4" />
        </div>
        <div>
          <h2 className="font-serif text-xl font-bold">{t.freeResourcesHeading}</h2>
          <p style={{ color: mutedText }} className="font-semibold">
            {t.freeResourcesSub}
          </p>
        </div>
      </div>
      {t.resourceBookSets.map((group) => (
        <div key={group.category} className="space-y-3">
          <h3 style={{ color: accentText }} className="text-sm font-extrabold">
            {group.category}
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {group.sets.map((set) => (
              <div key={set.title} style={subStyle} className="p-3.5 rounded-2xl border space-y-2">
                <h4 className="font-bold">{set.title}</h4>
                <div className="flex flex-wrap gap-1.5">
                  {set.files.map((file) => (
                    <a
                      key={file.url}
                      href={file.url}
                      target="_blank"
                      rel="noreferrer"
                      style={innerRowStyle}
                      className="flex items-center gap-1 px-2 py-1 rounded-lg border font-bold hover:border-[#16B364] transition"
                    >
                      <FileText style={{ color: accentText }} className="w-3 h-3 shrink-0" />
                      <span className="truncate">{file.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const externalResourcesBlock = t.resourceGroups && (
    <div style={panelStyle} className="rounded-3xl border p-6 space-y-4 text-xs shadow-sm">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-2xl bg-[#0C1A12] text-[#16B364] flex items-center justify-center shrink-0 border border-[#16B364]/70">
          <ExternalLink className="w-4 h-4" />
        </div>
        <div>
          <h2 className="font-serif text-xl font-bold">Official Portals</h2>
          <p style={{ color: mutedText }} className="font-semibold">
            These sites host many documents that change by year/exam — browse the portal (opens in a new tab)
          </p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {t.resourceGroups.map((group) => (
          <div key={group.category} style={subStyle} className="p-3.5 rounded-2xl border space-y-2">
            <h3 style={{ color: accentText }} className="text-[11px] font-extrabold uppercase tracking-wide">
              {group.category}
            </h3>
            <div className="space-y-1.5">
              {group.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  style={innerRowStyle}
                  className="flex items-center justify-between gap-2 p-2 rounded-xl border font-bold hover:border-[#16B364] transition"
                >
                  <span className="truncate">{link.name}</span>
                  <ExternalLink style={{ color: accentText }} className="w-3.5 h-3.5 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const examSectorsBlock = t.examSectors && (
    <div style={panelStyle} className="rounded-3xl border p-6 space-y-4 text-xs shadow-sm">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-2xl bg-[#0C1A12] text-[#16B364] flex items-center justify-center shrink-0 border border-[#16B364]/70">
          <CalendarCheck className="w-4 h-4" />
        </div>
        <div>
          <h2 className="font-serif text-xl font-bold">Exam Sectors — Official Sites & Exam Dates</h2>
          <p style={{ color: mutedText }} className="font-semibold">
            Direct links to each sector's own official website and its notifications/exam-calendar page
          </p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {t.examSectors.map((group) => (
          <div key={group.category} style={subStyle} className="p-3.5 rounded-2xl border space-y-2">
            <h3 style={{ color: accentText }} className="text-[11px] font-extrabold uppercase tracking-wide">
              {group.category}
            </h3>
            <div className="space-y-1.5">
              {group.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  style={innerRowStyle}
                  className="flex items-center justify-between gap-2 p-2 rounded-xl border font-bold hover:border-[#16B364] transition"
                >
                  <span className="truncate">{link.name}</span>
                  <ExternalLink style={{ color: accentText }} className="w-3.5 h-3.5 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const openCurrentAffairsCertificates = () => {
    setActiveNav('current-affairs');
    setCaSubTab('certificates');
  };

  const isImageFile = (file) =>
    Boolean(file?.type?.startsWith('image/')) ||
    /\.(png|jpe?g|gif|webp)$/i.test(file?.name || '');

  const getCleanStudyEmbedUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('blob:') || url.toLowerCase().endsWith('.pdf')) {
      return url.includes('#') ? url : `${url}#toolbar=0&navpanes=0&scrollbar=1`;
    }
    return url;
  };

  return (
    <div
      style={pageStyle}
      className={`min-h-screen flex flex-col transition-colors ${
        darkMode ? 'khadi-dark-bg' : 'khadi-weave-bg'
      }`}
    >
      {/* Top Navbar for Student Dashboard */}
      <header
        style={panelStyle}
        className="sticky top-0 z-30 border-b px-4 sm:px-[2%] py-2.5 flex items-center justify-between gap-3 shadow-xs backdrop-blur-md"
      >
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-2xl bg-[#0C1A12] text-[#16B364] flex items-center justify-center font-extrabold border border-[#16B364]/70">
            <BookOpen className="w-4 h-4" />
          </div>
          <span style={{ color: accentText }} className="font-serif text-sm font-bold">
            {t.portalTag}
          </span>
        </div>

        <nav className="hidden xl:flex items-center gap-1.5 text-xs">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveNav(item.id);
                  if (item.id === 'current-affairs') setCaSubTab('affairs');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-bold transition ${
                  isActive
                    ? 'bg-gradient-to-r from-[#0A7E46] to-[#0E1913] text-white shadow-sm'
                    : 'hover:bg-[#0C1A12]/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0 text-xs">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#16B364] to-[#16B364] hover:brightness-110 text-[#07120C] font-extrabold transition shadow-sm"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'हिंदी' : 'ENG'}</span>
          </button>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            style={{ borderColor: dividerColor }}
            className="p-2 rounded-full border hover:border-[#16B364] transition"
            title="Toggle Theme"
          >
            {darkMode ? (
              <Sun className="w-3.5 h-3.5 text-[#16B364]" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-[#0C1A12]" />
            )}
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#c14545] to-[#7F1D1D] hover:brightness-110 text-[#FFFFFF] font-bold transition shadow-sm"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t.logout}</span>
          </button>
        </div>
      </header>

      {/* Sidebar + Main Content Area */}
      <div className="flex-1 flex flex-col lg:flex-row">
        <aside
          style={panelStyle}
          className="w-full lg:w-72 border-b lg:border-b-0 lg:border-r p-4 flex flex-col justify-between shrink-0"
        >
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0A7E46] via-[#07120C] to-[#0E1913] text-[#FFFFFF] border border-[#16B364]/60 shadow-md">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#6EE7B7]">
                {t.portalTag}
              </div>
              <div className="font-serif text-base font-bold mt-1 text-[#FFFFFF]">{user.name}</div>
            </div>

            <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0 text-xs khadi-scrollbar">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveNav(item.id);
                      if (item.id === 'current-affairs') setCaSubTab('affairs');
                    }}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl font-bold whitespace-nowrap transition ${
                      isActive
                        ? 'bg-gradient-to-r from-[#0A7E46] to-[#0E1913] text-[#FFFFFF] shadow-sm'
                        : 'hover:bg-[#0C1A12]/10'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#16B364]' : ''}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        <main className="flex-1 p-4 sm:p-[2%] space-y-6">
          {/* Welcome Card with Name & Student ID */}
          <div
            style={panelStyle}
            className="rounded-3xl border p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm"
          >
            <div className="space-y-1">
              <div
                style={{ color: accentText }}
                className="text-xs font-extrabold uppercase tracking-wider"
              >
                {t.welcome}
              </div>
              <h1 className="font-serif text-xl sm:text-2xl font-bold">{user.name}</h1>
              <p style={{ color: mutedText }} className="text-xs font-semibold">
                {t.studentIdPrefix}: {user.id} • {t.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <button
                type="button"
                onClick={openCurrentAffairsCertificates}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-[#16B364] to-[#16B364] hover:brightness-110 text-[#07120C] font-extrabold flex items-center gap-1.5 transition shadow-sm"
              >
                <Award className="w-3.5 h-3.5" />
                <span>
                  {t.certificatesBtn} ({certificates.length})
                </span>
              </button>
            </div>
          </div>

          {activeNav === 'dashboard' && (() => {
            const theme = { darkMode, panelStyle, subStyle, innerRowStyle, mutedText, accentText, dividerColor };
            const attendanceStatsPreview = getAttendanceStats(attendanceRecords);
            const quizStatsPreview = getQuizStats(user.id, 'all');
            const allActivities = getActivities(user.id, 300);
            const bookActivities = allActivities.filter((a) => a.type === 'book');
            const materialActivities = allActivities
              .filter((a) => ['book', 'video', 'note'].includes(a.type))
              .slice(0, 8);
            const timelineActivities = allActivities.slice(0, 10);
            const achievements = getAchievements(user.id);
            const streak = getLearningStreak(user.id);
            const booksAccessedCount = new Set(bookActivities.map((a) => a.title)).size;

            return (
              <div className="space-y-6">
                <WelcomeHeader user={effectiveUser} lang={lang} theme={theme} streak={streak} />

                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-1">
                    <StudentProfileCard
                      user={effectiveUser}
                      lang={lang}
                      theme={theme}
                      onUpdateProfile={(updates) => {
                        setProfileOverrides(saveProfileOverrides(user.id, updates));
                        recordActivity(user.id, { type: 'profile', title: 'Updated profile information' });
                        bumpDashboard();
                      }}
                    />
                  </div>
                  <div className="lg:col-span-2">
                    <QuickStats
                      lang={lang}
                      theme={theme}
                      stats={{
                        booksAccessed: booksAccessedCount,
                        quizAttempted: quizStatsPreview.totalAttempted,
                        averageScore: quizStatsPreview.averageScore,
                        attendancePercentage: attendanceStatsPreview.percentage,
                        certificates: certificates.length,
                      }}
                      onNavigate={(tab) => {
                        if (tab === 'certificates') openCurrentAffairsCertificates();
                        else setActiveNav(tab);
                      }}
                    />
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                  <LearningProgress
                    ebooks={ebooks}
                    bookActivities={bookActivities}
                    lang={lang}
                    theme={theme}
                    onOpenBook={(bk) => {
                      setSelectedBook(bk);
                      setActiveNav('ebooks');
                    }}
                  />
                  <UpcomingExams lang={lang} theme={theme} selectedExam={effectiveUser.selectedExam} />
                </div>

                <QuizAnalytics studentId={user.id} lang={lang} theme={theme} refreshKey={dashboardVersion} />

                <div className="grid lg:grid-cols-2 gap-6">
                  <AttendanceAnalytics attendanceRecords={attendanceRecords} lang={lang} theme={theme} />
                  <StudyPlanner
                    goals={todayGoals}
                    streak={streak}
                    lang={lang}
                    theme={theme}
                    onToggle={(goalId) => {
                      setTodayGoals(toggleGoal(user.id, goalId));
                      bumpDashboard();
                    }}
                    onAddGoal={(label) => {
                      setTodayGoals(addCustomGoal(user.id, label));
                      bumpDashboard();
                    }}
                  />
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                  <RecentBooks materials={materialActivities} lang={lang} theme={theme} />
                  <RecentActivity activities={timelineActivities} lang={lang} theme={theme} />
                </div>

                <Achievements achievements={achievements} lang={lang} theme={theme} />
              </div>
            );
          })()}

          {activeNav === 'courses' && (
            <div style={panelStyle} className="rounded-3xl border p-6 space-y-4 shadow-sm">
              <h2 className="font-serif text-xl font-bold">{t.lecturesTitle}</h2>
              <div className="grid md:grid-cols-2 gap-4 text-xs">
                {videos.map((vid) => (
                  <div key={vid.id} style={subStyle} className="p-4 rounded-2xl border space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-white font-bold text-[11px] shadow-sm ${examTagClass(vid.examTag)}`}
                      >
                        {vid.examTag || 'General'}
                      </span>
                      <span style={{ color: mutedText }} className="font-bold">
                        {vid.duration || 'Video'}
                      </span>
                    </div>
                    <h3 className="font-serif text-base font-bold flex items-center gap-2">
                      <PlayCircle className="w-4 h-4 text-[#16B364] shrink-0" />
                      <span>{vid.title}</span>
                    </h3>
                    <div className="pt-1 flex items-center justify-between gap-2">
                      <span style={{ color: mutedText }} className="truncate font-medium">
                        {vid.url}
                      </span>
                      <a
                        href={vid.url}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => {
                          recordActivity(user.id, { type: 'video', title: vid.title, detail: vid.examTag || '' });
                          bumpDashboard();
                        }}
                        className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#0A7E46] to-[#0E1913] hover:brightness-110 text-[#FFFFFF] font-bold shrink-0 shadow-sm"
                      >
                        {t.watchBtn}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeNav === 'current-affairs' && (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setCaSubTab('affairs')}
                  style={caSubTab === 'affairs' ? undefined : panelStyle}
                  className={`px-4 py-2 rounded-full font-bold border ${
                    caSubTab === 'affairs' ? 'bg-[#0C1A12] text-[#FFFFFF] border-[#0C1A12]' : ''
                  }`}
                >
                  {t.caTabAffairs}
                </button>
                <button
                  type="button"
                  onClick={() => setCaSubTab('certificates')}
                  style={caSubTab === 'certificates' ? undefined : panelStyle}
                  className={`px-4 py-2 rounded-full font-bold border flex items-center gap-1.5 ${
                    caSubTab === 'certificates' ? 'bg-[#16B364] text-[#07120C] border-[#16B364]' : ''
                  }`}
                >
                  <Award className="w-4 h-4" />
                  <span>
                    {t.caTabCerts} ({certificates.length})
                  </span>
                </button>
              </div>

              {caSubTab === 'affairs' ? (
                <div className="grid md:grid-cols-3 gap-4 text-xs">
                  {t.caItems.map((item) => (
                    <div key={item.id} style={panelStyle} className="rounded-3xl border p-5 space-y-2 shadow-sm">
                      <div className="flex items-center justify-between font-bold">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-white text-[11px] font-bold shadow-sm ${examTagClass(item.tag)}`}
                        >
                          {item.tag}
                        </span>
                        <span style={{ color: mutedText }}>{item.date}</span>
                      </div>
                      <h3 className="font-serif text-base font-bold leading-snug">{item.title}</h3>
                      <p style={{ color: mutedText }} className="leading-relaxed font-medium">
                        {item.summary}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={panelStyle} className="rounded-3xl border p-6 space-y-4 shadow-sm">
                  <h2 className="font-serif text-xl font-bold flex items-center gap-2">
                    <Award className="w-5 h-5 text-[#16B364]" />
                    <span>{t.myCertsHeading}</span>
                  </h2>

                  {certificates.length === 0 ? (
                    <p style={{ color: mutedText }} className="text-xs font-medium">
                      {t.noCertsMsg}
                    </p>
                  ) : (
                    <div className="grid md:grid-cols-2 gap-4 text-xs">
                      {certificates.map((cert) => (
                        <div
                          key={cert.id}
                          style={subStyle}
                          className="p-4 rounded-2xl border-2 border-[#16B364] space-y-2"
                        >
                          <div className="flex items-center justify-between font-bold">
                            <span style={{ color: accentText }}>
                              {t.certIdPrefix}: {cert.id}
                            </span>
                            <span style={{ color: mutedText }}>{cert.issueDate}</span>
                          </div>
                          <div className="font-serif text-base font-bold">{cert.courseOrExam}</div>
                          <div style={{ color: mutedText }}>
                            {t.issuedTo}: <strong>{cert.studentName}</strong> ({cert.studentId})
                          </div>
                          {cert.remarks && <p style={{ color: mutedText }}>{cert.remarks}</p>}
                          <button
                            type="button"
                            onClick={() => setSelectedCert(cert)}
                            className="mt-1 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#0A7E46] to-[#0E1913] hover:brightness-110 text-[#FFFFFF] font-bold shadow-sm"
                          >
                            {t.viewCertBtn}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeNav === 'library' && (
            <div className="space-y-6">
              {externalResourcesBlock}
              {examSectorsBlock}
            </div>
          )}

          {activeNav === 'ebooks' && (
            <div className="space-y-6">
              {bookSetsBlock}
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 text-xs">
              {ebooks.map((book) => {
                const isSelected = selectedBook?.id === book.id;
                return (
                  <div
                    key={book.id}
                    style={panelStyle}
                    className={`rounded-3xl border overflow-hidden flex flex-col justify-between shadow-sm ${
                      isSelected ? 'border-[#16B364] border-2' : ''
                    }`}
                  >
                    <div>
                      <div className="h-44 bg-[#07120C] relative overflow-hidden">
                        <img
                          src={book.coverImage}
                          alt={book.title}
                          className="w-full h-full object-cover"
                        />
                        <span
                          className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-white text-[10px] font-extrabold shadow-md ${examTagClass(book.category)}`}
                        >
                          {book.category || 'E-Book'}
                        </span>
                      </div>

                      <div className="p-5 space-y-3">
                        <h3 className="font-serif text-lg font-bold leading-snug">{book.title}</h3>

                        <div className="space-y-1.5">
                          <div style={{ color: mutedText }} className="font-bold">
                            {t.attachedFiles} ({book.files?.length || 0}):
                          </div>
                          {(book.files || []).map((file, idx) => (
                            <div
                              key={file.id || idx}
                              style={subStyle}
                              className="p-2.5 rounded-xl border flex items-center justify-between gap-2"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <FileText style={{ color: accentText }} className="w-4 h-4 shrink-0" />
                                <span className="font-bold truncate">{file.name}</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setPreviewFile({ ...file, bookTitle: book.title });
                                  recordActivity(user.id, {
                                    type: 'book',
                                    title: book.title,
                                    detail: file.name,
                                  });
                                  bumpDashboard();
                                }}
                                className="px-3 py-1 rounded-full bg-gradient-to-r from-[#0A7E46] to-[#0E1913] hover:brightness-110 text-[#FFFFFF] font-bold shrink-0 shadow-sm"
                              >
                                {t.viewFileBtn}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              </div>
            </div>
          )}

          {activeNav === 'quizzes' && (
            <div className="space-y-6">
              {!activeQuizId ? (
                <div style={panelStyle} className="rounded-3xl border p-6 space-y-4 text-xs shadow-sm">
                  <div>
                    <h2 className="font-serif text-xl font-bold">{t.quizzesHeading}</h2>
                    <p style={{ color: mutedText }} className="font-semibold">
                      {t.quizzesSub}
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    {t.quizzes.map((quiz) => (
                      <div key={quiz.id} style={subStyle} className="p-4 rounded-2xl border space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-white font-bold text-[11px] shadow-sm ${examTagClass(quiz.examTag)}`}
                          >
                            {quiz.examTag}
                          </span>
                          <span style={{ color: mutedText }} className="font-bold">
                            {quiz.questions.length} {t.questionsWord}
                          </span>
                        </div>
                        <h3 className="font-serif text-base font-bold">{quiz.title}</h3>
                        {quiz.timeLimitMinutes && (
                          <div style={{ color: mutedText }} className="flex items-center gap-1 font-bold">
                            <Clock className="w-3.5 h-3.5" />
                            {formatClock(quiz.timeLimitMinutes * 60)}
                          </div>
                        )}
                        {quiz.secureMode && (
                          <div style={{ color: '#16B364' }} className="flex items-center gap-1 font-bold">
                            <Lock className="w-3.5 h-3.5" />
                            {t.secureModeLabel}
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setActiveQuizId(quiz.id);
                            setQuizAnswers({});
                            setQuizSubmitted(false);
                            setAttemptRecordedForQuiz(null);
                            setAutoSubmitReason(null);
                            setShowDetailedReview(false);
                            const secs = quiz.timeLimitMinutes ? quiz.timeLimitMinutes * 60 : null;
                            setRemainingSeconds(secs);
                            setQuizTotalSeconds(secs);
                            setSecureViolationCount(0);
                            setSecureNotice(null);
                            setActiveQuizSecure(!!quiz.secureMode);
                            if (quiz.secureMode && document.documentElement.requestFullscreen) {
                              document.documentElement.requestFullscreen().catch(() => {});
                            }
                          }}
                          className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#0A7E46] to-[#0E1913] hover:brightness-110 text-[#FFFFFF] font-bold shadow-sm"
                        >
                          {t.startQuizBtn}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                (() => {
                  const quiz = t.quizzes.find((q) => q.id === activeQuizId);
                  if (!quiz) return null;
                  const score = quiz.questions.reduce(
                    (acc, q, qi) => acc + (quizAnswers[qi] === q.correct ? 1 : 0),
                    0
                  );
                  const subjectStats = {};
                  quiz.questions.forEach((q, qi) => {
                    const subj = q.subject || t.subjectWord;
                    if (!subjectStats[subj]) {
                      subjectStats[subj] = { total: 0, correct: 0, incorrect: 0, unattempted: 0 };
                    }
                    subjectStats[subj].total += 1;
                    const ans = quizAnswers[qi];
                    if (ans === undefined) subjectStats[subj].unattempted += 1;
                    else if (ans === q.correct) subjectStats[subj].correct += 1;
                    else subjectStats[subj].incorrect += 1;
                  });
                  const subjectRows = Object.entries(subjectStats);
                  const unattemptedTotal = subjectRows.reduce((a, [, s]) => a + s.unattempted, 0);
                  const incorrectTotal = subjectRows.reduce((a, [, s]) => a + s.incorrect, 0);
                  const timeTakenSeconds =
                    quizTotalSeconds != null && remainingSeconds != null
                      ? quizTotalSeconds - remainingSeconds
                      : null;
                  const reviewVisible = !quizSubmitted || quiz.questions.length <= 20 || showDetailedReview;
                  const showPalette = quiz.questions.length > 8;

                  const closeQuiz = () => {
                    setActiveQuizId(null);
                    setRemainingSeconds(null);
                    setQuizTotalSeconds(null);
                    setAutoSubmitReason(null);
                    setShowDetailedReview(false);
                    setActiveQuizSecure(false);
                    setSecureViolationCount(0);
                    setSecureNotice(null);
                    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
                  };

                  return (
                    <div
                      style={panelStyle}
                      className={`rounded-3xl border p-6 space-y-5 text-xs shadow-sm ${
                        activeQuizSecure && !quizSubmitted ? 'select-none' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h2 className="font-serif text-xl font-bold">{quiz.title}</h2>
                        <div className="flex items-center gap-3">
                          {activeQuizSecure && !quizSubmitted && (
                            <div
                              style={{ borderColor: '#16B364', color: '#16B364' }}
                              className="flex items-center gap-1.5 px-3 py-1 rounded-full border font-bold"
                              title={`${t.violationsLabel}: ${secureViolationCount}/3`}
                            >
                              <Lock className="w-3.5 h-3.5" />
                              {t.secureModeLabel} • {t.violationsLabel}: {secureViolationCount}/3
                            </div>
                          )}
                          {!quizSubmitted && remainingSeconds !== null && (
                            <div
                              style={subStyle}
                              className="flex items-center gap-1.5 px-3 py-1 rounded-full border font-bold"
                            >
                              <Clock className="w-3.5 h-3.5" />
                              {t.timeLeftLabel}: {formatClock(remainingSeconds)}
                            </div>
                          )}
                          <button
                            type="button"
                            onClick={closeQuiz}
                            style={innerRowStyle}
                            className="px-3 py-1 rounded-full border font-bold shrink-0"
                          >
                            {t.backToQuizzesBtn}
                          </button>
                        </div>
                      </div>

                      {secureNotice && !quizSubmitted && (
                        <div
                          style={{
                            backgroundColor: darkMode ? 'rgba(239,68,68,0.15)' : '#FEF2F2',
                            borderColor: '#EF4444',
                          }}
                          className="p-3 rounded-2xl border font-bold flex items-center gap-2"
                        >
                          <ShieldAlert className="w-4 h-4 shrink-0" style={{ color: '#EF4444' }} />
                          <span>
                            {secureNotice.kind === 'tabSwitch' &&
                              `${t.violationTabSwitchMsg} (${secureNotice.count}/3)`}
                            {secureNotice.kind === 'fullscreenExit' &&
                              `${t.violationFullscreenMsg} (${secureNotice.count}/3)`}
                            {secureNotice.kind === 'blocked' && t.actionBlockedMsg}
                          </span>
                        </div>
                      )}

                      {autoSubmitReason === 'time' && quizSubmitted && (
                        <div
                          style={{
                            backgroundColor: darkMode ? 'rgba(239,68,68,0.15)' : '#FEF2F2',
                            borderColor: '#EF4444',
                          }}
                          className="p-3 rounded-2xl border font-bold"
                        >
                          {t.autoSubmittedMsg}
                        </div>
                      )}

                      {autoSubmitReason === 'violation' && quizSubmitted && (
                        <div
                          style={{
                            backgroundColor: darkMode ? 'rgba(239,68,68,0.15)' : '#FEF2F2',
                            borderColor: '#EF4444',
                          }}
                          className="p-3 rounded-2xl border font-bold flex items-center gap-2"
                        >
                          <ShieldAlert className="w-4 h-4 shrink-0" style={{ color: '#EF4444' }} />
                          {t.violationTerminatedMsg}
                        </div>
                      )}

                      {!quizSubmitted && showPalette && (
                        <div style={subStyle} className="p-3 rounded-2xl border space-y-2">
                          <div style={{ color: mutedText }} className="flex items-center gap-1.5 font-bold">
                            <Grid3x3 className="w-3.5 h-3.5" />
                            {t.jumpToLabel}
                          </div>
                          <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
                            {quiz.questions.map((_, qi) => {
                              const answered = quizAnswers[qi] !== undefined;
                              return (
                                <button
                                  key={qi}
                                  type="button"
                                  title={answered ? t.answeredWord : t.notAnsweredWord}
                                  onClick={() =>
                                    document
                                      .getElementById(`quiz-q-${qi}`)
                                      ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                                  }
                                  style={
                                    answered
                                      ? { backgroundColor: '#0C1A12', color: '#FFFFFF', borderColor: '#0C1A12' }
                                      : innerRowStyle
                                  }
                                  className="w-7 h-7 rounded-lg border text-[10px] font-bold flex items-center justify-center"
                                >
                                  {qi + 1}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {quizSubmitted && (
                        <div style={subStyle} className="p-4 rounded-2xl border-2 border-[#16B364] space-y-3">
                          <div className="flex items-center gap-1.5 font-serif text-sm font-bold">
                            <BarChart3 className="w-4 h-4" />
                            {t.performanceMatrixHeading}
                          </div>
                          <div className="grid sm:grid-cols-3 gap-2">
                            <div style={innerRowStyle} className="p-2.5 rounded-xl border">
                              <div style={{ color: mutedText }} className="font-bold">
                                {t.overallScoreLabel}
                              </div>
                              <div className="font-serif text-base font-bold">
                                {score} / {quiz.questions.length}
                              </div>
                            </div>
                            <div style={innerRowStyle} className="p-2.5 rounded-xl border">
                              <div style={{ color: mutedText }} className="font-bold">
                                {t.accuracyWord}
                              </div>
                              <div className="font-serif text-base font-bold">
                                {Math.round((score / quiz.questions.length) * 100)}%
                              </div>
                            </div>
                            {timeTakenSeconds !== null && (
                              <div style={innerRowStyle} className="p-2.5 rounded-xl border">
                                <div style={{ color: mutedText }} className="font-bold">
                                  {t.timeTakenLabel}
                                </div>
                                <div className="font-serif text-base font-bold">
                                  {formatClock(timeTakenSeconds)}
                                </div>
                              </div>
                            )}
                          </div>
                          <div className="overflow-x-auto">
                            <table className="w-full text-[11px] border-collapse">
                              <thead>
                                <tr style={{ color: mutedText }} className="text-left">
                                  <th className="py-1.5 pr-2 font-bold">{t.subjectWord}</th>
                                  <th className="py-1.5 px-2 font-bold text-center">{t.totalWord}</th>
                                  <th className="py-1.5 px-2 font-bold text-center">{t.correctWord}</th>
                                  <th className="py-1.5 px-2 font-bold text-center">{t.incorrectWord}</th>
                                  <th className="py-1.5 px-2 font-bold text-center">{t.unattemptedWord}</th>
                                  <th className="py-1.5 pl-2 font-bold text-center">{t.accuracyWord}</th>
                                </tr>
                              </thead>
                              <tbody>
                                {subjectRows.map(([subj, s]) => (
                                  <tr key={subj} style={{ borderTop: `1px solid ${dividerColor}` }}>
                                    <td className="py-1.5 pr-2 font-bold">{subj}</td>
                                    <td className="py-1.5 px-2 text-center">{s.total}</td>
                                    <td className="py-1.5 px-2 text-center" style={{ color: '#10B981' }}>
                                      {s.correct}
                                    </td>
                                    <td className="py-1.5 px-2 text-center" style={{ color: '#EF4444' }}>
                                      {s.incorrect}
                                    </td>
                                    <td className="py-1.5 px-2 text-center">{s.unattempted}</td>
                                    <td className="py-1.5 pl-2 text-center font-bold">
                                      {Math.round((s.correct / s.total) * 100)}%
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                              <tfoot>
                                <tr style={{ borderTop: `2px solid ${dividerColor}` }} className="font-bold">
                                  <td className="py-1.5 pr-2">{t.totalWord}</td>
                                  <td className="py-1.5 px-2 text-center">{quiz.questions.length}</td>
                                  <td className="py-1.5 px-2 text-center" style={{ color: '#10B981' }}>
                                    {score}
                                  </td>
                                  <td className="py-1.5 px-2 text-center" style={{ color: '#EF4444' }}>
                                    {incorrectTotal}
                                  </td>
                                  <td className="py-1.5 px-2 text-center">{unattemptedTotal}</td>
                                  <td className="py-1.5 pl-2 text-center">
                                    {Math.round((score / quiz.questions.length) * 100)}%
                                  </td>
                                </tr>
                              </tfoot>
                            </table>
                          </div>
                        </div>
                      )}

                      {quizSubmitted && quiz.questions.length > 20 && (
                        <button
                          type="button"
                          onClick={() => setShowDetailedReview((v) => !v)}
                          style={innerRowStyle}
                          className="px-4 py-1.5 rounded-full border font-bold"
                        >
                          {showDetailedReview ? t.hideReviewBtn : t.showReviewBtn}
                        </button>
                      )}

                      {reviewVisible && (
                        <div className="space-y-4">
                          {quiz.questions.map((q, qi) => {
                            const selected = quizAnswers[qi];
                            return (
                              <div
                                key={qi}
                                id={`quiz-q-${qi}`}
                                style={subStyle}
                                className="p-4 rounded-2xl border space-y-2.5 scroll-mt-24"
                              >
                                <div className="font-bold">
                                  {qi + 1}. {q.q}
                                </div>
                                <div className="space-y-1.5">
                                  {q.options.map((opt, oi) => {
                                    const isCorrect = oi === q.correct;
                                    const isSelected = oi === selected;
                                    let optStyle = innerRowStyle;
                                    if (quizSubmitted && isCorrect) {
                                      optStyle = {
                                        backgroundColor: darkMode ? 'rgba(16,185,129,0.18)' : '#ECFDF5',
                                        borderColor: '#10B981',
                                        color: innerRowStyle.color,
                                      };
                                    } else if (quizSubmitted && isSelected) {
                                      optStyle = {
                                        backgroundColor: darkMode ? 'rgba(239,68,68,0.15)' : '#FEF2F2',
                                        borderColor: '#EF4444',
                                        color: innerRowStyle.color,
                                      };
                                    } else if (!quizSubmitted && isSelected) {
                                      optStyle = { ...innerRowStyle, borderColor: '#16B364' };
                                    }
                                    return (
                                      <button
                                        type="button"
                                        key={oi}
                                        disabled={quizSubmitted}
                                        onClick={() => setQuizAnswers((prev) => ({ ...prev, [qi]: oi }))}
                                        style={optStyle}
                                        className={`w-full text-left p-2.5 rounded-xl border font-semibold flex items-center justify-between gap-2 ${
                                          quizSubmitted ? '' : 'hover:border-[#16B364] transition'
                                        }`}
                                      >
                                        <span>{opt}</span>
                                        {quizSubmitted && isCorrect && (
                                          <span className="flex items-center gap-1 text-[10px] font-bold shrink-0">
                                            <CheckCircle2 className="w-3.5 h-3.5" style={{ color: '#10B981' }} />
                                            {t.correctAnswerTag}
                                          </span>
                                        )}
                                        {quizSubmitted && isSelected && !isCorrect && (
                                          <span className="flex items-center gap-1 text-[10px] font-bold shrink-0">
                                            <XCircle className="w-3.5 h-3.5" style={{ color: '#EF4444' }} />
                                            {t.yourAnswerTag}
                                          </span>
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {!quizSubmitted ? (
                        <button
                          type="button"
                          onClick={() => setQuizSubmitted(true)}
                          className="px-5 py-2 rounded-full bg-gradient-to-r from-[#0A7E46] to-[#0E1913] hover:brightness-110 text-[#FFFFFF] font-bold shadow-sm"
                        >
                          {t.submitQuizBtn}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setQuizAnswers({});
                            setQuizSubmitted(false);
                            setAttemptRecordedForQuiz(null);
                            setAutoSubmitReason(null);
                            setShowDetailedReview(false);
                            setRemainingSeconds(quizTotalSeconds);
                            setSecureViolationCount(0);
                            setSecureNotice(null);
                            if (activeQuizSecure && document.documentElement.requestFullscreen) {
                              document.documentElement.requestFullscreen().catch(() => {});
                            }
                          }}
                          className="px-5 py-2 rounded-full bg-gradient-to-r from-[#0A7E46] to-[#0E1913] hover:brightness-110 text-[#FFFFFF] font-bold shadow-sm"
                        >
                          {t.retakeQuizBtn}
                        </button>
                      )}
                    </div>
                  );
                })()
              )}
            </div>
          )}

                    {activeNav === 'question-banks' && (
            <div style={panelStyle} className="rounded-3xl border p-6 space-y-4 text-xs shadow-sm">
              <h2 className="font-serif text-xl font-bold">{t.qbHeading}</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {questionBanks.map((qb) => (
                  <div key={qb.id} style={subStyle} className="p-4 rounded-2xl border space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-white font-bold text-[11px] shadow-sm ${examTagClass(qb.examTag)}`}
                      >
                        {qb.examTag || 'Question Bank'}
                      </span>
                      <span style={{ color: mutedText }} className="font-bold">
                        {qb.files?.length || 0} {t.filesCount}
                      </span>
                    </div>
                    <h3 className="font-serif text-base font-bold">{qb.title}</h3>
                    <div className="space-y-1.5">
                      {(qb.files || []).map((f, i) => (
                        <div
                          key={f.id || i}
                          style={innerRowStyle}
                          className="p-2.5 rounded-xl border flex items-center justify-between gap-2"
                        >
                          <span className="truncate font-bold">{f.name}</span>
                          <div className="flex items-center gap-2 shrink-0">
                            <span style={{ color: mutedText }} className="font-semibold">
                              {f.size || 'PDF'}
                            </span>
                            {f.previewUrl && (
                              <button
                                type="button"
                                onClick={() => {
                                  setPreviewFile({ ...f, bookTitle: qb.title });
                                  recordActivity(user.id, { type: 'note', title: qb.title, detail: f.name });
                                  bumpDashboard();
                                }}
                                className="px-3 py-1 rounded-full bg-gradient-to-r from-[#0A7E46] to-[#0E1913] hover:brightness-110 text-[#FFFFFF] font-bold shadow-sm"
                              >
                                {t.viewFileBtn}
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeNav === 'attendance' && (
            <div style={panelStyle} className="rounded-3xl border p-6 space-y-4 text-xs shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-xl font-bold">{t.attendanceHeading}</h2>
                <span style={emeraldBadgeStyle} className="px-3 py-1 rounded-full font-extrabold">
                  {presentCount} / {attendanceRecords.length} {t.presentWord} ({attendancePct}%)
                </span>
              </div>

              <div className="space-y-2">
                {attendanceRecords.map((rec) => (
                  <div
                    key={rec.id}
                    style={subStyle}
                    className="p-3.5 rounded-2xl border flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-bold">{rec.topic}</div>
                      <div style={{ color: mutedText }} className="font-medium">
                        {rec.batch} • {rec.date}
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full font-extrabold text-[11px] ${
                        rec.status === 'Present'
                          ? 'bg-[#0A7E46] text-[#FFFFFF]'
                          : 'bg-[#991B1B] text-[#FFFFFF]'
                      }`}
                    >
                      {rec.status === 'Present' ? t.presentWord : t.absentWord}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          

          {activeNav === 'attendance' && (
            <div style={panelStyle} className="rounded-3xl border p-6 space-y-4 text-xs shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-xl font-bold">{t.attendanceHeading}</h2>
                <span style={emeraldBadgeStyle} className="px-3 py-1 rounded-full font-extrabold">
                  {presentCount} / {attendanceRecords.length} {t.presentWord} ({attendancePct}%)
                </span>
              </div>

              <div className="space-y-2">
                {attendanceRecords.map((rec) => (
                  <div
                    key={rec.id}
                    style={subStyle}
                    className="p-3.5 rounded-2xl border flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-bold">{rec.topic}</div>
                      <div style={{ color: mutedText }} className="font-medium">
                        {rec.batch} • {rec.date}
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full font-extrabold text-[11px] ${
                        rec.status === 'Present'
                          ? 'bg-[#0A7E46] text-[#FFFFFF]'
                          : 'bg-[#991B1B] text-[#FFFFFF]'
                      }`}
                    >
                      {rec.status === 'Present' ? t.presentWord : t.absentWord}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Study Reader Modal (No Download Button or Raw Tab Export) */}
      {previewFile && (
        <div
          onClick={() => setPreviewFile(null)}
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={panelStyle}
            className="max-w-4xl w-full rounded-3xl border-2 border-[#16B364] p-5 sm:p-6 space-y-4 text-xs shadow-2xl"
          >
            <div
              style={{ borderColor: dividerColor }}
              className="flex items-center justify-between border-b pb-3"
            >
              <div>
                <h3 className="font-serif text-base font-bold">{previewFile.name}</h3>
                <p style={{ color: mutedText }} className="font-medium">
                  {previewFile.bookTitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewFile(null)}
                style={{ borderColor: dividerColor }}
                className="p-1.5 rounded-full border"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {previewFile.previewUrl ? (
              isImageFile(previewFile) ? (
                <div className="p-3 rounded-2xl border border-[#CDD9D4] bg-[#0C1A12]/5 flex justify-center">
                  <img
                    src={previewFile.previewUrl}
                    alt={previewFile.name}
                    className="w-full max-h-[70vh] object-contain rounded-xl"
                  />
                </div>
              ) : (
                <div className="rounded-2xl border-2 border-[#CDD9D4] overflow-hidden bg-[#07120C]">
                  <iframe
                    src={getCleanStudyEmbedUrl(previewFile.previewUrl)}
                    title={previewFile.name}
                    className="w-full h-[68vh] bg-white"
                  />
                </div>
              )
            ) : (
              <div style={subStyle} className="p-6 rounded-2xl border text-center font-semibold">
                {t.noLiveFileMsg}
              </div>
            )}

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => setPreviewFile(null)}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-[#0A7E46] to-[#0E1913] hover:brightness-110 text-[#FFFFFF] font-bold shadow-sm"
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Certificate Viewer Modal */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={panelStyle}
            className="max-w-lg w-full rounded-3xl border-4 border-[#16B364] p-6 space-y-4 text-center shadow-2xl"
          >
            <div className="w-12 h-12 rounded-full bg-[#16B364]/20 text-[#0C1A12] dark:text-[#16B364] mx-auto flex items-center justify-center border border-[#16B364]/50">
              <Award className="w-7 h-7" />
            </div>
            <div
              style={{ color: accentText }}
              className="text-[11px] font-extrabold uppercase tracking-widest"
            >
              {t.certOfCompletion}
            </div>
            <h3 className="font-serif text-xl font-bold">{selectedCert.courseOrExam}</h3>
            <p style={{ color: mutedText }} className="text-xs font-medium">
              {t.awardedToPrefix} <strong>{selectedCert.studentName}</strong> ({selectedCert.studentId}){' '}
              {t.onDateWord} <strong>{selectedCert.issueDate}</strong>
            </p>
            {selectedCert.remarks && (
              <p style={subStyle} className="p-3 rounded-2xl border text-xs font-medium">
                {selectedCert.remarks}
              </p>
            )}
            <div style={{ color: mutedText }} className="text-[11px] font-bold">
              {t.certIdFull}: {selectedCert.id}
            </div>
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              className="px-5 py-2 rounded-full bg-gradient-to-r from-[#0A7E46] to-[#0E1913] hover:brightness-110 text-[#FFFFFF] text-xs font-bold shadow-sm"
            >
              {t.closeBtn}
            </button>
          </div>
        </div>
      )}

      <AIStudyAssistant
        lang={lang}
        theme={{ darkMode, panelStyle, subStyle, innerRowStyle, mutedText, accentText, dividerColor }}
        onAskQuestion={() => {
          recordActivity(user.id, { type: 'ai', title: 'Asked the AI Study Companion a question' });
          bumpDashboard();
        }}
      />
    </div>
  );
}