// Ventas de la carpeta OPERONSTUDIO
// Anota cada compra en la pestaña «Ventas» de esta planilla y le manda al comprador el mail con el link de descarga.
// La página operonhub.com le avisa a este script cuando Mercado Pago confirma un pago.
// No repite: si una orden ya está anotada, no vuelve a mandar el mail.

const HOJA = "Ventas";
const WHATSAPP = "https://wa.me/5491172385877";

function doPost(e) {
  const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
  const secreto = PropertiesService.getScriptProperties().getProperty("SECRETO");
  if (!secreto || d.secreto !== secreto) return salida({ ok: false, error: "secreto" });
  if (!d.orden || !d.email || !d.link) return salida({ ok: false, error: "faltan datos" });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const hoja = obtenerHoja();
    const filas = Math.max(hoja.getLastRow() - 1, 1);
    const ordenes = hoja.getRange(2, 3, filas, 1).getValues().flat();
    if (ordenes.indexOf(d.orden) !== -1) return salida({ ok: true, repetida: true });
    let estado = "Mail enviado";
    try { enviarMail(d.email, d.link); } catch (err) { estado = "ERROR al mandar el mail: " + err; }
    hoja.appendRow([new Date(), d.email, d.orden, d.novedades ? "Sí" : "No", d.monto || "", d.link, estado]);
    return salida({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function enviarMail(email, link) {
  const html =
    '<div style="font-family:Arial,sans-serif;font-size:16px;color:#14121c;max-width:520px">' +
    "<h2>¡Gracias por comprar la carpeta OPERONSTUDIO!</h2>" +
    "<p>Descargala desde este botón:</p>" +
    '<p><a href="' + link + '" style="display:inline-block;background:#F5C543;color:#14121c;padding:14px 22px;border-radius:12px;font-weight:bold;text-decoration:none">Descargar la carpeta</a></p>' +
    "<p>Guardá este mail: con el mismo botón la podés volver a bajar cuando quieras.</p>" +
    "<p>Adentro de la carpeta, mirá primero el video <b>«1 - COMO INSTALAR»</b> y seguí el archivo LEEME-PRIMERO.txt.</p>" +
    '<p>¿Necesitás ayuda? Respondé este mail o escribinos por <a href="' + WHATSAPP + '">WhatsApp</a>.</p>' +
    "<p>Operon · operonhub.com</p></div>";
  MailApp.sendEmail({ to: email, subject: "Tu carpeta OPERONSTUDIO", htmlBody: html, name: "Operon" });
}

function obtenerHoja() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let hoja = libro.getSheetByName(HOJA);
  if (!hoja) {
    hoja = libro.insertSheet(HOJA);
    hoja.appendRow(["Fecha", "Email", "Orden", "Quiere novedades", "Monto", "Link de descarga", "Estado"]);
    hoja.setFrozenRows(1);
  }
  return hoja;
}

function salida(objeto) {
  return ContentService.createTextOutput(JSON.stringify(objeto)).setMimeType(ContentService.MimeType.JSON);
}

// Para probar: elegí «probarMail» arriba y tocá «Ejecutar». Te llega el mail de muestra a vos.
// La primera vez Google pide permisos: es normal (el script es tuyo).
function probarMail() {
  enviarMail(Session.getActiveUser().getEmail(), "https://operonhub.com/videos");
  obtenerHoja();
}
