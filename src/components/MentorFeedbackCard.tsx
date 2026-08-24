import React from 'react';
import { Sparkles, Heart, Lightbulb, CheckCircle2, AlertCircle, ArrowRight, Award, Bot, Check } from 'lucide-react';
import { MentorReview } from '../types';

interface MentorFeedbackCardProps {
  review: MentorReview;
  day: number;
  onNextDay: () => void;
  onOpenCertificate: () => void;
  isAllCompleted: boolean;
}

export const MentorFeedbackCard: React.FC<MentorFeedbackCardProps> = ({
  review,
  day,
  onNextDay,
  onOpenCertificate,
  isAllCompleted,
}) => {
  const isApproved = review.status === 'approved';

  return (
    <div className="bg-indigo-900 rounded-2xl p-6 sm:p-7 text-white shadow-xl relative overflow-hidden">
      {/* Decorative ambient blur */}
      <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row gap-5 items-start relative z-10">
        {/* Mentor Avatar Box */}
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-indigo-700/80 flex-shrink-0 flex items-center justify-center text-3xl shadow-inner border border-indigo-400/30 text-white">
          🤖
        </div>

        {/* Content Area */}
        <div className="flex-1 w-full">
          {/* Header row */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold bg-indigo-500/40 px-2.5 py-1 rounded tracking-wider uppercase text-indigo-100 border border-indigo-400/20">
                Mentor AI
              </span>
              <span className="text-xs text-indigo-300">
                Google AI Studio • Gemini 3.7
              </span>
            </div>

            {/* Status & Score */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-indigo-200">
                Skor: <strong className="text-white text-sm">{review.score}/100</strong>
              </span>
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1 ${
                  isApproved
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                }`}
              >
                {isApproved ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Lulus
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-3.5 h-3.5" /> Revisi
                  </>
                )}
              </span>
            </div>
          </div>

          <h3 className="text-lg sm:text-xl font-bold mb-2 text-white">
            Feedback Hari {day}: {isApproved ? 'Kerja Bagus! Disetujui' : 'Perlu Sedikit Perbaikan'}
          </h3>

          {/* Mentor Summary Quote */}
          {review.mentorSummary && (
            <p className="text-indigo-100 text-sm mb-4 leading-relaxed italic bg-indigo-950/40 p-3 rounded-xl border border-indigo-800/60">
              "{review.mentorSummary}"
            </p>
          )}

          {/* Praise & Suggestion Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {/* Praise card */}
            <div className="bg-white/10 rounded-xl p-4 border border-white/10 backdrop-blur-xs">
              <div className="flex items-center gap-1.5 text-indigo-300 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                <span>Pujian Mentor</span>
              </div>
              <p className="text-xs text-indigo-50 leading-relaxed">
                {review.praise}
              </p>
            </div>

            {/* Suggestion card */}
            <div className="bg-white/10 rounded-xl p-4 border border-white/10 backdrop-blur-xs">
              <div className="flex items-center gap-1.5 text-amber-300 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-400 fill-amber-400/30" />
                <span>Saran Perbaikan</span>
              </div>
              <p className="text-xs text-amber-50 leading-relaxed">
                {review.suggestion}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-5 pt-4 border-t border-indigo-800/80 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-indigo-300">
              Ditinjau pada {review.reviewedAt}
            </span>

            {isAllCompleted ? (
              <button
                onClick={onOpenCertificate}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
              >
                <Award className="w-4 h-4 text-white" />
                <span>Buka Sertifikat Kelulusan</span>
              </button>
            ) : day < 7 ? (
              <button
                onClick={onNextDay}
                className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-sm transition-all cursor-pointer border border-indigo-400/30"
              >
                <span>Lanjut ke Hari {day + 1}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
