/* ============================================================
   Sofia Mulladjanova — sayt mantig'i
   Bu faylni tahrirlash shart emas. Sozlamalar: js/sozlama.js
   ============================================================ */
(function () {
  "use strict";

  var S = (typeof SOZLAMA !== "undefined") ? SOZLAMA : {};
  var html = document.documentElement;
  var TIL_KALIT = "sofia-til";

  /* JS ishlayotganini belgilaymiz — animatsiyalar faqat shunda yashirin boshlanadi */
  html.classList.add("js");

  /* ---------- raqamni chiroyli yozish: 150000 -> 150 000 ---------- */
  function raqam(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  /* ============================================================
     1. TIL
     ============================================================ */
  function tilniQoy(til) {
    html.setAttribute("data-til", til);
    html.setAttribute("lang", til);

    document.querySelectorAll("[data-uz]").forEach(function (el) {
      var m = el.getAttribute("data-" + til);
      if (m !== null) el.textContent = m;
    });
    document.querySelectorAll("[data-uz-ph]").forEach(function (el) {
      var m = el.getAttribute("data-" + til + "-ph");
      if (m !== null) el.setAttribute("placeholder", m);
    });

    document.querySelectorAll(".til button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-tanla") === til ? "true" : "false");
    });

    sozlamaniQoy(til);
    try { localStorage.setItem(TIL_KALIT, til); } catch (e) {}
  }

  document.querySelectorAll(".til button").forEach(function (b) {
    b.addEventListener("click", function () { tilniQoy(b.getAttribute("data-tanla")); });
  });

  /* ============================================================
     2. SOZLAMALARNI SAHIFAGA QO'YISH
     ============================================================ */
  function matn(sel, qiymat) {
    if (!qiymat) return;
    document.querySelectorAll(sel).forEach(function (el) { el.textContent = qiymat; });
  }
  function havola(sel, qiymat) {
    if (!qiymat) return;
    document.querySelectorAll(sel).forEach(function (el) { el.setAttribute("href", qiymat); });
  }

  function sozlamaniQoy(til) {
    if (S.telefon) {
      matn('[data-sozlama="telefon"]', S.telefon);
      havola('[data-sozlama="telefon-havola"]', "tel:" + S.telefon.replace(/[^\d+]/g, ""));
    }
    havola('[data-sozlama="telegram-havola"]', S.telegram);
    havola('[data-sozlama="instagram-havola"]', S.instagram);
    if (S.manzil && S.manzil[til])       matn('[data-sozlama="manzil"]', S.manzil[til]);
    if (S.ish_vaqti && S.ish_vaqti[til]) matn('[data-sozlama="ish-vaqti"]', S.ish_vaqti[til]);
    if (S.konsultatsiya_narxi)           matn("[data-narx-konsultatsiya]", raqam(S.konsultatsiya_narxi));
  }

  /* ============================================================
     3. BOSHLANG'ICH HOLAT
     ============================================================ */
  var saqlangan = null;
  try { saqlangan = localStorage.getItem(TIL_KALIT); } catch (e) {}
  if (!saqlangan) {
    saqlangan = /^ru\b/i.test(navigator.language || "") ? "ru" : "uz";
  }
  tilniQoy(saqlangan);

  var yil = document.getElementById("yil");
  if (yil) yil.textContent = new Date().getFullYear();

  /* surat yo'q bo'lsa, medalyon o'z o'rnini ko'rsatadi */
  var disk = document.getElementById("surat");
  if (disk) {
    var rasm = disk.querySelector("img");
    var yoq = function () { disk.setAttribute("data-surat", "yoq"); };
    if (rasm.complete && rasm.naturalWidth === 0) yoq();
    rasm.addEventListener("error", yoq);
  }

  /* ============================================================
     4. HARAKAT — chiziq chiziladi (bitta grammatika)
     ============================================================ */
  var tinch = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 4a. Bloklar ekranga kirganda ochilib keladi.
        Sahifa birdan pastga sakrasa ham, o'tib ketilgan bloklar ochiq qoladi. */
  (function () {
    var kelgan = Array.prototype.slice.call(document.querySelectorAll(".kel"));
    if (!kelgan.length) return;
    if (tinch) {
      kelgan.forEach(function (el) { el.classList.add("bor"); });
      return;
    }
    var kutmoqda = false;
    function tekshir() {
      kutmoqda = false;
      var chegara = window.innerHeight * 1.02, n = 0, qoladi = [];
      kelgan.forEach(function (el) {
        if (el.getBoundingClientRect().top < chegara) {
          var kech = Math.min(n, 5) * 85;
          n++;
          setTimeout(function () { el.classList.add("bor"); }, kech);
        } else {
          qoladi.push(el);
        }
      });
      kelgan = qoladi;
    }
    function soray() { if (!kutmoqda) { kutmoqda = true; requestAnimationFrame(tekshir); } }
    tekshir();
    window.addEventListener("scroll", soray, { passive: true });
    window.addEventListener("resize", soray);
    window.addEventListener("load", soray);
  })();

  /* 4a-2. Yo'nalish chizig'i sahifa bo'ylab to'ladi, bekatlar ketma-ket faollashadi */
  (function () {
    var yol = document.querySelector(".yol");
    var bekatlar = document.querySelectorAll(".bekat");
    if (!yol || !bekatlar.length) return;

    var kutmoqda = false;
    function yangila() {
      kutmoqda = false;
      var balandlik = document.documentElement.scrollHeight - window.innerHeight;
      var ulush = balandlik > 0 ? window.scrollY / balandlik : 0;
      ulush = Math.max(0, Math.min(1, ulush));
      yol.style.setProperty("--ilgari", ulush.toFixed(4));

      var hozirgi = Math.min(bekatlar.length - 1, Math.floor(ulush * bekatlar.length));
      for (var i = 0; i < bekatlar.length; i++) {
        bekatlar[i].setAttribute("data-holat", i < hozirgi ? "otgan" : (i === hozirgi ? "hozir" : "kelasi"));
      }
    }
    function soray() { if (!kutmoqda) { kutmoqda = true; requestAnimationFrame(yangila); } }
    yangila();
    window.addEventListener("scroll", soray, { passive: true });
    window.addEventListener("resize", soray);
  })();

  /* 4b. Narx liniyasi aylantirilganda chiziladi */
  if (!tinch && "IntersectionObserver" in window) {
    var royxatlar = document.querySelectorAll('.xizmatlar[data-chizil="ha"]');
    var chiz = function (ul) {
      var q = ul.getBoundingClientRect();
      var k = (window.innerHeight * 0.82 - q.top) / Math.max(q.height, 1);
      k = Math.max(0, Math.min(1, k));
      ul.style.setProperty("--chizil", (k * 100).toFixed(1) + "%");
    };
    var kuzatuvchi = new IntersectionObserver(function (yozuvlar) {
      yozuvlar.forEach(function (y) { y.target.__korinadi = y.isIntersecting; });
    }, { rootMargin: "100px 0px" });
    royxatlar.forEach(function (ul) { kuzatuvchi.observe(ul); chiz(ul); });

    var kutish = false;
    window.addEventListener("scroll", function () {
      if (kutish) return;
      kutish = true;
      requestAnimationFrame(function () {
        royxatlar.forEach(function (ul) { if (ul.__korinadi) chiz(ul); });
        kutish = false;
      });
    }, { passive: true });
  }

  /* ============================================================
     5. ARIZA FORMASI
     ============================================================ */
  var forma = document.getElementById("ariza");
  if (!forma) return;

  var tugma = forma.querySelector("button.yuborish");
  var umumiyXato = document.getElementById("umumiy-xato");
  var tolovHavola = document.getElementById("tolov-havola");

  var XABAR = {
    xato: {
      uz: "Yuborishda xatolik. Internetni tekshirib, qaytadan urinib ko'ring yoki Telegram orqali yozing.",
      ru: "Ошибка отправки. Проверьте интернет и попробуйте снова или напишите в Telegram."
    },
    rozilik: {
      uz: "Davom etish uchun rozilik katagini belgilang.",
      ru: "Чтобы продолжить, отметьте галочку согласия."
    }
  };
  function til() { return html.getAttribute("data-til") || "uz"; }

  function xatoQoy(maydon, bormi) {
    maydon.setAttribute("data-xato", bormi ? "ha" : "yoq");
  }

  /* "+998" maydon yonida doimiy turadi — foydalanuvchi faqat 9 ta raqam yozadi */
  function telefonRaqamlari(v) {
    var r = String(v).replace(/[^\d]/g, "");
    if (r.length > 9 && r.indexOf("998") === 0) r = r.slice(3); // to'liq raqam qo'yilsa
    return r.slice(0, 9);
  }
  function telefonTogri(v) {
    return telefonRaqamlari(v).length === 9;
  }
  function telefonToliq(v) {
    return "+998 " + telefonRaqamlari(v).replace(/(\d{2})(\d{3})(\d{2})(\d{2})/, "$1 $2 $3 $4");
  }

  var telMaydon = document.getElementById("telefon");
  telMaydon.addEventListener("input", function () {
    var r = telefonRaqamlari(telMaydon.value);
    var chiqish = r.slice(0, 2);
    if (r.length > 2) chiqish += " " + r.slice(2, 5);
    if (r.length > 5) chiqish += " " + r.slice(5, 7);
    if (r.length > 7) chiqish += " " + r.slice(7, 9);
    telMaydon.value = chiqish;
  });

  function tekshir() {
    var xatolar = 0;
    [["ism", 2], ["familiya", 2]].forEach(function (p) {
      var el = document.getElementById(p[0]);
      var yomon = el.value.trim().length < p[1];
      xatoQoy(el.closest(".maydon"), yomon);
      if (yomon) xatolar++;
    });
    var yomonTel = !telefonTogri(telMaydon.value);
    xatoQoy(telMaydon.closest(".maydon"), yomonTel);
    if (yomonTel) xatolar++;
    return xatolar === 0;
  }

  function telegramZaxira(malumot) {
    /* Apps Script sozlanmagan bo'lsa — tayyor xabar bilan Telegramga */
    var matn =
      "Yangi ariza / Новая заявка\n" +
      "Ism: " + malumot.ism + " " + malumot.familiya + "\n" +
      "Telefon: " + malumot.telefon + "\n" +
      "Yo'nalish: " + malumot.xizmat + "\n" +
      "Qulay vaqt: " + malumot.vaqt + "\n" +
      (malumot.izoh ? "Izoh: " + malumot.izoh + "\n" : "") +
      "Sayt tili: " + malumot.til;
    return "https://t.me/" + (S.telegram_shaxsiy || "") + "?text=" + encodeURIComponent(matn);
  }

  function yubor(malumot) {
    if (!S.apps_script) {
      window.open(telegramZaxira(malumot), "_blank", "noopener");
      return Promise.resolve();
    }
    var tana = new URLSearchParams();
    Object.keys(malumot).forEach(function (k) { tana.append(k, malumot[k]); });

    return fetch(S.apps_script, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: tana.toString()
    }).catch(function () {
      /* CORS to'sig'i bo'lsa — so'rov baribir yetib boradi */
      return fetch(S.apps_script, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: tana.toString()
      });
    });
  }

  forma.addEventListener("submit", function (e) {
    e.preventDefault();
    umumiyXato.hidden = true;

    if (!tekshir()) {
      var birinchi = forma.querySelector('.maydon[data-xato="ha"] input');
      if (birinchi) birinchi.focus();
      return;
    }
    if (!document.getElementById("rozi").checked) {
      umumiyXato.textContent = XABAR.rozilik[til()];
      umumiyXato.hidden = false;
      document.getElementById("rozi").focus();
      return;
    }

    var tanlangan = function (id) {
      var s = document.getElementById(id);
      return s.options[s.selectedIndex].textContent.trim();
    };

    var malumot = {
      ism:      document.getElementById("ism").value.trim(),
      familiya: document.getElementById("familiya").value.trim(),
      telefon:  telefonToliq(telMaydon.value),
      xizmat:   tanlangan("xizmat"),
      vaqt:     tanlangan("vaqt"),
      izoh:     document.getElementById("izoh").value.trim(),
      til:      til(),
      sana:     new Date().toLocaleString("ru-RU", { timeZone: "Asia/Tashkent" })
    };

    tugma.disabled = true;
    tugma.setAttribute("data-yuklanmoqda", "ha");

    yubor(malumot)
      .then(function () {
        var sana = document.getElementById("muhr-sana");
        if (sana) {
          var d = new Date();
          sana.textContent = ("0" + d.getDate()).slice(-2) + "." +
                             ("0" + (d.getMonth() + 1)).slice(-2) + "." + d.getFullYear();
        }
        if (S.payme) {
          tolovHavola.setAttribute("href", S.payme);
        } else {
          tolovHavola.style.display = "none";
        }
        forma.setAttribute("data-holat", "tayyor");
        document.getElementById("muhr").scrollIntoView({ behavior: tinch ? "auto" : "smooth", block: "center" });
      })
      .catch(function () {
        umumiyXato.textContent = XABAR.xato[til()];
        umumiyXato.hidden = false;
      })
      .finally(function () {
        tugma.disabled = false;
        tugma.removeAttribute("data-yuklanmoqda");
      });
  });
})();
