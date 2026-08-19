/** 3 ta filial. Google Maps havolasini aniq koordinataga almashtirsangiz bo'ladi. */
export const branches = [
  {
    id: "uchkoprik",
    city: { uz: "Uchko'prik tumani", ru: "Учкуприкский район", en: "Uchkuprik district" },
    landmark: { uz: "Dehqon bozor yonida", ru: "Рядом с дехканским базаром", en: "Next to the farmers market" },
    region: { uz: "Farg'ona viloyati", ru: "Ферганская область", en: "Fergana region" },
    map: "https://www.google.com/maps/search/?api=1&query=Uchkuprik+Dehqon+bozori",
    accent: "from-malina-500 to-malina-800",
  },
  {
    id: "yangiqorgon",
    city: { uz: "Yangiqo'rg'on shaharchasi", ru: "Посёлок Янгикурган", en: "Yangikurgan town" },
    landmark: { uz: "Yulduzcha yonida", ru: "Рядом с «Юлдузча»", en: "Next to Yulduzcha" },
    region: { uz: "Namangan viloyati", ru: "Наманганская область", en: "Namangan region" },
    map: "https://www.google.com/maps/search/?api=1&query=Yangiqorgon+Yulduzcha",
    accent: "from-malina-400 to-malina-700",
  },
  {
    id: "bogdod",
    city: { uz: "Bog'dod tumani", ru: "Багдадский район", en: "Bagdad district" },
    landmark: { uz: "Eski kinoteatr yonida", ru: "Рядом со старым кинотеатром", en: "Next to the old cinema" },
    region: { uz: "Farg'ona viloyati", ru: "Ферганская область", en: "Fergana region" },
    map: "https://www.google.com/maps/search/?api=1&query=Bogdod+tumani+eski+kinoteatr",
    accent: "from-malina-600 to-malina-900",
  },
];
