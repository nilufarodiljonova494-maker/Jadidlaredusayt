import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Users,
  Award,
  HelpCircle,
  Send,
  Search,
  Copy,
  Check,
  RotateCcw,
  Sparkles,
  Calendar,
  ChevronRight,
  Clock,
  Compass,
  FileText,
  Menu,
  X,
  Play,
  Pause,
  Image as ImageIcon,
  Volume2,
  Video,
  ArrowRightLeft,
  Share2,
  BookOpenCheck,
  Award as DiplomaIcon,
  ChevronLeft
} from "lucide-react";
import {
  jadidBiographies,
  darslarTasnifi,
  metodikTaqqoslashlar,
  multimediaResurslari,
  academicQuizzes,
  Biografiya,
  DarsTasnifi,
  AsarNamuna,
  MultimediaItem,
  MetodikTaqqoslash
} from "./data/jadidData";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("kutubxona");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  
  // Custom states for Library (Kutubxona)
  const [activeBioId, setActiveBioId] = useState<string>("avloni");
  const [selectedAsarIndex, setSelectedAsarIndex] = useState<number>(0);

  // Custom states for Lessons (Katalog)
  const [activeDarsId, setActiveDarsId] = useState<string>("onatili");

  // Custom states for Audio Player (Multimedia)
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [currentAudioProgress, setCurrentAudioProgress] = useState<number>(35);
  const [currentAudioUrl, setCurrentAudioUrl] = useState<string>("");
  const [currentAudioTitle, setCurrentAudioTitle] = useState<string>("");
  const [activeVideoUrl, setActiveVideoUrl] = useState<string>("");
  const [activeVideoTitle, setActiveVideoTitle] = useState<string>("");
  
  // Photo Lightbox state
  const [lightboxImage, setLightboxImage] = useState<{ url: string; title: string; desc: string } | null>(null);

  // Custom states for Quiz
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [quizFinish, setQuizFinish] = useState<boolean>(false);

  // States for AI Advisor
  const [aiInput, setAiInput] = useState<string>("");
  const [aiHistory, setAiHistory] = useState<Array<{ role: 'user' | 'model'; content: string }>>([
    {
      role: 'model',
      content: "Assalomu alaykum, olima Sariboyeva Aziza va muhtaram JadidEdu foydalanuvchisi! Men sizga jadid darsliklari tahlili, usuli jadid maktablari amaliyoti hamda ularning bugungi zamonaviy boshlang'ich dars metodlari bilan o'zaro bog'liqligi bo'yicha ilmiy-amaliy maslahatlar beruvchi metodik ko'makchiman. Savollaringiz bo'lsa marhamat yo'llang!"
    }
  ]);
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [selectedContext, setSelectedContext] = useState<string>("");

  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const [quoteIdx, setQuoteIdx] = useState<number>(0);

  // Auto-rotating quotes logic
  const allQuotes = jadidBiographies.flatMap(b => b.quotes.map(q => ({ quote: q, author: b.name })));

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % allQuotes.length);
    }, 15000);
    return () => clearInterval(interval);
  }, [allQuotes.length]);

  // Audio timeline effect simulator
  useEffect(() => {
    let playInterval: any;
    if (isPlayingAudio) {
      playInterval = setInterval(() => {
        setCurrentAudioProgress((prev) => {
          if (prev >= 100) {
            setIsPlayingAudio(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(playInterval);
  }, [isPlayingAudio]);

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopyFeedback(id);
    setTimeout(() => {
      setCopyFeedback(null);
    }, 2500);
  };

  const handleSelectAnswer = (option: string) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(option);
    setShowExplanation(true);
    if (option === academicQuizzes[quizIndex].answer) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setShowExplanation(false);
    if (quizIndex + 1 < academicQuizzes.length) {
      setQuizIndex((prev) => prev + 1);
    } else {
      setQuizFinish(true);
    }
  };

  const handleResetQuiz = () => {
    setQuizIndex(0);
    setSelectedAnswer(null);
    setQuizScore(0);
    setShowExplanation(false);
    setQuizFinish(false);
  };

  const handleSendAiMessage = async (textToSend?: string) => {
    const text = textToSend || aiInput;
    if (!text.trim()) return;

    if (!textToSend) setAiInput("");
    
    const userMessage = { role: 'user' as const, content: text };
    setAiHistory((prev) => [...prev, userMessage]);
    setAiLoading(true);

    try {
      const response = await fetch("/api/researcher", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: text,
          chatHistory: aiHistory,
          chapterContext: selectedContext || undefined
        })
      });

      if (!response.ok) {
        throw new Error("Javob olishda texnik xatolik.");
      }

      const data = await response.json();
      setAiHistory((prev) => [...prev, { role: 'model', content: data.text }]);
    } catch (error: any) {
      console.error(error);
      // Fallback
      let offlineText = `**Metodik Tavsiya:** Jadid maktablarida o'qitish doimo o'quvchining ongi bilan bog'liq bo'lgan. Masalan, ona tili darslarida tovush usuli ("usuli sutiya") darslari tovushlarni farqlashga, har bir so'zning asl ma'nosini tushunishga qaratilgan bo'lib, uning uzviy davomi bugungi kompetensiyaviy yondashuvda o'z aksini topadi.`;
      
      const lower = text.toLowerCase();
      if (lower.includes("avloniy") || lower.includes("tarbiya")) {
        offlineText = `**Abdulla Avloniy pedagogikasi bo'yicha tahliliy javob:**\n
Avloniy tarbiya tizimini eng muhim amaliy element deb hisoblagan. Uning fikricha, o'qituvchi boshlang'ich sinfda bolaning his tuyg'ularini ongli shakllantirmog'i zarur.
- **Jismoniy tarbiya (Banning quvvati)**: Salomat va g'ayratli tanaga ega bo'lish;
- **Fikriy tarbiya (Zehnning quvvati)**: To'g'ri fikrlash, bahs va savol-javob unumdorligi;
- **Axloqiy tarbiya (Axloqning quvvati)**: Ijtimoiy jamiyatda milliy ruh va insoniy saxovatni amaliy namoyish etish.`;
      } else if (lower.includes("solishtirish") || lower.includes("taqqos") || lower.includes("metod")) {
        offlineText = `**Jadid ta'lim metodlarining zamonaviy metodlar bilan bog'lanishi:**\n
1. **Ongli o'qitish vs Kompetensiyaviy yondashuv**: Har ikkala metod o'quvchini quruq yodlashdan voz kechtirib, asar ma'nosini tushunish hamda matnni mulohaza qilish ko'nikmasini shakllantiradi.
2. **Hayot bilan bog'lash vs STEAM**: Jadidlarning arifmetika (hisob) masalalarida savdo, dehqonchilik munosabatlarini kiritishi hozirgi boshlang'ich STEAM fanlari amaliy mashg'ulotlariga to'la mos keladi.
3. **Tarbiyaviy dars vs Integrativ ta'lim**: Barcha mustaqil darslarga axloqiy hikoyalar singdirilib, fanlararo bog'lanish o'sha davridayoq yuqori darajada yo'lga qo'yilgan.`;
      } else if (lower.includes("hisob") || lower.includes("matematika")) {
        offlineText = `**Hisob darslarining pedagogik tasnifi:**\n
Munavvarqorining "Usuli hisob" kitobi (1911) usuli jadid maktablari uchun poydevor hisoblanadi. U:
- Kunlik hayotiy savdo-sotiq amallarini qamrab olgan;
- To'rtta asosiy amalni ko'rgazmalar yordamida o'rgatgan;
- O'lchov birliklari (pud, arshin va chaqirim) bo'yicha amaliy masalalar kiritib, bolani tadbirkorlik va hisob mantiqiga o'rgatgan.`;
      }

      setAiHistory((prev) => [...prev, {
        role: 'model',
        content: `${offlineText}\n\n*(Eslatma: Haqiqiy server-side AI tahlillari uchun Secrets qismida GEMINI_API_KEY sozlanganligiga ishonch hosil qiling.)*`
      }]);
    } finally {
      setAiLoading(false);
    }
  };

  const handlePlayAudio = (item: MultimediaItem) => {
    // Video lentalarni to'xtatish
    setActiveVideoUrl("");
    setActiveVideoTitle("");

    setCurrentAudioUrl(item.url);
    setCurrentAudioTitle(item.title);
    setIsPlayingAudio(true);
    setCurrentAudioProgress(12); // Initial start
  };

  const handlePlayVideo = (item: MultimediaItem) => {
    // Audio darsni to'xtatish
    setIsPlayingAudio(false);
    setCurrentAudioTitle("");
    setCurrentAudioUrl("");

    setActiveVideoUrl(item.url);
    setActiveVideoTitle(item.title);
  };

  // Quick pre-set AI prompts
  const quickAiPrompts = [
    { label: "Jadidlar 'Ongli o'qitish' uslubi", text: "Jadid pedagogical maktablaridagi 'Ongli o'qitish' uslubi va uning hozirgi 'Kompetensiyaviy yondashuv' bilan metodik bog'lanish tahlilini tushuntiring." },
    { label: "Avloniyning 'Turkiy Guliston' asari tahlili", text: "Abdulla Avloniyning 'Turkiy Guliston yoxud axloq' asaridagi axloq va tarbiya munosabatlarining hozirgi boshlang'ich sinf odob darslaridagi o'rni qanday?" },
    { label: "Munavvarqori va Tovush usuli", text: "Munavvarqorining boshlang'ich ta'limda qo'llagan tovush (usuli sutiya) islohoti mohiyati hamda an'anaviy yodaki darslardan afzalliklari." }
  ];

  const selectedBio: Biografiya = jadidBiographies.find(b => b.id === activeBioId) || jadidBiographies[0];
  const selectedDars: DarsTasnifi = darslarTasnifi.find(d => d.id === activeDarsId) || darslarTasnifi[0];

  return (
    <div className="min-h-screen bg-[#faf9f5] text-[#2c3e50] font-sans selection:bg-amber-100 selection:text-amber-900 transition-colors duration-300">
      
      {/* Platform Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-amber-900/10 px-4 py-3.5 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-amber-900 text-amber-50 rounded-xl shadow-md">
              <BookOpenCheck className="w-6 h-6 animate-pulse" id="header-logo" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold tracking-tight text-amber-950 font-serif leading-tight">
                  JadidEdu
                </h1>
                <span className="px-2 py-0.5 bg-amber-100/80 text-amber-900 text-[10px] font-semibold rounded-full border border-amber-900/10 font-mono">
                  elektron platformasi
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-serif">
                Jadid pedagogikasi va zamonaviy boshlang'ich ta'lim integratsiyasi • Muallif: Sariboyeva Aziza
              </p>
            </div>
          </div>

          {/* Quick Action Info Badges for Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-amber-500/15 px-3 py-1 rounded-full border border-amber-500/25 text-amber-900 text-xs font-semibold">
              <span className="w-1.5 h-1.5 bg-amber-700 rounded-full"></span>
              <span>4 ta buyuk adib</span>
            </div>
            <div className="flex items-center space-x-2 bg-emerald-500/15 px-3 py-1 rounded-full border border-emerald-500/25 text-emerald-950 text-xs font-semibold">
              <span className="w-1.5 h-1.5 bg-emerald-700 rounded-full animate-bounce"></span>
              <span>Amaliy metodik taqqoslash</span>
            </div>
          </div>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-700 transition"
            title="Katalog panelini yoqish/yopish"
            id="sidebar-toggle"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Target/Goal Announcement Jumbotron */}
      <div className="bg-gradient-to-b from-amber-50/50 via-[#fcfbf7] to-[#faf9f5] py-7 px-4 border-b border-amber-900/5">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="p-4 md:p-6 bg-amber-900/5 border border-amber-900/10 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1 max-w-4xl">
              <span className="text-[10px] font-mono tracking-widest text-amber-800 font-bold uppercase block">
                Platforma maqsadi
              </span>
              <p className="text-base md:text-lg font-serif italic text-amber-950 font-medium leading-relaxed">
                &ldquo;Jadid pedagogikasi marrasi, eski boshlang'ich ta'lim amaliyoti, jadid adiblari asarlari va ularning pedagogik o'g'itlarini zamonaviy o'qitish konsepsiyalari bilan bog'liq holda o'rganish.&rdquo;
              </p>
              <div className="pt-1.5 flex items-center space-x-2 text-xs text-slate-500">
                <span className="font-semibold text-slate-700">Platforma yaratuvchisi va maslahatchisi:</span>
                <span className="inline-block px-2 py-0.5 bg-amber-100 text-amber-900 rounded font-serif font-bold text-[11px]">
                  Sariboyeva Aziza
                </span>
              </div>
            </div>
            
            <div className="flex flex-row md:flex-col items-center gap-1.5 bg-white p-3 rounded-xl border border-amber-900/5 shadow-3xs shrink-0 self-start md:self-center">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Resurs Holati</span>
              <span className="text-xs font-serif font-bold text-emerald-800 flex items-center gap-1">
                <span className="w-2 h-2 bg-emerald-600 rounded-full"></span>
                Tizimli & Faol
              </span>
            </div>
          </div>

          {/* Interactive Rotator Quote Banner */}
          <div className="bg-amber-950 hover:bg-amber-900/95 duration-200 p-4 rounded-xl text-amber-50 relative overflow-hidden shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none transform translate-y-6">
              <Compass className="w-36 h-36 text-white" />
            </div>
            <div className="space-y-1 max-w-3xl z-10">
              <span className="text-[9px] uppercase font-mono tracking-widest text-amber-300 flex items-center gap-1">
                <Sparkles className="w-3 text-amber-400" /> Jadid Ma'rifati va Hikmatlari
              </span>
              <p className="text-sm md:text-base font-serif italic leading-relaxed text-amber-100">
                &ldquo;{allQuotes[quoteIdx].quote}&rdquo;
              </p>
              <p className="text-[11px] font-mono text-amber-400 font-bold uppercase tracking-wider">
                — {allQuotes[quoteIdx].author}
              </p>
            </div>
            <div className="flex items-center space-x-1.5 self-end sm:self-center z-10">
              <button 
                onClick={() => setQuoteIdx((prev) => (prev - 1 + allQuotes.length) % allQuotes.length)}
                className="hover:bg-white/20 hover:scale-105 active:scale-95 duration-100 p-1 px-2 bg-white/10 rounded font-mono text-xs text-white"
                title="Orqaga"
              >
                ←
              </button>
              <button 
                onClick={() => setQuoteIdx((prev) => (prev + 1) % allQuotes.length)}
                className="hover:bg-white/20 hover:scale-105 active:scale-95 duration-100 p-1 px-2 bg-white/10 rounded font-mono text-xs text-white"
                title="Oldinga"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Workspace */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          
          {/* Active Navigation Sidebar Drawer */}
          {sidebarOpen && (
            <aside className="w-full lg:w-72 bg-white rounded-xl border border-amber-900/5 p-4 shrink-0 shadow-sm space-y-4">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-amber-900/60 font-extrabold block mb-2 px-1">
                  Platforma Bo'limlari
                </span>
                <nav className="space-y-1">
                  
                  {/* Tab 1 */}
                  <button
                    onClick={() => setActiveTab("kutubxona")}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm text-left font-serif transition-all duration-200 ${
                      activeTab === "kutubxona"
                        ? "bg-amber-900 text-white font-bold shadow-md shadow-amber-900/10 translate-x-1"
                        : "text-slate-700 hover:bg-amber-50/50 hover:text-amber-950"
                    }`}
                    id="nav-kutubxona"
                  >
                    <span className="flex items-center space-x-3">
                      <BookOpen className="w-4.5 h-4.5 shrink-0" />
                      <span>1. Jadid kutubxonasi</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>

                  {/* Tab 2 */}
                  <button
                    onClick={() => setActiveTab("katalog")}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm text-left font-serif transition-all duration-200 ${
                      activeTab === "katalog"
                        ? "bg-amber-900 text-white font-bold shadow-md shadow-amber-900/10 translate-x-1"
                        : "text-slate-700 hover:bg-amber-50/50 hover:text-amber-950"
                    }`}
                    id="nav-katalog"
                  >
                    <span className="flex items-center space-x-3">
                      <FileText className="w-4.5 h-4.5 shrink-0" />
                      <span>2. Jadid darslari katalogi</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>

                  {/* Tab 3 */}
                  <button
                    onClick={() => setActiveTab("taqqoslash")}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm text-left font-serif transition-all duration-200 ${
                      activeTab === "taqqoslash"
                        ? "bg-amber-900 text-white font-bold shadow-md shadow-amber-900/10 translate-x-1"
                        : "text-slate-700 hover:bg-amber-50/50 hover:text-amber-950"
                    }`}
                    id="nav-taqqoslash"
                  >
                    <span className="flex items-center space-x-3">
                      <ArrowRightLeft className="w-4.5 h-4.5 shrink-0" />
                      <span>3. Zamonaviy taqqoslash</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>

                  {/* Tab 4 */}
                  <button
                    onClick={() => setActiveTab("testlar")}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm text-left font-serif transition-all duration-200 ${
                      activeTab === "testlar"
                        ? "bg-amber-900 text-white font-bold shadow-md shadow-amber-900/10 translate-x-1"
                        : "text-slate-700 hover:bg-amber-50/50 hover:text-amber-950"
                    }`}
                    id="nav-testlar"
                  >
                    <span className="flex items-center space-x-3">
                      <HelpCircle className="w-4.5 h-4.5 shrink-0" />
                      <span>4. Interaktiv testlar</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>

                  {/* Tab 5 */}
                  <button
                    onClick={() => setActiveTab("multimedia")}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm text-left font-serif transition-all duration-200 ${
                      activeTab === "multimedia"
                        ? "bg-amber-900 text-white font-bold shadow-md shadow-amber-900/10 translate-x-1"
                        : "text-slate-700 hover:bg-amber-50/50 hover:text-amber-950"
                    }`}
                    id="nav-multimedia"
                  >
                    <span className="flex items-center space-x-3">
                      <ImageIcon className="w-4.5 h-4.5 shrink-0" />
                      <span>5. Multimedia bo'limi</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </button>

                </nav>
              </div>

              {/* Auxiliary AI Assistant Panel Shortcut */}
              <div className="pt-3 border-t border-slate-100">
                <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-900/60 font-extrabold block mb-2 px-1">
                  Sun'iy Intellekt Ko'magi
                </span>
                <button
                  onClick={() => setActiveTab("ai-maslahatchi")}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm text-left font-serif transition-all duration-200 ${
                    activeTab === "ai-maslahatchi"
                      ? "bg-emerald-950 text-emerald-50 font-bold shadow-md shadow-emerald-900/10 translate-x-1"
                      : "text-slate-700 hover:bg-emerald-50/40 hover:text-emerald-950"
                  }`}
                  id="nav-ai-maslahatchi"
                >
                  <span className="flex items-center space-x-3">
                    <Sparkles className="w-4.5 h-4.5 text-emerald-600 shrink-0 animate-bounce" />
                    <span>Metodik AI Maslahatchi</span>
                  </span>
                  <span className="px-1.5 py-0.5 text-[8px] bg-emerald-700 text-white rounded font-mono uppercase font-bold">AI</span>
                </button>
              </div>

              {/* Scholar Biography Widget */}
              <div className="p-3 bg-amber-500/10 border border-amber-900/5 rounded-xl text-xs space-y-2 mt-4">
                <div className="font-serif font-bold text-amber-950 flex items-center gap-1.5">
                  <DiplomaIcon className="w-4 h-4 text-amber-850" /> Portal Ma'lumoti
                </div>
                <div className="text-slate-600 italic font-serif leading-relaxed">
                  "JadidEdu" tizimida jadidchilik darslarining darslik va metodologik manbalari to'liq raqamlashtirilgan.
                </div>
                <p className="text-[10px] font-mono text-slate-400 text-center border-t border-slate-200/50 pt-2">
                  Tuzuvchi-Muallif: Sariboyeva Aziza
                </p>
              </div>
            </aside>
          )}

          {/* Main Content Workspace Pane */}
          <main className="flex-1 w-full bg-white rounded-2xl border border-amber-900/5 p-5 md:p-8 shadow-sm">
            
            {/* SECTION 1: JADIDLAR KUTUBXONASI */}
            {activeTab === "kutubxona" && (
              <div className="space-y-6" id="view-kutubxona">
                <div className="border-b border-slate-100 pb-3">
                  <span className="text-xs font-mono uppercase text-amber-800 font-bold tracking-widest">BO'LIM 1</span>
                  <h3 className="text-2xl font-serif font-bold text-slate-900 mt-1">
                    Jadidlar kutubxonasi va darsliklar namunalari
                  </h3>
                  <p className="text-slate-500 font-serif text-sm mt-1">
                    Bu yerda jadid adiblari – Abdulla Avloniy, Mahmudxo'ja Behbudiy, Munavvarqori Abdurashidxonov, Abdurauf Fitrat asarlarining batafsil tahlili, asosi hamda ulardan olingan original parchalar bilan tanishishingiz mumkin.
                  </p>
                </div>

                {/* Sub selection bar of Thinkers */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {jadidBiographies.map((bio) => (
                    <button
                      key={bio.id}
                      onClick={() => {
                        setActiveBioId(bio.id);
                        setSelectedAsarIndex(0); // Reset book selection
                      }}
                      className={`px-3 py-3 text-xs md:text-sm font-serif rounded-xl text-center border transition-all ${
                        activeBioId === bio.id
                          ? "bg-amber-900 border-amber-900 text-white font-bold shadow-md shadow-amber-900/10"
                          : "bg-white text-slate-700 hover:bg-amber-50/30 border-slate-200"
                      }`}
                      id={`bio-tab-${bio.id}`}
                    >
                      {bio.name}
                    </button>
                  ))}
                </div>

                {/* Author detailed profile card */}
                <div className="bg-slate-50/50 border border-slate-200/40 rounded-2xl p-5 md:p-6 space-y-6">
                  
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
                    <div className="flex items-center space-x-3">
                      <div className="w-14 h-14 rounded-full overflow-hidden border border-amber-900/10 shadow-3xs">
                        <img 
                          src={selectedBio.image} 
                          alt={selectedBio.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="text-lg md:text-xl font-serif font-bold text-slate-900">
                            {selectedBio.name}
                          </h4>
                          <span className="bg-amber-100 text-amber-900 text-[10px] font-mono px-2 py-0.5 rounded-full font-bold">
                            {selectedBio.years}
                          </span>
                        </div>
                        <p className="text-xs md:text-sm font-serif font-medium text-amber-900">
                          {selectedBio.role}
                        </p>
                      </div>
                    </div>

                    <div className="text-left md:text-right font-mono text-xs">
                      <span className="text-[9px] text-slate-400 uppercase block">Katalog kodi</span>
                      <span className="font-semibold text-slate-700 uppercase">Ref: #{selectedBio.id}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                    
                    {/* Key biography & principles */}
                    <div className="lg:col-span-2 space-y-4">
                      <div className="space-y-1 bg-white p-4 rounded-xl border border-slate-250/30">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold block">Adib haqida</span>
                        <p className="text-xs md:text-sm font-serif text-slate-700 leading-relaxed text-justify whitespace-pre-line">
                          {selectedBio.bio}
                        </p>
                      </div>

                      {/* Principles of pedagogy */}
                      <div className="space-y-2 pt-1 bg-amber-500/5 p-4 rounded-xl border border-amber-900/5">
                        <span className="text-xs uppercase font-mono tracking-wider text-amber-950 font-bold block">Asosiy pedagogik qarashlari va tamoyillari</span>
                        <ul className="space-y-2">
                          {selectedBio.keyPrinciples.map((principle, idx) => (
                            <li key={idx} className="text-xs md:text-sm font-serif text-slate-700 flex items-start gap-2.5">
                              <span className="inline-flex w-5 h-5 bg-amber-900 text-amber-50 rounded-full text-[10px] items-center justify-center font-mono shrink-0 mt-0.5 font-bold">
                                {idx + 1}
                              </span>
                              <span className="leading-relaxed">{principle}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Works and books sample display column */}
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs space-y-4">
                      <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold block border-b border-slate-100 pb-2">
                          Asarlar ro'yxati ({selectedBio.famousWorks.length} ta)
                        </span>
                        
                        <div className="space-y-2 mt-3">
                          {selectedBio.famousWorks.map((work, idx) => (
                            <button
                              key={idx}
                              onClick={() => setSelectedAsarIndex(idx)}
                              className={`w-full text-left p-2 rounded-lg border text-xs transition-all flex items-center justify-between ${
                                selectedAsarIndex === idx
                                  ? "bg-amber-50 border-amber-900 text-amber-950 font-bold"
                                  : "bg-white border-slate-100 text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              <span className="font-serif truncate pr-1">&laquo;{work.title}&raquo;</span>
                              <span className="bg-amber-900/10 text-amber-900 px-1.5 rounded font-mono text-[9px] font-bold shrink-0">
                                {work.year}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Selected Asar Details to view Samples */}
                      {selectedBio.famousWorks[selectedAsarIndex] && (
                        <div className="pt-3 border-t border-slate-150 space-y-2 bg-[#fcfcfb] p-3 rounded-lg border border-slate-100">
                          <div className="space-y-1">
                            <span className="text-[9px] uppercase font-mono tracking-wider text-amber-900 font-bold block">Tanlangan asar ta'rifi</span>
                            <h5 className="font-serif font-bold text-slate-800 text-xs">
                              &laquo;{selectedBio.famousWorks[selectedAsarIndex].title}&raquo; ({selectedBio.famousWorks[selectedAsarIndex].year})
                            </h5>
                            <p className="text-[11px] font-mono text-slate-400">
                              Janr: {selectedBio.famousWorks[selectedAsarIndex].genre}
                            </p>
                            <p className="text-[11px] font-serif text-slate-600 leading-normal text-justify">
                              {selectedBio.famousWorks[selectedAsarIndex].description}
                            </p>
                          </div>

                          {/* Original Excerpt Scrolled Parchment Scroll box */}
                          <div className="mt-2 text-xs">
                            <span className="text-[9px] uppercase font-mono tracking-wider text-amber-900 font-bold block mb-1">📖 Asardan namuna parcha:</span>
                            <div className="p-3 bg-amber-50/70 border border-amber-900/15 rounded-lg text-amber-950 font-serif italic leading-relaxed text-justify select-all whitespace-pre-line max-h-44 overflow-y-auto shadow-3xs">
                              &ldquo;{selectedBio.famousWorks[selectedAsarIndex].sampleText}&rdquo;
                            </div>
                            <div className="mt-1.5 flex justify-between items-center text-[10px] text-slate-400">
                              <span>Mavzular: {selectedBio.famousWorks[selectedAsarIndex].themes.join(", ")}</span>
                              <button
                                onClick={() => handleCopyText(selectedBio.famousWorks[selectedAsarIndex].sampleText, `sample-${selectedBio.id}-${selectedAsarIndex}`)}
                                className="text-amber-900 hover:underline flex items-center space-x-1"
                                title="Parchadan iqtibos olish"
                              >
                                {copyFeedback === `sample-${selectedBio.id}-${selectedAsarIndex}` ? (
                                  <span className="text-emerald-700 font-bold">Nusxalandi!</span>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Nusxalash</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Representative Quotes list */}
                  <div className="bg-amber-900/5 p-4 rounded-xl border border-amber-900/10 space-y-2">
                    <span className="text-xs uppercase font-mono tracking-wider text-amber-900 font-bold block">Adibning boshlang'ich ta'limga oid pedagogik darslari va hikmatli o'g'itlari:</span>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      {selectedBio.quotes.map((quote, qId) => (
                        <div key={qId} className="bg-white p-3 rounded-xl border border-amber-900/5 shadow-3xs italic font-serif text-slate-700 leading-normal border-l-4 border-l-amber-800 text-justify">
                          &ldquo;{quote}&rdquo;
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AI context integration query button */}
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => {
                        setSelectedContext(`${selectedBio.name}ning darslik asarlari, asarlarining xususiyatlari`);
                        setActiveTab("ai-maslahatchi");
                        handleSendAiMessage(`${selectedBio.name}ning boshlang'ich darslar rivoji va ta'lim tizimidagi yangiliklarini to'liq tahlil qiling.`);
                      }}
                      className="inline-flex items-center space-x-1.5 bg-amber-950 text-white hover:bg-amber-900 text-xs font-serif px-4 py-2.5 rounded-lg transition-colors font-bold shadow-xs hover:scale-103 duration-150"
                    >
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>{selectedBio.name}ning qarashlarini AI bilan tahlil etish</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 2: JADID DARSLARI KATALOGI */}
            {activeTab === "katalog" && (
              <div className="space-y-6" id="view-katalog">
                <div className="border-b border-slate-100 pb-3">
                  <span className="text-xs font-mono uppercase text-amber-800 font-bold tracking-widest">BO'LIM 2</span>
                  <h3 className="text-2xl font-serif font-bold text-slate-900 mt-1">
                    Jadid darslari va o'quv fanlari katalogi (XX asr boshi)
                  </h3>
                  <p className="text-slate-500 font-serif text-sm mt-1">
                    XX asr boshlaridagi "Usuli jadid" maktablarida o'qitilgan ona tili, hisob, geografiya, axloq va tabiatshunoslik darslarining haftalik soat yuklamalari, original metodik darsliklari va uslublari tasnifi.
                  </p>
                </div>

                {/* Grid Comparison Highlights: Traditional vs Jadid school */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-red-500/5 p-4 rounded-xl border border-red-900/10 space-y-2">
                    <div className="flex items-center space-x-2 text-rose-950">
                      <span className="inline-block p-1 bg-rose-100 rounded text-rose-800 text-xs font-bold font-mono">✕</span>
                      <h4 className="font-serif font-bold text-sm md:text-base">An'anaviy maktab (Usuli qadim)</h4>
                    </div>
                    <ul className="space-y-1.5 text-xs font-serif text-slate-700 text-justify">
                      <li>• <strong>Yodaki (Hijoiya) usul</strong>: Harflarning nomini sababsiz yodlatish, tushunmasdan o'qish. Savod chiqarish 2-3 yil vaqt olgan.</li>
                      <li>• <strong>Dunyoviy fanlarsiz darsliklar</strong>: Matematika, fizika, geografiya va amaliy odob darslarining butunlay yo'qligi.</li>
                      <li>• <strong>Metodsiz ta'lim</strong>: Jismoniy jazolar, zax va yorug'lik tushmaydigan, gigiyenadan yiroq maktabxonalar.</li>
                    </ul>
                  </div>

                  <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-900/10 space-y-2">
                    <div className="flex items-center space-x-2 text-emerald-950">
                      <span className="inline-block p-1 bg-emerald-100 rounded text-emerald-800 text-xs font-bold font-mono">✓</span>
                      <h4 className="font-serif font-bold text-sm md:text-base">Jadid maktabi (Usuli jadid)</h4>
                    </div>
                    <ul className="space-y-1.5 text-xs font-serif text-slate-700 text-justify">
                      <li>• <strong>Tovush (Sutiya) usuli</strong>: Harf tovushini (b, a, t) to'g'ri bog'lash orqali bor-yo'g'i 50 kunda mutlaq savodxonlikka erishish.</li>
                      <li>• <strong>Dunyoviy asarlar integratsiyasi</strong>: Geografiya, arifmetika (hisob), amaliy gigiyena, tabiat va koinotni bilish darslari.</li>
                      <li>• <strong>Pedagogik qulaylik</strong>: Parta va qora taxta, ko'rgazmalar, o'quv rejalari va jismoniy jazolarsiz tushuntirish falsafasi.</li>
                    </ul>
                  </div>
                </div>

                {/* Lessons tabs list */}
                <div className="space-y-3">
                  <span className="text-xs uppercase font-mono tracking-wider text-slate-400 font-bold block">
                    Boshlang'ich maktab fanlari katalogini tanlang:
                  </span>
                  
                  <div className="flex flex-wrap gap-2">
                    {darslarTasnifi.map((dars) => (
                      <button
                        key={dars.id}
                        onClick={() => setActiveDarsId(dars.id)}
                        className={`px-3 py-2.5 text-xs rounded-xl font-serif border transition-all ${
                          activeDarsId === dars.id
                            ? "bg-amber-900 border-amber-900 text-white font-bold shadow-xs"
                            : "bg-white text-slate-700 hover:bg-slate-50 border-slate-200"
                        }`}
                        id={`dars-tab-${dars.id}`}
                      >
                        {dars.subject}
                      </button>
                    ))}
                  </div>

                  {/* Individual Dars details presentation card */}
                  <div className="bg-slate-50/80 border border-slate-200 rounded-2xl p-5 md:p-6 space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-200/60 pb-3">
                      <div>
                        <h4 className="text-lg font-serif font-bold text-slate-900 flex items-center gap-2">
                          <BookOpen className="w-5 h-5 text-amber-900" />
                          {selectedDars.subject} dars tizimi
                        </h4>
                        <p className="text-xs text-slate-500 font-serif mt-0.5">
                          Tuzuvchi va darslik mualliflari: {selectedDars.authors.join(", ")}
                        </p>
                      </div>

                      <div className="flex items-center space-x-2 bg-amber-100 text-amber-950 text-xs px-3 py-1 rounded-lg font-mono font-bold border border-amber-900/10">
                        <Clock className="w-4 h-4 text-amber-800" />
                        <span>Haftalik yuklama: {selectedDars.durationWeek}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      <div className="space-y-3">
                        <div>
                          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold block">Mualliflik Darsligi va Manbalar</span>
                          <span className="text-sm font-serif font-bold italic text-slate-800 block mt-0.5">
                            &laquo;{selectedDars.jadidTextbook}&raquo;
                          </span>
                        </div>

                        <div>
                          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold block">O'qitish metodikasi & falsafasi</span>
                          <p className="text-xs md:text-sm font-serif text-slate-600 leading-relaxed mt-1 text-justify">
                            {selectedDars.methodology}
                          </p>
                        </div>

                        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-3xs">
                          <span className="text-[9px] uppercase font-mono tracking-wider text-amber-900 font-bold block">Ushbu darsning o'quvchi ma'naviyatidagi o'rni</span>
                          <p className="text-xs text-slate-600 font-serif leading-relaxed mt-1 text-justify">
                            {selectedDars.description}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="bg-amber-500/5 p-4 border border-amber-900/5 rounded-xl space-y-2">
                          <span className="text-xs uppercase font-mono tracking-wider text-amber-900 font-bold block">Boshlang'ich darslik mavzulari tarkibi:</span>
                          <ul className="space-y-1.5 font-serif text-slate-800 text-xs md:text-sm">
                            {selectedDars.topics.map((topic, i) => (
                              <li key={i} className="flex items-center space-x-2">
                                <span className="w-1.5 h-1.5 bg-amber-800 rounded-full shrink-0"></span>
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-3.5 bg-rose-50 border border-rose-950/5 rounded-xl">
                          <span className="text-xs uppercase font-mono tracking-wider text-rose-950 font-bold block">Eski maorif "usuli qadim" tizimidan tub uzilish:</span>
                          <p className="text-xs font-serif text-slate-700 leading-relaxed mt-1 text-justify italic">
                            {selectedDars.differenceFromOld}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end pt-2 border-t border-slate-200/60 mt-3">
                      <button
                        onClick={() => {
                          setSelectedContext(`${selectedDars.subject} darsining boshlang'ich ta'lim metodik tahlili`);
                          setActiveTab("ai-maslahatchi");
                          handleSendAiMessage(`Men uchun ${selectedDars.subject} darsining jadid metodikasi, buyuk adiblarning ushbu dars bo'yicha islohoti va hozirgi boshlang'ich sinf dasturlari bilan bog'liq tahliliy tezislarini shakllantirib bering.`);
                        }}
                        className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-serif px-4 py-2.5 rounded-lg transition-colors font-bold border border-emerald-200"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Mavzuni to'liq tahrirlab kengaytirish (AI)</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 3: ZAMONAVIY TAQQOSLASH BO'LIMI */}
            {activeTab === "taqqoslash" && (
              <div className="space-y-6" id="view-taqqoslash">
                <div className="border-b border-slate-100 pb-3">
                  <span className="text-xs font-mono uppercase text-amber-800 font-bold tracking-widest">BO'LIM 3</span>
                  <h3 className="text-2xl font-serif font-bold text-slate-900 mt-1">
                    Zamonaviy taqqoslash va metodik integratsiya
                  </h3>
                  <p className="text-slate-500 font-serif text-sm mt-1">
                    Ushbu bo'limda XX asr boshidagi jadid maktabi o'qitish uslublari va bugungi kunda boshlang'ich ta'limda amal qilayotgan modern o'qitish metodlari hamda xalqaro ta'lim modellarining metodik bog'lanishi taqqoslanadi.
                  </p>
                </div>

                {/* Comparison Main Loop Grid */}
                <div className="space-y-6">
                  {metodikTaqqoslashlar.map((solishtirish) => (
                    <div 
                      key={solishtirish.id} 
                      className="bg-slate-50/40 rounded-2xl p-5 md:p-6 border border-slate-200/80 hover:border-amber-900/10 transition-all shadow-3xs space-y-4"
                    >
                      <div className="border-b border-slate-200/60 pb-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-amber-900 font-bold">Kross-Metodik Solishtirish</span>
                        <h4 className="text-base md:text-lg font-serif font-bold text-slate-950 mt-0.5">
                          Metod xarakteri: {solishtirish.aspect}
                        </h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        {/* Jadid element */}
                        <div className="bg-amber-50/40 p-4 rounded-xl border border-amber-900/10 space-y-2 relative">
                          <span className="absolute top-2 right-3 text-[9px] font-mono text-amber-900 font-extrabold uppercase bg-amber-100 px-1.5 py-0.5 rounded">Jadid Usuli</span>
                          <h5 className="font-serif font-bold text-amber-950 text-xs md:text-sm">
                            {solishtirish.jadidUsuliName}
                          </h5>
                          <p className="text-xs md:text-sm font-serif text-slate-700 leading-relaxed text-justify mt-1">
                            {solishtirish.jadidConcept}
                          </p>
                        </div>

                        {/* Modern element */}
                        <div className="bg-emerald-50/40 p-4 rounded-xl border border-emerald-900/10 space-y-2 relative">
                          <span className="absolute top-2 right-3 text-[9px] font-mono text-emerald-900 font-extrabold uppercase bg-emerald-100 px-1.5 py-0.5 rounded">Hozirgi Metod</span>
                          <h5 className="font-serif font-bold text-emerald-950 text-xs md:text-sm">
                            {solishtirish.hozirgiMetodName}
                          </h5>
                          <p className="text-xs md:text-sm font-serif text-slate-700 leading-relaxed text-justify mt-1">
                            {solishtirish.hozirgiConcept}
                          </p>
                        </div>
                      </div>

                      {/* Integrative deep tahlil */}
                      <div className="bg-white p-4 rounded-xl border border-slate-150/80 shadow-3xs">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold block mb-1">🔍 Metodik Qiyos tahlili (Sariboyeva Aziza tadqiqoti bo'yicha):</span>
                        <p className="text-xs md:text-sm font-serif text-slate-600 leading-relaxed text-justify">
                          {solishtirish.taqqosTahlil}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Analytical quote box */}
                <div className="bg-amber-900/5 p-4 rounded-xl border border-amber-900/10 text-xs space-y-2">
                  <h4 className="font-serif font-bold text-amber-950">Metodologik Bog'liqlik xulosasi:</h4>
                  <p className="font-serif text-slate-700 leading-relaxed text-justify italic">
                    "Jadidlarimiz kiritgan tovush, ongli anglash va hisob sirlarini amaliyot bilan bog'lash falsafasi bugungi kundagi STEAM, Integrativ ta'lim hamda kompetensiyaviy baholash tizimining go'yoki ssenariylashtirilgan dastlabki variantidir. Bu merosni asrab, yangilash barchamizning metodik maqsadimizdir."
                  </p>
                </div>
              </div>
            )}

            {/* SECTION 4: INTERAKTIV TESTLAR */}
            {activeTab === "testlar" && (
              <div className="space-y-6" id="view-testlar">
                <div className="border-b border-slate-100 pb-3">
                  <span className="text-xs font-mono uppercase text-amber-800 font-bold tracking-widest">BO'LIM 4</span>
                  <h3 className="text-2xl font-serif font-bold text-slate-900 mt-1">
                    Interaktiv dars va viktorina testlari
                  </h3>
                  <p className="text-slate-500 font-serif text-sm mt-1">
                    Bu bo'limda o'quvchilar va qiziquvchilar uchun jadid adiblari qarashlari, asarlari hamda dars metodologiyalari yuzasidan tuzilgan interaktiv viktorinalarni yechish orqali o'z bilimlaringizni sinab, mustahkamlashingiz kutiladi.
                  </p>
                </div>

                {!quizFinish ? (
                  <div className="bg-slate-50/70 p-5 md:p-6 rounded-2xl border border-slate-200 space-y-4 shadow-3xs">
                    
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-xs font-mono uppercase text-slate-400">
                        Savollar: {quizIndex + 1} / {academicQuizzes.length}
                      </span>
                      <span className="text-xs font-serif text-amber-900 font-bold uppercase tracking-wider">
                        Jadidshunoslik viktorinasi
                      </span>
                    </div>

                    <h4 className="text-base md:text-lg font-serif text-slate-900 font-bold leading-normal text-justify">
                      {academicQuizzes[quizIndex].question}
                    </h4>

                    {/* Options list buttons */}
                    <div className="grid grid-cols-1 gap-2.5 pt-2">
                      {academicQuizzes[quizIndex].options.map((option, idx) => {
                        const isSelected = selectedAnswer === option;
                        const isCorrect = option === academicQuizzes[quizIndex].answer;
                        const showsFeedback = selectedAnswer !== null;
                        
                        let optionClass = "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-amber-900/30";
                        if (showsFeedback) {
                          if (isCorrect) {
                            optionClass = "bg-emerald-100/90 border-emerald-500 text-emerald-950 font-bold shadow-3xs";
                          } else if (isSelected) {
                            optionClass = "bg-rose-100/90 border-rose-500 text-rose-950 shadow-3xs";
                          } else {
                            optionClass = "bg-white border-slate-100 text-slate-400 cursor-not-allowed opacity-60";
                          }
                        }

                        return (
                          <button
                            key={idx}
                            onClick={() => handleSelectAnswer(option)}
                            disabled={showsFeedback}
                            className={`p-3.5 text-left text-xs md:text-sm font-serif rounded-xl border transition-all duration-150 flex items-center justify-between ${optionClass}`}
                          >
                            <span>{option}</span>
                            {showsFeedback && isCorrect && <span className="text-emerald-700 font-bold text-xs">Tug'ri javob</span>}
                            {showsFeedback && isSelected && !isCorrect && <span className="text-rose-750 text-xs">Sizning tanlovingiz</span>}
                          </button>
                        );
                      })}
                    </div>

                    {/* Rich Explanation Box with academic details */}
                    {showExplanation && (
                      <div className="bg-amber-50 rounded-xl p-4 border border-amber-900/10 space-y-1.5 animate-fadeIn">
                        <h5 className="text-[10px] font-mono font-bold text-amber-950 uppercase flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5" /> Metodik & Tarixiy Isbot:
                        </h5>
                        <p className="text-xs md:text-sm font-serif text-amber-900 leading-normal text-justify">
                          {academicQuizzes[quizIndex].explanation}
                        </p>
                      </div>
                    )}

                    {/* Next navigation button */}
                    <div className="flex justify-end pt-2">
                      {selectedAnswer !== null && (
                        <button
                          onClick={handleNextQuestion}
                          className="px-5 py-2.5 bg-amber-950 text-white hover:bg-amber-900 rounded-xl text-xs md:text-sm font-serif transition-all font-semibold shadow-md shadow-amber-950/10 hover:scale-103"
                        >
                          {quizIndex + 1 < academicQuizzes.length ? "Keyingi Savol" : "Natijalarni Baholash"}
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="bg-emerald-50/40 p-6 md:p-8 rounded-2xl border border-emerald-200 text-center space-y-5 shadow-3xs">
                    <Award className="w-14 h-14 text-emerald-800 mx-auto animate-bounce" />
                    <div className="space-y-1.5">
                      <h4 className="text-lg md:text-2xl font-serif font-bold text-emerald-950 animate-pulse">
                        Tabriklaymiz! Savol-javob sinovi muvaffaqiyatli yakunlandi.
                      </h4>
                      <p className="text-xs md:text-sm font-serif text-emerald-800">
                        Siz jadid darslar katalogi, adiblar kutubxonasi va ularning darsliklari bo'yicha to'liq bilimlarni muvaffaqiyatli o'zlashtirdingiz!
                      </p>
                    </div>

                    <div className="bg-white inline-block px-8 py-4 rounded-2xl border border-emerald-900/10 shadow-sm">
                      <span className="text-slate-400 font-mono text-[10px] uppercase block">To'g'ri javoblar ko'rsatkichi</span>
                      <span className="font-serif font-extrabold text-[32px] text-slate-800">
                        {quizScore} / {academicQuizzes.length}
                      </span>
                      <p className="text-xs text-slate-500 font-serif italic mt-0.5">
                        Xatoliksiz yechish o'rtachasi: {Math.round((quizScore / academicQuizzes.length) * 100)}%
                      </p>
                    </div>

                    <div>
                      <button
                        onClick={handleResetQuiz}
                        className="px-6 py-3 bg-emerald-950 hover:bg-emerald-900 text-white rounded-xl font-serif transition-colors text-xs font-semibold shadow-md shadow-emerald-950/10"
                      >
                        Viktorinani qayta boshlash
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* SECTION 5: MULTIMEDIA BO'LIMI */}
            {activeTab === "multimedia" && (
              <div className="space-y-6" id="view-multimedia">
                <div className="border-b border-slate-100 pb-3">
                  <span className="text-xs font-mono uppercase text-amber-800 font-bold tracking-widest">BO'LIM 5</span>
                  <h3 className="text-2xl font-serif font-bold text-slate-900 mt-1">
                    Multimedia va video-audio darslar bo'limi
                  </h3>
                  <p className="text-slate-500 font-serif text-sm mt-1">
                    Mazkur bo'limda usuli jadid tizimi bo'yicha video darslar, jadid asarlarining audiokitoblari hamda tarixiy yangi usul maktablari va jadidlarning original rasmlarini tinglash, tomosha qilish imkoniyati yaratilgan.
                  </p>
                </div>

                {/* Sub sections grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Left Column: List of all multimedia entries */}
                  <div className="lg:col-span-1 space-y-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold block">
                      Multimedia kutubxonasi ({multimediaResurslari.length} ta resurs)
                    </span>

                    <div className="space-y-2">
                      {multimediaResurslari.map((item) => (
                        <div 
                          key={item.id}
                          className="bg-white p-3 rounded-xl border border-slate-200 hover:border-amber-905/30 transition-all shadow-3xs flex flex-col justify-between gap-2"
                        >
                          <div className="flex items-start space-x-2.5">
                            <span className="p-1 px-2 rounded-lg bg-slate-100 text-slate-700 text-xs font-mono font-bold shrink-0">
                              {item.type === 'video' ? 'VIDEO' : item.type === 'audio' ? 'AUDIO' : 'SURAT'}
                            </span>
                            <div>
                              <h5 className="font-serif font-bold text-slate-900 text-xs md:text-sm">
                                {item.title}
                              </h5>
                              <p className="text-[11px] text-slate-500 leading-normal font-serif mt-0.5 line-clamp-2">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[10px]">
                            {item.duration ? (
                              <span className="text-slate-400 font-mono">Vaqti: {item.duration}</span>
                            ) : (
                              <span className="text-slate-400 font-mono">Tarixiy surat</span>
                            )}

                            {/* Trigger actions based on media type */}
                            {item.type === 'video' && (
                              <button 
                                onClick={() => handlePlayVideo(item)}
                                className="text-amber-900 font-bold hover:underline flex items-center space-x-0.5"
                              >
                                <Play className="w-3" />
                                <span>Pleerda ochish</span>
                              </button>
                            )}

                            {item.type === 'audio' && (
                              <button 
                                onClick={() => handlePlayAudio(item)}
                                className="text-amber-900 font-bold hover:underline flex items-center space-x-0.5"
                              >
                                <Play className="w-3" />
                                <span>Pleerda ochish</span>
                              </button>
                            )}

                            {(item.type === 'photo' || item.type === 'school-photo') && (
                              <button 
                                onClick={() => setLightboxImage({ url: item.url, title: item.title, desc: item.description })}
                                className="text-amber-900 font-bold hover:underline flex items-center space-x-0.5"
                              >
                                <ImageIcon className="w-3" />
                                <span>Kengaytirish</span>
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Operable interactive players dashboard */}
                  <div className="lg:col-span-2 space-y-4 bg-[#fbfbf9] p-5 rounded-2xl border border-slate-200">
                    
                    {/* Simulated Player state notification */}
                    <div className="border-b pb-2 mb-3 flex items-center justify-between">
                      <span className="text-xs font-mono uppercase text-slate-400 font-bold">Interaktiv multimedia pleer</span>
                      <span className="text-xs text-amber-920 font-serif italic">Sariboyeva Aziza metodik dars audiomarkazi</span>
                    </div>

                    {/* Video Player Display */}
                    {activeVideoUrl && (
                      <div className="bg-white p-5 rounded-2xl border border-rose-900/10 shadow-3xs space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="p-2.5 bg-red-100 text-red-850 rounded-full animate-pulse">
                              <Video className="w-5 h-5" />
                            </div>
                            <div>
                              <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400 block">Hozir ko'rilmoqda (Video-Dars)</span>
                              <h5 className="font-serif font-bold text-slate-900 text-xs md:text-sm">
                                {activeVideoTitle}
                              </h5>
                            </div>
                          </div>
                          
                          <button
                            onClick={() => {
                              setActiveVideoUrl("");
                              setActiveVideoTitle("");
                            }}
                            className="p-1 px-2 border border-slate-200 text-slate-500 rounded-lg hover:bg-slate-50 text-xs font-mono transition-colors"
                          >
                            X yopish
                          </button>
                        </div>

                        {/* Responsive iframe to load Google Drive video */}
                        <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200 shadow-inner bg-black">
                          <iframe
                            src={activeVideoUrl}
                            className="absolute top-0 left-0 w-full h-full"
                            allow="autoplay; encrypted-media; picture-in-picture"
                            allowFullScreen
                            title={activeVideoTitle}
                          ></iframe>
                        </div>

                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                          <p className="font-serif">Video to'g'ridan-to'g'ri bulutdan yuklanmoqda.</p>
                          <a
                            href={activeVideoUrl.replace("/preview", "/view?usp=sharing")}
                            target="_blank"
                            rel="noreferrer"
                            className="text-amber-900 font-bold hover:underline flex items-center space-x-1"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                            <span>Drayvda ochish</span>
                          </a>
                        </div>
                      </div>
                    )}

                    {/* Audio Player visualizer */}
                    {currentAudioTitle ? (
                      <div className="bg-white p-5 rounded-2xl border border-amber-900/10 shadow-3xs space-y-4">
                        <div className="flex items-center space-x-3">
                          <div className={`p-3 bg-amber-900 text-amber-50 rounded-full ${isPlayingAudio ? 'animate-spin' : ''}`}>
                            <Volume2 className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400 block">Hozir eshitilmoqda</span>
                            <h5 className="font-serif font-bold text-slate-900 text-xs md:text-sm">
                              {currentAudioTitle}
                            </h5>
                          </div>
                        </div>

                        {/* Interactive operable progress slider */}
                        <div className="space-y-1">
                          <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={currentAudioProgress} 
                            onChange={(e) => setCurrentAudioProgress(Number(e.target.value))}
                            className="w-full h-1 bg-amber-100 rounded-lg appearance-none cursor-pointer accent-amber-900"
                          />
                          <div className="flex justify-between text-[10px] font-mono text-slate-400">
                            <span>0{Math.floor(currentAudioProgress / 40)}:{currentAudioProgress % 40 < 10 ? '0' : ''}{currentAudioProgress % 40}</span>
                            <span>Mavjudlik: 100%</span>
                          </div>
                        </div>

                        {/* Control actions */}
                        <div className="flex items-center justify-center space-x-4">
                          <button
                            onClick={() => setCurrentAudioProgress((prev) => Math.max(0, prev - 10))}
                            className="text-slate-600 hover:text-amber-900 font-mono text-xs px-2 py-1 border rounded hover:bg-slate-50"
                            title="10 sekund orqaga"
                          >
                            -10s
                          </button>
                          
                          <button
                            onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                            className="p-3 bg-amber-950 text-white hover:bg-amber-900 rounded-full transition-all focus:outline-none"
                            title={isPlayingAudio ? "Pauza" : "Tinglash"}
                          >
                            {isPlayingAudio ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                          </button>

                          <button
                            onClick={() => setCurrentAudioProgress((prev) => Math.min(100, prev + 10))}
                            className="text-slate-600 hover:text-amber-900 font-mono text-xs px-2 py-1 border rounded hover:bg-slate-50"
                            title="10 sekund oldinga"
                          >
                            +10s
                          </button>
                        </div>
                      </div>
                    ) : (
                      !activeVideoUrl && (
                        <div className="p-8 text-center bg-white border border-dashed rounded-xl space-y-2">
                          <Video className="w-10 h-10 text-slate-350 mx-auto" />
                          <h5 className="font-serif font-bold text-slate-700 text-sm">Faol interaktiv pleer</h5>
                          <p className="text-xs text-slate-400 font-serif">Kutubxonadagi biror video yoki audio darsni pleerga yuklash uchun chap tarafdan "Pleerda ochish" tugmasini bosing.</p>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* AUXILIARY TAB: INTENSIV AI METODIK MASLAHATCHI */}
            {activeTab === "ai-maslahatchi" && (
              <div className="space-y-6" id="view-ai-maslahatchi">
                <div className="border-b border-slate-100 pb-3">
                  <span className="text-xs font-mono uppercase text-emerald-800 font-bold tracking-widest flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-emerald-500 animate-pulse" />
                    ACADEMIC JADIDAI ASSISTANT
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-slate-900 mt-1">
                    JadidEdu Sun'iy Intellekt Maslahatxonasi
                  </h3>
                  <p className="text-slate-500 font-serif text-sm mt-1">
                    Mazkur bo'lim jadid yangi usul maktab metodologiyasi, adiblarining darslik maqolalari, joriy boshlang'ich sinf standardlari bilan qiyoslash ssenariylari bo'yicha tahliliy yordam beradi.
                  </p>
                </div>

                {/* Select Context Box */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase text-slate-400 font-bold block">Savol yoki tahlil uchun maxsus kross-yo'nalish:</label>
                      <select 
                        value={selectedContext} 
                        onChange={(e) => setSelectedContext(e.target.value)}
                        className="p-1 px-3 py-1.5 bg-white border border-slate-250 text-xs text-slate-700 font-serif rounded-lg focus:outline-none"
                      >
                        <option value="">Umumiy platforma savollari</option>
                        <option value="Jadid maktablaridagi 'Ongli o'qitish' va hozirgi 'Kompetensiyaviy yondashuv'">"Ongli o'qitish" va "Kompetensiyaviy yondashuv" qiyosi</option>
                        <option value="Jadid 'Hisob va arifmetika' darslarining hozirgi 'STEAM' bilan bog'liqligi">"Hisob darsi" va "STEAM" munosabati</option>
                        <option value="Abdulla Avloniy va Fitrat oilaviy-axloqiyat tizimlari">Avloniy hamda Fitrat oila pedagogikasi</option>
                      </select>
                    </div>

                    {selectedContext && (
                      <button 
                        onClick={() => setSelectedContext("")}
                        className="text-xs font-mono text-rose-700 hover:underline bg-white border border-slate-200 px-2 py-1 rounded-md"
                      >
                        Tozalash
                      </button>
                    )}
                  </div>
                </div>

                {/* AI Chat History Container */}
                <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-3xs flex flex-col h-[400px] bg-slate-50/20">
                  
                  <div className="bg-white p-3 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></div>
                      <span className="text-xs font-serif text-slate-800 font-bold uppercase tracking-wider">Muloqot xonasi</span>
                    </div>

                    <button 
                      onClick={() => setAiHistory([{
                        role: 'model',
                        content: "Assalomu alaykum! Men sizga jadid darsliklari tahlili, usuli jadid maktablari amaliyoti hamda ularning bugungi zamonaviy boshlang'ich dars metodlari bilan o'zaro bog'liqligi bo'yicha ilmiy-amaliy maslahatlar beruvchi metodik ko'makchiman."
                      }])}
                      className="text-xs font-serif text-slate-500 hover:text-slate-800 flex items-center space-x-1 hover:underline"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Suhbatni tozalash</span>
                    </button>
                  </div>

                  {/* Messages list */}
                  <div className="flex-1 p-4 overflow-y-auto space-y-4">
                    {aiHistory.map((msg, idx) => (
                      <div 
                        key={idx} 
                        className={`max-w-[85%] rounded-2xl p-4 text-xs md:text-sm font-serif leading-relaxed text-justify ${
                          msg.role === 'model' 
                            ? "bg-white text-slate-800 border border-slate-100 mr-auto shadow-3xs" 
                            : "bg-emerald-950 text-white ml-auto"
                        }`}
                      >
                        <div className="font-mono text-[9px] uppercase tracking-wider opacity-60 mb-1 border-b border-slate-150/10 pb-0.5">
                          {msg.role === 'model' ? "JadidEdu AI Maslahatchi" : "Platforma Izlanuvchisi"}
                        </div>
                        <div className="whitespace-pre-line leading-relaxed font-serif">
                          {msg.content}
                        </div>
                      </div>
                    ))}

                    {aiLoading && (
                      <div className="bg-white text-slate-805 border border-slate-100 mr-auto shadow-3xs max-w-[80%] rounded-xl p-4 flex items-center space-x-3 animate-pulse">
                        <div className="flex space-x-1.5">
                          <div className="w-2 h-2 bg-emerald-850 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-emerald-850 rounded-full animate-bounce delay-100"></div>
                          <div className="w-2 h-2 bg-emerald-850 rounded-full animate-bounce delay-200"></div>
                        </div>
                        <span className="text-xs font-serif text-slate-500 italic">Jadid adibiy asarlari va darsliklari tahlili so'ralmoqda...</span>
                      </div>
                    )}
                  </div>

                  {/* Typing input bar */}
                  <div className="bg-white p-3 border-t border-slate-200/90 flex gap-2">
                    <input
                      type="text"
                      placeholder="Jadid dars va metodlari bo'yicha savolingizni yozing..."
                      value={aiInput}
                      onChange={(e) => setAiInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSendAiMessage()}
                      className="flex-1 px-4 py-2.5 text-xs md:text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-850 font-serif bg-[#fbfbf9]"
                    />
                    <button
                      onClick={() => handleSendAiMessage()}
                      disabled={aiLoading || !aiInput.trim()}
                      className="px-5 py-2.5 bg-emerald-950 text-white hover:bg-emerald-900 rounded-xl transition-all flex items-center space-x-1.5 focus:outline-none disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-xs md:text-sm font-semibold shrink-0"
                    >
                      <Send className="w-4 h-4" />
                      <span>Yuborish</span>
                    </button>
                  </div>
                </div>

                {/* Suggested prompt chips block */}
                <div className="space-y-2">
                  <span className="text-xs uppercase font-mono tracking-wider text-slate-400 font-bold block">Integratsiya bo'yicha tezkor savol-javoblar:</span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {quickAiPrompts.map((chip, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setSelectedContext(chip.label);
                          handleSendAiMessage(chip.text);
                        }}
                        className="p-3 text-left bg-white border border-slate-250 hover:border-emerald-800 hover:bg-emerald-50/5 rounded-xl transition-all text-xs font-serif flex items-center justify-between"
                      >
                        <span className="text-slate-800 pr-2 leading-relaxed">
                          <strong>{chip.label}</strong> bo'yicha metodik dars tahlili
                        </span>
                        <ChevronRight className="w-4 h-4 text-emerald-800 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </main>
        </div>
      </div>

      {/* Lightbox photo modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 backdrop-blur-xs transition-opacity"
          onClick={() => setLightboxImage(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden border border-slate-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-96">
              <img 
                src={lightboxImage.url} 
                alt={lightboxImage.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => setLightboxImage(null)}
                className="absolute top-3 right-3 p-2 bg-black/60 hover:bg-black/80 rounded-full text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-2">
              <h4 className="font-serif font-bold text-slate-900 text-base md:text-lg">
                {lightboxImage.title}
              </h4>
              <p className="text-xs md:text-sm font-serif text-slate-600 leading-relaxed text-justify">
                {lightboxImage.desc}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Footer block */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 mt-20 border-t border-slate-800 text-sm font-serif">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-white">
              <span className="p-1 px-2 pb-1.5 bg-amber-800 text-amber-50 rounded-lg font-serif font-bold text-xs">JadidEdu</span>
              <span className="font-bold tracking-wider font-serif text-sm">Elektron Platformasi</span>
            </div>
            <p className="text-xs text-slate-400 text-justify leading-relaxed">
              Ushbu platforma jadid adiblari va jadid maktablari pedagogik yangiliklarini – Abdulla Avloniy, Fitrat, Behbudiy, Munavvarqori asarlari kesimida bugungi o'zlashtirish ta'lim metodlari bilan qiyosiy bog'lab o'rganish uchun yaratilgan raqamli elektron darslik tizimidir.
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-mono text-white text-xs uppercase font-extrabold tracking-wider border-b border-slate-800 pb-2">
              Tezkor Yo'llanmalar
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button onClick={() => { setActiveTab("kutubxona"); window.scrollTo(0, 0); }} className="text-left hover:text-white transition duration-155">1. Kutubxona bo'limi</button>
              <button onClick={() => { setActiveTab("katalog"); window.scrollTo(0, 0); }} className="text-left hover:text-white transition duration-155">2. Darslar katalogi</button>
              <button onClick={() => { setActiveTab("taqqoslash"); window.scrollTo(0, 0); }} className="text-left hover:text-white transition duration-155">3. Metodik taqqoslash</button>
              <button onClick={() => { setActiveTab("testlar"); window.scrollTo(0, 0); }} className="text-left hover:text-white transition duration-155">4. Viktorina testlari</button>
              <button onClick={() => { setActiveTab("multimedia"); window.scrollTo(0, 0); }} className="text-left hover:text-white transition duration-155">5. Multimedia burchagi</button>
              <button onClick={() => { setActiveTab("ai-maslahatchi"); window.scrollTo(0, 0); }} className="text-left text-emerald-400 hover:text-emerald-300 transition duration-155">Metodik AI Pleer</button>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-mono text-white text-xs uppercase font-extrabold tracking-wider border-b border-slate-800 pb-2">
              Tuzuvchi-Muallif
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed text-justify">
              O'zbekiston milliy mustaqilligi va jadid ma'orif tizimining zamonaviy metodlar bilan bog'lanishi tadqiqoti muallifi: <strong className="text-amber-300 font-serif">Sariboyeva Aziza</strong>.
            </p>
            <div className="pt-2">
              <span className="inline-block border border-slate-800 bg-slate-800 text-[#faebd7] px-3 py-1 rounded-md text-[10px] font-mono select-none uppercase tracking-wide">
                Barcha huquqlar himoyalangan © 2026
              </span>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto text-center border-t border-slate-800 mt-8 pt-6 font-mono text-[10px] text-slate-500">
          Ushbu elektron platformada original usuli jadid matnlari, darsliklar tahlili hamda zamonaviy integratsiya taqqoslari qo'llanildi. Toshkent-Samarqand-Buxoro, 2026.
        </div>
      </footer>

    </div>
  );
}
