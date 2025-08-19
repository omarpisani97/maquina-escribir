const textEl = document.getElementById("text");
const saveBtn = document.getElementById("saveBtn");

// Cargar texto
window.onload = function () {
    const saved = localStorage.getItem("typewriterText");
    if (saved) textEl.textContent = saved;
    else textEl.textContent = "";
};

// Guardar
function saveText() {
    localStorage.setItem("typewriterText", textEl.textContent);
}

// Sonido tecla
function playTypeSound() {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(700, ctx.currentTime);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
}

// Sonido campana
function playBellSound() {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.3);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
}

// Config
const CHARS_PER_LINE = 60;

// Teclado
document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    e.preventDefault();

    const currentText = textEl.textContent;
    const lines = currentText.split("\n");
    const currentLine = lines[lines.length - 1];

    if (currentLine.length >= CHARS_PER_LINE && e.key !== "Backspace" && e.key !== "Enter") {
        playBellSound();
        return;
    }

    setTimeout(() => {
        if (e.key === "Backspace") {
            if (currentText.length > 0) {
                textEl.textContent = currentText.slice(0, -1);
                playTypeSound();
                saveText();
            }
        } else if (e.key === "Enter") {
            textEl.textContent += "\n";
            playTypeSound();
            saveText();
        } else if (e.key.length === 1 || e.key === " ") {
            textEl.textContent += e.key;
            playTypeSound();
            saveText();
        }
    }, 40 + Math.random() * 50);
});

// Botón guardar
saveBtn.addEventListener("click", function () {
    saveText();
    saveBtn.style.transform = "scale(1.2)";
    setTimeout(() => (saveBtn.style.transform = "scale(1)"), 200);
    alert("✅ Tu texto está guardado");
});