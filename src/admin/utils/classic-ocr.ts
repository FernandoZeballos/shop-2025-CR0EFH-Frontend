import Tesseract from "tesseract.js";

interface ScannedItem {
  scannedName: string;
  quantity: number;
  wholesaleCostUnit: number;
  wholesaleCostTotal: number;
}

export const processClassicOCR = async (file: File): Promise<ScannedItem[]> => {
  const { data: { text } } = await Tesseract.recognize(file, "spa", {
    logger: (m) => console.log(m),
  });

  // Dividimos por lineas y limpiamos
  const lines = text.split("\n").filter(line => line.trim().length > 5);
  const products: ScannedItem[] = [];

  for (const line of lines) {
    // Buscamos patrones de numeros al final de la linea (Precio y Cantidad)
    // Ejemplo: "LECHE DESCREMADA 1L 12 850.50"
    const words = line.trim().split(/\s+/);
    
    // Intentamos identificar numeros al final
    const numbers = words.filter(w => !isNaN(parseFloat(w.replace(",", "."))));
    const nameWords = words.filter(w => isNaN(parseFloat(w.replace(",", "."))));

    if (numbers.length >= 1) {
      const quantity = parseFloat(numbers[0].replace(",", ".")) || 1;
      const unitCost = numbers.length >= 2 ? parseFloat(numbers[1].replace(",", ".")) : 0;
      const totalCost = numbers.length >= 3 ? parseFloat(numbers[2].replace(",", ".")) : (quantity * unitCost);

      products.push({
        scannedName: nameWords.join(" ") || "Producto detectado",
        quantity: Math.floor(quantity),
        wholesaleCostUnit: unitCost,
        wholesaleCostTotal: totalCost,
      });
    }
  }

  return products;
};
