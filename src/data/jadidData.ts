// JadidEdu elektron platformasi ma'lumotlar bazasi
// Boshlang'ich ta'lim darslari, adiblar pedagogikasi va zamonaviy taqqoslash integratsiyasi

export interface AsarNamuna {
  title: string;
  year: string;
  genre: string;
  description: string;
  sampleText: string; // Asardan namuna parcha
  themes: string[];
}

export interface Biografiya {
  id: string;
  name: string;
  years: string;
  role: string;
  image: string;
  bio: string;
  keyPrinciples: string[];
  famousWorks: AsarNamuna[];
  quotes: string[];
}

export interface DarsTasnifi {
  id: string;
  subject: string;
  jadidTextbook: string;
  authors: string[];
  methodology: string;
  durationWeek: string;
  description: string;
  topics: string[];
  differenceFromOld: string;
}

export interface MetodikTaqqoslash {
  id: string;
  aspect: string;
  jadidUsuliName: string;
  jadidConcept: string;
  hozirgiMetodName: string;
  hozirgiConcept: string;
  taqqosTahlil: string;
}

export interface MultimediaItem {
  id: string;
  type: 'video' | 'audio' | 'photo' | 'school-photo';
  title: string;
  description: string;
  url: string; // Placeholder or general royalty free links
  speakerOrAuthor?: string;
  duration?: string;
}

