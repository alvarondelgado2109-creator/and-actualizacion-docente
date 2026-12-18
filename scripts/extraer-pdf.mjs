
import fs from "node:fs";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

const archivoPDF = "./public/ascenso-2025-matematica.pdf";
const archivoSalida = "./scripts/contenido-ascenso.txt";

async function extraerTexto() {
  try {
    console.log("Leyendo el cuadernillo de Ascenso 2025...");

    const datos = new Uint8Array(fs.readFileSync(archivoPDF));

    const documento = await pdfjsLib.getDocument({
      data: datos,
    }).promise;

    let contenidoCompleto = "";

    console.log(`Total de páginas: ${documento.numPages}`);

    for (let numero = 1; numero <= documento.numPages; numero++) {
      const pagina = await documento.getPage(numero);
      const texto = await pagina.getTextContent();

      const lineas = texto.items
        .filter((elemento) => "str" in elemento)
        .map((elemento) => elemento.str);

      contenidoCompleto +=
        `\n\n========== PÁGINA ${numero} ==========\n\n` +
        lineas.join(" ");
      
      console.log(`Página ${numero} procesada`);
    }

    fs.writeFileSync(
      archivoSalida,
      contenidoCompleto,
      "utf8"
    );

    console.log("\nExtracción terminada correctamente.");
    console.log(`Archivo generado: ${archivoSalida}`);
  } catch (error) {
    console.error("Error al extraer el PDF:", error);
  }
}

extraerTexto();
