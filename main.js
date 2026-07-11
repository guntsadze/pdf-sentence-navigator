import {
  downloadPdfAsBuffer,
  extractTextFromPDF,
  buildNativeUrl,
} from "./src/features/pdf-navigator/pdf-processor.js";
import { renderAndProcessText } from "./src/features/pdf-navigator/text-renderer.js";

pdfjsLib.GlobalWorkerOptions.workerSrc = chrome.runtime.getURL(
  "src/shared/libs/pdf.worker.min.js",
);

document.addEventListener("DOMContentLoaded", () => {
  const fileInput = document.getElementById("file-input");
  const modal = document.getElementById("choice-modal");
  const renderArea = document.getElementById("text-render-area");

  const urlParams = new URLSearchParams(window.location.search);
  const pdfUrl = urlParams.get("file");

  const setStatus = (message, showModal = false) => {
    if (modal) modal.style.display = showModal ? "flex" : "none";
    if (renderArea) {
      renderArea.innerHTML = message;
      renderArea.style.display = message ? "block" : "none";
    }
  };

  async function processAndRender(buffer) {
    setStatus("დოკუმენტი იტვირთება...");
    const fullText = await extractTextFromPDF(buffer);
    renderAndProcessText(fullText);
  }

  if (pdfUrl) {
    setStatus("", true);

    document
      .getElementById("btn-navigate")
      ?.addEventListener("click", async () => {
        const buffer = await downloadPdfAsBuffer(pdfUrl);
        await processAndRender(buffer);
      });

    document.getElementById("btn-native")?.addEventListener("click", () => {
      window.location.href = buildNativeUrl(pdfUrl);
    });
  }

  fileInput?.addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setStatus("ლოკალური ფაილი იკითხება...");
    const buffer = await file.arrayBuffer();
    await processAndRender(buffer);
  });
});
