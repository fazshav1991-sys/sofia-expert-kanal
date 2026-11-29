/**
 * HERBAL MED — saytdagi buyurtmalarni Telegramga yuboruvchi skript
 * ----------------------------------------------------------------
 * Bu fayl GitHub'da emas, Google serverida ishlaydi.
 * O'rnatish qadamlari HERBAL_TOLDIRISH.md faylining 4-bo'limida.
 */

// 1. Bot tokeni — @BotFather > /mytoken
const BOT_TOKEN = "BU_YERGA_BOT_TOKENI";

// 2. Buyurtmalar kimga kelsin. O'z ID raqamingizni @userinfobot dan oling.
const CHAT_ID = "BU_YERGA_CHAT_ID";

// 3. Buyurtmalar jadvalga ham yozilsinmi? Google Sheets havolasidagi uzun ID.
//    Kerak bo'lmasa bo'sh qoldiring: ""
const JADVAL_ID = "";


function doPost(e) {
  try {
    const d = (e && e.parameter) ? e.parameter : {};

    const matn =
      "🌿 *HERBAL MED — yangi buyurtma*\n\n" +
      "*Mahsulot:* " + (d.mahsulot || "—") + "\n" +
      "*Soni:* " + (d.soni || "1") + "\n" +
      "*Jami:* " + (d.jami || "—") + "\n\n" +
      "*Ism:* " + (d.ism || "—") + "\n" +
      "*Telefon:* `" + (d.telefon || "—") + "`\n" +
      "*Shahar:* " + (d.shahar || "—") + "\n" +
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
        varaq.appendRow(["Sana", "Mahsulot", "Soni", "Jami", "Ism", "Telefon", "Shahar", "Izoh", "Til"]);
      }
      varaq.appendRow([
        d.sana || new Date(), d.mahsulot || "", d.soni || "", d.jami || "",
        d.ism || "", d.telefon || "", d.shahar || "", d.izoh || "", d.til || ""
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

/** Sinov uchun: shu funksiyani skript muharririda ishga tushiring. */
function sinov() {
  doPost({ parameter: {
    mahsulot: "Kechki damlama (50 g)", soni: "2", jami: "115 000 so'm",
    ism: "Sinov Buyurtmasi", telefon: "+998 90 000 00 00", shahar: "Toshkent",
    izoh: "Sinov", til: "uz", sana: new Date().toLocaleString("ru-RU")
  }});
}
