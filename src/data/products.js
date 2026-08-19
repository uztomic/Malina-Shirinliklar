/**
 * NAMUNAVIY (demo) mahsulotlar.
 * Real nom/narx/rasmni shu yerda almashtiring — kodga tegish shart emas.
 *
 * price  : so'mda, butun son. null bo'lsa "Narx kelishiladi" deb chiqadi.
 * image  : /public/images/products/ ichidagi fayl. Fayl bo'lmasa — brendli
 *          gradient placeholder avtomatik chiziladi, sayt buzilmaydi.
 * badge  : "hit" | "new" | "custom" | null
 * tone   : placeholder gradientining ohangi (0–5)
 */

export const products = [
  // ───────────────────────── TORTLAR ─────────────────────────
  {
    id: "malina-cheesecake",
    cat: "tortlar",
    badge: "hit",
    tone: 0,
    price: 245000,
    name: { uz: "Malina chizkeyk", ru: "Малиновый чизкейк", en: "Raspberry Cheesecake" },
    desc: {
      uz: "Yumshoq krem-pishloq, yangi malina qatlami va qarsildoq asos — firmamiz belgisi.",
      ru: "Нежный крем-чиз, слой свежей малины и хрустящая основа — визитная карточка.",
      en: "Silky cream cheese, a layer of fresh raspberry and a crisp base — our signature.",
    },
    unit: { uz: "1 kg", ru: "1 кг", en: "1 kg" },
    image: "/images/products/malina-cheesecake.jpg",
  },
  {
    id: "napoleon",
    cat: "tortlar",
    badge: null,
    tone: 1,
    price: 190000,
    name: { uz: "Napoleon", ru: "Наполеон", en: "Napoleon" },
    desc: {
      uz: "O'nlab yupqa qatlam va klassik zavarnoy krem. Bolalikning ta'mi.",
      ru: "Десятки тонких слоёв и классический заварной крем. Вкус детства.",
      en: "Dozens of thin layers with classic custard. The taste of childhood.",
    },
    unit: { uz: "1 kg", ru: "1 кг", en: "1 kg" },
    image: "/images/products/napoleon.jpg",
  },
  {
    id: "medovik",
    cat: "tortlar",
    badge: "hit",
    tone: 2,
    price: 180000,
    name: { uz: "Medovik (asalli tort)", ru: "Медовик", en: "Honey Cake" },
    desc: {
      uz: "Tabiiy asal qatlamlari va smetana krem — yumshoq, mo'tadil shirin.",
      ru: "Медовые коржи и сметанный крем — мягкий, в меру сладкий.",
      en: "Natural honey layers with sour-cream filling — soft and gently sweet.",
    },
    unit: { uz: "1 kg", ru: "1 кг", en: "1 kg" },
    image: "/images/products/medovik.jpg",
  },
  {
    id: "red-velvet",
    cat: "tortlar",
    badge: null,
    tone: 3,
    price: 235000,
    name: { uz: "Red Velvet", ru: "Красный бархат", en: "Red Velvet" },
    desc: {
      uz: "Baxmaldek qizil biskvit va oppoq krem-pishloq. Bayramlar uchun ideal.",
      ru: "Бархатистый красный бисквит и белоснежный крем-чиз. Идеален для праздника.",
      en: "Velvety red sponge with snow-white cream cheese. Perfect for celebrations.",
    },
    unit: { uz: "1 kg", ru: "1 кг", en: "1 kg" },
    image: "/images/products/red-velvet.jpg",
  },
  {
    id: "choco-fudge",
    cat: "tortlar",
    badge: null,
    tone: 4,
    price: 225000,
    name: { uz: "Choco Fudge", ru: "Шоко Фадж", en: "Choco Fudge" },
    desc: {
      uz: "Belgiya shokoladi, ganash va yong'oqli karamel — shokolad ishqibozlariga.",
      ru: "Бельгийский шоколад, ганаш и ореховая карамель — для шокоголиков.",
      en: "Belgian chocolate, ganache and nutty caramel — for chocolate lovers.",
    },
    unit: { uz: "1 kg", ru: "1 кг", en: "1 kg" },
    image: "/images/products/choco-fudge.jpg",
  },
  {
    id: "bayram-torti",
    cat: "tortlar",
    badge: "custom",
    tone: 5,
    price: null,
    name: {
      uz: "Bayram torti (buyurtmaga)",
      ru: "Праздничный торт (на заказ)",
      en: "Celebration Cake (custom)",
    },
    desc: {
      uz: "To'y, tug'ilgan kun, korporativ tadbir. Dizayn, o'lcham va ta'mni birga tanlaymiz.",
      ru: "Свадьба, день рождения, корпоратив. Дизайн, размер и вкус подбираем вместе.",
      en: "Weddings, birthdays, corporate events. We design size and flavour together.",
    },
    unit: { uz: "kelishiladi", ru: "по договорённости", en: "on request" },
    image: "/images/products/bayram-torti.jpg",
  },

  // ───────────────────────── DESERTLAR ─────────────────────────
  {
    id: "tiramisu",
    cat: "desert",
    badge: "hit",
    tone: 2,
    price: 38000,
    name: { uz: "Tiramisu", ru: "Тирамису", en: "Tiramisu" },
    desc: {
      uz: "Mascarpone, savoyardi va haqiqiy espresso. Stakanchada beriladi.",
      ru: "Маскарпоне, савоярди и настоящее эспрессо. Подаётся в стаканчике.",
      en: "Mascarpone, savoiardi and real espresso. Served in a cup.",
    },
    unit: { uz: "1 dona", ru: "1 шт", en: "1 pc" },
    image: "/images/products/tiramisu.jpg",
  },
  {
    id: "ekler",
    cat: "desert",
    badge: null,
    tone: 0,
    price: 15000,
    name: { uz: "Ekler", ru: "Эклер", en: "Éclair" },
    desc: {
      uz: "Yengil zavarnoy xamir, vanil kremi va yaltiroq glazur.",
      ru: "Лёгкое заварное тесто, ванильный крем и зеркальная глазурь.",
      en: "Airy choux pastry, vanilla cream and a glossy glaze.",
    },
    unit: { uz: "1 dona", ru: "1 шт", en: "1 pc" },
    image: "/images/products/ekler.jpg",
  },
  {
    id: "pavlova",
    cat: "desert",
    badge: "new",
    tone: 3,
    price: 42000,
    name: { uz: "Pavlova", ru: "Павлова", en: "Pavlova" },
    desc: {
      uz: "Qarsildoq beze, qaymoq va mavsumiy mevalar. Yengil va nafis.",
      ru: "Хрустящее безе, сливки и сезонные фрукты. Лёгкий и элегантный.",
      en: "Crisp meringue, cream and seasonal fruit. Light and elegant.",
    },
    unit: { uz: "1 dona", ru: "1 шт", en: "1 pc" },
    image: "/images/products/pavlova.jpg",
  },
  {
    id: "muss-tort",
    cat: "desert",
    badge: null,
    tone: 4,
    price: 45000,
    name: { uz: "Muss desert", ru: "Муссовый десерт", en: "Mousse Dessert" },
    desc: {
      uz: "Oynadek yaltiroq glazur ostida havodek yengil muss.",
      ru: "Воздушный мусс под зеркальной глазурью.",
      en: "Airy mousse beneath a mirror glaze.",
    },
    unit: { uz: "1 dona", ru: "1 шт", en: "1 pc" },
    image: "/images/products/muss-tort.jpg",
  },
  {
    id: "profitrol",
    cat: "desert",
    badge: null,
    tone: 1,
    price: 32000,
    name: { uz: "Profitrol", ru: "Профитроли", en: "Profiteroles" },
    desc: {
      uz: "Kichkina zavarnoy sharchalar, ichi krem — 6 donali to'plam.",
      ru: "Маленькие заварные шарики с кремом — набор из 6 шт.",
      en: "Small choux puffs filled with cream — set of 6.",
    },
    unit: { uz: "6 dona", ru: "6 шт", en: "6 pcs" },
    image: "/images/products/profitrol.jpg",
  },

  // ───────────────────────── PECHENYE ─────────────────────────
  {
    id: "makaron",
    cat: "pechenye",
    badge: "hit",
    tone: 3,
    price: 95000,
    name: { uz: "Makaron to'plami", ru: "Набор макарон", en: "Macaron Box" },
    desc: {
      uz: "12 dona, 6 xil ta'mda — sovg'abop quti bilan.",
      ru: "12 штук, 6 вкусов — в подарочной коробке.",
      en: "12 pieces, 6 flavours — in a gift box.",
    },
    unit: { uz: "12 dona", ru: "12 шт", en: "12 pcs" },
    image: "/images/products/makaron.jpg",
  },
  {
    id: "kraft-kuki",
    cat: "pechenye",
    badge: null,
    tone: 4,
    price: 22000,
    name: { uz: "Shokoladli kuki", ru: "Шоколадное печенье", en: "Chocolate Cookie" },
    desc: {
      uz: "Tashqarisi qarsildoq, ichi yumshoq — issiqligida eng zo'r.",
      ru: "Хрустящее снаружи, мягкое внутри — лучше всего тёплым.",
      en: "Crisp outside, molten inside — best served warm.",
    },
    unit: { uz: "1 dona", ru: "1 шт", en: "1 pc" },
    image: "/images/products/kraft-kuki.jpg",
  },
  {
    id: "kurabye",
    cat: "pechenye",
    badge: null,
    tone: 5,
    price: 48000,
    name: { uz: "Kurabye assorti", ru: "Курабье ассорти", en: "Kurabiye Assortment" },
    desc: {
      uz: "Sariyog'li klassik pechenye — choy uchun eng mos hamroh.",
      ru: "Классическое песочное печенье — идеальный спутник чая.",
      en: "Classic butter shortbread — the perfect companion to tea.",
    },
    unit: { uz: "500 g", ru: "500 г", en: "500 g" },
    image: "/images/products/kurabye.jpg",
  },

  // ───────────────────── MILLIY SHIRINLIKLAR ─────────────────────
  {
    id: "pahlava",
    cat: "milliy",
    badge: null,
    tone: 5,
    price: 68000,
    name: { uz: "Pahlava", ru: "Пахлава", en: "Baklava" },
    desc: {
      uz: "Yupqa qatlamlar, yong'oq va asal sharbati — sharqona klassika.",
      ru: "Тонкие слои, орехи и медовый сироп — восточная классика.",
      en: "Thin layers, nuts and honey syrup — an Eastern classic.",
    },
    unit: { uz: "500 g", ru: "500 г", en: "500 g" },
    image: "/images/products/pahlava.jpg",
  },
  {
    id: "holva",
    cat: "milliy",
    badge: null,
    tone: 2,
    price: 42000,
    name: { uz: "Uyda tayyorlangan holva", ru: "Домашняя халва", en: "Homemade Halva" },
    desc: {
      uz: "Kunjut va yong'oq bilan, an'anaviy retsept bo'yicha.",
      ru: "С кунжутом и орехами, по традиционному рецепту.",
      en: "With sesame and nuts, made to a traditional recipe.",
    },
    unit: { uz: "500 g", ru: "500 г", en: "500 g" },
    image: "/images/products/holva.jpg",
  },
  {
    id: "parvarda",
    cat: "milliy",
    badge: null,
    tone: 0,
    price: 28000,
    name: { uz: "Parvarda", ru: "Парварда", en: "Parvarda" },
    desc: {
      uz: "Qo'lda tortilgan an'anaviy shirinlik — yengil va oppoq.",
      ru: "Традиционная тянутая сладость — лёгкая и белоснежная.",
      en: "Hand-pulled traditional sweet — light and snow-white.",
    },
    unit: { uz: "500 g", ru: "500 г", en: "500 g" },
    image: "/images/products/parvarda.jpg",
  },

  // ───────────────────────── CHOY ─────────────────────────
  {
    id: "malina-choy",
    cat: "choy",
    badge: "hit",
    tone: 1,
    price: 18000,
    name: { uz: "Malina choy", ru: "Малиновый чай", en: "Raspberry Tea" },
    desc: {
      uz: "Yangi malina, limon va asal bilan — firmaviy issiq ichimlik.",
      ru: "Свежая малина, лимон и мёд — фирменный горячий напиток.",
      en: "Fresh raspberry, lemon and honey — our signature hot drink.",
    },
    unit: { uz: "0.5 l", ru: "0.5 л", en: "0.5 l" },
    image: "/images/products/malina-choy.jpg",
  },
  {
    id: "kok-choy",
    cat: "choy",
    badge: null,
    tone: 3,
    price: 15000,
    name: { uz: "Ko'k choy assorti", ru: "Зелёный чай ассорти", en: "Green Tea Selection" },
    desc: {
      uz: "Yasemin, na'na yoki klassik ko'k choy — o'zingiz tanlaysiz.",
      ru: "Жасмин, мята или классический зелёный — на ваш выбор.",
      en: "Jasmine, mint or classic green — your choice.",
    },
    unit: { uz: "1 choynak", ru: "1 чайник", en: "1 pot" },
    image: "/images/products/kok-choy.jpg",
  },
];

/** Kategoriya bo'yicha filtr */
export const productsByCat = (cat) =>
  cat === "all" ? products : products.filter((p) => p.cat === cat);
