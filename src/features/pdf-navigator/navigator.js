export let globalSentencesElements = [];
export let currentSentenceIndex = -1;

export function setSentences(elements) {
  globalSentencesElements = elements;
  currentSentenceIndex = -1;

  globalSentencesElements.forEach((span, i) =>
    span.addEventListener("click", () =>
      span.focus((currentSentenceIndex = i)),
    ),
  );
}

export function initNavigationListeners() {
  document.onkeydown = (e) => {
    const len = globalSentencesElements.length;
    if (len === 0 || e.key !== "Tab") return;

    e.preventDefault();

    currentSentenceIndex = e.shiftKey
      ? currentSentenceIndex <= 0
        ? len - 1
        : currentSentenceIndex - 1
      : (currentSentenceIndex + 1) % len;

    const activeSpan = globalSentencesElements[currentSentenceIndex];
    if (activeSpan) {
      activeSpan.focus();
      activeSpan.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };
}
