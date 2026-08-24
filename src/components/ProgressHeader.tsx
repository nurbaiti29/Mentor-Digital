import React from 'react';
import { Award, CheckCircle2, Lock, Sparkles, ChevronRight, Check } from 'lucide-react';
import { UserProgress } from '../types';

interface ProgressHeaderProps {
  progress: UserProgress;
  activeDay: number;
  onSelectDay: (day: number) => void;
  onOpenCertificate: () => void;
}

export const ProgressHeader: React.FC<ProgressHeaderProps> = ({
  progress,
  activeDay,
  onSelectDay,
  onOpenCertificate,
}) => {
  const completedCount = progress.completedDaysCount;
  const isEligible = completedCount >= 7;
  const percentage = Math.round((completedCount / 7) * 100);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs mb-8">
      {/* Top row: Status summary & Claim Certificate CTA */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="bg-indigo-50 text-indigo-700 text-xs font-semibold px-2.5 py-0.5 rounded-md border border-indigo-100 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-indigo-600" />
              Tantangan 7 Hari Astro & Cloudflare
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Simulasi Cloudflare KV
            </span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Progres Kelulusan Bootcamp
          </h2>
          <p className="text-sm text-slate-500 mt-1 max-w-xl">
            Selesaikan pengumpulan tugas Hari 1 hingga Hari 7. Setiap tugas dianalisis langsung oleh AI Mentor sebelum membuka sertifikat resmi.
          </p>
        </div>

        {/* Certificate Button */}
        <div className="shrink-0 flex flex-col items-start md:items-end gap-2">
          {isEligible ? (
            <button
              onClick={onOpenCertificate}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all cursor-pointer ring-2 ring-indigo-500/20"
            >
              <Award className="w-5 h-5 text-indigo-200" />
              <span>Klaim Sertifikat Kelulusan</span>
              <Sparkles className="w-4 h-4 text-amber-300" />
            </button>
          ) : (
            <button
              disabled
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-400 bg-slate-100 border-2 border-dashed border-slate-200 cursor-not-allowed text-xs"
            >
              <Lock className="w-4 h-4 text-slate-400" />
              <span>Klaim Sertifikat</span>
              <span className="bg-slate-200 text-slate-600 text-[10px] px-2 py-0.5 rounded-full font-medium">
                {7 - completedCount} Hari Lagi
              </span>
            </button>
          )}
          <span className="text-[11px] text-slate-400">
            {isEligible
              ? '✨ 7 dari 7 tugas telah lulus dan disetujui!'
              : `Status: ${completedCount} dari 7 langkah terpenuhi`}
          </span>
        </div>
      </div>

      {/* Progress Bar & Percentage */}
      <div className="mt-6">
        <div className="flex items-center justify-between text-xs font-semibold mb-2">
          <div className="flex items-center gap-2">
            <span className="text-slate-700 font-bold uppercase tracking-wider text-[11px]">
              Pencapaian Kurikulum
            </span>
            <span className="text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded text-[11px] font-semibold">
              {completedCount} / 7 Selesai
            </span>
          </div>
          <span className="text-slate-900 font-bold">{percentage}%</span>
        </div>

        {/* Track */}
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isEligible ? 'bg-emerald-500' : 'bg-indigo-600'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* 7-Step Interactive Journey Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5 mt-6">
        {[1, 2, 3, 4, 5, 6, 7].map((dayNum) => {
          const sub = progress.submissions[dayNum];
          const isApproved = sub?.status === 'approved';
          const isCurrent = activeDay === dayNum;

          return (
            <button
              key={dayNum}
              onClick={() => onSelectDay(dayNum)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                isCurrent
                  ? 'bg-indigo-50 border-indigo-200 ring-2 ring-indigo-500/10'
                  : isApproved
                  ? 'bg-emerald-50 border-emerald-100 hover:border-emerald-200'
                  : 'bg-white border-slate-100 opacity-60 hover:opacity-100 hover:border-slate-200'
              }`}
            >
              <div className="flex items-center gap-2.5 mb-2">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                    isApproved
                      ? 'bg-emerald-500 text-white'
                      : isCurrent
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {isApproved ? <Check className="w-4 h-4 stroke-[3]" /> : `0${dayNum}`}
                </div>
                <span
                  className={`text-xs font-bold ${
                    isCurrent
                      ? 'text-indigo-900'
                      : isApproved
                      ? 'text-emerald-900'
                      : 'text-slate-600'
                  }`}
                >
                  Hari {dayNum}
                </span>
              </div>
              <div className="text-[11px] font-medium leading-tight">
                {isApproved ? (
                  <span className="text-emerald-700 font-semibold">Selesai (Skor {sub.review?.score})</span>
                ) : isCurrent ? (
                  <span className="text-indigo-600 font-medium">Sedang Aktif</span>
                ) : (
                  <span className="text-slate-400">Belum Selesai</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
