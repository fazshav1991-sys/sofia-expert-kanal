# HERBAL MED sayti — to'ldirish qo'llanmasi

Sayt tayyor va hozir ham ishlaydi. Fayllar **`herbal/`** papkasida —
boshqa papkalarga (`docs/` — PORLA sayti) tegish shart emas.

Quyidagi qadamlar muhimlik tartibida yozilgan.

---

## 1. Mahsulotlarni yozish ⭐ eng muhim

Hozir saytda **2 ta mahsulot** turibdi, ikkalasi ham to'liq:

- **COUGH-N** — 100 ml, 65 000 so'm, surat va tarkib bilan;
- **COSTUS** — 100 kapsula × 500 mg, 55 000 so'm, surat, tarkib va
  "An'anaviy tajribaga ko'ra qo'llab-quvvatlaydi" ro'yxati bilan.

Ikkalasida ham qolgan yagona narsa — **qabul qilish me'yori**
(kuniga necha marta, qancha). Hozir "quti yorlig'ida ko'rsatilgan" deb turibdi.

To'ldirish kerak bo'lgan joylar har bir mahsulot ustida izoh bilan
belgilangan: `izoh`, `hajm`, `narx`, `tarkib`, `ishlatish`.
Narx kiritilgach `narx: 0` o'rniga raqam yozing va `namuna: true` ni
`namuna: false` ga almashtiring — sariq yozuv o'zi yo'qoladi.

> **Eslatma:** `narx: 0` turgan paytda kartada "Narxni so'rang" deb chiqadi
> va buyurtma baribir ishlaydi — narxni qo'ng'iroq paytida aytasiz.

Fayl: **`herbal/js/mahsulotlar.js`** (bloknotda ochiladi)

Bitta mahsulot shunday yozilgan:

```js
{
  id: "choy-kechki",            // ichki nom, lotin harflar, takrorlanmasin
  turkum: "choy",               // choy | asal | kapsula | moy
  namuna: true,                 // haqiqiy ma'lumot yozgach: false
  nom: { uz: "Kechki damlama", ru: "Вечерний сбор" },
  latin: "Melissa officinalis", // kerak bo'lmasa: ""
  izoh: { uz: "...", ru: "..." },
  hajm: { uz: "50 g · 25 damlama", ru: "50 г · 25 заварок" },
  narx: 45000,                  // faqat raqam, bo'sh joysiz
  tarkib: {
    uz: ["Melissa bargi — 40%", "Yalpiz bargi — 30%"],
    ru: ["Лист мелиссы — 40%", "Лист мяты — 30%"]
  },
  ishlatish: { uz: "...", ru: "..." },
  rasm: ""                      // "rasm/choy-kechki.jpg"
},
```

- **Mahsulot qo'shish:** `{` dan `},` gacha bo'lgan blokni nusxalab, pastga
  qo'ying va matnini o'zgartiring. `id` ni boshqacha qilishni unutmang.
- **Mahsulot o'chirish:** shu blokni butunlay o'chiring.
- **Narxni o'zgartirish:** `narx:` qatoridagi raqamni almashtiring.

Turkum nomlari shu faylning eng pastida — `TURKUMLAR` ichida.
Masalan "Kapsulalar" o'rniga "Qo'shimcha ozuqalar" deb yozishingiz mumkin.

> **Muhim:** tarkib va ishlatish me'yorini **haqiqiy yorliqdagi** ma'lumot
> bilan bir xil yozing. Saytdagi matn mahsulot qutisidagi yozuvga mos
> kelishi kerak.

---

## 2. Suratlar

Fayl joyi: **`herbal/rasm/`**

**Mahsulot surati:** gorizontal, 4:3 nisbatda (masalan 1200×900), 300 KB dan
kichik. Nomini `choy-kechki.jpg` kabi qo'yib, papkaga tashlang va
`mahsulotlar.js` da o'sha mahsulotning qatorini to'ldiring:

```js
rasm: "rasm/choy-kechki.jpg"
```

