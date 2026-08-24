export interface CodeSnippet {
  filename: string;
  language: string;
  description: string;
  code: string;
}

export const ASTRO_CODE_SNIPPETS: CodeSnippet[] = [
  {
    filename: 'src/pages/index.astro',
    language: 'astro',
    description: 'Halaman dashboard utama Astro.js dengan render statis & komponen interaktif (Astro Islands).',
    code: `---
// src/pages/index.astro
import BaseLayout from '../layouts/BaseLayout.astro';
import TaskDashboard from '../components/TaskDashboard.tsx';
import ProgressBar from '../components/ProgressBar.astro';

// Mengambil state awal peserta dari Cloudflare KV (SSR Mode)
const studentId = "student_01";
const kv = Astro.locals.runtime?.env?.SUBMISSIONS_KV;
let userProgress = { completedDays: [], isEligibleForCertificate: false };

if (kv) {
  const savedData = await kv.get(\`user:\${studentId}:progress\`, "json");
  if (savedData) userProgress = savedData;
}
---

<BaseLayout title="Dashboard Pengumpulan Tugas Harian Astro.js">
  <main class="max-w-6xl mx-auto px-4 py-8">
    <header class="mb-8 text-center">
      <span class="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-semibold rounded-full">
        Bootcamp 7 Hari Astro & Cloudflare
      </span>
      <h1 class="text-3xl font-bold text-slate-900 mt-2">
        Portal Pengumpulan Tugas Harian
      </h1>
      <p class="text-slate-600 max-w-xl mx-auto mt-2">
        Kumpulkan tugas Hari 1 hingga Hari 7. AI Mentor akan menganalisis karya Anda dan memberikan umpan balik langsung.
      </p>
    </header>

    <!-- Komponen Interaktif Astro Island (React) -->
    <TaskDashboard 
      client:load 
      initialProgress={userProgress} 
      studentId={studentId} 
    />
  </main>
</BaseLayout>`
  },
  {
    filename: 'src/pages/api/review-assignment.ts',
    language: 'typescript',
    description: 'Serverless Function Cloudflare Pages / Worker dengan Google AI Studio (@google/genai) & Cloudflare KV.',
    code: `// src/pages/api/review-assignment.ts
import type { APIRoute } from 'astro';
import { GoogleGenAI, Type } from '@google/genai';

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const { day, url, description, studentId, studentName } = await request.json();

    if (!day || !description) {
      return new Response(JSON.stringify({ error: "Data tugas tidak lengkap" }), { status: 400 });
    }

    // 1. Inisialisasi Google Gen AI Studio dengan API Key dari Cloudflare Env
    const env = (locals as any).runtime?.env || process.env;
    const apiKey = env.GEMINI_API_KEY;
    
    const ai = new GoogleGenAI({ 
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });

    // 2. Evaluasi tugas dengan AI Mentor yang Ramah (Gemini 3.7 Flash)
    const prompt = \`
      Evaluasi tugas peserta Bootcamp Astro.js Hari ke-\${day}.
      URL Karya: \${url || 'Tidak disertakan'}
      Deskripsi Peserta: \${description}
    \`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction: \`
          Anda adalah Mentor AI yang sangat ramah, suportif, dan edukatif untuk Bootcamp 7 Hari Astro.js & Cloudflare.
          Tugas Anda:
          1. Berikan pujian yang tulus dan antusias tentang usaha & konsep yang diterapkan peserta.
          2. Berikan tepat SATU saran perbaikan yang konkret, ramah, dan mudah dipraktikkan.
          3. Tentukan status kelulusan: 'approved' jika deskripsi masuk akal dan relevan, atau 'revision' jika kosong/salah total.
          4. Berikan rangkuman kalimat penyemangat hangat.
        \`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            status: { type: Type.STRING, description: "'approved' atau 'revision'" },
            score: { type: Type.NUMBER, description: "Skor 80-100 untuk approved" },
            praise: { type: Type.STRING, description: "Pujian ramah atas karya peserta" },
            suggestion: { type: Type.STRING, description: "Tepat satu saran perbaikan yang konstruktif" },
            mentorSummary: { type: Type.STRING, description: "Kalimat penyemangat singkat dari mentor" }
          },
          required: ["status", "score", "praise", "suggestion", "mentorSummary"]
        }
      }
    });

    const reviewData = JSON.parse(response.text || '{}');

    // 3. Simpan Progres ke Cloudflare KV Storage
    const kv = (locals as any).runtime?.env?.SUBMISSIONS_KV;
    if (kv && studentId) {
      const currentProgressRaw = await kv.get(\`user:\${studentId}:progress\`);
      const currentProgress = currentProgressRaw ? JSON.parse(currentProgressRaw) : { submissions: {} };

      currentProgress.submissions[day] = {
        day,
        url,
        description,
        review: reviewData,
        updatedAt: new Date().toISOString()
      };

      // Cek apakah 7 hari sudah lengkap dan approved
      const approvedDays = Object.values(currentProgress.submissions)
        .filter((sub: any) => sub.review?.status === 'approved');
      
      currentProgress.isEligibleForCertificate = approvedDays.length >= 7;

      await kv.put(\`user:\${studentId}:progress\`, JSON.stringify(currentProgress));
    }

    return new Response(JSON.stringify({ success: true, review: reviewData }), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
};`
  },
  {
    filename: 'wrangler.toml',
    language: 'toml',
    description: 'Konfigurasi Cloudflare Workers / Pages dengan Binding KV Storage & Secrets.',
    code: `name = "astro-daily-tasks-mentor"
pages_build_output_dir = "dist"
compatibility_date = "2024-09-23"

# Binding KV Storage untuk menyimpan progres kelulusan
[[kv_namespaces]]
binding = "SUBMISSIONS_KV"
id = "a1b2c3d4e5f6g7h8_submissions_kv"
preview_id = "preview_submissions_kv"

[vars]
ENVIRONMENT = "production"
# GEMINI_API_KEY dikonfigurasi via 'wrangler secret put GEMINI_API_KEY'`
  },
  {
    filename: 'astro.config.mjs',
    language: 'javascript',
    description: 'Konfigurasi Astro.js dengan Cloudflare Adapter dan integrasi React.',
    code: `import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  output: 'hybrid', // Hybrid rendering: Static default + SSR/Serverless API routes
  adapter: cloudflare({
    mode: 'directory',
    runtime: {
      mode: 'off',
      type: 'pages'
    }
  }),
  integrations: [react(), tailwind()]
});`
  },
  {
    filename: 'Logika Klaim Sertifikat (7 Hari Terpenuhi)',
    language: 'typescript',
    description: 'Logika validasi pembukaan tombol klaim sertifikat setelah 7 hari disetujui.',
    code: `// Logika Validasi Kelulusan 7 Hari
interface DaySubmission {
  day: number;
  status: 'approved' | 'revision' | 'idle';
}

function checkCertificateEligibility(submissions: Record<number, DaySubmission>): boolean {
  // Memastikan semua hari dari Hari 1 hingga Hari 7 berstatus 'approved'
  const requiredDays = [1, 2, 3, 4, 5, 6, 7];
  
  const isAllApproved = requiredDays.every(dayNumber => {
    const submission = submissions[dayNumber];
    return submission && submission.status === 'approved';
  });

  return isAllApproved;
}

// Implementasi pada UI Button
const canClaim = checkCertificateEligibility(userSubmissions);

// Button JSX:
<button 
  disabled={!canClaim}
  onClick={handleOpenCertificateModal}
  className={canClaim 
    ? "bg-gradient-to-r from-amber-500 to-emerald-600 text-white shadow-lg cursor-pointer animate-pulse" 
    : "bg-slate-200 text-slate-400 cursor-not-allowed"
  }
>
  {canClaim ? "🏆 Klaim Sertifikat Kelulusan" : \`🔒 Selesaikan \${7 - completedCount} Hari Lagi\`}
</button>`
  }
];
