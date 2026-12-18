import { GoogleGenAI } from '@google/genai';
import { Question, Survey } from '@/types/survey';
import { generateContextAwarePersonas, generateContextualAnswer } from './persona-generator';

export interface GeneratedRespondent {
  persona_profile: string;
  persona_sentiment: 'positive' | 'neutral' | 'negative';
  answers: Record<string, string>; // questionId -> answer string
  submitted_at: string;
}

// Helper untuk menghasilkan timestamp realistis di antara rentang waktu (misal: Now s/d +7 hari)
export function generateRealisticTimestamp(startDateStr: string, endDateStr: string): string {
  const start = new Date(startDateStr).getTime();
  const end = new Date(endDateStr).getTime();
  
  if (isNaN(start) || isNaN(end) || end <= start) {
    return new Date().toISOString();
  }

  // Acak waktu di antara start dan end
  const randomTime = start + Math.random() * (end - start);
  const date = new Date(randomTime);

  // Penyesuaian jam agar realistis (kebanyakan orang mengisi antara jam 08:00 - 22:00)
  const realisticHour = Math.floor(8 + Math.random() * 14); // 8 s/d 21
  date.setHours(realisticHour);
  date.setMinutes(Math.floor(Math.random() * 60));
  date.setSeconds(Math.floor(Math.random() * 60));

  return date.toISOString();
}

export async function generateBatchResponses(
  survey: Survey,
  questions: Question[],
  batchSize: number,
  apiKey?: string
): Promise<GeneratedRespondent[]> {
  const key = apiKey || process.env.GEMINI_API_KEY;

  if (key && key.trim().length > 10) {
    try {
      const ai = new GoogleGenAI({ apiKey: key });

      const questionPrompt = questions.map((q, idx) => {
        let optDesc = '';
        if (q.question_type === 'multiple_choice') {
          optDesc = `(Pilihan: ${JSON.stringify(q.options || [])})`;
        } else if (q.question_type === 'boolean') {
          optDesc = `(Pilihan: Ya atau Tidak / Benar atau Salah)`;
        } else {
          optDesc = `(Isian bebas singkat 1-3 kalimat alami bahasa Indonesia, bukan bahasa robot/formal kaku)`;
        }
        return `${idx + 1}. [ID: ${q.id}] [Tipe: ${q.question_type}] ${q.question_text} ${optDesc}`;
      }).join('\n');

      const campusNote = survey.target_campus
        ? `\nTarget Kampus/Wilayah: ${survey.target_campus} (Jika kota, sebar merata ke berbagai kampus di kota tersebut; jika spesifik satu kampus, semua harus dari kampus tersebut).`
        : '';

      const systemPrompt = `Kamu adalah simulator responden survei untuk penelitian ilmiah.
Tugasmu adalah menghasilkan data dari ${batchSize} orang responden Indonesia yang BERBEDA-BEDA dan REALISTIS sesuai topik.${campusNote}

Aturan Penting:
1. Setiap responden harus punya karakter/persona yang unik (misal: mahasiswa, pekerja kantor, pedagang, profesional).
2. Variasikan opini dan sentimen mereka (ada yang antusias/positif, ada yang biasa saja/netral, ada yang kritis/kecewa/negatif).
3. HINDARI AI SLOP! Jawaban isian teks harus terdengar seperti ketikan manusia asli Indonesia (boleh lugas, sedikit santai, langsung pada intinya, tidak bertele-tele).
4. Untuk pertanyaan multiple_choice, PILIH SALAH SATU dari daftar opsi yang disediakan.
5. Untuk pertanyaan boolean, jawab persis "Ya" atau "Tidak".
6. Kembalikan HANYA JSON murni (array objek) tanpa markdown formatting tambahan atau pembungkus backtick.

Struktur JSON yang diharapkan:
[
  {
    "persona_profile": "Karyawan swasta, 28 th, sering belanja online",
    "persona_sentiment": "positive",
    "answers": {
      "question_id_1": "jawaban persis sesuai opsi",
      "question_id_2": "Ya",
      "question_id_3": "Komentar teks asli manusia..."
    }
  }
]`;

      const response = await ai.models.generateContent({
        model: 'gemini-1.5-flash',
        contents: `${systemPrompt}\n\nTopik Survei: ${survey.title}\nDeskripsi: ${survey.description}\n\nDaftar Pertanyaan:\n${questionPrompt}\n\nBuat ${batchSize} responden sekarang dalam format JSON murni:`
      });

      const responseText = response.text || '';
      const cleanJson = responseText
        .replace(/```json/gi, '')
        .replace(/```/g, '')
        .trim();

      const parsed: Array<{
        persona_profile: string;
        persona_sentiment: 'positive' | 'neutral' | 'negative';
        answers: Record<string, string>;
      }> = JSON.parse(cleanJson);

      return parsed.map((item) => ({
        persona_profile: item.persona_profile || 'Responden Umum',
        persona_sentiment:
          item.persona_sentiment === 'positive' || item.persona_sentiment === 'negative'
            ? item.persona_sentiment
            : 'neutral',
        answers: item.answers || {},
        submitted_at: generateRealisticTimestamp(survey.start_date, survey.end_date),
      }));
    } catch (err) {
      console.warn('Gemini API call error or rate limit, falling back to local heuristic generator:', err);
    }
  }

  // Fallback Heuristik Cerdas Berbasis Konteks (Anti-Slop & Alami)
  const personas = generateContextAwarePersonas(survey, batchSize);

  return personas.map((p) => {
    const answers: Record<string, string> = {};

    questions.forEach((q) => {
      answers[q.id] = generateContextualAnswer(q, p, survey);
    });

    return {
      persona_profile: p.profile,
      persona_sentiment: p.sentiment,
      answers,
      submitted_at: generateRealisticTimestamp(survey.start_date, survey.end_date),
    };
  });
}
