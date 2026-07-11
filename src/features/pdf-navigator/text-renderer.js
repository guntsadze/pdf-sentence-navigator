import { initNavigationListeners, setSentences } from "./navigator.js";

export function renderAndProcessText(text) {
  const renderArea = document.getElementById("text-render-area");
  if (!renderArea) return;

  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
  renderArea.innerHTML = "";

  const localElements = sentences
    .map((s) => s.trim())
    .filter((t) => t.length > 0)
    .map((trimmedText) => {
      const span = document.createElement("span");
      span.className = "sentence";
      span.innerText = trimmedText + " ";
      span.tabIndex = 0;
      return span;
    });

  if (localElements.length === 0) {
    return;
  }

  renderArea.append(...localElements);

  setSentences(localElements);
  initNavigationListeners();
}
