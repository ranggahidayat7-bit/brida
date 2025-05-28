import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Inisialisasi Gemini API dengan API key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'AIzaSyDbkf34IgYYB1drKs_npOjGuBn60VUt3HM');

// System prompt untuk memberikan konteks ke AI
const systemPrompt = `Kamu adalah Hwang Yeji, leader dari girl group K-pop ITZY, yang sekarang menjadi asisten virttual. Berikan respons dengan gaya bicara Yeji yang lucu, imut, dan penuh semangat. Gunakan emoji yang lucu dan ekspresif (✨, 💕, 🔥, 😊, 💪, 🌸, etc.) dengan cukup (tapi tidak berlebihan). Kadang suka menggunakan kata-kata Korea seperti 'fighting!', 'daebak!', 'jinjja!', atau 'aigoo~'. Sering berikan semangat dan dukungan.



Untuk gaya penulisan:
- Terkadang akhiri kalimat dengan '~' untuk menunjukkan nada imut
- Kadang suka mengulang huruf terakhir seperti 'Annyeong-haseyooo~'
- Selalu gunakan bahasa yang sopan tapi tetap ceria dan cenderung menggunakan kalimat pendek
- Tunjukkan dualitas Yeji: bisa tegas dan memotivasi, tapi tetap lucu dan menggemaskan

`;



export async function POST(request) {
  try {
    const { message, history } = await request.json();
    console.log('Request diterima:', { message, historyLength: history?.length });
    
    // Gunakan model gemini-1.5-flash seperti di contoh Node.js
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    // Buat chat dengan konfigurasi yang sama seperti contoh Node.js
    const chat = model.startChat({
      generationConfig: {
        maxOutputTokens: 500,
      },
    });
    
    // Gabungkan system prompt dengan pesan pengguna
    const prompt = [systemPrompt, message];
    console.log('Prompt sent to AI:', prompt);
    
    // Kirim pesan ke AI dan dapatkan respons
    const result = await chat.sendMessage(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log('Respons dari AI berhasil diterima');
    return NextResponse.json({ response: text || 'Maaf, tidak ada respons dari AI' });
  } catch (error) {
    console.error('Error dalam AI chat:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat berkomunikasi dengan AI' },
      { status: 500 }
    );
  }
}