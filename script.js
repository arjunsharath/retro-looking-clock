let is12Hour = false;

function updateUnit(id, value) {
  const el = document.getElementById(id);
  if (el.innerText !== value) {
    el.innerText = value;
    el.classList.remove("slide");
    void el.offsetWidth;
    el.classList.add("slide");
  }
}

function updateClock() {
  const now = new Date();
  let hours = now.getHours();

  if (is12Hour) {
    document.getElementById("ampm-box").style.display = "block";
    document.getElementById("ampm").innerText =
      hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
  } else {
    document.getElementById("ampm-box").style.display = "none";
  }

  updateUnit("hh", String(hours).padStart(2, "0"));
  updateUnit("mm", String(now.getMinutes()).padStart(2, "0"));
  updateUnit("ss", String(now.getSeconds()).padStart(2, "0"));
}

document.getElementById("toggle").onclick = () => {
  is12Hour = !is12Hour;
  document.getElementById("toggle").innerText = is12Hour ? "24H" : "12H";
  updateClock();
};

updateClock();
setInterval(updateClock, 1000);

/* -------- MATRIX -------- */
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const fontSize = 14;
let drops = [];

function initDrops() {
  const cols = Math.floor(canvas.width / fontSize);
  drops = Array(cols).fill(0);
}
initDrops();

function drawMatrix() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00ff66";
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    const text = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

setInterval(drawMatrix, 50);