export async function downloadPdfAsBuffer(url) {
  const response = await fetch(url);
  return await response.arrayBuffer();
}

export async function extractTextFromPDF(pdfBuffer) {
  const pdf = await pdfjsLib.getDocument({ data: pdfBuffer }).promise;
  let combinedText = "";

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const textContent = await page.getTextContent();
    const pageText = textContent.items.map((item) => item.str).join(" ");
    combinedText += pageText + " ";
  }

  return combinedText.trim();
}

export function buildNativeUrl(pdfUrl) {
  const separator = pdfUrl.includes("?") ? "&" : "?";
  return pdfUrl + separator + "native=true";
}