Bo'sh qolsa — kartada chizmali belgi ko'rinadi, sayt baribir ishlaydi.

**Bosh ekrandagi doira:** hozir u yerda o'suvchi o'simlik chizmasi turibdi
(animatsiya bilan). O'rniga surat qo'ymoqchi bo'lsangiz, `herbal/rasm/OQING.txt`
da yozilgan.

**Logo:** o'rnatilgan. Uch fayl bor:

- `herbal/rasm/logo.png` — asl logo, shaffof fon bilan (yuqori panelda);
- `herbal/rasm/logo-oq.png` — qora fon uchun oq variant (quyi panelda);
- `herbal/rasm/logo-doira.png` — doira ko'rinishdagi logo (bosh ekranda,
  sekin tebranib turadi, atrofida yoylar aylanadi).

Logoni almashtirsangiz, fayl nomlarini o'zgartirmang — shunda saytda
hech narsani tahrirlash kerak bo'lmaydi.

---

## 3. Aloqa, yetkazib berish

Fayl: **`herbal/js/sozlama.js`**. Faqat tirnoqlar ichidagi matnni o'zgartiring.

| Qator | Nima yoziladi |
|---|---|
| `brend` | Brend nomi (hozir "HERBAL MED") |
| `telegram_shaxsiy` | Buyurtmalar keladigan Telegram hisobingiz, `@` belgisiz |
| `telefon` | Haqiqiy raqamingiz |
| `telegram` / `instagram` | Sahifalaringiz havolasi |
| `manzil` | Do'kon yoki ombor manzili (ikki tilda) |
| `ish_vaqti` | Qabul kunlari va soatlari (ikki tilda) |
| `yetkazish` | Yetkazib berish muddati (ikki tilda) |
| `yetkazish_narxi` | Yetkazish narxi. `0` yozilsa "bepul" deb chiqadi |
| `bepul_chegara` | Shu summadan ortiq buyurtmaga yetkazish bepul. `0` — shart yo'q |

---

## 4. Buyurtmalar Telegramga tushishi

> ✅ **Bu allaqachon sozlangan va ishlayapti.** Buyurtmalar Telegram guruhiga
> (`-5376891722`) avtomatik tushadi — siz ham, dastavchik ham ko'rib turadi.
> Yangi odam qo'shish uchun uni shu guruhga qo'shsangiz kifoya, kodga tegish
> shart emas.
>
> Skript: script.google.com → "Проект без названия" loyihasi.
> Manzilni o'zgartirmoqchi bo'lsangiz, `CHAT_ID` qatorini tahrirlab,
> **Начать развертывание → Управление развертываниями → qalam belgisi →
> Версия: Новая версия → Начать развертывание** qiling.
>
> Pastdagi ko'rsatma dastlabki o'rnatish uchun qoldirilgan.

**Hozir qanday ishlaydi:** mijoz formani to'ldirgach, uning Telegramida
tayyor matn bilan siz bilan yozishuv ochiladi — mijoz "yuborish" ni bosadi.
Bu ishlaydi, lekin buyurtma saqlanmaydi va mijoz tugmani bosmasligi mumkin.

**To'liq avtomatlashtirish** (tavsiya qilinadi):

