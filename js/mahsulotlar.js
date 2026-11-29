/* ============================================================
   MAHSULOTLAR — saytdagi katalog shu fayldan o'qiladi
   ------------------------------------------------------------
   Mahsulot qo'shish:  bitta { ... } blokni nusxalab, pastga
                       qo'ying va matnini o'zgartiring.
   Mahsulot o'chirish: { ... } dan }, gacha bo'lgan blokni
                       butunlay o'chiring.

   Har bir qator nimani bildiradi:
     id        — ichki nom (lotin harflar, bo'sh joy yo'q, takrorlanmasin)
     turkum    — pastdagi TURKUMLAR ro'yxatidagi kalitlardan biri
     namuna    — true bo'lsa kartada sariq "NAMUNA" yozuvi chiqadi.
                 Haqiqiy ma'lumot yozilgach false qiling.
     nom       — mahsulot nomi (uz / ru)
     latin     — o'simlikning lotincha nomi; kerak bo'lmasa ""
     izoh      — 1-2 gaplik qisqa tavsif (uz / ru)
     hajm      — og'irligi yoki hajmi (uz / ru)
     narx      — faqat raqam, bo'sh joysiz: 45000
                 0 yozilsa kartada "Narxni so'rang" deb chiqadi
     tarkib    — ro'yxat ko'rinishida tarkibi (uz / ru)
     xususiyat — ixtiyoriy. "An'anaviy tajribaga ko'ra qo'llab-quvvatlaydi"
                 sarlavhasi ostida chiqadigan ro'yxat (uz / ru).
                 Kerak bo'lmasa, shu qatorni butunlay yozmang.
     ishlatish — qanday ishlatiladi (uz / ru)
     rasm      — "rasm/kof-n.jpg" ko'rinishida; bo'sh qolsa
                 chizmali belgi ko'rinadi
   ============================================================ */

