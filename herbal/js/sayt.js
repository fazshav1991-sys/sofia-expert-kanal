/* ============================================================
   HERBAL MED — sayt mantiqi
   Bu faylni tahrirlash shart emas. Matnlar index.html da,
   mahsulotlar js/mahsulotlar.js da, aloqa js/sozlama.js da.
   ============================================================ */
(function () {
  "use strict";

  /* sozlama.js va mahsulotlar.js fayllaridagi ma'lumotlar */
  var S  = (typeof SOZLAMA     !== "undefined") ? SOZLAMA     : {};
  var M  = (typeof MAHSULOTLAR !== "undefined") ? MAHSULOTLAR : [];
  var TR = (typeof TURKUMLAR   !== "undefined") ? TURKUMLAR   : {};

  var KALIT = "herbal-til";
  var tinch = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sezgir = window.matchMedia && window.matchMedia("(hover: none)").matches;
  var til = (localStorage.getItem(KALIT) === "ru") ? "ru" : "uz";
  var faol = "hammasi";

  /* ---------- JS ichida yoziladigan matnlar ---------- */
  var T = {
    hammasi:   { uz: "Hammasi",             ru: "Все" },
    buyurtma:  { uz: "Buyurtma",            ru: "Заказать" },
    ochish:    { uz: "Tarkib va me'yor",    ru: "Состав и норма" },
    xususiyat: { uz: "An'anaviy tajribaga ko'ra qo'llab-quvvatlaydi",
                 ru: "По традиционному опыту поддерживает" },
    ishlatish: { uz: "Ishlatish",           ru: "Применение" },
    som:       { uz: "so'm",                ru: "сум" },
    narxYoq:   { uz: "Narxni so'rang",      ru: "Цена по запросу" },
    narxIzoh:  { uz: "Narx qo'ng'iroq paytida aytiladi", ru: "Цену сообщим при звонке" },
    dona:      { uz: "dona",                ru: "шт" },
    tur:       { uz: "tur",                 ru: "вида" },
    yoq:       { uz: "Bu turkumda hozircha mahsulot yo'q", ru: "В этой категории пока нет продуктов" },
    tanla:     { uz: "— Mahsulotni tanlang —", ru: "— Выберите продукт —" },
    namuna:    { uz: "Namuna",              ru: "Образец" },
    bepul:     { uz: "bepul",               ru: "бесплатно" },
    yetkazish: { uz: "Yetkazib berish",     ru: "Доставка" },
    yetkNomalum:{ uz: "yetkazib berish narxi qo'ng'iroq paytida aytiladi",
                  ru: "стоимость доставки сообщим при звонке" },
    yuborish:  { uz: "Yuborilmoqda…",       ru: "Отправка…" },
    xato:      { uz: "Yuborilmadi. Iltimos, telefon orqali bog'laning.", ru: "Не отправлено. Пожалуйста, свяжитесь по телефону." },
    nusxa:     { uz: "Buyurtma matni Telegram oynasiga yozib qo'yildi — faqat yuborish tugmasini bosing.",
                 ru: "Текст заказа подставлен в окно Telegram — осталось нажать отправку." },
    lenta: {
      uz: ["O'simlik asosida", "Tarkibi ochiq yozilgan", "Toshkent bo'ylab yetkazib berish",
           "Oldindan to'lovsiz", "Ikki tilda", "Health Care With Herbal Medicine"],
      ru: ["На растительной основе", "Состав указан полностью", "Доставка по Ташкенту",
           "Без предоплаты", "На двух языках", "Health Care With Herbal Medicine"]
    }
  };

  /* ---------- yordamchilar ---------- */
  function q(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function raqam(n) { return Number(n || 0).toLocaleString("ru-RU").replace(/ /g, " "); }
  function pul(n) { return raqam(n) + " " + T.som[til]; }
  function ikki(o) { return (o && (o[til] || o.uz)) || ""; }
  function el(id) { return document.getElementById(id); }

  /* ---------- turkum belgilari ---------- */
  var BELGI = {
    sirop: '<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">' +
          '<path d="M41 10h18v12l10 12v52a4 4 0 01-4 4H35a4 4 0 01-4-4V34l10-12V10z" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/>' +
          '<path d="M31 56h38v26a4 4 0 01-4 4H35a4 4 0 01-4-4V56z" fill="currentColor" opacity=".45"/>' +
          '<path d="M38 8h24" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>',

    tabletka: '<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">' +
          '<circle cx="50" cy="50" r="30" stroke="currentColor" stroke-width="3.4"/>' +
          '<path d="M30 50h40" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>' +
          '<path d="M50 20a30 30 0 010 60z" fill="currentColor" opacity=".35"/></svg>',

    choy: '<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">' +
          '<path d="M50 92V38" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>' +
          '<path d="M50 38c0-16 11-26 29-26 0 16-11 26-29 26z" fill="currentColor"/>' +
          '<path d="M50 60c0-13-10-22-24-22 0 13 10 22 24 22z" fill="currentColor" opacity=".7"/>' +
          '<path d="M50 78c0-11 8-19 21-19 0 11-8 19-21 19z" fill="currentColor" opacity=".5"/></svg>',

    asal: '<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">' +
          '<path d="M50 14l16 9v18l-16 9-16-9V23z" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/>' +
          '<path d="M24 54l14 8v16l-14 8-14-8V62z" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round" opacity=".6"/>' +
          '<path d="M76 54l14 8v16l-14 8-14-8V62z" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round" opacity=".6"/>' +
          '<path d="M50 60c5 7 8 11 8 15a8 8 0 01-16 0c0-4 3-8 8-15z" fill="currentColor"/></svg>',

    kapsula: '<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">' +
          '<rect x="16" y="33" width="68" height="34" rx="17" stroke="currentColor" stroke-width="3.4"/>' +
          '<path d="M50 33v34" stroke="currentColor" stroke-width="3.4"/>' +
          '<rect x="16" y="33" width="34" height="34" rx="17" fill="currentColor" opacity=".4"/></svg>',

    moy: '<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">' +
          '<path d="M50 12c14 21 23 31 23 42a23 23 0 01-46 0c0-11 9-21 23-42z" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/>' +
          '<path d="M50 52c0-8 6-13 14-13 0 8-6 13-14 13z" fill="currentColor" opacity=".7"/>' +
          '<path d="M50 68c0-7-5-11-12-11 0 7 5 11 12 11z" fill="currentColor" opacity=".5"/></svg>'
  };

  function turlar() {
    return Object.keys(TR).filter(function (k) {
      return M.some(function (m) { return m.turkum === k; });
    });
  }
  function sanog(k) {
    return M.filter(function (m) { return m.turkum === k; }).length;
  }

  /* ============================================================
     1. TIL
     ============================================================ */
  function tilQoy(yangi, saqla) {
    til = (yangi === "ru") ? "ru" : "uz";
    document.documentElement.setAttribute("lang", til);
    document.documentElement.setAttribute("data-til", til);
    if (saqla) { try { localStorage.setItem(KALIT, til); } catch (e) {} }

    var t = (til === "ru") ? "data-ru" : "data-uz";
    Array.prototype.forEach.call(document.querySelectorAll("[data-uz]"), function (n) {
      var v = n.getAttribute(t);
      if (v != null) n.textContent = v;
    });
    var tp = (til === "ru") ? "data-ru-ph" : "data-uz-ph";
    Array.prototype.forEach.call(document.querySelectorAll("[data-uz-ph]"), function (n) {
      var v = n.getAttribute(tp);
      if (v != null) n.setAttribute("placeholder", v);
    });
    Array.prototype.forEach.call(document.querySelectorAll(".til button"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-tanla") === til));
    });

    sozlamaMatn();
    lentaToldir();
    plitaChiz();
    filtrChiz();
    kartaChiz();
    selectToldir();
    hisobla();
    raqamla();
  }

  /* bo'lim raqamlari — yashirilgan bo'lim hisobga olinmaydi */
  function raqamla() {
    var n = 0;
    Array.prototype.forEach.call(document.querySelectorAll(".sarlavha__raqam"), function (e) {
      var bolim = e.closest("section");
      if (bolim && bolim.hidden) return;
      n++;
      e.textContent = ("0" + n).slice(-2);
    });
    var b = el("belgi-buyurtma");
    if (b) {
      var matn = b.getAttribute(til === "ru" ? "data-ru" : "data-uz") || "";
      b.textContent = ("0" + (n + 1)).slice(-2) + " · " + matn;
    }
  }

  /* ============================================================
     2. SOZLAMA FAYLIDAN KELADIGAN MATNLAR
     ============================================================ */
  function telRaqam() { return String(S.telefon || "").replace(/[^\d+]/g, ""); }

  function bepulShart() {
    return til === "ru"
      ? "бесплатная доставка при заказе от " + pul(S.bepul_chegara)
      : pul(S.bepul_chegara) + "dan ortiq buyurtmaga yetkazib berish bepul";
  }

  function yetkazishMatni() {
    var n = S.yetkazish_narxi;
    var p = [ikki(S.yetkazish)];

    if (n === null || n === undefined) {
      /* narx ko'rsatilmaydi */
      if (S.bepul_chegara) p.push(bepulShart());
      p.push(T.yetkNomalum[til]);
    } else if (!n) {
      p.push(T.yetkazish[til] + " — " + T.bepul[til]);
    } else {
      p.push(T.yetkazish[til] + " — " + pul(n));
      if (S.bepul_chegara) p.push(bepulShart());
    }
    return p.join(" · ");
  }

  function sozlamaMatn() {
    var qiymat = {
      telefon_havola:  { href: "tel:" + telRaqam(), matn: S.telefon },
      telefon_ost:     { href: "tel:" + telRaqam(), matn: S.telefon },
      telefon_mobil:   { href: "tel:" + telRaqam() },
      telegram_ost:    { href: S.telegram },
      instagram_ost:   { href: S.instagram },
      ish_vaqti_qator: { matn: ikki(S.ish_vaqti) },
      ish_vaqti_ost:   { matn: ikki(S.ish_vaqti) },
      manzil_qator:    { matn: ikki(S.manzil) },
      yetkazish_qator: { matn: yetkazishMatni() },
      yetkazish_javob: { matn: yetkazishMatni() }
    };

    Array.prototype.forEach.call(document.querySelectorAll("[data-maydon]"), function (n) {
      var k = qiymat[n.getAttribute("data-maydon")];
      if (!k) return;
      if (k.href) n.setAttribute("href", k.href);
      if (k.matn) {
        /* ichidagi belgini saqlab, faqat matnni almashtiramiz */
        var svg = n.querySelector("svg");
        n.textContent = k.matn;
        if (svg) n.insertBefore(svg, n.firstChild);
      }
    });
  }

  /* ============================================================
     3. YUGURUVCHI LENTA
     ============================================================ */
  function lentaToldir() {
    var royxat = T.lenta[til] || T.lenta.uz;
    var h = royxat.map(function (s) { return "<span>" + q(s) + "</span>"; }).join("");
    ["lenta-1", "lenta-2"].forEach(function (id) {
      var n = el(id);
      if (n) n.innerHTML = h + h;
    });
  }

  /* ============================================================
     4. TURKUM PLITALARI
     ============================================================ */
  function plitaChiz() {
    var idish = el("plitalar");
    if (!idish) return;
    idish.innerHTML = turlar().map(function (k) {
      return '<button type="button" class="plita" data-turkum="' + q(k) + '">' +
               '<span class="plita__belgi">' + (BELGI[k] || BELGI.choy) + '</span>' +
               '<span>' +
                 '<span class="plita__nom">' + q(ikki(TR[k])) + '</span>' +
                 '<span class="plita__son">' + sanog(k) + " " + q(T.tur[til]) + '</span>' +
               '</span>' +
             '</button>';
    }).join("");
  }

  /* ============================================================
     5. FILTR
     ============================================================ */
  function filtrChiz() {
    var idish = el("filtr");
    if (!idish) return;
    var h = '<button type="button" data-turkum="hammasi" aria-pressed="' + (faol === "hammasi") + '">' +
            q(T.hammasi[til]) + '<span class="filtr__son">' + M.length + '</span></button>';
    turlar().forEach(function (k) {
      h += '<button type="button" data-turkum="' + q(k) + '" aria-pressed="' + (faol === k) + '">' +
           q(ikki(TR[k])) + '<span class="filtr__son">' + sanog(k) + '</span></button>';
    });
    idish.innerHTML = h;
  }

  /* ============================================================
     6. MAHSULOT KARTALARI
     ============================================================ */
  function kartaHTML(m) {
    var asal = (m.turkum === "asal");
    var rasm = m.rasm
      ? '<img src="' + q(m.rasm) + '" alt="' + q(ikki(m.nom)) + '" loading="lazy">'
      : (BELGI[m.turkum] || BELGI.choy);
    var tarkib = (m.tarkib && (m.tarkib[til] || m.tarkib.uz)) || [];
    var xus = (m.xususiyat && (m.xususiyat[til] || m.xususiyat.uz)) || [];
    var xusHTML = xus.length
      ? '<p class="karta__yorliq">' + q(T.xususiyat[til]) + '</p><ul class="karta__xus">' +
        xus.map(function (x) { return "<li>" + q(x) + "</li>"; }).join("") + "</ul>"
      : "";

    return '' +
    '<article class="karta kel' + (asal ? " karta--asal" : "") + '" data-turkum="' + q(m.turkum) + '">' +
      '<div class="karta__rasm">' + rasm +
        '<span class="karta__turkum">' + q(ikki(TR[m.turkum]) || m.turkum) + '</span>' +
      '</div>' +
      '<div class="karta__tana">' +
        (m.namuna ? '<span class="namuna">' + q(T.namuna[til]) + '</span>' : "") +
        '<h3 class="karta__nom">' + q(ikki(m.nom)) + '</h3>' +
        (m.latin ? '<div class="karta__latin">' + q(m.latin) + '</div>' : "") +
        '<p class="karta__izoh">' + q(ikki(m.izoh)) + '</p>' +
        '<span class="karta__hajm">' + q(ikki(m.hajm)) + '</span>' +
      '</div>' +
      '<details class="karta__oyna">' +
        '<summary><span>' + q(T.ochish[til]) + '</span><i aria-hidden="true"></i></summary>' +
        '<ul>' + tarkib.map(function (x) { return "<li>" + q(x) + "</li>"; }).join("") + '</ul>' +
        xusHTML +
        (m.ishlatish ? '<p class="karta__ishlat"><b>' + q(T.ishlatish[til]) + ':</b> ' +
                        q(ikki(m.ishlatish)) + '</p>' : "") +
      '</details>' +
      '<div class="karta__ost">' +
        (m.narx
          ? '<div class="karta__narx">' + raqam(m.narx) + '<small>' + q(T.som[til]) + '</small></div>'
          : '<div class="karta__narx karta__narx--yoq">' + q(T.narxYoq[til]) + '</div>') +
        '<button type="button" class="tugma tugma--kichik" data-ol="' + q(m.id) + '">' +
          q(T.buyurtma[til]) + '</button>' +
      '</div>' +
    '</article>';
  }

  function kartaChiz() {
    var idish = el("panjara");
    if (!idish) return;
    var royxat = M.filter(function (m) { return faol === "hammasi" || m.turkum === faol; });
    idish.innerHTML = royxat.length
      ? royxat.map(kartaHTML).join("")
      : '<div class="bosh-yoq">' + q(T.yoq[til]) + "</div>";
    qiyalikUlash();
    kuzat();
  }

  /* ============================================================
     7. FORMADAGI MAHSULOT RO'YXATI VA SUMMA
     ============================================================ */
  function selectToldir() {
    var s = el("mahsulot");
    if (!s) return;
    var eski = s.value;
    var h = '<option value="">' + q(T.tanla[til]) + "</option>";
    turlar().forEach(function (k) {
      h += '<optgroup label="' + q(ikki(TR[k])) + '">';
      M.filter(function (m) { return m.turkum === k; }).forEach(function (m) {
        h += '<option value="' + q(m.id) + '">' + q(ikki(m.nom)) +
             (m.narx ? " · " + q(pul(m.narx)) : "") + "</option>";
      });
      h += "</optgroup>";
    });
    s.innerHTML = h;
    if (eski) s.value = eski;
  }

  function topMahsulot(id) {
    for (var i = 0; i < M.length; i++) if (M[i].id === id) return M[i];
    return null;
  }

  function hisobla() {
    var jamiEl = el("jami");
    if (!jamiEl) return;
    var izohEl = el("jami-izoh");
    var m = topMahsulot(el("mahsulot") ? el("mahsulot").value : "");
    var soni = Math.max(1, Math.min(99, parseInt(el("soni") ? el("soni").value : 1, 10) || 1));

    if (!m) {
      jamiEl.textContent = "—";
      if (izohEl) izohEl.textContent = "";
      return;
    }

    /* narx hali kiritilmagan bo'lsa */
    if (!m.narx) {
      jamiEl.textContent = T.narxYoq[til];
      if (izohEl) izohEl.textContent = T.narxIzoh[til];
      return;
    }

    var mahsulotJami = m.narx * soni;
    var n = S.yetkazish_narxi;
    /* null bo'lsa — yetkazish narxi noma'lum, summaga qo'shilmaydi */
    var yetk = (n === null || n === undefined) ? null : Number(n || 0);
    if (S.bepul_chegara && mahsulotJami >= S.bepul_chegara) yetk = 0;

    jamiEl.textContent = pul(mahsulotJami + (yetk || 0));
    if (izohEl) {
      var qator;
      if (yetk === 0) qator = T.yetkazish[til] + " — " + T.bepul[til];
      else if (yetk === null) qator = T.yetkNomalum[til];
      else qator = T.yetkazish[til] + " " + pul(yetk);
      izohEl.textContent = raqam(m.narx) + " × " + soni + " " + T.dona[til] + " · " + qator;
    }
  }

  /* ============================================================
     8. TELEFON RAQAM
     ============================================================ */
  function telRaqamlar(v) { return String(v || "").replace(/\D/g, ""); }
  function telTogri(v) {
    var r = telRaqamlar(v);
    if (r.indexOf("998") === 0) r = r.slice(3);
    return r.length === 9;
  }
  function telToliq(v) {
    var r = telRaqamlar(v);
    if (r.indexOf("998") === 0) r = r.slice(3);
    if (r.length !== 9) return String(v || "").trim();
    return "+998 " + r.slice(0, 2) + " " + r.slice(2, 5) + " " + r.slice(5, 7) + " " + r.slice(7, 9);
  }

  /* ============================================================
     9. FORMANI YUBORISH
     ============================================================ */
  function xatoQoy(maydon, bor) {
    if (maydon) maydon.classList.toggle("maydon--xato", !!bor);
  }

  function tekshir() {
    var xato = 0, yomon;

    yomon = !el("mahsulot").value;
    xatoQoy(el("m-mahsulot"), yomon); if (yomon) xato++;

    var soni = parseInt(el("soni").value, 10);
    yomon = !(soni >= 1 && soni <= 99);
    xatoQoy(el("m-soni"), yomon); if (yomon) xato++;

    yomon = el("shahar").value.trim().length < 2;
    xatoQoy(el("m-shahar"), yomon); if (yomon) xato++;

    yomon = el("ism").value.trim().length < 3;
    xatoQoy(el("m-ism"), yomon); if (yomon) xato++;

    yomon = !telTogri(el("tel").value);
    xatoQoy(el("m-telefon"), yomon); if (yomon) xato++;

    return xato === 0;
  }

  function xabarMatni(d) {
    return (S.brend || "HERBAL MED") + " — yangi buyurtma / новый заказ\n\n" +
      "Mahsulot / Продукт: " + d.mahsulot + "\n" +
      "Soni / Кол-во: " + d.soni + "\n" +
      "Jami / Итого: " + d.jami + "\n\n" +
      "Ism / Имя: " + d.ism + "\n" +
      "Telefon: " + d.telefon + "\n" +
      "Shahar / Город: " + d.shahar + "\n" +
      (d.izoh ? "Izoh / Комментарий: " + d.izoh + "\n" : "") +
      "\n(" + d.til + " · " + d.sana + ")";
  }

  function yubor(d) {
    if (!S.apps_script) {
      var url = "https://t.me/" + (S.telegram_shaxsiy || "") +
                "?text=" + encodeURIComponent(xabarMatni(d));
      window.open(url, "_blank", "noopener");
      return Promise.resolve("telegram");
    }
    var tana = new URLSearchParams();
    Object.keys(d).forEach(function (k) { tana.append(k, d[k]); });

    return fetch(S.apps_script, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: tana.toString()
    }).catch(function () {
      return fetch(S.apps_script, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: tana.toString()
      });
    });
  }

  /* ============================================================
     10. KO'RINISH, RAQAMLAR, PARALLAKS
     ============================================================ */
  function kuzat() {
    if (tinch) {
      Array.prototype.forEach.call(document.querySelectorAll(".kel"), function (n) {
        n.classList.add("kor");
      });
      sanoq();
      return;
    }
    var chegara = window.innerHeight - 70;
    var kechik = 0;
    Array.prototype.forEach.call(document.querySelectorAll(".kel:not(.kor)"), function (n) {
      if (n.getBoundingClientRect().top < chegara) {
        n.style.transitionDelay = (kechik * 70) + "ms";
        n.classList.add("kor");
        kechik++;
        if (kechik > 7) kechik = 7;
      }
    });
    sanoq();
  }

  function sanoq() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-son]"), function (n) {
      if (n.getAttribute("data-sanaldi")) return;
      if (n.getBoundingClientRect().top > window.innerHeight - 40) return;
      n.setAttribute("data-sanaldi", "ha");

      var nishon = parseInt(n.getAttribute("data-son"), 10) || 0;
      if (tinch || nishon < 2) { n.textContent = String(nishon); return; }

      var boshi = null, davom = 1000, tugadi = false;
      function qadam(vaqt) {
        if (tugadi) return;
        if (boshi === null) boshi = vaqt;
        var k = Math.min(1, (vaqt - boshi) / davom);
        n.textContent = String(Math.round(nishon * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(qadam); else tugadi = true;
      }
      requestAnimationFrame(qadam);
      setTimeout(function () { tugadi = true; n.textContent = String(nishon); }, 1600);
    });
  }

  var doglar = [];
  function oqimVaNaqsh() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;

    var chiziq = el("oqim");
    if (chiziq) {
      var uzunlik = (document.documentElement.scrollHeight - window.innerHeight) || 1;
      chiziq.style.transform = "scaleX(" + Math.min(1, Math.max(0, y / uzunlik)) + ")";
    }

    if (!tinch && y < window.innerHeight * 1.4) {
      doglar.forEach(function (p) {
        p.n.style.setProperty("--sy", (y * p.t).toFixed(1) + "px");
      });
      var medal = document.querySelector(".medal");
      if (medal) medal.style.setProperty("--sy", (y * -0.06).toFixed(1) + "px");
    }
  }

  /* sichqoncha ortidan yengil siljish */
  function sichqon() {
    if (tinch || sezgir) return;
    var bosh = el("bosh");
    if (!bosh) return;
    var band = false, mx = 0, my = 0;

    bosh.addEventListener("mousemove", function (e) {
      var r = bosh.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
      if (band) return;
      band = true;
      requestAnimationFrame(function () {
        Array.prototype.forEach.call(bosh.querySelectorAll(".dog"), function (n, i) {
          var k = (i + 1) * 14;
          n.style.setProperty("--mx", (mx * k).toFixed(1) + "px");
          n.style.setProperty("--my", (my * k).toFixed(1) + "px");
        });
        var medal = bosh.querySelector(".medal");
        if (medal) {
          medal.style.setProperty("--mx", (mx * -18).toFixed(1) + "px");
          medal.style.setProperty("--my", (my * -14).toFixed(1) + "px");
        }
        band = false;
      });
    });
  }

  /* kartalarning 3D qiyaligi */
  function qiyalikUlash() {
    if (tinch || sezgir) return;
    Array.prototype.forEach.call(document.querySelectorAll(".karta"), function (k) {
      if (k.getAttribute("data-qiya")) return;
      k.setAttribute("data-qiya", "ha");

      k.addEventListener("mousemove", function (e) {
        var r = k.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        k.style.transform =
          "perspective(900px) rotateX(" + (-y * 5).toFixed(2) + "deg) rotateY(" +
          (x * 6).toFixed(2) + "deg) translate3d(0,-6px,0)";
      });
      k.addEventListener("mouseleave", function () { k.style.transform = ""; });
    });
  }

  /* ============================================================
     11. TARGET REKLAMA KUZATUVI (Meta Pixel)
     sozlama.js dagi meta_piksel to'ldirilgandagina ishlaydi.
     ============================================================ */
  function pikselYukla() {
    var id = String(S.meta_piksel || "").trim();
    if (!id || window.fbq) return;

    /* Meta tomonidan berilgan standart kod */
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = true; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

    window.fbq("init", id);
    window.fbq("track", "PageView");
  }

  function hodisa(nom) {
    if (window.fbq) { try { window.fbq("track", nom); } catch (e) {} }
  }

  /* ============================================================
     12. ULASH
     ============================================================ */
  function turkumTanla(k, suril) {
    faol = k;
    filtrChiz();
    kartaChiz();
    if (suril) {
      var b = el("mahsulotlar");
      if (b) b.scrollIntoView({ behavior: tinch ? "auto" : "smooth", block: "start" });
    }
  }

  function ulash() {
    Array.prototype.forEach.call(document.querySelectorAll(".til button"), function (b) {
      b.addEventListener("click", function () { tilQoy(b.getAttribute("data-tanla"), true); });
    });

    var p = el("plitalar");
    if (p) p.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-turkum]");
      if (b) turkumTanla(b.getAttribute("data-turkum"), true);
    });

    var f = el("filtr");
    if (f) f.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-turkum]");
      if (b) turkumTanla(b.getAttribute("data-turkum"), false);
    });

    var pan = el("panjara");
    if (pan) pan.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-ol]");
      if (!b) return;
      var s = el("mahsulot");
      if (s) s.value = b.getAttribute("data-ol");
      hisobla();
      var bolim = el("buyurtma");
      if (bolim) bolim.scrollIntoView({ behavior: tinch ? "auto" : "smooth", block: "start" });
      setTimeout(function () {
        var ism = el("ism");
        if (ism && !ism.value) ism.focus({ preventScroll: true });
      }, tinch ? 0 : 700);
    });

    ["mahsulot", "soni"].forEach(function (id) {
      var n = el(id);
      if (!n) return;
      n.addEventListener("input", function () { hisobla(); xatoQoy(el("m-" + id), false); });
      n.addEventListener("change", hisobla);
    });

    [["ism", "m-ism"], ["tel", "m-telefon"], ["shahar", "m-shahar"]].forEach(function (par) {
      var n = el(par[0]);
      if (n) n.addEventListener("input", function () { xatoQoy(el(par[1]), false); });
    });

    var tel = el("tel");
    if (tel) tel.addEventListener("blur", function () {
      if (tel.value.trim()) tel.value = telToliq(tel.value);
    });

    var forma = el("forma");
    var qobiq = el("forma-qobiq");
    var tugma = el("yubor");

    if (forma) forma.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!tekshir()) {
        var birinchi = forma.querySelector(".maydon--xato input, .maydon--xato select");
        if (birinchi) birinchi.focus();
        return;
      }

      var m = topMahsulot(el("mahsulot").value);
      var soni = Math.max(1, Math.min(99, parseInt(el("soni").value, 10) || 1));
      var d = {
        mahsulot: ikki(m.nom) + " (" + ikki(m.hajm) + ")",
        soni:     String(soni),
        ism:      el("ism").value.trim(),
        telefon:  telToliq(el("tel").value),
        shahar:   el("shahar").value.trim(),
        izoh:     el("izoh").value.trim(),
        jami:     el("jami").textContent,
        til:      til,
        sana:     new Date().toLocaleString("ru-RU", { timeZone: "Asia/Tashkent" })
      };

      var eskiMatn = tugma.textContent;
      tugma.disabled = true;
      tugma.textContent = T.yuborish[til];

      yubor(d)
        .then(function (usul) {
          hodisa("Lead");
          if (qobiq) qobiq.classList.add("forma--yuborildi");
          var izoh = qobiq ? qobiq.querySelector(".muhr p") : null;
          if (izoh && usul === "telegram") izoh.textContent = T.nusxa[til];
          if (qobiq) qobiq.scrollIntoView({ behavior: tinch ? "auto" : "smooth", block: "center" });
        })
        .catch(function () { alert(T.xato[til] + "\n" + (S.telefon || "")); })
        .then(function () {
          tugma.disabled = false;
          tugma.textContent = eskiMatn;
        });
    });

    var yana = el("yana");
    if (yana) yana.addEventListener("click", function () {
      if (qobiq) qobiq.classList.remove("forma--yuborildi");
      if (forma) forma.reset();
      hisobla();
      var s = el("mahsulot");
      if (s) s.focus();
    });

    /* skroll: bitta rAF ichida */
    var tezlik = [0.14, -0.10, 0.2];
    Array.prototype.forEach.call(document.querySelectorAll(".bosh .dog"), function (n, i) {
      doglar.push({ n: n, t: tezlik[i % tezlik.length] });
    });

    var band = false;
    function skroll() {
      if (band) return;
      band = true;
      requestAnimationFrame(function () {
        kuzat();
        oqimVaNaqsh();
        band = false;
      });
    }
    window.addEventListener("scroll", skroll, { passive: true });
    window.addEventListener("resize", skroll);

    sichqon();
  }

  /* ---------- summa ostidagi izoh qatori ---------- */
  function jamiIzoh() {
    var qator = document.querySelector(".forma__jami");
    if (!qator || el("jami-izoh")) return;
    var n = document.createElement("div");
    n.id = "jami-izoh";
    qator.parentNode.insertBefore(n, qator.nextSibling);
  }

  /* ---------- boshlash ---------- */
  /* mahsulot kam bo'lsa — turkum plitalari va filtr keraksiz */
  function kamMahsulot() {
    var kam = M.length < 5;
    var bolim = el("turkumlar");
    if (bolim) bolim.hidden = kam;
    var f = el("filtr");
    if (f) f.hidden = kam;
    var havola = document.querySelector('a[href="#turkumlar"]');
    if (havola && havola.parentElement) havola.parentElement.hidden = kam;
    var pan = el("panjara");
    if (pan) {
      if (M.length < 4) pan.setAttribute("data-kam", "");
      else pan.removeAttribute("data-kam");
    }
    if (kam) faol = "hammasi";
  }

  function boshla() {
    jamiIzoh();
    pikselYukla();
    kamMahsulot();

    var sm = el("son-mahsulot");
    if (sm) sm.setAttribute("data-son", String(M.length));
    var st = el("son-turkum");
    if (st) st.setAttribute("data-son", String(turlar().length));

    ulash();
    tilQoy(til, false);
    kuzat();
    oqimVaNaqsh();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boshla);
  } else {
    boshla();
  }
})();
