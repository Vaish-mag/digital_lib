// Sample upcoming-examination reminders.
//
// isSample: true marks every entry here as illustrative placeholder data —
// EduBharat does not yet have a live feed of official exam-body dates. Swap
// this file's contents for a real, regularly-updated source (or an API call)
// before relying on it for actual deadlines; never present these dates to a
// student as confirmed official dates.

export const EXAM_CALENDAR = [
  {
    id: 'cal-1',
    examTag: 'UPSC',
    title: 'UPSC Civil Services Prelims — Tentative Date',
    kind: 'Exam Date',
    date: '2027-05-23',
    isSample: true,
  },
  {
    id: 'cal-2',
    examTag: 'SSC',
    title: 'SSC CGL — Application Window Opens (Illustrative)',
    kind: 'Application',
    date: '2027-02-10',
    isSample: true,
  },
  {
    id: 'cal-3',
    examTag: 'Banking',
    title: 'IBPS PO Prelims — Admit Card Release (Illustrative)',
    kind: 'Admit Card',
    date: '2027-01-15',
    isSample: true,
  },
  {
    id: 'cal-4',
    examTag: 'MPSC',
    title: 'MPSC Rajyaseva Prelims — Tentative Date',
    kind: 'Exam Date',
    date: '2027-03-08',
    isSample: true,
  },
];
