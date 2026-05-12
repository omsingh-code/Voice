const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();

recognition.continuous = true;
recognition.lang = "en-US";
recognition.interimResults = false;

recognition.onresult = (event) => {

  const command = event.results[event.results.length - 1][0]
    .transcript
    .toLowerCase();

  document.getElementById('status').innerText =
    "Command: " + command;

  handleCommand(command);
};

function startListening() {
  recognition.start();
}

function stopListening() {
  recognition.stop();
}

function handleCommand(command) {

  if (command.includes("next")) {
    goNext();
  }

  else if (command.includes("previous")) {
    goPrevious();
  }

  else if (command.includes("open notes")) {
    openNotes();
  }

  else if (command.includes("lock current")) {
    lockPage();
  }

  else if (command.includes("normal mode")) {
    disableVoiceMode();
  }
}