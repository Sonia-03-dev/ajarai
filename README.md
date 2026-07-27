# AjarAI MVP 0.1

AjarAI adalah prototype aplikasi web untuk generator perangkat ajar terintegrasi.

## Fitur demo
- Dashboard project
- Membuat project baru
- Workspace pipeline perangkat ajar
- Generator CP demo
- Edit hasil
- AI Copilot demo
- Approve CP
- Progress project

## Menjalankan lokal

Prasyarat:
- Node.js LTS
- npm

Jalankan:
```bash
npm install
npm run dev
```

Buka:
http://localhost:3000

## Catatan
Versi ini adalah MVP UI/prototype fungsional. Generator CP masih menggunakan simulasi lokal dan belum terhubung ke OpenAI/Supabase. Tahap berikutnya adalah menambahkan autentikasi, database, API AI, versioning, dependency engine, generator dokumen, export, dan deployment.

## Roadmap
1. Supabase Auth + PostgreSQL
2. OpenAI API dengan structured output
3. CP -> Analisis CP -> ATP
4. KKTP -> Modul Ajar
5. LKPD -> Asesmen -> Rubrik
6. PowerPoint
7. Quality Check
8. PDF/DOCX/PPTX/ZIP export
9. Deployment
