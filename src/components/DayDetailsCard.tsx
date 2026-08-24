import React from 'react';
import { BookOpen, CheckCircle, Lightbulb, Sparkles, FileCode } from 'lucide-react';
import { DayTask, DaySubmission } from '../types';

interface DayDetailsCardProps {
  task: DayTask;
  submission?: DaySubmission;
  onApplySample: () => void;
}

export const DayDetailsCard: React.FC<DayDetailsCardProps> = ({
  task,
  submission,
  onApplySample,
}) => {
  const isApproved = submission?.status === 'approved';

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs relative overflow-hidden">
      {/* Left decorative accent line */}
      <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-600 rounded-l-2xl" />

      {/* Title & Badge */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4 pl-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-md border border-indigo-100">
              HARI KE-{task.day}
            </span>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{task.topic}</span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 mt-1.5 tracking-tight">{task.title}</h3>
        </div>

        {isApproved && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-200 shadow-2xs">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
            Telah Disetujui
          </span>
        )}
      </div>

      {/* Objective */}
      <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 mb-5 pl-4">
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
          Tujuan Pembelajaran
        </h4>
        <p className="text-sm text-slate-700 leading-relaxed font-normal">{task.objective}</p>
      </div>

      {/* Guidelines Checklist */}
      <div className="mb-5 pl-1">
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
          Langkah Pengerjaan Tugas:
        </h4>
        <ul className="space-y-2">
          {task.guidelines.map((guide, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
              <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span className="leading-snug">{guide}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Deliverables hint & Quick test button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100 text-xs pl-1">
        <div className="flex items-start gap-2 text-slate-600">
          <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <span>
            <strong className="text-slate-800 font-semibold">Kriteria:</strong> {task.deliverableHint}
          </span>
        </div>

        <button
          onClick={onApplySample}
          type="button"
          className="shrink-0 inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 font-semibold bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer border border-indigo-100"
        >
          <span>Gunakan Contoh Jawaban</span>
        </button>
      </div>
    </div>
  );
};
