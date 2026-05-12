const toggle = document.getElementById('modeToggle');

let voiceMode = false;

window.onload = () => {
  speakPageContent();
};

toggle.addEventListener('change', () => {

  voiceMode = toggle.checked;

  const controls = document.getElementById('normalControls');

  if (voiceMode) {

    controls.style.display = 'none';

    startListening();

    speakText("Voice mode activated");
  }

  else {

    controls.style.display = 'block';

    stopListening();

    speakText("Normal mode activated");
  }
});

function goNext() {
  window.location.href = "about.html";
}

function goPrevious() {
  window.history.back();
}

function openNotes() {
  window.location.href = "notes.html";
}

function lockPage() {

  speakText("Current page locked");

  document.body.style.pointerEvents = 'none';
}