export const jadidBiographies: Biografiya[] = [
  {
    id: "avloni",
    name: "Abdulla Avloniy",
    years: "1878 – 1934",
    role: "Axloqiy tarbiya va milliy pedagogika asoschisi",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400",
    bio: "Pedagogika fani, tarbiyaning ijtimoiy roli, jismoniy, fikriy va axloqiy tarbiyaning uzviyligi borasida muhim asarlar yaratgan. Uning 'Tarbiya biz uchun yo hayot - yo mamot, yo najot - yo halokat, yo saodat - yo falokat masalasidir' degan hikmatli so'zlari milliy tarbiyamizning manifesti hisoblanadi.",
    keyPrinciples: [
      "Tarbiyaning uch asosi: Jismoniy tarbiya (Banning quvvati), Fikriy tarbiya (Zehnning quvvati), Axloqiy tarbiya (Axloqning quvvati).",
      "O'qituvchi shaxsining namunasi dars samoradorligini belgilaydi.",
      "Ona tilini boshlang'ich sinflarda mustaqil fan va tarbiya vositasi sifatida o'qitish lozim.",
      "Ta'lim va tarbiyaning birligi: birini ikkinchisiz tasavvur etib bo'lmaydi."
    ],
    famousWorks: [
      {
        title: "Turkiy Guliston yoxud axloq",
        year: "1913",
        genre: "Pedagogik-axloqiy asar",
        description: "Pedagogika va axloqqa bag'ishlangan eng yirik asar. Insoniy fazilatlar va nuqsonlar chuqur ilmiy-falsafiy tushuntirilgan.",
        sampleText: "Al-g'ayrat - g'ayrat deb ish ustida chidam va sabot ko'rsatmakni aytilur. G'ayrat inson uchun eng muqaddas bir fazilatdirki, xalqqa naf keltirur, g'ayratsizlik esa millatni tanazzulga yetkurur. Yoshlarni g'ayrat kasbi ila tarbiya qilmoq lozim.",
        themes: ["G'ayrat", "Adolat", "Sharm va hayo", "Haqgo'ylik"]
      },
      {
        title: "Adibi avval",
        year: "1912",
        genre: "Boshlang'ich Alifbo darsligi",
        description: "Boshlang'ich sinf o'quvchilari uchun alifbe va savod o'rgatish darsligi bo'lib, tovush uslubida yozilgan.",
        sampleText: "Bobom menga kitob berdi. Men kitobni o'qidim va ko'p yaxshi narsalarni bildim. Ilm yo'li – taraqqiyot yo'lidir. Ey o'g'lon, hushyor bo'l, darsingni yaxshi o'qi.",
        themes: ["Alifbo", "O'qish madaniyati", "Ota-ona hurmati"]
      },
      {
        title: "Adibi soniy",
        year: "1915",
        genre: "O'qish kitobi",
        description: "Birinchi o'quv yili o'tgandan keyin o'qiladigan adabiy darslik va tarbiyaviy hikoyalar to'plami.",
        sampleText: "Tulki va uzum hikoyasi: Bir tulki g'arq pishgan uzumzorga kirdi. Uzumlarga bo'yi yetmagach, 'E, uzum pishmapti, hali xom ekan' dedi. Dangasa inson ham bir ishni qilolmagach, asossiz bahonalar to'qiydi.",
        themes: ["Sabr va mehnatsevarlik", "Mehribonlik", "Rostgo'ylik"]
      }
    ],
    quotes: [
      "Tarbiya biz uchun yo hayot - yo mamot, yo najot - yo halokat, yo saodat - yo falokat masalasidir.",
      "Fikr agar yaxshi tarbiya topsa, haqiqatni kashf qilur, yomon tarbiya topsa, xatoga ketur.",
      "Ilm dunyoning izzati, oxiratning sharafidir."
    ]
  },
  {
    id: "behbudi",
    name: "Mahmudxo'ja Behbudiy",
    years: "1875 – 1919",
    role: "Milliy jadidchilik harakatining nazariyotchisi va yo'lboshchisi",
    image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=400",
    bio: "Samarqandda ulamo oilasida tug'ilgan. 'Usuli jadid' (yangi usul) maktablarining nazariyotchisi. U ta'lim dasturlarini tubdan isloh qilish, maktablarni dunyoviy fanlar bilan boyitish va darslarni milliy tilda tashkil etish tarafdori bo'lgan.",
    keyPrinciples: [
      "Dunyo ilmlarini egallashsiz milliy mustaqillikka erishib bo'lmaydi.",
      "Boshlang'ich ta'lim tizimida diniy ilmlar bilan bir qatorda matematika, geografiya kabi amaliy fanlar majburiy bo'lishi shart.",
      "Xalq maorifini ijtimoiy teatr va matbuot orqali ham isloh qilish lozim."
    ],
    famousWorks: [
      {
        title: "Padarkush",
        year: "1911",
        genre: "Milliy fojiaviy drama",
        description: "O'qimaslik, jaholat va ilmsizlik oqibatlari fojiali tarzda sahnalashtirilgan birinchi milliy drama asari.",
        sampleText: "Toshmurod o'qimadi, otasi uning tarbiyasini pulga sotdi. Oqibatda, u johillar guruhiga qo'shilib, pul ilinjida o'z otasini pichoqladi. Ilmsizlik - kulfat keltirur.",
        themes: ["Ilmga intilish", "Ota-ona fojiasi", "Jaholatga qarshi kurash"]
      },
      {
        title: "Kitobat ul-atfol",
        year: "1908",
        genre: "Maktubot va imlo darsligi",
        description: "Boshlang'ich sinf bolalari uchun rasm-rusumlar, xat yozish va ish yuritish muloqoti qoidalarini o'rgatuvchi darslik.",
        sampleText: "Hurmatli otajon va onajon! Maktabimizda o'qishlarimiz juda yaxshi ketmoqda. Ustozimiz bizga arifmetika va ona tili fanlarini chuqur o'rgatayotirlar. Duolaringizni umid qilib, o'g'lingiz.",
        themes: ["Husnihat", "Maktub yozish madaniyati", "Ijtimoiy muloqot"]
      }
    ],
    quotes: [
      "Dunyoda turmoq uchun dunyoviy fan va ilm lozimdir, zamona ilmidan bebahra millat boshqalarga poymol bo'lur.",
      "Ozodlik va taraqqiyotning yagona yo'li maktabxonadir.",
      "Ikki emas, balki to'rt tilda yozishni va so'zlashni o'g'ranylik."
    ]
  },
  {
    id: "munavvarqori",
    name: "Munavvarqori Abdurashidxonov",
    years: "1878 – 1931",
    role: "Yangi usul milliy maktablari asoschisi va metodisti",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=400",
    bio: "Toshkentda tug'ilgan. 1901-yilda birinchi milliy jadid maktabini ochgan. Ushbu maktab sharoitida o'zi maxsus o'quv dasturlari va tovush usulidagi darsliklar tuzgan.",
    keyPrinciples: [
      "Hafza (yodaki yodlash) metodini inkor etib, tovush (usuli sutiya) vositasida tezkor savod o'rgatish.",
      "Yetim bolalar ta'limi uchun bepul xayriya jamiyatlari tashkil etish.",
      "Darslarni amaliy hisoblash va tabiiy borliqni anglashga yo'naltirish."
    ],
    famousWorks: [
      {
        title: "Adibi avval",
        year: "1907",
        genre: "Ovoz usulidagi alifbo darsligi",
        description: "O'zbek bolalari uchun mo'ljallangan, ovoz usulidagi birinchi mustaqil jadid darsligi.",
        sampleText: "A-N-O-R = ANOR. Buning rangi qizildir, ichi to'la shirin donalardir. Alloh taolo tabiatda ko'plab mevalarni yaratdi, ularni yeb, quvvatga kiramiz va shukr keltiramiz.",
        themes: ["Tovush tahlili", "Tabiat mo'jizalari", "Boshlang'ich savod"]
      },
      {
        title: "Usuli hisob",
        year: "1911",
        genre: "Matematika darsligi",
        description: "Matematika bo'yicha amaliy masalalar va asr boshidagi hisob usullarini sodda tilda o'rgatgan qo'llanma.",
        sampleText: "Masala: Bir do'kondor bozordan 45 ta kitob sotib oldi. Ulardan 15 tasini bolalarga darslik sifatida tarqatdi. Do'kondorning qo'lida necha kitob qoldi? Javob: 30 ta kitob qoldi.",
        themes: ["Arifmetika", "Amaliy hisob", "Tadbirkorlik tushunchasi"]
      }
    ],
    quotes: [
      "Har bir millatning taraqqiy topmog'i, avvalo, boshlang'ich ta'limning to'g'ri yo'lga qo'yilmog'iga bog'liqdir.",
      "Yangi maktab millatning ko'zi va hayot bulog'idir."
    ]
  },
  {
    id: "fitrat",
    name: "Abdurauf Fitrat",
    years: "1886 – 1938",
    role: "Kompleks oilaviy tarbiya va milliy uyg'onish mafkurachisi",
    image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=400",
    bio: "Ensklopedik olim va mashhur jadid. Uning pedagogik qarashlari oilaviy tarbiya tizimini har tomonlama ilmiy va gigiyenik jihatdan muvofiqlashtirishga qaratilgan.",
    keyPrinciples: [
      "Oila – ta'lim-tarbiyaning bosh o'chog'i.",
      "Bolalarni go'dakligidan boshlab jismonan to'g'ri chiniqtirish, toza havo va faol harakatda tarbiyalash.",
      "Dunyoviy ilmlarni o'rganishda erkin fikrlash tabiati."
    ],
    famousWorks: [
      {
        title: "Oila",
        year: "1915",
        genre: "Pedagogik-gigiyenik risola",
        description: "Oila qurish, er-xotin munosabatlari va bolalarni go'daklikdan boshlab tarbiyalash qoidalari aks etgan fundamental asar.",
        sampleText: "Bolada asabiy va jismoniy zaiflik paydo bo'lmasligi uchun onasi uni o'z vaqtida toza sut ila ovqatlantirmog'i, xonasini tez-tez shamollatib turmog'i va jismoniy chiniqish o'yinlariga o'rgatmog'i lozim bo'ladi.",
        themes: ["Oila tarbiyasi", "Jismoniy chiniqish", "Sog'lom turmush tarzi"]
      },
      {
        title: "Rahbari najot",
        year: "1916",
        genre: "Falsafiy-pedagogik qo'llanma",
        description: "Insoniyatning ilm, fan va axloq tufayli tanazzuldan qutulish yo'llari ko'rsatilgan risola.",
        sampleText: "Ilmsiz inson zulmatda qolgan musafirdir. Biz taraqqiy qilgan Yevropa o'lkalaridan texnika va ilm sirlarini o'rganishimiz, lekin milliy ruhimizni saqlab qolishimiz zarurdir.",
        themes: ["Ilm afzalligi", "G'ayrat va Harakat", "Ijtimoiy islohot"]
      }
    ],
    quotes: [
      "Ushbu dunyo kurash maydonidir. Bu maydon quroli sog'lom jism, o'tkir aql va toza axloqdir.",
      "Millatning tushkunligi va baxtsizligi oilaning tanazzulidan, o'z navbatida baxti ham oila ta'limidan keladi."
    ]
  }
];

