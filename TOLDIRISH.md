# Saytni to'ldirish qo'llanmasi

Brend: **PORLA — Integrative Aesthetic Medicine** · Sofia Mulladjanova

Sayt tayyor va hozir ham ishlaydi. Quyidagi 6 qadam uni to'liq ishga tushiradi.
Qadamlar muhimlik tartibida yozilgan — birinchi uchtasi eng zarur.

Sayt fayllari `docs/` papkasida. Boshqa papkalarga tegish shart emas.

---

## 1. Suratni qo'yish ⭐ eng muhim

1. Sofia'ning suratini **kvadrat** qilib kesing (kamida 1000×1000 piksel, yuz markazda).
2. Fayl nomini aynan **`sofia.jpg`** qilib qo'ying.
3. `docs/rasm/` papkasiga tashlang.

Tayyor. Hozir u yerda ko'k doira va "SURAT" yozuvi turibdi — surat qo'yilgach, o'zi almashadi.

---

## 2. Aloqa ma'lumotlari ⭐

`docs/js/sozlama.js` faylini bloknotda oching. Faqat tirnoqlar ichidagi matnni o'zgartiring:

| Qator | Nima yoziladi |
|---|---|
| `telefon` | Haqiqiy raqamingiz, masalan `"+998 90 123 45 67"` |
| `manzil.uz` / `manzil.ru` | Kabinet manzili ikki tilda |
| `ish_vaqti.uz` / `ish_vaqti.ru` | Qabul kunlari va soatlari |
| `telegram` / `instagram` | Sahifalaringiz havolasi (allaqachon to'g'ri) |

> Manzilni saytda ochiq yozishni istamasangiz, hozirgi matnni qoldiring —
> unda "aniq manzil yozilishni tasdiqlashda yuboriladi" deb turadi.

---

## 3. Narxlar ⭐

Narxlar `docs/index.html` faylida, **XIZMATLAR VA NARXLAR** bo'limida.
Faylni bloknotda oching, `150 000` kabi raqamni toping va o'zgartiring.

Konsultatsiya narxi va oldindan to'lov **ikki joyda** turadi:
`docs/js/sozlama.js` ichidagi `konsultatsiya_narxi` va `oldindan_tolov` —
bularni ham yangilang, ular sahifaning yuqorisida chiqadi.

Xizmat qo'shish yoki o'chirish uchun `<li class="xizmat">` dan boshlanib
`</li>` bilan tugaydigan blokni nusxalang yoki o'chiring.

---

## 4. Arizalar Telegramga tushishi

Hozir: ariza to'ldirilganda mijozning o'zi tayyor xabar bilan sizning Telegramingizga o'tadi.
Bu ham ishlaydi, lekin ariza saqlanmaydi. To'liq avtomatlashtirish uchun:

