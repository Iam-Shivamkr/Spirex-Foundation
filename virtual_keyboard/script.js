const textInput = document.getElementById("textInput");
const keyboard = document.getElementById("keyboard");
const charCount = document.getElementById("charCount");
const wordCount = document.getElementById("wordCount");
const typingStatus = document.getElementById("typingStatus");
const toast = document.getElementById("toast");
const soundToggle = document.getElementById("soundToggle");

let shiftActive = false;
let capsActive = false;
let soundEnabled = false;
let toastTimer;
let audioContext;

function updateCounts() {
  const text = textInput.value;
  charCount.textContent = text.length;
  wordCount.textContent = text.trim() ? text.trim().split(/\s+/).length : 0;
  typingStatus.innerHTML = text.length
    ? '<span class="status-dot small"></span> Typing in progress'
    : '<span class="status-dot small"></span> Ready to type';
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function playKeySound() {
  if (!soundEnabled) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 520;
    gain.gain.setValueAtTime(0.035, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.045);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.05);
  } catch (_) {}
}

function insertText(value) {
  const start = textInput.selectionStart;
  const end = textInput.selectionEnd;
  textInput.setRangeText(value, start, end, "end");
  textInput.focus();
  updateCounts();
  playKeySound();
}

function deleteBeforeCursor() {
  const start = textInput.selectionStart;
  const end = textInput.selectionEnd;
  if (start !== end) {
    textInput.setRangeText("", start, end, "end");
  } else if (start > 0) {
    textInput.setRangeText("", start - 1, start, "end");
  }
  textInput.focus();
  updateCounts();
  playKeySound();
}

function deleteAfterCursor() {
  const start = textInput.selectionStart;
  const end = textInput.selectionEnd;
  if (start !== end) textInput.setRangeText("", start, end, "end");
  else if (start < textInput.value.length) textInput.setRangeText("", start, start + 1, "end");
  textInput.focus();
  updateCounts();
  playKeySound();
}

function updateKeyStates() {
  document.querySelectorAll('[data-action="shift"]').forEach(key => key.classList.toggle("active", shiftActive));
  const caps = document.querySelector('[data-action="caps"]');
  caps.classList.toggle("active", capsActive);
  caps.setAttribute("aria-pressed", String(capsActive));
  document.querySelectorAll(".letter-key").forEach(key => {
    key.textContent = (shiftActive !== capsActive) ? key.dataset.key.toUpperCase() : key.dataset.key.toLowerCase();
  });
  document.querySelectorAll(".symbol-key").forEach(key => {
    const top = key.querySelector("span");
    const bottom = key.querySelector("strong");
    if (top && bottom) {
      top.textContent = shiftActive ? key.dataset.shift : "";
      bottom.textContent = shiftActive ? key.dataset.shift : key.dataset.key;
    }
  });
  document.querySelectorAll(".symbol-key").forEach(key => {
    if (key.dataset.key === "\\\\") {
      key.querySelector("strong").textContent = shiftActive ? "|" : "\\\\";
      key.querySelector("span").textContent = shiftActive ? "|" : "";
    }
  });
}

function handleAction(action) {
  switch (action) {
    case "space": insertText(" "); break;
    case "enter": insertText("\n"); break;
    case "tab": insertText("  "); break;
    case "backspace": deleteBeforeCursor(); break;
    case "delete": deleteAfterCursor(); break;
    case "shift": shiftActive = !shiftActive; updateKeyStates(); break;
    case "caps": capsActive = !capsActive; updateKeyStates(); break;
    case "select": textInput.select(); break;
    case "left": textInput.focus(); textInput.setSelectionRange(Math.max(0, textInput.selectionStart - 1), Math.max(0, textInput.selectionStart - 1)); break;
    case "right": textInput.focus(); textInput.setSelectionRange(Math.min(textInput.value.length, textInput.selectionEnd + 1), Math.min(textInput.value.length, textInput.selectionEnd + 1)); break;
    case "ctrl": case "alt": showToast(`${action.toUpperCase()} key preview`); break;
  }
}

keyboard.addEventListener("click", event => {
  const key = event.target.closest(".key");
  if (!key) return;
  key.classList.add("pressed");
  setTimeout(() => key.classList.remove("pressed"), 100);
  if (key.dataset.action) {
    handleAction(key.dataset.action);
  } else if (key.dataset.key !== undefined) {
    const value = key.classList.contains("letter-key")
      ? ((shiftActive !== capsActive) ? key.dataset.key.toUpperCase() : key.dataset.key.toLowerCase())
      : (shiftActive ? key.dataset.shift : key.dataset.key);
    insertText(value);
    if (shiftActive) {
      shiftActive = false;
      updateKeyStates();
    }
  }
});

textInput.addEventListener("input", updateCounts);
textInput.addEventListener("keydown", event => {
  if (event.key === "Shift") { shiftActive = true; updateKeyStates(); }
  if (event.key === "CapsLock") { capsActive = !capsActive; updateKeyStates(); }
  if (event.key === "Tab") {
    event.preventDefault();
    insertText("  ");
  }
  updateCounts();
});
textInput.addEventListener("keyup", event => {
  if (event.key === "Shift") { shiftActive = false; updateKeyStates(); }
});

document.addEventListener("keydown", event => {
  if (event.target === textInput) return;
  if (event.key === "Shift") { shiftActive = true; updateKeyStates(); return; }
  if (event.key === "CapsLock") { capsActive = !capsActive; updateKeyStates(); return; }
  if (event.key === "Backspace") { event.preventDefault(); deleteBeforeCursor(); return; }
  if (event.key === "Delete") { event.preventDefault(); deleteAfterCursor(); return; }
  if (event.key === "Enter") { insertText("\n"); return; }
  if (event.key === "Tab") { event.preventDefault(); insertText("  "); return; }
  if (event.key.length === 1) insertText((event.key.match(/[a-z]/i) && (shiftActive !== capsActive)) ? event.key.toUpperCase() : event.key);
});
document.addEventListener("keyup", event => {
  if (event.key === "Shift") { shiftActive = false; updateKeyStates(); }
});

document.getElementById("clearBtn").addEventListener("click", () => {
  textInput.value = "";
  updateCounts();
  textInput.focus();
  showToast("Text cleared");
});
document.getElementById("selectAllBtn").addEventListener("click", () => {
  textInput.focus();
  textInput.select();
  showToast("All text selected");
});
document.getElementById("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(textInput.value);
    showToast("Text copied to clipboard");
  } catch {
    textInput.select();
    document.execCommand("copy");
    showToast("Text copied");
  }
});
document.getElementById("downloadBtn").addEventListener("click", () => {
  const blob = new Blob([textInput.value], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "my-typing.txt";
  link.click();
  URL.revokeObjectURL(url);
  showToast("TXT file downloaded");
});
soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
  showToast(soundEnabled ? "Keyboard sound enabled" : "Keyboard sound disabled");
});

updateKeyStates();
updateCounts();