export const darslarTasnifi: DarsTasnifi[] = [
  {
    id: "onatili",
    subject: "Ona tili (Savod)",
    jadidTextbook: "Adibi avval, Muallimi soniy, Ustodi avval",
    authors: ["Abdulla Avloniy", "Munavvarqori", "Hamza Hakimzoda"],
    methodology: "Tovush usuli (Usuli sutiya). Avval harflarning nomi emas to'g'ridan-to'g'ri tovush xarakteri, fonetika, o'qish va husnihat (yozuv darsi) birga olib boriladi.",
    durationWeek: "Haftasiga 6 soat",
    description: "Boshlang'ich sinfda yodlash emas, bolaning til qoidalarini ijtimoiy tahlil qilish darajasi o'stiriladi.",
    topics: [
      "Tovushlar va ularning talaffuzi",
      "Sodda bo'g'inlash va gaplar tuzish",
      "Husnihat va Chiroyli yozuv madaniyati",
      "Matnni tushunib, ongli ravishda o'qish"
    ],
    differenceFromOld: "Eski maktabda hijolash va ma'nosini tushunmay arabcha so'zlarni yodlash bo'lgan bo'lsa, jadid darslarida ona tili bolaning mustaqil fikrini ifodalash quroliga aylangan."
  },
  {
    id: "hisob",
    subject: "Hisob (Matematika)",
    jadidTextbook: "Usuli hisob, Risolai hisob",
    authors: ["Munavvarqori Abdurashidxonov", "Mahmudxo'ja Behbudiy"],
    methodology: "Hayotiy misollardan foydalanish, matematika amallarini do'kon oldi-sotdisi va amaliy o'lchov simulyatsiyalari asosida o'rgatish.",
    durationWeek: "Haftasiga 4 soat",
    description: "Kundalik hayotiy va iqtisodiy mantiqni o'stirish, matematik o'yinlar bilan darslarni qiziqarli qilish.",
    topics: [
      "1 dan 1000 gacha sanash, sonlar qiymati",
      "To'rtta asosiy amal (qo'shish, ayirish, ko'paytirish, bo'lish)",
      "Boshlang'ich o'lchov va hisob-kitob birliklari (arshin, chaqirim, pud)",
      "Savdo-sotiq va tadbirkorlikka oid amaliy masalalar"
    ],
    differenceFromOld: "Eski maktablarda matematika darslari fan sifatida tizimli o'tilmagan. Jadid maktablarida esa hisob darsi eng muhim ijtimoiy-iqtisodiy dars sifatida talab etilgan."
  },
  {
    id: "geografiya",
    subject: "Geografiya (Jug'rofiya)",
    jadidTextbook: "Mufassal jug'rofiya, Yer yuzi",
    authors: ["Mahmudxo'ja Behbudiy", "Sadriddin Ayniy"],
    methodology: "Dunyo xaritasi bilan ishlash, globusni darsxonada ko'rgazma sifatida qo'llash, sayohat va ekspeditsiyalar uyushtirish.",
    durationWeek: "Haftasiga 2 soat",
    description: "Bolada dunyoqarashni kengaytirish, vatan tushunchasini ilmiy-geografik o'rganish.",
    topics: [
      "Yer kurrasi va uning qit'alari",
      "Turkiston o'lkasining tabiiy iqlimi va daryolari",
      "Dunyo davlatlari, millatlar va shaharlar",
      "Yulduzlar va qutbni aniqlash usullari"
    ],
    differenceFromOld: "An'anaviy ta'limda geografiya mutlaqo o'tilmagan, Yer tekis degan afsonaviy tushunchalar o'rniga jadidlar ilmiy-geografik haqiqatni kiritgan."
  },
  {
    id: "axloq",
    subject: "Axloq (Odob-axloq)",
    jadidTextbook: "Turkiy Guliston yoxud axloq, Rahbari najot",
    authors: ["Abdulla Avloniy", "Abdurauf Fitrat"],
    methodology: "Pedagogik suhbat, axloqiy hikoyalarni sahna ko'rinishida tahlil qilish, ijobiy xatti-harakatlarni amaliy rag'batlantirish.",
    durationWeek: "Haftasiga 3 soat",
    description: "Milliy va umumbashariy axloq tuyg'ulari, insoniy fazilatlarni amaliy hayotga tatbiq etish fani.",
    topics: [
      "Kattalarga hurmat, burchlar va mas'uliyat",
      "Mehnatsevarlik, halollik va rostgo'ylik masalalari",
      "Millatparvarlik, vatan taqdiri va sadoqat",
      "Yomon illatlar (dangasalik, hasad, g'azab) tahlili"
    ],
    differenceFromOld: "Quruq axloqiy qoidalarni yodlatish o'rniga darslarda bolalarning fikr erkinligi, o'z qarashlariga egaligi ijtimoiy baholangan."
  },
  {
    id: "tabiatshunoslik",
    subject: "Tabiatshunoslik",
    jadidTextbook: "Yer yuzi va Tabiat fanlari qo'llanmalari",
    authors: ["Munavvarqori Abdurashidxonov", "Ishoqxon Ibrat"],
    methodology: "O'simliklar va hayvonot dunyosini bevosita kuzatish, darslarni ochiq havoda (tabiat qo'ynida) tashkil etish, bolalarni bog'dorchilikka jalb qilish.",
    durationWeek: "Haftasiga 2 soat",
    description: "Tabiat hodisalarini ilmiy va amaliy o'rganish, sanitariya-gigiyena qoidalariga rioya etish darslari.",
    topics: [
      "O'simliklar tuzilishi va ularning insoniyat uchun foydasi",
      "Hayvonot olami va tabiat muvozanati",
      "Yomg'ir, qor va fasllarning tabiiy sabablari",
      "Shaxsiy gigiyena, tozalik va salomatlik qoidalari"
    ],
    differenceFromOld: "An'anaviy maktablarda bolaning salomatligi va borliq haqidagi dunyoviy tushunchalari dars darajasida o'rganilmagan."
  }
];