const MAHSULOTLAR = [

  /* ---------- 1. COUGH-N ----------
     Qolgan: narx va qabul qilish me'yori (quti ichidagi ko'rsatmadan). */
  {
    id: "cough-n",
    turkum: "sirop",
    namuna: false,
    nom: { uz: "COUGH-N", ru: "КОФ-Н" },
    latin: "Ferula assa-foetida · Piper longum",
    izoh: {
      uz: "Sassiq kavrak yelimi, asal va uzun murch asosidagi suyuq eritma. Quti ustida ko'rsatilgan: yo'tal, tomoq og'riqlari, nafas yo'llari shamollashi.",
      ru: "Жидкий раствор на основе смолы ферулы, мёда и длинного перца. На упаковке указано: кашель, боль в горле, воспаление дыхательных путей."
    },
    hajm: { uz: "100 ml · shisha flakon", ru: "100 мл · стеклянный флакон" },
    narx: 65000,
    tarkib: {
      uz: [
        "Sassiq kavrak yelimi (Ferula assa-foetida qatroni) — an'anaviy sharq tabobatida qo'llaniladigan o'simlik qatroni, o'ziga xos keskin hid va ta'mga ega",
        "Asal — tabiiy fermentlar va mikroelementlarga boy, keskin o'simlik ta'mini yumshatadi",
        "Uzun murch (Piper longum) — ayurveda va an'anaviy tibbiyotda qadrlanadigan ziravor mevasi",
        "Etil spirti va tozalangan suv — qatron va o'simlik moddalarini eritish hamda saqlash uchun asos"
      ],
      ru: [
        "Смола ферулы вонючей (Ferula assa-foetida) — растительная смола, применяемая в традиционной восточной медицине, с характерным резким запахом и вкусом",
        "Мёд — богат природными ферментами и микроэлементами, смягчает резкий вкус растительных компонентов",
        "Длинный перец (Piper longum) — плод пряного растения, ценимый в аюрведе и традиционной медицине",
        "Этиловый спирт и очищенная вода — основа для растворения смолы и растительных веществ и для хранения"
      ]
    },
    ishlatish: {
      uz: "Qabul qilish tartibi va me'yori quti ichidagi ko'rsatmada yozilgan. Tarkibida etil spirti bor.",
      ru: "Порядок и норма приёма указаны в инструкции внутри упаковки. Содержит этиловый спирт."
    },
    rasm: "rasm/cough-n.jpg"
  },

  /* ---------- 2. COSTUS ----------
     Qolgan: qabul qilish me'yori (yorliqdan). */
  {
    id: "costus",
    turkum: "tabletka",
    namuna: false,
    nom: { uz: "COSTUS", ru: "КОСТУС" },
    latin: "Saussurea costus",
    izoh: {
      uz: "Costus ildizi va tabiiy yantoq asali asosidagi kapsulalar. Qust al-Hindiy nomi bilan ham tanilgan. Kraxmal, bo'yoq va sintetik bog'lovchilar qo'shilmagan.",
      ru: "Капсулы на основе корня костуса и натурального верблюжьеколючкового мёда. Известен также под названием «куст аль-хинди». Без крахмала, красителей и синтетических связующих."
    },
    hajm: { uz: "100 kapsula · 500 mg", ru: "100 капсул · 500 мг" },
    narx: 55000,
    tarkib: {
      uz: [
        "Costus ildizi (Saussurea costus) — antioksidant, yallig'lanishga qarshi va mikroblarga qarshi tabiiy birikmalar manbai",
        "Tabiiy yantoq asali — tabiiy fermentlar, mikroelementlar va o'simlik birikmalari manbai; massani shakllantirishda tabiiy bog'lovchi vazifasini bajaradi",
        "Kraxmal, bo'yoqlar va sintetik bog'lovchilar qo'shilmagan"
      ],
      ru: [
        "Корень костуса (Saussurea costus) — источник природных антиоксидантных, противовоспалительных и противомикробных соединений",
        "Натуральный мёд из верблюжьей колючки — источник природных ферментов, микроэлементов и растительных соединений; служит натуральным связующим при формировании массы",
        "Без крахмала, красителей и синтетических связующих"
      ]
    },
    xususiyat: {
      uz: [
        "Nafas yo'llari — mavsumiy shamollash va yo'tal davrida nafas yo'llarini yumshatish hamda balg'am ko'chishini yengillashtirish",
        "Hazm qilish tizimi — ovqat hazm bo'lishini qo'llab-quvvatlash, qorin dam bo'lishi va hazmsizlik noqulayliklarini kamaytirish",
        "Umumiy quvvat va immunitet — organizmning umumiy tonusi va tabiiy himoya kuchlarini qo'llab-quvvatlash"
      ],
      ru: [
        "Дыхательные пути — смягчение дыхательных путей и облегчение отхождения мокроты в период сезонной простуды и кашля",
        "Пищеварение — поддержка пищеварения, уменьшение вздутия и дискомфорта при несварении",
        "Общий тонус и иммунитет — поддержка общего тонуса организма и естественных защитных сил"
      ]
    },
    ishlatish: {
      uz: "Qabul qilish tartibi va me'yori quti yorlig'ida ko'rsatilgan.",
      ru: "Порядок и норма приёма указаны на этикетке упаковки."
    },
    rasm: "rasm/costus.jpg"
  }

];

/* ============================================================
   TURKUMLAR — filtr va forma ro'yxatida shu nomlar ko'rinadi.
   Mahsuloti yo'q turkum saytda umuman ko'rinmaydi, shuning
   uchun keyin qo'shiladiganlari ham shu yerda turaveradi.
   ============================================================ */
const TURKUMLAR = {
  sirop:    { uz: "Eritma va siroplar", ru: "Растворы и сиропы" },
  tabletka: { uz: "Kapsula va tabletkalar", ru: "Капсулы и таблетки" },
  choy:     { uz: "Dorivor choylar",    ru: "Травяные чаи" },
  asal:     { uz: "Asal mahsulotlari",  ru: "Продукты пчеловодства" },
  kapsula:  { uz: "Kapsulalar",         ru: "Капсулы" },
  moy:      { uz: "Moy va balzamlar",   ru: "Масла и бальзамы" }
};
