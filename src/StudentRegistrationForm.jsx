import React, { useState, useEffect } from 'react';
import {
  X,
  UserPlus,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Eye,
  EyeOff,
} from 'lucide-react';

const EXAM_OPTIONS = [
  'All Exams (Central & State Government Integrated)',
  'UPSC (CSE / CDS / NDA / CAPF / ESE / IFoS)',
  'SSC (CGL / CHSL / MTS / GD / JE / Steno / CPO)',
  'Banking & RBI (IBPS / SBI / RBI / NABARD)',
  'Insurance (LIC AAO / LIC ADO / NIACL / GIC / NIA)',
  'Railways (RRB NTPC / Group D / JE / ALP)',
  'Defence (NDA / CDS / AFCAT / Agniveer Army, Navy & Air Force)',
  'Teaching (CTET / UGC NET / State TETs / MAHA-TET & TAIT)',
  'Judiciary (State Judicial Services / PCS-J)',
  'State Public Service Commissions (State Civil Services / MPSC / BPSC / UPPSC / WBPSC)',
  'PSU / Engineering (GATE / ISRO / DRDO / ONGC / BHEL / NTPC)',
  'State Police (State Police SI / State Police Constable)',
];

const QUALIFICATION_OPTIONS = [
  { value: '10-12', label: '10th / 12th (SSC / HSC)' },
  { value: 'Graduation', label: 'Graduation (Bachelor’s Degree)' },
  { value: 'PG', label: 'Post Graduation (PG / Master’s)' },
  { value: 'Other', label: 'Other (Diploma / ITI / B.Ed / D.El.Ed)' },
];