export const metodikTaqqoslashlar: MetodikTaqqoslash[] = [
  {
    id: "ongli-kompetensiya",
    aspect: "Ta'lim Maqsadi va Yondashuv",
    jadidUsuliName: "Ongli o'qitish (Tafakkur tarbiyasi)",
    jadidConcept: "Matnlarni ko'r-ko'rona yodlashga qarshi chiqib, bolaning har bir so'zni va tabiat qonunini anglab, ongli o'qishi va fikrlashini birinchi o'ringa qo'yish.",
    hozirgiMetodName: "Kompetensiyaviy yondashuv",
    hozirgiConcept: "O'quvchilarda egallagan bilimlarini har xil hayotiy vaziyatlardagi muammolarni yechish uchun qo'llay olish ko'nikmalarini (kompetensiyalarini) shakllantirish.",
    taqqosTahlil: "Jadidlarning 'Tafakkurni ongli rivojlantirish' tamoyili bugungi kunda boshlang'ich sinflardagi 'Xalqaro tadqiqotlar' (PIRLS, TIMSS) va milliy kompetensiyaviy baholash tizimi bilan to'g'ridan-to'g'ri integratsiyalashadi. Ikkala tizim ham quruq xotirani emas, mantiqiy anglashni rivojlantiradi."
  },
  {
    id: "hayot-steam",
    aspect: "Amaliy Hayot bilan Uzviylik",
    jadidUsuliName: "Hayot bilan bog'lash (Amaliy usul)",
    jadidConcept: "Hisob va geografiya darslarini to'g'ridan-to'g'ri dehqonchilik, bozor munosabatlari va hayotiy hisob-kitoblar misolida o'qitish.",
    hozirgiMetodName: "STEAM ta'lim texnologiyasi",
    hozirgiConcept: "Fan, texnologiya, muhandislik, san'at va matematikani bitta amaliy muammo atrofida birlashtirib o'qitish.",
    taqqosTahlil: "Jadidlarning dehqonchilik yoki savdo darslarida hayotiy arifmetika o'yinlarini qo'llashi bugungi boshlang'ich STEAM loyihalari bilan hamohangdir. Har ikkisi ham bilimlarni ajratilgan holda emas, hayotiy amaliyot bilan birgalikda taqdim etadi."
  },
  {
    id: "tarbiya-integrativ",
    aspect: "Ta'lim va Tarbiya Birligi",
    jadidUsuliName: "Tarbiyaviy dars",
    jadidConcept: "Har bir fanning (Ona tili, Tabiat, Tarix) mazmuniga jadidlar tomonidan axloqiy va ma'naviy tarbiya matnlarining to'g'ridan-to'g'ri integratsiya qilinishi (masalan, Abdullo Avloniy darsliklari).",
    hozirgiMetodName: "Integrativ ta'lim",
    hozirgiConcept: "Boshlang'ich sinflarda fanlararo bog'lanish (masalan, Tabiiy fanlar tarkibida atrof-muhit, gigiyena, xafvsizlik va odob darslarini qo'shib o'qitish).",
    taqqosTahlil: "Jadidlar yaratgan boshlang'ich darslar o'z davrida juda yuqori integratsiyaga ega bo'lgan. Bugungi kunda ham integrativ dasturlar (Integrated curriculum) axloq bilan dunyoviy fanni uyg'un o'qitishda jadidlar tajribasiga tayanadi."
  }
];

