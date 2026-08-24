import React, { useState, useEffect } from 'react';
import { Send, Link as LinkIcon, FileText, Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { DayTask, DaySubmission } from '../types';

interface SubmissionFormProps {
  task: DayTask;
  submission?: DaySubmission;
  onSubmit: (url: string, description: string) => Promise<void>;
  isLoading: boolean;
}

export const SubmissionForm: React.FC<SubmissionFormProps> = ({
  task,
  submission,
  onSubmit,
  isLoading,
}) => {
  const [url, setUrl] = useState(submission?.url || '');
  const [description, setDescription] = useState(submission?.description || '');
  const [validationError, setValidationError] = useState('');

  // Update fields when switching days
  useEffect(() => {
    setUrl(submission?.url || '');
    setDescription(submission?.description || '');
    setValidationError('');
  }, [task.day, submission]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      setValidationError('Deskripsi karya wajib diisi agar AI Mentor dapat menganalisis hasil belajar Anda.');
      return;
    }
    if (description.trim().length < 15) {
      setValidationError('Mohon berikan deskripsi yang sedikit lebih rinci (minimal 15 karakter).');
      return;
    }
    setValidationError('');
    await onSubmit(url.trim(), description.trim());
  };

  const handleUseSample = () => {
    setUrl(task.sampleUrl);
    setDescription(task.sampleDescription);
    setValidationError('');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs">
      <div className="flex items-center justify-between gap-2 mb-5 pb-3 border-b border-slate-100">
        <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <FileText className="w-5 h-5 text-indigo-600" />
          Form Pengumpulan Tugas (Hari {task.day})
        </h4>
        <button
          type="button"
          onClick={handleUseSample}
          className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 cursor-pointer bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-lg transition-colors border border-indigo-100"
        >
          <RefreshCw className="w-3 h-3" /> Auto-Fill Contoh
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Input URL Karya */}
        <div>
          <label
            htmlFor={`input-url-day-${task.day}`}
            className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5"
          >
            <LinkIcon className="w-3.5 h-3.5 text-slate-400" />
            URL Proyek / GitHub / Live Demo (Opsional)
          </label>
          <input
            id={`input-url-day-${task.day}`}
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://github.com/username/astro-project atau https://my-app.pages.dev"
            disabled={isLoading}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 outline-none transition-all placeholder:text-slate-400 text-sm text-slate-800 bg-white"
          />
        </div>

        {/* Input Deskripsi Karya */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor={`input-desc-day-${task.day}`}
              className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-slate-400" />
              Deskripsi Karya & Pembelajaran <span className="text-rose-500">*</span>
            </label>
            <span className="text-[11px] text-slate-400 font-medium">
              {description.length} karakter
            </span>
          </div>
          <textarea
            id={`input-desc-day-${task.day}`}
            rows={4}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (validationError) setValidationError('');
            }}
            placeholder={`Jelaskan apa yang sudah Anda kerjakan di Hari ${task.day}, konsep Astro yang digunakan, tantangan yang dihadapi, dan hasil akhir proyek...`}
            disabled={isLoading}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 outline-none transition-all placeholder:text-slate-400 text-sm text-slate-800 bg-white resize-none"
          />
          {validationError && (
            <p className="text-xs text-rose-600 mt-1.5 font-medium">{validationError}</p>
          )}
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            id={`btn-submit-day-${task.day}`}
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-100 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>AI Mentor Sedang Menganalisis Tugas...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Kirim Tugas & Analisis Mentor AI</span>
                <Send className="w-3.5 h-3.5 ml-0.5 opacity-80" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
