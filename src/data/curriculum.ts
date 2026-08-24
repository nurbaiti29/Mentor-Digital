import { DayTask } from '../types';

export const CURRICULUM_DAYS: DayTask[] = [
  {
    day: 1,
    title: 'Hari 1: Inisialisasi Proyek Astro & Anatomi Komponen',
    topic: 'Setup Lingkungan Astro & Struktur Frontmatter',
    objective: 'Membuat proyek Astro pertama, memahami frontmatter (---), dan merender komponen kartu profil peserta.',
    guidelines: [
      'Jalankan npm create astro@latest dengan template minimal/blog.',
      'Buat file komponen Card.astro dengan props title, role, dan avatar.',
      'Tampilkan data dinamis dari frontmatter ke template JSX Astro.'
    ],
    deliverableHint: 'URL GitHub repository / preview link dan jelaskan cara kerja pemisahan JavaScript server-side pada frontmatter.',
    sampleUrl: 'https://github.com/nurbaiti/astro-day1-starter',
    sampleDescription: 'Saya berhasil membuat proyek Astro.js baru dan membuat komponen profil Card.astro. Pada bagian frontmatter (---), saya mendeklarasikan interface Props dan variabel data, lalu merendernya secara statis tanpa JavaScript runtime di browser.'
  },
  {
    day: 2,
    title: 'Hari 2: Layouts, Markdown (.md) & Dynamic Routing',
    topic: 'Layout Master & Sistem Routing Halaman',
    objective: 'Membangun master layout BaseLayout.astro dengan slot navigasi, serta membuat rute dinamis untuk artikel tugas.',
    guidelines: [
      'Buat BaseLayout.astro yang membungkus header, footer, dan tag <slot />.',
      'Buat folder /src/pages/posts/[...slug].astro untuk static dynamic routing.',
      'Implementasikan getStaticPaths() untuk merender file markdown secara otomatis.'
    ],
    deliverableHint: 'Link demo halaman blog/tugas dan jelaskan bagaimana Astro merender markdown menjadi HTML statis super cepat.',
    sampleUrl: 'https://astro-day2-routing.pages.dev',
    sampleDescription: 'Saya membuat BaseLayout.astro lengkap dengan meta tags dan navigasi. Saya juga membuat folder routing dinamis [slug].astro dan menulis 2 postingan format Markdown. Halaman merender HTML murni sehingga skor PageSpeed mencapai 100.'
  },
  {
    day: 3,
    title: 'Hari 3: Islands Architecture & Tailwind CSS',
    topic: 'Komponen Interaktif (React) dengan Directive Client',
    objective: 'Mengintegrasikan Tailwind CSS v4 dan memanfaatkan arsitektur Astro Islands dengan client:load atau client:visible.',
    guidelines: [
      'Install Tailwind CSS integration pada Astro.',
      'Buat komponen interaktif React/Preact (misal: tombol toggle tema atau counter).',
      'Uji perbedaan directive client:load, client:idle, dan client:visible.'
    ],
    deliverableHint: 'Link repo/demo dan ceritakan komponen interaktif apa yang dibuat serta alasan memilih directive client tertentu.',
    sampleUrl: 'https://github.com/nurbaiti/astro-day3-islands',
    sampleDescription: 'Saya menambahkan styling Tailwind CSS ke seluruh layout. Kemudian saya membuat komponen React bernama ThemeToggle.tsx dan memuatnya dengan client:idle agar JS hanya dieksekusi saat browser sedang senggang.'
  },
  {
    day: 4,
    title: 'Hari 4: Pengambilan Data API & Dynamic Props',
    topic: 'Server-Side Fetching saat Build Time & SSR Mode',
    objective: 'Mengambil data dari REST API publik (seperti JSONPlaceholder atau GitHub API) pada waktu build dan menampilkannya.',
    guidelines: [
      'Gunakan fetch() di dalam frontmatter Astro tanpa memerlukan useEffect.',
      'Terapkan TypeScript interface untuk validasi response API.',
      'Tangani kondisi error fetching dengan graceful fallback UI.'
    ],
    deliverableHint: 'URL demo API fetch dan deskripsikan bagaimana data di-cache pada static generation Astro.',
    sampleUrl: 'https://astro-day4-apifetch.pages.dev',
    sampleDescription: 'Di Hari 4 ini, saya melakukan fetch ke GitHub REST API untuk mengambil daftar repositori publik langsung di frontmatter Astro. Data dirender menjadi kartu proyek statis saat build-time tanpa membebani browser pengunjung.'
  },
  {
    day: 5,
    title: 'Hari 5: Deployment ke Cloudflare Pages & Functions',
    topic: 'Cloudflare Adapter & Serverless Edge Functions',
    objective: 'Mengonfigurasi adapter @astrojs/cloudflare dan mendeploy aplikasi ke jaringan edge Cloudflare Pages.',
    guidelines: [
      'Install @astrojs/cloudflare adapter dan update astro.config.mjs.',
      'Ubah output mode menjadi "server" atau "hybrid".',
      'Deploy repository ke Cloudflare Pages dan pastikan edge runtime aktif.'
    ],
    deliverableHint: 'Link URL *.pages.dev yang aktif dan penjelasan konfigurasi adapter Cloudflare.',
    sampleUrl: 'https://tugas-harian-astro.pages.dev',
    sampleDescription: 'Saya mengonfigurasi adapter @astrojs/cloudflare dengan mode hybrid. Aplikasi berhasil dideploy ke Cloudflare Pages dan fungsi serverless edge merespons dengan latency sangat rendah di bawah 30ms.'
  },
  {
    day: 6,
    title: 'Hari 6: Integrasi Google Gemini AI via Serverless',
    topic: 'AI Mentor Endpoint dengan @google/genai SDK',
    objective: 'Menghubungkan endpoint serverless Cloudflare dengan Google AI Studio (Gemini 3.7 Flash) untuk evaluasi otomatis.',
    guidelines: [
      'Buat endpoint API /api/review-assignment di Cloudflare Functions / Worker.',
      'Gunakan @google/genai SDK dengan secure environment variable GEMINI_API_KEY.',
      'Rancang prompt terstruktur yang mengembalikan pujian ramah dan 1 saran perbaikan.'
    ],
    deliverableHint: 'Link endpoint / demo integrasi dan penjelasan prompt engineering untuk AI Mentor ramah.',
    sampleUrl: 'https://github.com/nurbaiti/astro-day6-gemini-mentor',
    sampleDescription: 'Saya membuat file /pages/api/review.ts yang memanggil Google Gemini 3.7 Flash. AI bertindak sebagai mentor ramah, membaca deskripsi tugas, lalu mengembalikan feedback JSON berisi pujian tulus dan satu saran perbaikan yang konkret.'
  },
  {
    day: 7,
    title: 'Hari 7: Persistensi Cloudflare KV & Klaim Sertifikat',
    topic: 'Penyimpanan Status KV & Validasi 7 Hari Kelulusan',
    objective: 'Menyimpan progres harian ke Cloudflare KV Storage, memvalidasi 7/7 langkah terpenuhi, dan membuka akses sertifikat.',
    guidelines: [
      'Konfigurasi binding KV Namespace di wrangler.toml.',
      'Simpan status kelulusan peserta menggunakan key "user:{id}:progress".',
      'Buat logika verifikasi: jika total approved === 7, tombol "Klaim Sertifikat" otomatis terbuka.'
    ],
    deliverableHint: 'URL dashboard final dan sertifikat kelulusan yang berhasil dibuka!',
    sampleUrl: 'https://astro-final-portfolio.pages.dev/dashboard',
    sampleDescription: 'Saya mengintegrasikan Cloudflare KV Namespace SUBMISSIONS_KV untuk menyimpan progres setiap hari. Setelah Hari 1 sampai Hari 7 berstatus disetujui oleh AI Mentor, sistem membuka tombol Klaim Sertifikat dengan ID verifikasi unik.'
  }
];
