function speakText(text, lang = "en-US") {

  const speech = new SpeechSynthesisUtterance();

  speech.text = text;
  speech.lang = lang;

  window.speechSynthesis.speak(speech);
}

function detectLanguage(text) {

  const hindiPattern = /[\u0900-\u097F]/;

  if (hindiPattern.test(text)) {
    return "hi-IN";
  }

  return "en-US";
}

function speakPageContent() {

  const elements = document.querySelectorAll('.speak');

  elements.forEach((el, index) => {

    const text = el.innerText;

    const lang = detectLanguage(text);

    setTimeout(() => {
      speakText(text, lang);
    }, index * 3000);
  });
}