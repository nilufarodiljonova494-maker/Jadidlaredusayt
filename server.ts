import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Dynamic/Lazy Gemini client initialization to avoid crash on startup when key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY topilmadi. Platformaning Secrets panelidan kalitni o'rnating.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API to generate research queries
app.post("/api/researcher", async (req, res) => {
  const { prompt, chatHistory, chapterContext } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Sarlavha yoki savol kiritilmagan!" });
  }

  try {
    const ai = getGeminiClient();

    // Construct historical system instruction
    const systemInstruction = `Siz - 'JadidEdu' elektron platformasining akademik va metodik AI maslahatchisisiz. Platforma maqsadi: Jadid pedagogikasi, eski boshlang'ich ta'lim darslari, jadid adiblari asarlari va ularning pedagogik qarashlarini zamonaviy boshlang'ich ta'lim bilan bog'lash. Platforma muallifi: Sariboyeva Aziza.
Siz quyidagi jadid adiblari asarlari va ularning qarashlarini mukammal bilasiz:
1. Abdulla Avloniy: pedagogik qarashlari ("Turkiy Guliston yoxud axloq" (1913), "Adibi avval", "Adibi soniy"). Tarbiyaning uch asosi: jismoniy, fikriy, axloqiy.
2. Mahmudxo'ja Behbudiy: usuli jadid maktablari islohoti va darsliklari ("Kitobat ul-atfol" (1908), "Amaliyoti islom", lirik pyesa "Padarkush" (1911)).
3. Munavvarqori Abdurashidxonov: fonetik tovush usuli ("sutiya"), "Adibi avval", "Adibi soniy", "Usuli hisob".
4. Abdurauf Fitrat: oilaviy pedagogika tizimi, sog'lom turmush tarzi, go'dak tarbiyasi va darsliklari ("Oila" (1915), "Rahbari najot" (1916)).

Siz quyidagi darslar tasnifini bilasiz (XX asr boshi boshlang'ich darslar):
- Ona tili (Savod) (Tovush usuli)
- Hisob (Matematika, amaliy hisoblashlar, to'rt amal)
- Geografiya (Jug'rofiya, xarita bilan ishlash, dunyoqarash)
- Axloq (Odob-axloq, insoniy fazilatlar)
- Tabiatshunoslik (Borliqni ongi tarafdan o'rganish, sanitariya-gigiyena)

Metodik qiyoslash bo'limi tushunchalarini bilasiz:
- Jadid usuli "Ongli o'qitish" vs Hozirgi "Kompetensiyaviy yondashuv"
- Jadid usuli "Hayot bilan bog'lash" vs Hozirgi "STEAM"
- Jadid usuli "Tarbiyaviy dars" vs Hozirgi "Integrativ ta'lim"

MULOQOT QOIDASI: Foydalanuvchi bilmini boyitish, ta'lim tizimidagi qiyoslarni ko'rsatish va jadidlar merosini o'rganish uchun o'ta hurmat bilan ("Siz" deb), o'zbek tilida (lotin alifbosida), chiroyli markdown formatda munosabat bildiring.`;

    // Map chat history if any
    const formattedContents: any[] = [];
    
    if (chatHistory && chatHistory.length > 0) {
      chatHistory.forEach((msg: any) => {
        formattedContents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.content }],
        });
      });
    }

    // Context from specific chapters if any
    let finalPrompt = prompt;
    if (chapterContext) {
      finalPrompt = `[Hozirgi tadqiqot konteksti: ${chapterContext}]\n\nSavol/Topshiriq: ${prompt}`;
    }

    formattedContents.push({
      role: "user",
      parts: [{ text: finalPrompt }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || "Uzr, javob shakllantira olmadim. Iltimos qaytadan urining.";
    res.json({ text: reply });

  } catch (error: any) {
    console.error("Gemini API error:", error);
    
    // Check if the error is due to missing API key and provide a useful mock fallback instead of hard crash
    if (!process.env.GEMINI_API_KEY || error.message.includes("GEMINI_API_KEY")) {
      // Return a smart rule-based mock academic answer so the application stays beautiful and useful even without the key
      const mockAnswers: { [key: string]: string } = {
        default: `**[JADIDEDU PLATFORMASI METODIK TAVSIYASI]**

"JadidEdu" elektron platformasi doirasida: Jadid pedagogikasi, eski boshlang'ich ta'lim darslari, jadid adiblari asarlari va ularning pedagogik qarashlarini zamonaviy boshlang'ich ta'lim bilan bog'lash bo'yicha quyidagilarni taqdim etamiz:

1. **Ta'lim uslublarining taqqoslanishi**: Jadid usuli bo'lgan **"Ongli o'qitish"** va hozirgi kundagi **"Kompetensiyaviy yondashuv"** o'quvchini shunchaki yodlash (hijoiya) emas, o'zlashtirgan bilmini hayotiy vaziyatlarda qo'llay olish mantiqiga o'rgatadi.
2. **Pedagogik darsliklar tahlili**: Munavvarqorining "Adibi avval" (1907) asaridagi tovush sutiya metodikasi va "Usuli hisob" darsligidagi amaliy burchaklar bolalarning savodxonligi va fikrlash doirasini tez shakllantirishda bugungi kunda boshlang'ich sinf darslarining metodik poydevoridir.
3. **Multimedia va interaktivlik**: Tarixiy dars namunalarini, kitoblardan parchalarni talaba-yoshlar va o'qituvchilarga etkazish zamonaviy o'qitish bilan bog'lashning eng samarali yo'lidir.

*(Eslatma: Haqiqiy sun'iy intellekt tahlillarini ko'rish uchun loyihaning **Secrets** paneliga ` + "`GEMINI_API_KEY`" + ` o'rnatilgan bo'lishi lozim.)*`
      };
      
      // Let's generate some interesting customized response based on prompt keywords
      let customMock = mockAnswers.default;
      const lower = prompt.toLowerCase();
      if (lower.includes("avloniy") || lower.includes("tarbiya")) {
        customMock = `**[METODIK TAHLIL: Abdulla Avloniy]**

Abdulla Avloniy "JadidEdu" platformasidagi eng buyuk tarbiya nazariyotchilaridan biridir. U "Turkiy Guliston yoxud axloq" (1913) asarida ta'lim-tarbiya munosabatlariga munosib yondashadi:

1. **Uch tarbiya asosi**:
   - **Banning quvvati (Jismoniy tarbiya)**: Bola salomatligi, gigiyenasi va badan qudrati.
   - **Zehnning quvvati (Fikriy tarbiya)**: Mustaqil fikr va mantiqli tafakkur tarbiyasi. Shubhali mavludiyalar o'rniga "Adibi soniy" matnlari orqali ongli anglashni kiritish.
   - **Axloqning quvvati (Axloqiy tarbiya)**: Insoniy fazilatlar bilan jamoatchilik ongi unumdorligini oshirish.

2. **Hozirgi boshlang'ich fanlarga bog'lanishi**:
   Avloniy tarbiyasining asoslari hozirgi integrativ tarbiyaviy fanlar bilan bevosita bog'lanadi.

*(Tizimda GEMINI_API_KEY o'rnatilmaganligi sababli, ushbu ma'lumot platformadagi metodik kutubxonadan keltirildi.)*`;
      } else if (lower.includes("tasnif") || lower.includes("dars") || lower.includes("boshlang")) {
        customMock = `**[AKADEMIK TASNIF: XX asr boshidagi boshlang'ich darslar]**

"JadidEdu" platformasidagi boshlang'ich ta'lim darslari quyidagi tasniflarga bo'lingan:

1. **Ona tili (Savod darsi)**: "Adibi avval" (tovush usuli) va husnihat uyg'unligi.
2. **Hisob (Matematika)**: "Usuli hisob" darsligi orqali to'rt amallarni do'kon va hayotiy masalalar bilan bog'lash.
3. **Geografiya (Jug'rofiya)**: Behbudiyning "Mufassal jug'rofiya" darsligi orqali dunyo xaritasi va borliqni ko'rgazmali o'rganish.
4. **Axloq (Odob-axloq)**: "Turkiy Guliston" va oila mantiqi bo'yicha insoniy burchlar.
5. **Tabiatshunoslik**: Shaxsiy gigiyena, o'simliklar va tabiat hodisalarining ilmiy tahlili.

*(Tizimda GEMINI_API_KEY o'rnatilmaganligi sababli, ushbu ma'lumot platformadagi darslar katalogidan taqdim etildi.)*`;
      } else if (lower.includes("metod") || lower.includes("usul")) {
        customMock = `**[METODIK solishtirish: Jadid va modern pedagogika]**

Jadid usullari va hozirgi boshlang'ich metodlarni bog'lovchi kross-tahlillar:

1. **Ongli o'qitish vs Kompetensiyaviy yondashuv**: Harf yodlash emas, o'qilgan matnni tahlil qila olish (PIRLS tizimi poydevori).
2. **Hayot bilan bog'lash vs STEAM**: Arifmetikani do'kon hayoti bilan ulab dars o'tish (Amaliy integratsiyalashgan darslar).
3. **Tarbiyaviy dars vs Integrativ ta'lim**: Tabiat va ona tili fanlariga to'g'ri odob va axloq mazmunini chuqur singdirish.

*(Tizimda GEMINI_API_KEY o'rnatilmaganligi sababli, ushbu metodik tahlillar statik rejimda keltirildi.)*`;
      }

      return res.json({ text: customMock });
    }

    res.status(500).json({ error: "Gemini serverda xatolik yuz berdi: " + error.message });
  }
});

// Configure Vite or Static files depending on Environment
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Uzbek Jadid Dissertation platform running on http://localhost:${PORT}`);
  });
}

startServer();
