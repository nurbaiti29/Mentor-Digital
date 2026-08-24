import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

interface StoredSubmission {
  day: number;
  url: string;
  description: string;
  status: 'idle' | 'submitted' | 'approved' | 'revision';
  review?: {
    status: 'approved' | 'revision';
    score: number;
    praise: string;
    suggestion: string;
    mentorSummary: string;
    reviewedAt: string;
  };
  updatedAt?: string;
}

interface StoredUserProgress {
  studentName: string;
  studentId: string;
  submissions: Record<number, StoredSubmission>;
  completedDaysCount: number;
  isCertified: boolean;
  certificateId?: string;
  certifiedAt?: string;
}

// In-Memory KV store simulating Cloudflare KV Namespace
const cloudflareKvSim: Map<string, StoredUserProgress> = new Map();

function getOrCreateUserProgress(studentId: string = 'student_01', studentName: string = 'Peserta Bootcamp'): StoredUserProgress {
  if (!cloudflareKvSim.has(studentId)) {
    const defaultProgress: StoredUserProgress = {
      studentName,
      studentId,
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
    };
    cloudflareKvSim.set(studentId, defaultProgress);
  }
  return cloudflareKvSim.get(studentId)!;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Google Gen AI Client helper
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not set. Fallback mentor evaluation will be used.");
      return null;
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // API Route: Get User Progress (Cloudflare KV read simulation)
  app.get('/api/progress', (req, res) => {
    const studentId = (req.query.studentId as string) || 'student_01';
    const studentName = (req.query.studentName as string) || 'Peserta Bootcamp';
    const progress = getOrCreateUserProgress(studentId, studentName);
    res.json(progress);
  });

  // API Route: Reset User Progress
  app.post('/api/progress/reset', (req, res) => {
    const studentId = req.body.studentId || 'student_01';
    const studentName = req.body.studentName || 'Peserta Bootcamp';
    cloudflareKvSim.delete(studentId);
    const newProgress = getOrCreateUserProgress(studentId, studentName);
    res.json(newProgress);
  });

  // API Route: Review Assignment with Gemini AI (Serverless Function Simulation)
  app.post('/api/review-assignment', async (req, res) => {
    try {
      const { day, url, description, studentId = 'student_01', studentName = 'Peserta Bootcamp' } = req.body;

      if (!day || !description) {
        return res.status(400).json({ error: 'Hari dan deskripsi karya wajib diisi.' });
      }

      const dayNum = Number(day);
      const userProgress = getOrCreateUserProgress(studentId, studentName);

      let mentorReview: {
        status: 'approved' | 'revision';
        score: number;
        praise: string;
        suggestion: string;
        mentorSummary: string;
        reviewedAt: string;
      };

      const ai = getAiClient();

      if (ai) {
        try {
          const promptText = `
Nama Peserta: ${studentName}
Tugas: Hari ke-${dayNum} dari 7 Hari Bootcamp Astro.js & Cloudflare
URL Proyek: ${url || 'Tidak disertakan link (hanya deskripsi)'}
Deskripsi Karya Peserta:
"""
${description}
"""

Tugas Anda:
Sebagai Mentor AI yang sangat ramah, hangat, dan suportif (menggunakan bahasa Indonesia yang bersahabat dan profesional), analisislah deskripsi karya peserta di atas:
1. Berikan "praise" (Pujian Hangat): apresiasi konsep yang dipelajari, keberhasilan yang dicapai, dan dedikasi peserta dengan kata-kata yang memotivasi.
2. Berikan "suggestion" (Saran Perbaikan): berikan TEPAT SATU saran praktis dan konstruktif untuk mengembangkan karya ini lebih jauh di masa depan.
3. Tentukan "status": 'approved' jika deskripsi relevan dengan tugas harian, atau 'revision' jika deskripsi tidak masuk akal / kosong / spam.
4. Berikan "score": nilai angka 85 - 100 untuk approved, atau 60 - 75 jika revision.
5. Berikan "mentorSummary": satu kalimat penutup penyemangat yang ceria dan ramah.
`;

          const response = await ai.models.generateContent({
            model: 'gemini-3.7-flash',
            contents: promptText,
            config: {
              systemInstruction: 'Anda adalah Kak Mentor AI, mentor pembelajaran pemrograman Astro.js & Cloudflare yang paling ramah, penuh energi positif, dan selalu membimbing dengan teliti namun menyenangkan.',
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  status: {
                    type: Type.STRING,
                    description: "'approved' atau 'revision'",
                  },
                  score: {
                    type: Type.NUMBER,
                    description: "Skor nilai 60-100",
                  },
                  praise: {
                    type: Type.STRING,
                    description: "Pujian tulus dan apresiatif atas karya peserta",
                  },
                  suggestion: {
                    type: Type.STRING,
                    description: "Tepat satu saran perbaikan yang konstruktif dan aplikatif",
                  },
                  mentorSummary: {
                    type: Type.STRING,
                    description: "Kalimat penyemangat singkat dari mentor",
                  },
                },
                required: ['status', 'score', 'praise', 'suggestion', 'mentorSummary'],
              },
            },
          });

          const rawText = response.text || '{}';
          const parsed = JSON.parse(rawText);

          mentorReview = {
            status: parsed.status === 'revision' ? 'revision' : 'approved',
            score: typeof parsed.score === 'number' ? parsed.score : 95,
            praise: parsed.praise || 'Luar biasa! Penjelasan dan karya tugas harian Anda menunjukkan pemahaman konsep yang sangat baik.',
            suggestion: parsed.suggestion || 'Coba tambahkan optimasi transisi halaman dengan View Transitions API bawaan Astro untuk pengalaman navigasi yang semakin mulus.',
            mentorSummary: parsed.mentorSummary || 'Pertahankan semangat belajarnya, Anda selangkah lebih dekat menuju sertifikat kelulusan!',
            reviewedAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          };
        } catch (aiErr: any) {
          console.error('Gemini API Error, using fallback generator:', aiErr);
          mentorReview = generateFallbackReview(dayNum, description);
        }
      } else {
        mentorReview = generateFallbackReview(dayNum, description);
      }

      // Update in KV simulation
      userProgress.submissions[dayNum] = {
        day: dayNum,
        url: url || '',
        description,
        status: mentorReview.status,
        review: mentorReview,
        updatedAt: new Date().toISOString(),
      };

      // Count completed
      const approvedCount = Object.values(userProgress.submissions).filter(
        (s) => s.status === 'approved'
      ).length;

      userProgress.completedDaysCount = approvedCount;

      res.json({
        success: true,
        day: dayNum,
        review: mentorReview,
        progress: userProgress,
      });
    } catch (error: any) {
      console.error('Submit error:', error);
      res.status(500).json({ error: error.message || 'Gagal memproses tugas harian.' });
    }
  });

  // API Route: Claim Certificate
  app.post('/api/claim-certificate', (req, res) => {
    const { studentId = 'student_01', studentName = 'Peserta Bootcamp' } = req.body;
    const progress = getOrCreateUserProgress(studentId, studentName);

    const approvedCount = Object.values(progress.submissions).filter(
      (s) => s.status === 'approved'
    ).length;

    if (approvedCount < 7) {
      return res.status(400).json({
        error: `Anda baru menyelesaikan ${approvedCount} dari 7 hari. Selesaikan seluruh tugas untuk mengklaim sertifikat.`,
      });
    }

    progress.isCertified = true;
    progress.certificateId = `CERT-ASTRO-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    progress.certifiedAt = new Date().toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    res.json({
      success: true,
      certificateId: progress.certificateId,
      certifiedAt: progress.certifiedAt,
      studentName: progress.studentName,
      progress,
    });
  });

  // Helper Fallback review
  function generateFallbackReview(dayNum: number, desc: string) {
    const defaultPraises = [
      'Kerja bagus! Anda telah memahami struktur dasar proyek Astro dan pemisahan logika frontmatter dengan sangat rapi.',
      'Hebat sekali! Pembuatan master layout dan sistem rute dinamis markdown Anda bekerja dengan sangat efisien.',
      'Sangat keren! Pemilihan arsitektur Astro Islands dengan client directive yang tepat membuat load JavaScript tetap optimal.',
      'Luar biasa! Pengambilan data API server-side pada waktu build dieksekusi dengan baik tanpa membebani performa browser.',
      'Mantap! Konfigurasi adapter Cloudflare Pages dan edge function Anda berjalan mulus dengan latency rendah.',
      'Keren banget! Integrasi Google Gemini API Studio terhubung dengan baik melalui fungsi serverless Cloudflare.',
      'Selamat! Anda sukses mengintegrasikan KV Storage dan menyelesaikan seluruh tantangan 7 hari dengan gemilang!',
    ];

    const defaultSuggestions = [
      'Cobalah bereksperimen dengan menambahkan Props interface TypeScript yang lebih spesifik pada komponen .astro Anda.',
      'Untuk pengembangan lebih lanjut, tambahkan tag meta Open Graph dinamis pada BaseLayout untuk SEO yang lebih maksimal.',
      'Anda bisa mencoba client:visible untuk komponen yang berada di bawah viewport agar loading awal lebih cepat.',
      'Pertimbangkan menambahkan caching header atau stale-while-revalidate pada fetch API untuk keandalan data.',
      'Eksplorasi Cloudflare Analytics pada dashboard Pages Anda untuk memantau performa akses global.',
      'Cobalah memanfaatkan Gemini systemInstruction untuk menyesuaikan persona AI mentor sesuai kebutuhan pengguna.',
      'Simpan juga riwayat tanggal submisi ke dalam Cloudflare KV metadata agar mudah diaudit di kemudian hari.',
    ];

    return {
      status: 'approved' as const,
      score: Math.floor(Math.random() * 8) + 92,
      praise: defaultPraises[dayNum - 1] || 'Karya Anda sangat bagus dan memenuhi standar kriteria tugas harian.',
      suggestion: defaultSuggestions[dayNum - 1] || 'Terus tingkatkan eksplorasi fitur-fitur ekosistem Astro dan Cloudflare.',
      mentorSummary: 'Kerja keras yang luar biasa! Tetap semangat menuntaskan seluruh hari pembelajaran.',
      reviewedAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };
  }

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
