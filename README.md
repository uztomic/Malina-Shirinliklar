# Malina Shirinliklari — rasmiy web-sayt

Farg'ona vodiysidagi premium tortlar va shirinliklar do'koni uchun bir sahifali
(landing) sayt: mahsulot katalogi, savat va backendsiz buyurtma berish tizimi.

🔗 **Sayt:** https://uztomic.github.io/Malina-Shirinliklar/
📸 Instagram: [@malina.shirinliklari](https://www.instagram.com/malina.shirinliklari) ·
✈️ Telegram: [@malinashirinliklarolami](https://t.me/malinashirinliklarolami) ·
📞 +998 91 059 20 22

---

## Imkoniyatlari

- **3 til** — o'zbek, rus, ingliz. Tanlangan til brauzerda saqlanadi.
- **Savat** — mahsulot qo'shish, miqdorni o'zgartirish, jami summa. Sahifa
  yangilangach ham savat saqlanib qoladi.
- **Buyurtma** — ism/telefon/filial/sana formasi, so'ng tayyor buyurtma matni
  Telegram, WhatsApp yoki telefon orqali yuboriladi. **Server kerak emas.**
- **Katalog** — kategoriya bo'yicha filtr, animatsiyali kartochkalar.
- **Galereya** — mozaika + to'liq ekranli ko'rgich (klaviatura va swipe bilan).
- **Telefon va kompyuterga to'liq moslashgan**, `prefers-reduced-motion` hurmat
  qilinadi, SEO uchun meta teglar va JSON-LD (`Bakery`) mavjud.

## Texnologiya

React 19 · Vite 6 · Tailwind CSS v4 · Motion · lucide-react

## Ishga tushirish

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/ papkasiga yig'adi
npm run preview    # yig'ilgan variantni ko'rish
```

## Nimani qayerdan tahrirlash kerak

Barcha o'zgaruvchan ma'lumot `src/data/` ichida — **kodga tegish shart emas**:

| Fayl | Nima bor |
|---|---|
| `src/data/site.js` | Telefon, ish vaqti, ijtimoiy tarmoqlar, statistika, kategoriyalar |
| `src/data/products.js` | Mahsulotlar: nom, tavsif, narx, rasm, `hit`/`new` belgisi |
| `src/data/branches.js` | 3 ta filial: manzil, mo'ljal, xarita havolasi |
| `src/data/reviews.js` | Mijozlar fikri |
| `src/data/faq.js` | Savol-javob |
| `src/i18n/uz.js`, `ru.js`, `en.js` | Saytdagi barcha matnlar |

### Rasmlar

- **Logo:** `public/logo.png` (Instagram avatari, kvadrat PNG).
  Fayl bo'lmasa — SVG malina belgisi ko'rsatiladi, sayt buzilmaydi.
- **Bosh sahifa surati:** `public/images/hero.jpg`
- **Mahsulot rasmlari:** `public/images/products/` ichiga, `products.js` dagi
  `image` maydonidagi nom bilan. Rasm topilmasa — brend ranglaridagi chiroyli
  gradient placeholder chiziladi.

> ⚠️ **Hozirgi rasmlar vaqtinchalik.** Ular Pexels'dan olingan professional
> stok fotolar (bepul litsenziya, tijoratda ham ishlatsa bo'ladi — qarang
> `public/images/products/CREDITS.txt`). Bular boshqa qandolatxonalarning
> mahsulotlari, shuning uchun iloji boricha tezroq **o'z tortlaringiz surati**
> bilan almashtiring: faylni xuddi shu nom bilan ustiga yozing, kod tegilmaydi.

### Narx

`price: 245000` → so'mda butun son. `price: null` bo'lsa "Narx kelishiladi"
deb chiqadi (buyurtmaga tayyorlanadigan tortlar uchun).

## Buyurtma qanday keladi

`src/lib/order.js` — buyurtma matni yasaladigan va yuboriladigan **yagona joy**.

1. Mijoz savatni to'ldiradi va formani to'ldiradi.
2. Buyurtma matni tayyorlanadi (mahsulotlar, miqdor, jami summa, izoh).
3. Mijoz uchta yo'ldan birini tanlaydi:
   - **Telegram** — matn nusxalanadi va Telegram sahifangiz ochiladi;
   - **WhatsApp** — matn to'liq to'ldirilgan holda chat ochiladi;
   - **Qo'ng'iroq** — telefon teriladi.

> Keyinchalik Telegram bot yoki baza (Supabase) qo'shmoqchi bo'lsangiz, faqat
> shu fayldagi funksiyalarni almashtirish kifoya — qolgan interfeys tegilmaydi.

## Joylashtirish (deploy)

`main` ga har push qilinganda GitHub Actions saytni avtomatik qurib, tayyor
fayllarni `gh-pages` tarmog'iga joylaydi (`.github/workflows/deploy.yml`).

**Birinchi marta bir martalik sozlash kerak** (buni faqat repo egasi qila oladi):

`Settings` → `Pages` → `Build and deployment` →
`Source` = **Deploy from a branch** → `Branch` = **gh-pages** / **(root)** → `Save`

1–2 daqiqadan so'ng sayt https://uztomic.github.io/Malina-Shirinliklar/ da ochiladi.
Keyingi har bir `git push` avtomatik yangilaydi.

O'z domeningizga (masalan `malinashirinliklari.uz`) ko'chirmoqchi bo'lsangiz —
Netlify yoki Vercel'ga ulang, u yerda `VITE_BASE` kerak emas, sayt ildizda
ishlaydi.
