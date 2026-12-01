/**
 * Baja Smart Home waitlist: receives the bajasmarthome.com form and appends a row to the "Registros" tab of the
 * Google Sheet this script is bound to, then emails the Sheet's owner. No addresses are hard-coded.
 *
 * Setup (once): open the Sheet → Extensions → Apps Script → paste this file → Deploy → New deployment →
 * type "Web app", Execute as "Me", Who has access "Anyone" → copy the /exec URL into FORM_ENDPOINT in index.html.
 */
const SHEET = "Registros";
const COLUMNS = ["Fecha", "Nombre", "Email", "Teléfono", "Situación", "Idioma", "Intereses", "Mensaje", "Acepta aviso", "Idioma página"];
const NOTIFY = true;   // email the owner on each sign-up

function doPost(e) {
  const p = (e && e.parameter) || {};
  const clean = (v, n) => String(v || "").replace(/^[=+\-@]/, "'$&").slice(0, n || 200);   // no formula injection
  if (!p.email || !p.nombre || p.sitio) return out_("ignored");
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET);
    if (!sh) {
      sh = ss.insertSheet(SHEET);
      sh.appendRow(COLUMNS);
      sh.setFrozenRows(1);
    }
    sh.appendRow([new Date(), clean(p.nombre, 120), clean(p.email, 160), clean(p.telefono, 40), clean(p.situacion, 30),
                  clean(p.idioma, 5), clean(p.intereses, 200), clean(p.mensaje, 2000), clean(p.acepto, 5), clean(p.idioma_pagina, 5)]);
  } finally {
    lock.releaseLock();
  }
  if (NOTIFY) {
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "Nuevo registro Tossá: " + clean(p.nombre, 80),
      ["Nombre: " + p.nombre, "Email: " + p.email, "Teléfono: " + (p.telefono || "-"), "Situación: " + p.situacion,
       "Idioma: " + p.idioma, "Intereses: " + (p.intereses || "-"), "", p.mensaje || ""].join("\n"));
  }
  return out_("ok");
}

function doGet() {
  return out_("Baja Smart Home waitlist endpoint");
}

function out_(msg) {
  return ContentService.createTextOutput(msg).setMimeType(ContentService.MimeType.TEXT);
}