1. [script.google.com](https://script.google.com) ga kiring → **Новый проект**.
2. `herbal_apps_script.gs` faylining ichidagi hamma matnni nusxalab, u yerga qo'ying.
3. Yuqoridagi uch qatorni to'ldiring:
   - `BOT_TOKEN` — Telegram botingiz tokeni (@BotFather → `/mytoken`);
   - `CHAT_ID` — o'z ID raqamingiz (@userinfobot ga yozing, u raqam beradi);
   - `JADVAL_ID` — buyurtmalar Google jadvaliga ham yozilishini istasangiz,
     jadval havolasidagi uzun kod. Kerak bo'lmasa bo'sh qoldiring.
4. **Развернуть → Новое развёртывание → Веб-приложение**:
   - *Запуск от имени*: **Я**
   - *У кого есть доступ*: **Все** (shart, aks holda sayt ulana olmaydi)
5. Chiqqan `https://script.google.com/macros/s/.../exec` havolasini nusxalang.
6. `herbal/js/sozlama.js` dagi `apps_script: ""` ichiga qo'ying.

Tekshirish: skript muharririda `sinov` funksiyasini ishga tushiring —
Telegramingizga sinov buyurtmasi kelishi kerak.

> Bot tokeni hech qachon sayt fayllariga yozilmaydi — u faqat Google
> serverida turadi. Shuning uchun shunday qilingan.

---

## 5. Target reklama (Facebook / Instagram)

> ✅ **Piksel ulangan:** HERBAL MED, ID `1895615254789480`.
> Sayt PageView va Lead hodisalarini yozib boradi.
> Reklama sozlaganda: Цель — Лиды, Место конверсии — Сайт,
> Событие конверсии — **Lead**.

Reklamadan kelgan mijozlarni hisoblash uchun sayt **Meta Pixel** ni qo'llab-quvvatlaydi.

1. [business.facebook.com](https://business.facebook.com) → **Events Manager**
   → **Data sources** → piksel yarating (yoki mavjudini oching).
2. Piksel **ID** raqamini nusxalang (masalan `123456789012345`).
3. `herbal/js/sozlama.js` dagi `meta_piksel: ""` ichiga qo'ying.

Shundan keyin avtomatik yoziladi:

- **PageView** — kimdir saytni ochganda;
- **Lead** — kimdir buyurtma formasini yuborganda.

Reklama kampaniyasini **Lead** hodisasiga qarab optimallashtirish mumkin —
Facebook arizani ko'proq to'ldiradigan odamlarni qidira boshlaydi.

`meta_piksel` bo'sh qolsa, hech qanday kuzatuv kodi yuklanmaydi —
sayt tezroq ishlaydi.

### Reklama havolasiga UTM qo'shish

Qaysi reklama ishlayotganini bilish uchun havolaga belgi qo'shing:

```
https://saytingiz.uz/?utm_source=instagram&utm_medium=cpc&utm_campaign=kof-n
```

---

## 6. Saytni kompyuterda ko'rish

Shu papkada buyruq satrini oching va yozing:

```powershell
python -m http.server 8788 --directory herbal
```

Keyin brauzerda `http://localhost:8788` ni oching.

> Fayllarni o'zgartirgandan keyin brauzerda **Ctrl+Shift+R** bosing —
> aks holda eski nusxa ko'rinishi mumkin.

---

## 7. Saytni internetga chiqarish (GitHub Pages)

Bu repozitoriyada **ikkita sayt** bor: `docs/` (PORLA) va `herbal/`.
GitHub Pages bitta papkadan ishlaydi, shuning uchun ikki yo'l bor:

**A) Eng oddiy — HERBAL MED uchun alohida repozitoriya**
1. `herbal/` papkasidagi hamma narsani yangi repozitoriyaga yuklang
   (ichidagi fayllarni ildizga qo'ying).
2. Settings → Pages → *Source*: **Deploy from a branch**, *Branch*: **main** / **(root)**.
3. 1–2 daqiqadan keyin sayt ochiladi.

**B) Shu repozitoriyadan**
GitHub Actions orqali ikkala papkani birga chiqarish kerak — ayting, sozlab beraman.

### O'z domeningizni ulash
1. Domen sotib olgan joyda DNS sozlamalariga kiring.
2. `A` yozuvlari qo'shing: `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, `185.199.111.153`.
3. GitHub → Settings → Pages → **Custom domain** ga domeningizni yozing.
4. **Enforce HTTPS** katagini belgilang.

---

## 8. Matn va ranglarni o'zgartirish

**Matn:** `herbal/index.html` da har bir matn ikki marta yozilgan:
`data-uz="o'zbekcha"` va `data-ru="ruscha"`. **Ikkalasini ham** o'zgartiring,
aks holda bir tilda eski matn qoladi.

**Rang:** `herbal/css/sayt.css` faylining eng boshida. Ranglar **logodan**
olingan — ko'k `#065D71` va yashil `#79C088`:

- `--kok` — brendning asosiy ko'ki (tugmalar, sarlavhalar, gradientlar);
- `--kok-tun`, `--kok-quyuq` — qorong'i bo'limlar foni;
- `--yashil` — logodagi yashil (urg'u, belgilar);
- `--akva` — jonli feruza (porlash, chiziqlar, tanlangan holat);
- `--asal` — asal mahsulotlari uchun sariq-jigarrang;
- `--fon`, `--fon-2` — ochiq bo'limlar foni.

Bittasini o'zgartirsangiz, butun sayt bo'ylab o'zgaradi. Gradientlar
`--gr`, `--gr-akva`, `--gr-tun` o'zgaruvchilarida.

**Animatsiyalar** o'z-o'zidan ishlaydi: fondagi yorug' dog'lar, aylanuvchi
yoylar, o'sib chiqadigan o'simlik, yuguruvchi lenta, raqamlar sanashi,
kartalarning 3D qiyaligi, bo'limlarning pastdan chiqishi. Telefonida
"harakatni kamaytirish" yoqilgan foydalanuvchilarga ular avtomatik o'chadi.

---

## 9. Nima haqiqiy, nima to'ldirilishi kerak

Saytda **o'ylab topilgan dalil yo'q**: mijozlar sharhi, "oldin/keyin"
suratlari, sertifikat nomlari, tajriba yillari ataylab yozilmagan.
Ular haqiqiy bo'lgandagina qo'shiladi — ayting, joyini tayyorlab beraman.

Hammasi tayyor:

- [x] Logo (`rasm/logo.png`, `logo-oq.png`, `logo-doira.png`)
- [x] COUGH-N — tavsif, tarkib, 100 ml, surat, narx 65 000
- [x] COSTUS — tavsif, tarkib, xususiyatlar, 100 tabletka, surat, narx 55 000
- [x] Telefon +998 77 455 04 08, Telegram kanal, Instagram
- [x] Buyurtmalar Telegram guruhiga avtomatik tushadi (bot + Apps Script)
- [x] Meta Pixel ulangan — ID 1895615254789480 (PageView + Lead)
- [x] Sayt internetda: https://fazshav1991-sys.github.io/herbalmed/

Ataylab qo'yilmagan:

- Qabul qilish me'yori — quti ichidagi ko'rsatmada yozilgan, saytda takrorlanmaydi
- Manzil — faqat yetkazib berish orqali ishlanadi, do'kon manzili ko'rsatilmaydi
- Yetkazib berish narxi — saytda ko'rsatilmaydi, qo'ng'iroq paytida kelishiladi
  (300 000 so'mdan ortiq buyurtmaga bepulligi yozilgan)

### Mahsulot kam bo'lsa nima bo'ladi

5 tadan kam mahsulot bo'lsa, **turkum plitalari** bo'limi va **filtr**
tugmalari avtomatik yashiriladi — ular 2 ta mahsulot uchun keraksiz.
Mahsulot soni 5 taga yetganda ikkalasi o'zi qaytadi, hech narsa
qilish shart emas. Kartalar ham 4 tadan kam bo'lsa kengroq va markazda
chiqadi.

### Qonuniy eslatma

Saytda uch joyda "mahsulotlar dori vositasi emas" deb yozilgan:
"Dori vositasi emas" bo'limida, savollar ostidagi sariq ogohlantirishda va
quyi panelda. **Bu matnlarni o'chirmang** — o'simlik mahsulotini davolash
vositasi sifatida reklama qilish O'zbekistonda ham, boshqa joyda ham
muammo keltirib chiqaradi. Mahsulot haqiqatan ro'yxatdan o'tgan BAD yoki
dori bo'lsa, guvohnoma raqamini yozish kerak — ayting, qo'shamiz.