1. [script.google.com](https://script.google.com) ga kiring → **Новый проект**.
2. `sayt_apps_script.gs` faylining ichidagi hamma matnni nusxalab, u yerga qo'ying.
3. Yuqoridagi uch qatorni to'ldiring:
   - `BOT_TOKEN` — Telegram botingiz tokeni (@BotFather → `/mytoken`);
   - `CHAT_ID` — o'z ID raqamingiz (@userinfobot ga yozing, u raqam beradi);
   - `JADVAL_ID` — arizalar jadvalga ham yozilishini istasangiz, Google Sheets
     havolasidagi uzun kod. Kerak bo'lmasa bo'sh qoldiring.
4. **Развернуть → Новое развёртывание → Веб-приложение**:
   - *Запуск от имени*: **Я**
   - *У кого есть доступ*: **Все** (shart, aks holda sayt ulana olmaydi)
5. Chiqqan `https://script.google.com/macros/s/.../exec` havolasini nusxalang.
6. `docs/js/sozlama.js` dagi `apps_script: ""` ichiga qo'ying.

Tekshirish: skript muharririda `sinov` funksiyasini ishga tushiring —
Telegramingizga sinov arizasi kelishi kerak.

---

## 5. Oldindan to'lov havolasi

Payme yoki Click shaxsiy kabinetingizda **to'lov havolasi** (платёжная ссылка) yarating,
summani 50 000 so'm qilib belgilang va havolani `docs/js/sozlama.js` dagi
`payme: ""` ichiga qo'ying.

Havola bo'sh qolsa, to'lov tugmasi ko'rinmaydi — ariza baribir sizga keladi.

---

## 6. Saytni internetga chiqarish (GitHub Pages)

1. Bu papkani GitHub'ga yuklang (yoki mavjud repozitoriyga push qiling).
2. GitHub'da repozitoriya → **Settings** → chap menyuda **Pages**.
3. *Source*: **Deploy from a branch**.
4. *Branch*: **main**, papka: **/docs** → **Save**.
5. 1–2 daqiqadan keyin sayt shu manzilda ochiladi:
   `https://<foydalanuvchi-nomingiz>.github.io/<repozitoriya-nomi>/`

### O'z domeningizni ulash (masalan sofia-expert.uz)

1. Domen sotib olgan joyda DNS sozlamalariga kiring.
2. `A` yozuvlari qo'shing: `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, `185.199.111.153`.
3. GitHub → Settings → Pages → **Custom domain** ga domeningizni yozing.
4. **Enforce HTTPS** katagini belgilang (sertifikat 15–30 daqiqada tayyor bo'ladi).

---

## Tez-tez so'raladigan savollar

**Matnni qanday o'zgartiraman?**
`docs/index.html` da har bir matn ikki marta yozilgan:
`data-uz="o'zbekcha"` va `data-ru="ruscha"`. Ikkalasini ham o'zgartiring,
aks holda bir tilda eski matn qoladi.

**Yangi savol (FAQ) qo'shish**
`<details>` dan `</details>` gacha bo'lgan blokni nusxalang va matnini almashtiring.

**Rangni o'zgartirish**
`docs/css/sayt.css` faylining eng boshida rang kodlari turadi:

- `--iliq-1`, `--iliq-2`, `--iliq-3` — orqa fondagi iliq oq gradient;
- `--oltin` — logodagi atirgul-oltin rang (chiziqlar, nuqtalar, ramkalar);
- `--oltin-tugma` — tugmalar rangi;
- `--oltin-yorug` — qora panellardagi oltin urg'u;
- `--emal` — qora panellar.

Bittasini o'zgartirsangiz, butun sayt bo'ylab o'zgaradi.

**Saytni kompyuterda ko'rish**
Shu papkada buyruq satrini oching va yozing:

```bash
python -m http.server 8777 --directory docs
```

Keyin brauzerda `http://localhost:8777` ni oching.

---

## Nima haqiqiy, nima o'rnini to'ldirish kerak

Saytda yozilganlar sizning so'zlaringizdan olingan va to'g'ri:
oliy farmatsevtik ta'lim, chet elda olingan metodika, dars berganlik,
integrativ yondashuv, individual reja, Telegram kanaldagi ilmiy manbalar.

**O'ylab topilmagan, lekin hali bo'sh** — siz to'ldirasiz:

- [x] Surat (`docs/rasm/sofia.jpg`) — qo'yildi
- [x] Logo (`docs/rasm/logo.png`, `logo-oq.png`) — qo'yildi
- [ ] Telefon raqam
- [ ] Kabinet manzili va ish vaqti
- [ ] Haqiqiy narxlar (hozirgilari taxminiy)
- [ ] Payme/Click havolasi
- [ ] Apps Script havolasi

Saytda mijozlar sharhi, "oldin/keyin" suratlari, tajriba yillari va
sertifikat nomlari **ataylab yozilmagan** — bular haqiqiy bo'lishi kerak.
Qo'shmoqchi bo'lsangiz, ayting, joyini tayyorlab beraman.
