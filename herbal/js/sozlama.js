/* ============================================================
   SOZLAMALAR — ALOQA, YETKAZIB BERISH, BUYURTMA
   ------------------------------------------------------------
   Tirnoqlar ("") ichidagi matnni o'zgartiring, tirnoqlarni
   o'chirmang. Har qatorning oxiridagi vergulni ham qoldiring.
   Mahsulotlar va narxlar boshqa faylda: js/mahsulotlar.js
   ============================================================ */

const SOZLAMA = {

  /* --- 1. BREND -------------------------------------------- */
  brend: "HERBAL MED",

  shior: {
    uz: "O'simlik asosidagi mahsulotlar",
    ru: "Продукция на растительной основе"
  },


  /* --- 2. BUYURTMALAR QAYERGA TUSHADI ----------------------
     Google Apps Script havolasi. Qanday olinadi —
     HERBAL_TOLDIRISH.md faylining 4-bo'limida yozilgan.
     Bo'sh qoldirilsa, buyurtma mijozning o'zi orqali
     pastdagi Telegram hisobiga tayyor xabar bo'lib boradi. */
  apps_script: "https://script.google.com/macros/s/AKfycbyWkt1qYmmYZNN60ilztJdDDyTB5Eay1tos9A8FxPjNRaQsNRHu-wCOP_WjrBizuYv5/exec",

  /* Telegram foydalanuvchi nomingiz, @ belgisiz.
     Buyurtmalar Apps Script sozlanmaguncha shu hisobga keladi. */
  telegram_shaxsiy: "herbalmeduzb",


  /* --- 3. ALOQA -------------------------------------------- */
  telefon: "+998 77 455 04 08",

  telegram:  "https://t.me/+VHFQClWKpSMzZGYy",
  instagram: "https://www.instagram.com/herbalmed.uz",

  /* Do'kon manzili saytda ko'rsatilmaydi — faqat yetkazib berish.
     Kabinet yoki do'kon ochsangiz, shu qatorga manzilni yozing. */
  manzil: {
    uz: "Yetkazib berish orqali ishlaymiz — mahsulot sizning manzilingizga yetkaziladi",
    ru: "Работаем с доставкой — продукт привозим по вашему адресу"
  },

  ish_vaqti: {
    uz: "Buyurtma sayt orqali kecha-kunduz qabul qilinadi",
    ru: "Заказ через сайт принимается круглосуточно"
  },


  /* --- 4. YETKAZIB BERISH ----------------------------------- */
  yetkazish: {
    uz: "Toshkent bo'ylab 1-2 kun, viloyatlarga pochta orqali 2-4 kun",
    ru: "По Ташкенту 1-2 дня, в регионы почтой 2-4 дня"
  },

  /* Yetkazib berish narxi (so'm). Uch xil bo'lishi mumkin:
       null   — narx saytda umuman ko'rsatilmaydi (qo'ng'iroqda aytiladi)
       0      — "bepul" deb chiqadi
       25000  — aniq narx ko'rsatiladi va summaga qo'shiladi */
  yetkazish_narxi: null,

  /* Shu summadan ko'p buyurtmaga yetkazish bepul.
     0 yozilsa bu shart ko'rsatilmaydi. */
  bepul_chegara: 300000,


  /* --- 5. TARGET REKLAMA (Facebook / Instagram) -------------
     Meta (Facebook) Pixel ID — faqat raqam, masalan "123456789012345".
     Events Manager → Data sources → Pixel → ID.

     Bo'sh qoldirilsa, hech qanday kuzatuv kodi yuklanmaydi.
     To'ldirilsa: sahifa ochilishi (PageView) va buyurtma
     yuborilishi (Lead) avtomatik yoziladi — reklamani shu
     hodisaga qarab optimallashtirish mumkin bo'ladi. */
  meta_piksel: "1895615254789480"

};