export default function StudentRegistrationForm({
  isOpen,
  onClose,
  preselectedExam = '',
  darkMode = false,
  onRegisterSuccess,
}) {
  const [form, setForm] = useState({
    fullName: '',
    dob: '',
    qualification: 'Graduation',
    idType: 'aadhaar', // 'aadhaar' | 'masked_aadhaar'
    idNumber: '',
    selectedExam: EXAM_OPTIONS[0],
    gender: '',
    socialCategory: '',
    email: '',
    contactNo: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [submittedUser, setSubmittedUser] = useState(null);

  useEffect(() => {
    if (preselectedExam) {
      const tokens = preselectedExam
        .toLowerCase()
        .replace(/[()/,]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length >= 2);
      const matched =
        EXAM_OPTIONS.find((opt) => opt.toLowerCase().includes(preselectedExam.toLowerCase())) ||
        EXAM_OPTIONS.find((opt) => tokens.some((tok) => opt.toLowerCase().includes(tok)));
      setForm((prev) => ({
        ...prev,
        selectedExam: matched || preselectedExam,
      }));
    }
  }, [preselectedExam]);

  if (!isOpen) return null;

  const passwordChecks = {
    length: form.password.length >= 8,
    upper: /[A-Z]/.test(form.password),
    lower: /[a-z]/.test(form.password),
    number: /\d/.test(form.password),
    special: /[^A-Za-z0-9]/.test(form.password),
  };

  const isPasswordStrong = Object.values(passwordChecks).every(Boolean);

  const validateIdNumber = (type, value) => {
    const cleaned = value.trim();
    if (type === 'aadhaar') {
      return /^\d{12}$/.test(cleaned.replace(/\s+/g, ''));
    }
    // Masked Aadhaar format e.g. XXXX-XXXX-1234 or XXXXXXXX1234
    return /^(X{4,8}[-\s]?){1,2}\d{4}$/i.test(cleaned);
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!form.dob) nextErrors.dob = 'Date of birth is required.';
    if (!form.qualification) nextErrors.qualification = 'Qualification is required.';

    if (!form.idNumber.trim()) {
      nextErrors.idNumber =
        form.idType === 'aadhaar'
          ? 'Aadhaar number (12 digits) is required.'
          : 'Masked Aadhaar ID number is required.';
    } else if (!validateIdNumber(form.idType, form.idNumber)) {
      nextErrors.idNumber =
        form.idType === 'aadhaar'
          ? 'Enter a valid 12-digit Aadhaar number.'
          : 'Enter a valid masked ID format (e.g., XXXX-XXXX-1234).';
    }

    if (!form.selectedExam) nextErrors.selectedExam = 'Please select an exam option.';
    if (!form.gender) nextErrors.gender = 'Please select gender.';
    if (!form.socialCategory) nextErrors.socialCategory = 'Please select social category.';

    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!/^\d{10}$/.test(form.contactNo.trim())) {
      nextErrors.contactNo = 'Enter a valid 10-digit contact number.';
    }

    if (!isPasswordStrong) {
      nextErrors.password =
        'Password must be at least 8 characters and combine uppercase, lowercase, number, and special character.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const record = {
      id: `STU-${Date.now().toString().slice(-5)}`,
      fullName: form.fullName.trim(),
      dob: form.dob,
      qualification: form.qualification,
      idType: form.idType,
      idNumber: form.idNumber.trim(),
      selectedExam: form.selectedExam,
      gender: form.gender,
      socialCategory: form.socialCategory,
      email: form.email.trim(),
      contactNo: form.contactNo.trim(),
      role: 'student',
    };

    setSubmittedUser(record);
    if (typeof onRegisterSuccess === 'function') {
      onRegisterSuccess(record);
    }
  };

  const modalStyle = darkMode
    ? { backgroundColor: '#251D10', color: '#F6EBD5', borderColor: '#4D412A' }
    : { backgroundColor: '#FFF8E9', color: '#3D3019', borderColor: '#D9C8A5' };

  const inputStyle = darkMode
    ? { backgroundColor: '#1B150B', color: '#F6EBD5', borderColor: '#4D412A' }
    : { backgroundColor: '#F6EBD5', color: '#3D3019', borderColor: '#D9C8A5' };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={modalStyle}
        className="w-full max-w-2xl rounded-3xl border-2 p-5 sm:p-7 shadow-2xl my-auto max-h-[92vh] overflow-y-auto space-y-5"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#D9C8A5] dark:border-[#4D412A] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#9c4a32] to-[#1f3a2e] text-[#f0d394] shadow-sm flex items-center justify-center shrink-0">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold">Aspirant Registration</h2>
              <p className="text-xs opacity-75">
                All fields marked with * are required. Password requires a full character mix.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full border border-[#D9C8A5] dark:border-[#4D412A] hover:bg-[#F6EBD5] dark:hover:bg-[#3D3019]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submittedUser ? (
          <div className="p-6 rounded-2xl border-2 border-[#2f8a5b]/50 bg-[#2f8a5b]/10 space-y-4 text-center">
            <CheckCircle2 className="w-12 h-12 text-[#2f8a5b] mx-auto" />
            <h3 className="font-serif text-lg font-bold text-[#1f3a2e] dark:text-[#E8C574]">
              Registration Verified & Saved!
            </h3>
            <p className="text-xs opacity-85">
              Welcome, <strong>{submittedUser.fullName}</strong> (Student ID:{' '}
              <strong>{submittedUser.id}</strong>). Enrolled track:{' '}
              <strong>{submittedUser.selectedExam}</strong>.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSubmittedUser(null);
                  onClose();
                }}
                className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#9c4a32] to-[#1f3a2e] text-[#FFF8E9] text-xs font-bold shadow-sm"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs" noValidate>
            <div className="grid sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div>
                <label className="block font-bold mb-1">Full Name *</label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  style={inputStyle}
                  placeholder="Enter full name"
                  className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
                />
                {errors.fullName && (
                  <p className="text-rose-600 font-semibold mt-1">{errors.fullName}</p>
                )}
              </div>

              {/* Date of Birth */}
              <div>
                <label className="block font-bold mb-1">Date of Birth (DOB) *</label>
                <input
                  type="date"
                  value={form.dob}
                  onChange={(e) => handleChange('dob', e.target.value)}
                  style={inputStyle}
                  className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
                />
                {errors.dob && (
                  <p className="text-rose-600 font-semibold mt-1">{errors.dob}</p>
                )}
              </div>
            </div>

            {/* Qualification */}
            <div>
              <label className="block font-bold mb-1">Qualification *</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {QUALIFICATION_OPTIONS.map((q) => {
                  const active = form.qualification === q.value;
                  return (
                    <button
                      key={q.value}
                      type="button"
                      onClick={() => handleChange('qualification', q.value)}
                      style={active ? undefined : inputStyle}
                      className={`px-3 py-2 rounded-2xl border text-left font-bold transition ${
                        active
                          ? 'bg-gradient-to-r from-[#9c4a32] to-[#1f3a2e] text-[#FFF8E9] border-transparent shadow-sm'
                          : 'hover:border-[#C69B42]'
                      }`}
                    >
                      {q.label}
                    </button>
                  );
                })}
              </div>
              {errors.qualification && (
                <p className="text-rose-600 font-semibold mt-1">{errors.qualification}</p>
              )}
            </div>

            {/* ID Option: Aadhaar Number OR Masked Aadhaar ID No. */}
            <div className="p-4 rounded-2xl border border-[#D9C8A5] dark:border-[#4D412A] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold">Identity Verification Option *</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      handleChange('idType', 'aadhaar');
                      handleChange('idNumber', '');
                    }}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold border ${
                      form.idType === 'aadhaar'
                        ? 'bg-gradient-to-r from-[#e5b94e] to-[#C69B42] text-[#2A200F] border-transparent shadow-sm'
                        : 'border-[#D9C8A5] dark:border-[#4D412A]'
                    }`}
                  >
                    Aadhaar Number
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleChange('idType', 'masked_aadhaar');
                      handleChange('idNumber', '');
                    }}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold border ${
                      form.idType === 'masked_aadhaar'
                        ? 'bg-gradient-to-r from-[#e5b94e] to-[#C69B42] text-[#2A200F] border-transparent shadow-sm'
                        : 'border-[#D9C8A5] dark:border-[#4D412A]'
                    }`}
                  >
                    Masked Aadhaar ID No.
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">
                  {form.idType === 'aadhaar'
                    ? 'Aadhaar Number (12 digits) *'
                    : 'Masked Aadhaar ID Number (e.g., XXXX-XXXX-1234) *'}
                </label>
                <input
                  type="text"
                  value={form.idNumber}
                  onChange={(e) => handleChange('idNumber', e.target.value)}
                  style={inputStyle}
                  placeholder={
                    form.idType === 'aadhaar'
                      ? 'Enter 12-digit Aadhaar number'
                      : 'Enter masked ID e.g. XXXX-XXXX-4589'
                  }
                  className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
                />
                {errors.idNumber && (
                  <p className="text-rose-600 font-semibold mt-1">{errors.idNumber}</p>
                )}
              </div>
            </div>

            {/* Selected Exam */}
            <div>
              <label className="block font-bold mb-1">Selected Exam *</label>
              <select
                value={form.selectedExam}
                onChange={(e) => handleChange('selectedExam', e.target.value)}
                style={inputStyle}
                className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42] font-semibold"
              >
                {!EXAM_OPTIONS.includes(form.selectedExam) && form.selectedExam && (
                  <option value={form.selectedExam}>{form.selectedExam}</option>
                )}
                {EXAM_OPTIONS.map((examOpt) => (
                  <option key={examOpt} value={examOpt}>
                    {examOpt}
                  </option>
                ))}
              </select>
              {errors.selectedExam && (
                <p className="text-rose-600 font-semibold mt-1">{errors.selectedExam}</p>
              )}
            </div>

            {/* Gender & Social Category */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold mb-1">Gender *</label>
                <select
                  value={form.gender}
                  onChange={(e) => handleChange('gender', e.target.value)}
                  style={inputStyle}
                  className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                {errors.gender && (
                  <p className="text-rose-600 font-semibold mt-1">{errors.gender}</p>
                )}
              </div>

              <div>
                <label className="block font-bold mb-1">Social Category *</label>
                <select
                  value={form.socialCategory}
                  onChange={(e) => handleChange('socialCategory', e.target.value)}
                  style={inputStyle}
                  className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
                >
                  <option value="">Select Category</option>
                  <option value="General / Open">General / Open</option>
                  <option value="EWS">EWS</option>
                  <option value="OBC">OBC</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                  <option value="VJNT / SBC">VJNT / SBC</option>
                </select>
                {errors.socialCategory && (
                  <p className="text-rose-600 font-semibold mt-1">{errors.socialCategory}</p>
                )}
              </div>
            </div>

            {/* Email & Contact Number */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold mb-1">Email Address *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  style={inputStyle}
                  placeholder="aspirant@example.com"
                  className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
                />
                {errors.email && (
                  <p className="text-rose-600 font-semibold mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block font-bold mb-1">Contact Number *</label>
                <input
                  type="tel"
                  value={form.contactNo}
                  onChange={(e) => handleChange('contactNo', e.target.value)}
                  style={inputStyle}
                  placeholder="10-digit mobile number"
                  className="w-full px-3.5 py-2.5 rounded-2xl border outline-none focus:border-[#C69B42]"
                />
                {errors.contactNo && (
                  <p className="text-rose-600 font-semibold mt-1">{errors.contactNo}</p>
                )}
              </div>
            </div>

            {/* Password with Combination Checks */}
            <div>
              <label className="block font-bold mb-1">Create Password *</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  style={inputStyle}
                  placeholder="Create strong password (A-Z, a-z, 0-9, symbol)"
                  className="w-full px-3.5 py-2.5 pr-10 rounded-2xl border outline-none focus:border-[#C69B42]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 opacity-75 hover:opacity-100"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <div className="mt-2 grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-[11px]">
                {[
                  { ok: passwordChecks.length, label: '8+ Chars' },
                  { ok: passwordChecks.upper, label: 'A-Z Upper' },
                  { ok: passwordChecks.lower, label: 'a-z Lower' },
                  { ok: passwordChecks.number, label: '0-9 Digit' },
                  { ok: passwordChecks.special, label: '!@# Symbol' },
                ].map((c) => (
                  <span
                    key={c.label}
                    className={`px-2 py-1 rounded-xl font-bold text-center border ${
                      c.ok
                        ? 'bg-[#4F5832]/15 text-[#4F5832] dark:text-[#C69B42] border-[#66603A]/50'
                        : 'opacity-60 border-[#D9C8A5] dark:border-[#4D412A]'
                    }`}
                  >
                    {c.label}
                  </span>
                ))}
              </div>

              {errors.password && (
                <p className="text-rose-600 font-semibold mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.password}</span>
                </p>
              )}
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-2xl border border-[#D9C8A5] dark:border-[#4D412A] font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#9c4a32] to-[#1f3a2e] hover:brightness-110 text-[#FFF8E9] font-extrabold flex items-center gap-2 transition shadow-sm"
              >
                <ShieldCheck className="w-4 h-4 text-[#C69B42]" />
                <span>Verify & Register</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}