// Get references to DOM elements
const textInput = document.getElementById('textInput');
const voiceSelect = document.getElementById('voiceselect');
const playBtn = document.getElementById('playBtn');

let synth = window.speechSynthesis;
let voices = [];

// Load available voices and populate the voice dropdown
function loadVoices() {
    voices = synth.getVoices();

    // Clear existing options
    voiceSelect.innerHTML = "";

    voices.forEach((voice, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = `${voice.name} (${voice.lang})${voice.default ? ' — DEFAULT' : ''}`;
        voiceSelect.appendChild(option);
    });
}

// On voice list change (some browsers load asynchronously)
synth.onvoiceschanged = loadVoices;
loadVoices();

// Play text as speech
function speakText() {
    if (synth.speaking) {
        alert('Already speaking. Please wait.');
        return;
    }
    if (textInput.value.trim() === "") {
        alert('Please enter text to speak.');
        return;
    }

    const utterance = new SpeechSynthesisUtterance(textInput.value);

    // Set the selected voice
    const selectedVoiceIndex = voiceSelect.value;
    utterance.voice = voices[selectedVoiceIndex];

    // Optional: set rate, pitch
    utterance.rate = 1;
    utterance.pitch = 1;

    synth.speak(utterance);
}

// Event Listener for the play button
playBtn.addEventListener('click', speakText);
