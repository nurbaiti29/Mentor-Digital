/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ProgressHeader } from './components/ProgressHeader';
import { DayDetailsCard } from './components/DayDetailsCard';
import { SubmissionForm } from './components/SubmissionForm';
import { MentorFeedbackCard } from './components/MentorFeedbackCard';
import { CertificateModal } from './components/CertificateModal';
import { AstroCodeViewerModal } from './components/AstroCodeViewerModal';
import { CURRICULUM_DAYS } from './data/curriculum';
import { UserProgress, DaySubmission } from './types';
import { Sparkles, CheckCircle2, ChevronRight, Award, Cloud, Code2, AlertTriangle } from 'lucide-react';

export default function App() {
  const [studentName, setStudentName] = useState<string>('Nurbaiti');
  const [activeDay, setActiveDay] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isCodeModalOpen, setIsCodeModalOpen] = useState<boolean>(false);
  const [isCertModalOpen, setIsCertModalOpen] = useState<boolean>(false);

  // User Progress state
  const [progress, setProgress] = useState<UserProgress>({
    studentName: 'Nurbaiti',
    studentId: 'student_01',
    submissions: {
      1: { day: 1, url: '', description: '', status: 'idle' },
      2: { day: 2, url: '', description: '', status: 'idle' },
      3: { day: 3, url: '', description: '', status: 'idle' },
      4: { day: 4, url: '', description: '', status: 'idle' },
      5: { day: 5, url: '', description: '', status: 'idle' },
      6: { day: 6, url: '', description: '', status: 'idle' },
      7: { day: 7, url: '', description: '', status: 'idle' },
    },
    completedDaysCount: 0,
    isCertified: false,
  });

  // Fetch initial progress from serverless simulator
  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const res = await fetch(`/api/progress?studentId=student_01&studentName=${encodeURIComponent(studentName)}`);
      if (res.ok) {
        const data = await res.json();
        setProgress(data);
        if (data.studentName) setStudentName(data.studentName);
      }
    } catch (err) {
      console.error('Failed to load initial progress:', err);
    }
  };

  const handleUpdateStudentName = (newName: string) => {
    setStudentName(newName);
    setProgress((prev) => ({ ...prev, studentName: newName }));
  };

  const handleResetProgress = async () => {
    if (window.confirm('Apakah Anda yakin ingin mereset seluruh progres pengumpulan tugas kembali ke Hari 1?')) {
      try {
        const res = await fetch('/api/progress/reset', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ studentId: 'student_01', studentName }),
        });
        if (res.ok) {
          const resetData = await res.json();
          setProgress(resetData);
          setActiveDay(1);
          setIsCertModalOpen(false);
        }
      } catch (err) {
        console.error('Reset error:', err);
      }
    }
  };

  // Submit assignment to AI Mentor endpoint
  const handleSubmitAssignment = async (url: string, description: string) => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/review-assignment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          day: activeDay,
          url,
          description,
          studentId: 'student_01',
          studentName,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Gagal mengirim tugas.');
      }

      // Update progress state
      if (data.progress) {
        setProgress(data.progress);
      }

      // If approved and on day 7, show congratulations
      if (data.progress?.completedDaysCount === 7) {
        // Trigger claim modal or celebratory state
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Terjadi kesalahan saat mengevaluasi tugas.');
    } finally {
      setIsLoading(false);
    }
  };

  // Quick Auto-Fill All 7 Days for testing the certificate flow
  const handleQuickCompleteAll = async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      for (const task of CURRICULUM_DAYS) {
        await fetch('/api/review-assignment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            day: task.day,
            url: task.sampleUrl,
            description: task.sampleDescription,
            studentId: 'student_01',
            studentName,
          }),
        });
      }
      await fetchProgress();
      setActiveDay(7);
      setIsCertModalOpen(true);
    } catch (err: any) {
      setErrorMsg('Gagal melakukan auto-fill tugas.');
    } finally {
      setIsLoading(false);
    }
  };

  // Claim Certificate
  const handleOpenCertificate = async () => {
    try {
      const res = await fetch('/api/claim-certificate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId: 'student_01', studentName }),
      });
      if (res.ok) {
        const certData = await res.json();
        setProgress((prev) => ({
          ...prev,
          isCertified: true,
          certificateId: certData.certificateId,
          certifiedAt: certData.certifiedAt,
        }));
      }
    } catch (err) {
      console.error('Claim cert error:', err);
    }
    setIsCertModalOpen(true);
  };

  const currentTask = CURRICULUM_DAYS.find((t) => t.day === activeDay) || CURRICULUM_DAYS[0];
  const currentSubmission = progress.submissions[activeDay];
  const isApproved = currentSubmission?.status === 'approved';
  const hasReview = !!currentSubmission?.review;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        studentName={studentName}
        onUpdateStudentName={handleUpdateStudentName}
        onResetProgress={handleResetProgress}
        onOpenCodeModal={() => setIsCodeModalOpen(true)}
        onQuickCompleteAll={handleQuickCompleteAll}
        completedDaysCount={progress.completedDaysCount}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Header & Step Navigator */}
        <ProgressHeader
          progress={progress}
          activeDay={activeDay}
          onSelectDay={(day) => setActiveDay(day)}
          onOpenCertificate={handleOpenCertificate}
        />

        {/* Error Notification if any */}
        {errorMsg && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-3 text-rose-700 text-sm">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <p className="font-medium">{errorMsg}</p>
          </div>
        )}

        {/* 2-Column Work Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Day Task Details & Curriculum Info */}
          <div className="lg:col-span-5 space-y-6">
            <DayDetailsCard
              task={currentTask}
              submission={currentSubmission}
              onApplySample={() => {
                // Trigger quick fill in form
                const formUrlInput = document.getElementById(`input-url-day-${activeDay}`) as HTMLInputElement;
                const formDescInput = document.getElementById(`input-desc-day-${activeDay}`) as HTMLTextAreaElement;
                if (formUrlInput) formUrlInput.value = currentTask.sampleUrl;
                if (formDescInput) {
                  formDescInput.value = currentTask.sampleDescription;
                  formDescInput.dispatchEvent(new Event('input', { bubbles: true }));
                }
              }}
            />

            {/* Architecture Explainer Badge */}
            <div className="bg-slate-900 text-slate-300 rounded-2xl p-5 border border-slate-800 text-xs space-y-2.5 shadow-xs">
              <div className="flex items-center justify-between text-white font-bold text-sm">
                <span className="flex items-center gap-2">
                  <Cloud className="w-4 h-4 text-indigo-400" />
                  Arsitektur Cloudflare & Astro.js
                </span>
                <span className="bg-slate-800 text-indigo-300 text-[10px] px-2 py-0.5 rounded font-mono font-medium">
                  Edge Runtime
                </span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Tugas diproses melalui Cloudflare Pages Function dan dianalisis oleh Google AI Studio (@google/genai). Status kelulusan disimpan pada key-value store (KV Storage).
              </p>
              <div className="pt-2 flex items-center justify-between border-t border-slate-800 text-[11px]">
                <span className="text-slate-400">Model: <strong className="text-white">Gemini 3.7 Flash</strong></span>
                <button
                  onClick={() => setIsCodeModalOpen(true)}
                  className="text-indigo-400 hover:text-indigo-300 font-semibold underline cursor-pointer"
                >
                  Lihat File wrangler.toml
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Submission Form & Real-time AI Mentor Feedback */}
          <div className="lg:col-span-7 space-y-6">
            {/* Form Pengumpulan */}
            <SubmissionForm
              task={currentTask}
              submission={currentSubmission}
              onSubmit={handleSubmitAssignment}
              isLoading={isLoading}
            />

            {/* AI Mentor Feedback Card (Visible once submitted/reviewed) */}
            {hasReview && currentSubmission?.review && (
              <MentorFeedbackCard
                review={currentSubmission.review}
                day={activeDay}
                onNextDay={() => {
                  if (activeDay < 7) {
                    setActiveDay(activeDay + 1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                onOpenCertificate={handleOpenCertificate}
                isAllCompleted={progress.completedDaysCount >= 7}
              />
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            © 2026 Bootcamp Astro.js & Cloudflare. Terintegrasi dengan Google AI Studio.
          </span>
          <div className="flex items-center gap-4 text-slate-600 font-medium">
            <button
              onClick={() => setIsCodeModalOpen(true)}
              className="hover:text-indigo-600 cursor-pointer"
            >
              Dokumentasi Kode
            </button>
            <span>•</span>
            <span>Cloudflare KV Simulated</span>
            <span>•</span>
            <span className="text-indigo-600 font-semibold">Gemini 3.7 Flash Active</span>
          </div>
        </div>
      </footer>

      {/* Certificate Modal */}
      <CertificateModal
        isOpen={isCertModalOpen}
        onClose={() => setIsCertModalOpen(false)}
        studentName={studentName}
        certificateId={progress.certificateId || 'CERT-ASTRO-2026-NURBAITI'}
        certifiedAt={
          progress.certifiedAt ||
          new Date().toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })
        }
      />

      {/* Astro & Cloudflare Code Viewer Modal */}
      <AstroCodeViewerModal
        isOpen={isCodeModalOpen}
        onClose={() => setIsCodeModalOpen(false)}
      />
    </div>
  );
}
