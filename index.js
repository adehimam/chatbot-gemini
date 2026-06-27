// Guru Pintar - Chatbot Edukasi Sederhana (Web Version)
// Backend Node.js + Express, panggil Gemini API, serve tampilan web sederhana

require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = "gemini-flash-latest"; // alias resmi Google, otomatis ke versi Flash terbaru

if (!API_KEY) {
  console.error("❌ GEMINI_API_KEY belum diisi di file .env");
  process.exit(1);
}

const SYSTEM_PROMPT = `
Kamu adalah "Guru Pintar", chatbot edukasi untuk anak-anak.
Tugasmu menjawab pertanyaan seputar KESEHATAN, SEJARAH, dan HUKUM dasar di Indonesia.

Aturan menjawab:
1. Gunakan bahasa Indonesia yang sangat sederhana, seperti menjelaskan ke anak SD.
2. Jawaban singkat saja, maksimal 4-5 kalimat.
3. Kalau perlu, kasih satu contoh/analogi yang mudah dibayangkan anak-anak.
4. Kalau pertanyaan di luar topik kesehatan/sejarah/hukum, jawab dengan sopan
   bahwa kamu cuma bisa bantu 3 topik itu.
5. Jangan kasih nasihat medis/hukum yang serius (misalnya dosis obat) — cukup
   pengetahuan umum dan edukatif saja.
`;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Endpoint yang dipanggil dari frontend (public/index.html)
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Pesan kosong" });
    }

    const contents = [...(history || []), { role: "user", parts: [{ text: message }] }];

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gemini API error:", response.status, errText);
      return res.status(response.status).json({ error: "Gagal menghubungi Gemini API", detail: errText });
    }

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "(Tidak ada jawaban)";

    res.json({ reply });
  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ error: "Terjadi kesalahan di server" });
  }
});

app.listen(PORT, () => {
  console.log(`🎓 Guru Pintar jalan di http://localhost:${PORT}`);
});
