// Planilla de ventas de la carpeta OPERONSTUDIO (solo anota, no manda mails).
// La página operonhub.com avisa acá dos cosas:
//   · «inicio»: alguien puso su email y tocó «Comprar carpeta» → se agrega una fila «Fue a pagar».
//   · «pago»: Mercado Pago confirmó el pago → esa misma fila pasa a «Pagó», con el número de orden y el link de descarga.
// Cada compra tiene un código (última columna) y nunca se repite.

const HOJA = "Ventas";
const COLUMNAS = ["Fecha", "Email", "Estado", "Orden de Mercado Pago", "Monto", "Pagó el", "Link de descarga", "Código"];

function doPost(e) {
  const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
  const secreto = PropertiesService.getScriptProperties().getProperty("SECRETO");
  if (!secreto || d.secreto !== secreto) return salida({ ok: false, error: "secreto" });
  if (!d.ref) return salida({ ok: false, error: "falta el código" });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const hoja = obtenerHoja();
    const fila = buscarFila(hoja, d.ref);
    if (d.tipo === "inicio") {
      if (!fila) hoja.appendRow([new Date(), d.email || "", d.estado || "Fue a pagar", "", "", "", "", d.ref]);
    } else if (d.tipo === "pago") {
      if (!fila) hoja.appendRow([new Date(), d.email || "", "Pagó", d.orden || "", d.monto || "", new Date(), d.link || "", d.ref]);
      else if (hoja.getRange(fila, 3).getValue() !== "Pagó") hoja.getRange(fila, 3, 1, 5).setValues([["Pagó", d.orden || "", d.monto || "", new Date(), d.link || ""]]);
    }
    return salida({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function buscarFila(hoja, ref) {
  const ultima = hoja.getLastRow();
  if (ultima < 2) return 0;
  const codigos = hoja.getRange(2, COLUMNAS.length, ultima - 1, 1).getValues().flat();
  const i = codigos.indexOf(ref);
  return i === -1 ? 0 : i + 2;
}

function obtenerHoja() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let hoja = libro.getSheetByName(HOJA);
  if (!hoja) {
    hoja = libro.insertSheet(HOJA);
    hoja.appendRow(COLUMNAS);
    hoja.setFrozenRows(1);
  }
  return hoja;
}

function salida(objeto) {
  return ContentService.createTextOutput(JSON.stringify(objeto)).setMimeType(ContentService.MimeType.JSON);
}

// Para probar: elegí «probar» arriba y tocá «Ejecutar». Crea la pestaña «Ventas» con una fila de prueba (después la borrás).
function probar() {
  obtenerHoja().appendRow([new Date(), "prueba@ejemplo.com", "Prueba", "", "", "", "", "prueba"]);
}
