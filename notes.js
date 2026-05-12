const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();

recognition.continuous = true;
recognition.lang = "hi-IN";

const notesBox = document.getElementById('notesBox');

recognition.onresult = (event) => {

  const text = event.results[event.results.length - 1][0]
    .transcript;

  notesBox.value += text + "\n";

  localStorage.setItem('voiceNotes', notesBox.value);
};

function startNotes() {
  recognition.start();
}

window.onload = () => {
  notesBox.value = localStorage.getItem('voiceNotes') || "";
};