export const multimediaResurslari: MultimediaItem[] = [
  {
    id: "m1",
    type: "video",
    title: "Sariboyeva Aziza: Jadid pedagogikasi va darslar tasnifi video-ma'ruzasi",
    description: "Jadid adiblarining pedagogik qarashlari, eski boshlang'ich darslar tasnifi va ularning zamonaviy ta'lim bilan izchil bog'liqligi bo'yicha tayyorlangan maxsus ilmiy-metodik video-lavha.",
    url: "https://drive.google.com/file/d/13bY6RdiEOJE2tLEsKKPNpW-CTmawv3ZJ/preview",
    speakerOrAuthor: "Sariboyeva Aziza (PhD tadqiqot ishi)",
    duration: "4:15"
  },
  {
    id: "m1_2",
    type: "video",
    title: "Sariboyeva Aziza: Boshlang'ich ta'lim darslari va darsliklar tasnifi (Hujjatli ma'ruza)",
    description: "Jadidlar tomonidan yaratilgan o'quv fanlari katalogi, asarlar tahlili va boshlang'ich dars islohotlari haqidagi ikkinchi maxsus metodik video-lavha.",
    url: "https://drive.google.com/file/d/1vDq2VQYd1VeWVMZ4rajYvSgb3-dBdRIy/preview",
    speakerOrAuthor: "Sariboyeva Aziza (PhD tadqiqot ishi)",
    duration: "5:30"
  },
  {
    id: "m1_3",
    type: "video",
    title: "Sariboyeva Aziza: Jadid pedagogikasining boshlang'ich ta'limga bog'lanishi (Amaliy tahlil)",
    description: "Jadidlar yaratgan darsliklarning metodologiyasi, usuli jadid harakatidagi kashfiyotlar va XX asr boshidagi boshlang'ich darslarni zamonaviy dars tizimi bilan uzviy bog'lash bo'yicha uchinchi maxsus dars-lavha.",
    url: "https://drive.google.com/file/d/1z5l-qHyTFoO2ngc-W-sWygIleE0fHxXS/preview",
    speakerOrAuthor: "Sariboyeva Aziza (PhD tadqiqot ishi)",
    duration: "4:50"
  },
  {
    id: "m1_4",
    type: "video",
    title: "Sariboyeva Aziza: Boshlang'ich darslar va zamonaviy ta'lim metodikasi (Ilmiy yakun)",
    description: "Jadid mutafakkirlari darslarini bugungi boshlang'ich darslar bilan integratsiya kilish borasidagi PhD tadqiqotning to'rtinchi tahliliy video-ma'ruzasi.",
    url: "https://drive.google.com/file/d/1rIKXyeX-H4naAtc6_UHcG5rzxLaMmEpY/preview",
    speakerOrAuthor: "Sariboyeva Aziza (PhD tadqiqot ishi)",
    duration: "4:00"
  }
];

