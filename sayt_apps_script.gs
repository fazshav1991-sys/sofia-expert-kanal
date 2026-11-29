/**
 * SOFIA EXPERT — saytdagi arizalarni Telegramga yuboruvchi skript
 * ---------------------------------------------------------------
 * Bu fayl GitHub'da emas, Google serverida ishlaydi.
 * O'rnatish qadamlari TOLDIRISH.md faylida yozilgan.
 */

// 1. Bot tokeni (BotFather bergan) — @BotFather > /mytoken
const BOT_TOKEN = "BU_YERGA_BOT_TOKENI";

// 2. Arizalar kimga kelsin. O'z ID raqamingizni @userinfobot dan oling.
const CHAT_ID = "BU_YERGA_CHAT_ID";

// 3. Arizalar jadvalga ham yozilsinmi? Google Sheets havolasidagi uzun ID.
//    Kerak bo'lmasa, bo'sh qoldiring: ""
const JADVAL_ID = "";


function doPost(e) {
  try {
    const d = (e && e.parameter) ? e.parameter : {};

    const matn =
      "🔵 *Yangi ariza*\n\n" +
      "*Ism:* " + (d.ism || "—") + " " + (d.familiya || "") + "\n" +
      "*Telefon:* `" + (d.telefon || "—") + "`\n" +
      "*Yo'nalish:* " + (d.xizmat || "—") + "\n" +
      "*Qulay vaqt:* " + (d.vaqt || "—") + "\n" +
      (d.izoh ? "*Izoh:* " + d.izoh + "\n" : "") +
      "\n_Sayt tili: " + (d.til || "-") + " · " + (d.sana || "") + "_";

    UrlFetchApp.fetch("https://api.telegram.org/bot" + BOT_TOKEN + "/sendMessage", {
      method: "post",
      payload: {
        chat_id: CHAT_ID,
        text: matn,
        parse_mode: "Markdown"
      },
      muteHttpExceptions: true
    });

    if (JADVAL_ID) {
      const varaq = SpreadsheetApp.openById(JADVAL_ID).getSheets()[0];
      if (varaq.getLastRow() === 0) {
        varaq.appendRow(["Sana", "Ism", "Familiya", "Telefon", "Yo'nalish", "Qulay vaqt", "Izoh", "Til"]);
      }
      varaq.appendRow([
        d.sana || new Date(), d.ism || "", d.familiya || "", d.telefon || "",
        d.xizmat || "", d.vaqt || "", d.izoh || "", d.til || ""
      ]);
    }

    return javob({ ok: true });
  } catch (xato) {
    return javob({ ok: false, xato: String(xato) });
  }
}

function doGet() {
  return javob({ ok: true, holat: "ishlayapti" });
}

function javob(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Sinov uchun: bu funksiyani skript muharririda ishga tushiring. */
function sinov() {
  doPost({ parameter: {
    ism: "Sinov", familiya: "Arizasi", telefon: "+998 90 000 00 00",
    xizmat: "Konsultatsiya", vaqt: "Ertalab", izoh: "", til: "uz",
    sana: new Date().toLocaleString("ru-RU")
  }});
}
