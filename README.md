# 🎓 JadidEdu – Boshlang'ich Ta'limda Jadid Pedagogikasi Platformasi

Ushbu loyiha boshlang'ich sinf darslarining XX asr boshidagi jadid pedagogikasi hamda uslublari bilan o'zaro bog'liqligi va ilmiy-metodik tahlillariga bag'ishlangan elektron platformadir. Muallif: **Sariboyeva Aziza** (PhD ilmiy tadqiqot ishi doirasida).

Loyiha to'liq **React + Vite** (frontend) hamda **Express** (backend) arxitekturasida yozilgan bo'lib, sun'iy intellekt (Gemini API) asosida ilmiy muloqot va metodik tahlillar amalga oshiriladi.

---

## 🚀 GitHub va Netlify platformalariga yuklash qo'llanmasi

Ushbu loyihani o'zingizning shaxsiy GitHub hisobingizga yuklash va Netlify/Render platformalarida jonli (live) qilish uchun quyidagi bosqichlarni bajaring:

### 1-bosqich: Loyihani ZIP ko'rinishida yuklab olish va GitHub-ga yuklash
1. AI Studio Build interfeysining sozlamalar (**Settings**) menyusiga kiring.
2. **Export to ZIP** yoki **Export to GitHub** tugmasini bosing.
3. Agar ZIP formatida yuklab olgan bo'lsangiz:
   - Kompyuteringizda yangi bo'sh GitHub repozitoriyasi (repository) yarating.
   - Loyihani ZIP ichidan chiqarib, terminal orqali GitHub-ga yuboring:
     ```bash
     git init
     git add .
     git commit -m "Initial commit for JadidEdu Platform"
     git branch -M main
     git remote add origin https://github.com/shaxsiy-username/repo-nomi.git
     git push -u origin main
     ```

---

### 2-bosqich: Netlify platformasida deployment qilish (Frontend uchun)

Netlify statik saytlar uchun juda tez va tekin platformadir. Biz platformani shunday loyihalaganmizki, u Netlify-da **hech qanday xatoliksiz statik ishlaydi**:

1. [Netlify.com](https://www.netlify.com/) saytiga kiring va ro'yxatdan o'ting.
2. **Add new site** -> **Import an existing project** bo'limini tanlang.
3. GitHub hisobingizni ulab, yuqoridagi repozitoriyani tanlang.
4. Netlify avtomat ravishda barcha sozlamalarni o'qiydi (Biz kiritgan `netlify.toml` faylimiz tufayli):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. **Deploy Site** tugmasini bosing. 1-2 daqiqada Netlify sizga bepul jonli (live) URL havola taqdim etadi!

> **💡 Muhim eslatma:** Netlify faqat frontend (statik) qismni ko'taradi. Shunga qaramay, platformamizning **aqlli aqalliy-avtonom (client-side fallback)** xususiyati tufayli backend o'chirilgan bo'lsa ham interaktiv tadqiqotchi AI qismi darsliklar va mavzular bo'yicha mustaqil ravishda juda mukammal ilmiy-metodik tahlilli javoblarni taqdim etaveradi!

---

### 3-bosqich: Render.com platformasida deployment qilish (To'liq AI + Server uchun)

Agar sizga Gemini sun'iy intellekti to'liq jonli ulanishi (API orqali yangi savollarga real vaqtda javob berishi) kerak bo'lsa, uni to'liq full-stack sifatida **Render.com** platformasiga yuklang:

1. [Render.com](https://render.com/) saytidan ro'yxatdan o'ting.
2. **New +** -> **Web Service** bo'limini tanlang.
3. GitHub repozitoriyangizni ulang.
4. Quyidagi parametrlarni kiriting:
   - **Runtime:** `Node`
   - **Build Command:** `npm run build`
   - **Start Command:** `npm run start`
5. **Advanced** bo'limiga o'tib, quyidagi muhit o'zgaruvchisini (Environment Variable) qo'shing:
   - `GEMINI_API_KEY` = *[Sizning Google AI Studio kalitingiz]*
6. **Deploy** tugmasini bosing. Loyihangiz to'liq server va AI tizimi bilan ishga tushadi!

---

## 🛠️ Mahalliy kompyuterda ishga tushirish

Agarda loyihani o'z kompyuteringizda sinab ko'rmoqchi bo'lsangiz:

1. Zaruriy paketlarni o'rnating:
   ```bash
   npm install
   ```
2. Mahalliy rivojlanish serverini yoqing:
   ```bash
   npm run dev
   ```
3. Brauzerda [http://localhost:3000](http://localhost:3000) manzilini oching.

---

## 🌟 Platformaning asosiy imkoniyatlari:
- **Metodik darslar tasnifi:** XX asrlardagi ona tili (savod), hisob, axloq va geografiya fani darslarining darsliklari tahlili.
- **Taqqoslash jadvali:** Eski usuli jadid o'qitish metodlari hamda hozirgi zamonaviy "Kompetensiyaviy yondashuv", "STEAM" tizimi bilan integratsiyasi.
- **Hujjatli va ilmiy video-pleer:** Doktorant Sariboyeva Azizaning maxsus tayyorlagan video dars va ma'ruzalari to'plami.
- **Akademik Testlar:** Talabalar va o'qituvchilarning bilimini tekshirish uchun maxsus ishlab chiqilgan dars-test tizimi.
- **Interaktiv AI maslahatchi:** Jadid o'quv islohotlari bo'yicha har qanday savolga metodik tahlil qaytaruvchi mustaqil sun'iy intellekt yordamchisi.