export const academicQuizzes = [
  {
    question: "Tarbiyani 'yo hayot - yo mamot, yo najot - yo halokat' masalasi deb hisoblagan jadid mutafakkiri kim?",
    options: ["Mahmudxo'ja Behbudiy", "Abdulla Avloniy", "Abdurauf Fitrat", "Munavvarqori Abdurashidxonov"],
    answer: "Abdulla Avloniy",
    explanation: "Abdulla Avloniy o'zining 'Turkiy Guliston yoxud axloq' asarida shunday degan: 'Tarbiya biz uchun yo hayot - yo mamot, yo najot - yo halokat, yo saodat - yo falokat masalasidir'."
  },
  {
    question: "Jadidlar taklif qilgan tovush usuli ('usuli sutiya') an'anaviy ta'limdagi qaysi samarasiz uslubga muqobil bo'lgan?",
    options: ["Rasm chizish usuli", "Hijoiya (harflarni yodaki talaffuz qilish) usuli", "Suhbat usuli", "Dala darslari"],
    answer: "Hijoiya (harflarni yodaki talaffuz qilish) usuli",
    explanation: "An'anaviy maktablarda bolalar harflarni alifbe bo'yicha 'alif', 'be', 'te' deb yillab yodlashardi. 'Usuli sutiya' esa tovushlarni bevosita o'rgatib, 50 kunda savod chiqarish imkonini bergan."
  },
  {
    question: "Tadbirkorlik va kundalik iqtisodiy mantiqni o'rgatish maqsadida 'Usuli hisob' (1911) matematik darsligini kim yozgan?",
    options: ["Munavvarqori Abdurashidxonov", "Abdurauf Fitrat", "Hamza Hakimzoda", "Sadriddin Ayniy"],
    answer: "Munavvarqori Abdurashidxonov",
    explanation: "Munavvarqori Abdurashidxonov boshlang'ich maktab uchun to'rtta amal va do'kon hayoti masalalarini o'z ichiga olgan 'Usuli hisob' kitobini nashr qildirdi."
  },
  {
    question: "Abdurauf Fitratning oilaviy pedagogika, jismoniy chiniqish va asab tizimi tarbiyasining qoidalariga oid 1915-yilda yozilgan kitobi nima deb ataladi?",
    options: ["Padarkush", "Oila", "Kitobat ul-atfol", "Adibi avval"],
    answer: "Oila",
    explanation: "Fitrat o'zining 'Oila' risolasida ota-ona burchlari va farzandning tug'ilishidan boshlab uning toza havo, gigiyena va chiniqish o'yinlaridagi tarbiyasini bayon qilgan."
  },
  {
    question: "Mahmudxo'ja Behbudiy o'zining 'Kitobat ul-atfol' (1908) darsligida bolalarga boshlang'ich qaysi amaliy ko'nikmani o'rgatgan?",
    options: ["Daraxt ekish sirlari", "Xat va rasmiy maktub yozish, ish yuritish madaniyati", "Globus yasash usullari", "Teatrda rol o'ynash"],
    answer: "Xat va rasmiy maktub yozish, ish yuritish madaniyati",
    explanation: "'Kitobat ul-atfol' (Bolalar maktubi) darsligi boshlang'ich maktab bolalarini oilasiga va rasmiy kantselyariyalarga chiroyli hamda to'g'ri xatlar yozishga o'rgatgan."
  }
];
