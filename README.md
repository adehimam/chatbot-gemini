# Guru Pintar - Chatbot Edukasi Sederhana (Web)

Chatbot web sederhana yang jawab pertanyaan seputar KESEHATAN, SEJARAH, dan
HUKUM dengan bahasa sederhana ala anak SD. Backend Node.js + Express,
menggunakan Gemini API (Google AI Studio).

## Struktur Project
```
chatbot-sd/
├── index.js          # backend Express + panggil Gemini API
├── package.json      # daftar dependency
├── .env               # API key (JANGAN di-upload ke GitHub)
├── .env.example       # contoh format .env
├── .gitignore         # supaya .env & node_modules tidak ke-upload
├── README.md
└── public/
    └── index.html     # tampilan web chatbot
```

## Cara Jalankan di Lokal

### 1. Install Node.js
Download di https://nodejs.org (versi LTS) kalau belum ada.

### 2. Ambil API Key Gemini
- Buka https://aistudio.google.com/app/apikey
- Login, klik "Create API Key", copy key-nya

### 3. Install dependency
Di terminal, masuk ke folder project, jalankan:
```
npm install
```

### 4. Isi API Key
- Rename `.env.example` jadi `.env`
- Isi: `GEMINI_API_KEY=key_lo_disini`

### 5. Jalankan server
```
node index.js
```
Akan muncul: `🎓 Guru Pintar jalan di http://localhost:3000`

### 6. Buka di browser
Buka **http://localhost:3000** — tampilan chat akan muncul, langsung bisa
dicoba tanya-jawab.

## Cara Upload ke GitHub

### 1. Buat repo baru di GitHub
- Buka https://github.com/new
- Isi nama repo, misal `guru-pintar-chatbot`
- Pilih **Public**
- JANGAN centang "Add README" (karena sudah ada)
- Klik "Create repository"

### 2. Push project dari terminal
Di folder project, jalankan satu-satu:
```
git init
git add .
git commit -m "Chatbot edukasi Guru Pintar - tugas Hacktiv8"
git branch -M main
git remote add origin https://github.com/USERNAME-LO/guru-pintar-chatbot.git
git push -u origin main
```
Ganti `USERNAME-LO` dengan username GitHub kamu (link lengkapnya muncul di
halaman repo yang baru dibuat di langkah 1, tinggal copy).

**PENTING:** karena ada `.gitignore`, file `.env` (yang isinya API key asli)
otomatis TIDAK akan ke-upload ke GitHub. Yang ke-upload cuma `.env.example`
(template kosong). Ini aman.

### 3. Screenshot & link
- Screenshot halaman repo GitHub (kelihatan file index.js, package.json,
  .env.example, README.md, folder public/)
- Copy link repo dari address bar browser, contoh:
  `https://github.com/USERNAME-LO/guru-pintar-chatbot`

## Cara Kerja Singkat
1. Browser (public/index.html) kirim pertanyaan ke server lewat `/api/chat`.
2. Server (index.js) terima pertanyaan, tambahkan instruksi tersembunyi
   (system prompt: "jawab simpel, gaya anak SD"), lalu kirim ke Gemini API.
3. Jawaban dari Gemini dikirim balik ke browser, ditampilkan di chat.
4. Riwayat percakapan disimpan sementara di browser (hilang kalau refresh).

## Model yang Digunakan
Memakai `gemini-flash-latest` — alias resmi dari Google yang otomatis
menunjuk ke versi Gemini Flash paling baru, supaya tidak terjadi error
karena model lama sudah tidak didukung (deprecated).
