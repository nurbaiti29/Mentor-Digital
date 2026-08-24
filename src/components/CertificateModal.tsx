import React, { useEffect, useRef } from 'react';
import { Award, CheckCircle, Download, Printer, X, Sparkles, ShieldCheck, Calendar, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName: string;
  certificateId: string;
  certifiedAt: string;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  studentName,
  certificateId,
  certifiedAt,
}) => {
  const certRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      // Trigger festive confetti
      const end = Date.now() + 1.8 * 1000;
      const colors = ['#f59e0b', '#10b981', '#6366f1', '#ec4899'];

      (function frame() {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: colors,
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: colors,
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      })();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Header action bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-amber-500/20 text-amber-300 rounded-lg">
              <Award className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base font-bold">Sertifikat Kelulusan Resmi</h3>
              <p className="text-xs text-slate-400">Bootcamp 7 Hari Astro.js & Cloudflare</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Certificate Canvas Area */}
        <div className="p-6 md:p-10 bg-slate-950 flex justify-center">
          <div
            ref={certRef}
            className="w-full max-w-3xl bg-radial from-amber-50/20 via-white to-amber-50/30 border-8 border-double border-amber-600/40 rounded-2xl p-8 md:p-12 text-center text-slate-900 shadow-2xl relative overflow-hidden"
            style={{
              backgroundImage: 'radial-gradient(circle at center, #ffffff 0%, #fdfbf7 100%)',
            }}
          >
            {/* Corner Ornamental Accents */}
            <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-amber-600/60" />
            <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-amber-600/60" />
            <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-amber-600/60" />
            <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-amber-600/60" />

            {/* Badge Seal */}
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-amber-600 via-orange-500 to-amber-400 text-white shadow-lg mb-4 ring-4 ring-amber-100">
              <Award className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-black tracking-[0.25em] text-amber-700 uppercase">
                CERTIFICATE OF COMPLETION
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 tracking-tight">
                Sertifikat Kelulusan
              </h2>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Diberikan sebagai pengakuan atas dedikasi dan keberhasilan menyelesaikan 7 Hari Tantangan Belajar
              </p>
            </div>

            {/* Recipient Name */}
            <div className="my-6 py-3 border-y border-amber-200/80 max-w-lg mx-auto">
              <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">
                Diberikan Kepada:
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight text-indigo-950">
                {studentName}
              </h3>
            </div>

            {/* Description of Achievement */}
            <p className="text-xs md:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
              Telah berhasil menyelesaikan seluruh tugas harian (Hari 1 hingga Hari 7), mencakup arsitektur <strong>Astro.js</strong>, integrasi <strong>Cloudflare Pages & KV Storage</strong>, serta otomatisasi evaluasi dengan <strong>Google AI Studio (Gemini 3.7 Flash)</strong>.
            </p>

            {/* Signatures & Seal Footer */}
            <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 md:grid-cols-3 items-end gap-4 text-xs">
              <div className="text-left">
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                  Tanggal Kelulusan
                </span>
                <span className="font-semibold text-slate-800 flex items-center gap-1 mt-0.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-600" />
                  {certifiedAt}
                </span>
                <span className="text-[10px] text-slate-400 block mt-1 font-mono">
                  ID: {certificateId}
                </span>
              </div>

              <div className="hidden md:flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-amber-500/60 flex items-center justify-center text-amber-700 bg-amber-50">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold text-amber-800 uppercase mt-1">
                  VERIFIED BY AI
                </span>
              </div>

              <div className="text-right">
                <div className="inline-block border-b border-slate-400 pb-1 px-4">
                  <span className="font-serif italic font-bold text-sm text-indigo-900 block">
                    Kak Gemini AI
                  </span>
                </div>
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block mt-1">
                  Mentor & Evaluator AI
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="px-6 py-4 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>Terverifikasi 7/7 Tugas Lulus Penilaian Mentor.</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs transition-colors cursor-pointer"
          >
            Tutup & Kembali ke Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
