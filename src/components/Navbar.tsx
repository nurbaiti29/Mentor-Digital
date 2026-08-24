import React, { useState } from 'react';
import { Sparkles, Code2, RotateCcw, UserCheck, Zap, BookOpen } from 'lucide-react';

interface NavbarProps {
  studentName: string;
  onUpdateStudentName: (name: string) => void;
  onResetProgress: () => void;
  onOpenCodeModal: () => void;
  onQuickCompleteAll: () => void;
  completedDaysCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  studentName,
  onUpdateStudentName,
  onResetProgress,
  onOpenCodeModal,
  onQuickCompleteAll,
  completedDaysCount,
}) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(studentName);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempName.trim()) {
      onUpdateStudentName(tempName.trim());
    }
    setIsEditingName(false);
  };

  const initials = studentName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase() || 'ST';

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        {/* Brand & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-sm">
            A
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
                Astro Mentor Dashboard
              </h1>
              <span className="bg-indigo-50 text-indigo-700 text-xs px-2.5 py-0.5 rounded-full font-semibold border border-indigo-100 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-600" /> AI Mentor
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Cloudflare KV & Google AI Studio Gemini 3.7
            </p>
          </div>
        </div>

        {/* Right Section: Progress Dots, Student Avatar & Actions */}
        <div className="flex items-center flex-wrap gap-4">
          {/* Progress Indicator Dots */}
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Progres Belajar ({completedDaysCount}/7)
            </span>
            <div className="flex gap-1.5 mt-1">
              {[1, 2, 3, 4, 5, 6, 7].map((step) => (
                <div
                  key={step}
                  className={`w-4 h-1.5 rounded-full transition-colors ${
                    step <= completedDaysCount ? 'bg-indigo-600' : 'bg-indigo-200'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="hidden sm:block h-6 w-px bg-slate-200"></div>

          {/* Student Name Pill */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-700">
            <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
              {initials}
            </div>
            {isEditingName ? (
              <form onSubmit={handleSaveName} className="flex items-center gap-1">
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="bg-white text-slate-900 px-2 py-0.5 rounded border border-slate-300 focus:outline-none focus:border-indigo-600 text-xs w-28"
                  autoFocus
                />
                <button
                  type="submit"
                  className="bg-indigo-600 text-white px-2 py-0.5 rounded font-bold hover:bg-indigo-500 text-xs cursor-pointer"
                >
                  OK
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-slate-800">{studentName}</span>
                <button
                  onClick={() => setIsEditingName(true)}
                  className="text-[10px] text-slate-400 hover:text-indigo-600 underline cursor-pointer"
                >
                  Ubah
                </button>
              </div>
            )}
          </div>

          {/* Quick Complete Demo Button */}
          {completedDaysCount < 7 && (
            <button
              onClick={onQuickCompleteAll}
              title="Isi otomatis 7 tugas harian untuk menguji pembukaan Sertifikat"
              className="flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 text-xs font-semibold px-3 py-1.5 rounded-xl transition-all cursor-pointer shadow-2xs"
            >
              <Zap className="w-3.5 h-3.5 text-indigo-600" />
              <span>Auto-Fill 7 Hari</span>
            </button>
          )}

          {/* View Code Astro & Cloudflare Modal */}
          <button
            onClick={onOpenCodeModal}
            className="flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium px-3 py-1.5 rounded-xl transition-colors cursor-pointer shadow-2xs"
          >
            <Code2 className="w-3.5 h-3.5 text-indigo-600" />
            <span>Kode Astro & CF</span>
          </button>

          {/* Reset button */}
          <button
            onClick={onResetProgress}
            title="Reset semua progres kembali ke Hari 1"
            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer border border-transparent hover:border-slate-200"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
