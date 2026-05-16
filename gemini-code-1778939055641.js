/* ════════════════════════════════════════════════════════
   HAMNA'S BIRTHDAY WEBSITE — script.js
   ════════════════════════════════════════════════════════ */

const TOTAL_PAGES = 5;
let currentPage = 1;   

function goToPage(pageNum) {
  if (pageNum < 1 || pageNum > TOTAL_PAGES) return;

  const oldPage = document.getElementById(`page${currentPage}`);
  if (oldPage) {
    oldPage.classList.remove('active');
  }

  currentPage = pageNum;

  const newPage = document.getElementById(`page${currentPage}`);
  if (newPage) {
    newPage.classList.add('active');
    newPage.scrollTop = 0; // Fixes focus window tracking on mobile screens
  }

  const confettiPages = [2, 4, 5];
  if (confettiPages.includes(pageNum)) {
    launchConfetti();
  }

  if (pageNum === 4) {
    resetCake();
  }
}

/* ──────────────────────────────────────────────────────
   B. FLOATING HEARTS BACKGROUND
   ────────────────────────────────────────────────────── */
const HEART_EMOJIS = ['💕', '🌸', '💖', '🌺', '✨', '💗', '🌷', '💝'];
const HEART_COUNT = 16; 
let heartPool = [];   

function spawnHeart() {
  const container = document.getElementById('heartsBg');
  if (!container) return;
  if (heartPool.length >= HEART_COUNT) return;

  const el = document.createElement('div');
  el.classList.add('heart');
  el.textContent = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];
  el.style.left = `${Math.random() * 95}%`;

  const size = 1 + Math.random() * 1.2;
  el.style.fontSize = `${size}rem`;

  const duration = 6 + Math.random() * 8;
  el.style.animationDuration = `${duration}s`;
  el.style.animationDelay = `${Math.random() * 3}s`;

  container.appendChild(el);
  heartPool.push(el);

  setTimeout(() => {
    el.remove();
    heartPool = heartPool.filter(h => h !== el);
  }, (duration + 3) * 1000);
}

setInterval(spawnHeart, 900);

/* ──────────────────────────────────────────────────────
   C. CONFETTI SYSTEM
   ────────────────────────────────────────────────────── */
const confettiCanvas = document.getElementById('confetti-canvas');
const confettiCtx    = confettiCanvas.getContext('2d');

let confettiPieces = [];
let confettiRunning = false;

function resizeCanvas() {
  confettiCanvas.width  = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const CONFETTI_COLORS = [
  '#ff69b4', '#e91e8c', '#f48fb1', '#ffb6d9',
  '#ffe4f0', '#ffd700', '#ff8fab', '#ce93d8'
];

function createConfettiPieces(count = 180) {
  confettiPieces = [];
  for (let i = 0; i < count; i++) {
    confettiPieces.push({
      x:      Math.random() * confettiCanvas.width,
      y:      -10 - Math.random() * 250,          
      w:      5 + Math.random() * 8,              
      h:      8 + Math.random() * 6,              
      color:  CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      vx:     -2.5 + Math.random() * 5,           
      vy:     2   + Math.random() * 4,            
      rot:    Math.random() * 360,                
      rotV:   -4  + Math.random() * 8,            
      alpha:  1                                   
    });
  }
}

function drawConfetti() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  let anyAlive = false;

  for (const p of confettiPieces) {
    p.x   += p.vx;
    p.y   += p.vy;
    p.rot += p.rotV;

    if (p.y > confettiCanvas.height * 0.55) {
      p.alpha -= 0.014;
    }

    if (p.alpha <= 0) continue;

    anyAlive = true;
    confettiCtx.save();
    confettiCtx.globalAlpha = p.alpha;
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate((p.rot * Math.PI) / 180);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    confettiCtx.restore();
  }

  if (anyAlive) {
    requestAnimationFrame(drawConfetti);
  } else {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiRunning = false;
  }
}

function launchConfetti() {
  confettiRunning = true;
  createConfettiPieces(180);
  drawConfetti();
}

/* ──────────────────────────────────────────────────────
   D. CANDLE BLOW INTERACTION
   ────────────────────────────────────────────────────── */
const CANDLE_COUNT = 5;
let candlesBlown = false;   

function blowCandles() {
  if (candlesBlown) return; 
  candlesBlown = true;

  const hint = document.getElementById('cakeHint');
  if (hint) hint.style.opacity = '0';

  for (let i = 1; i <= CANDLE_COUNT; i++) {
    setTimeout(() => {
      blowSingleCandle(i);
    }, i * 200);   
  }

  setTimeout(() => {
    typeMessage();
    launchConfetti();
  }, CANDLE_COUNT * 200 + 600);
}

function blowSingleCandle(index) {
  const flame = document.getElementById(`f${index}`);
  const candle = document.getElementById(`c${index}`);

  if (flame) {
    flame.classList.add('blown');   
  }

  if (candle) {
    const smoke = document.createElement('div');
    smoke.classList.add('smoke');
    candle.appendChild(smoke);
    setTimeout(() => smoke.remove(), 1400);
  }
}

function resetCake() {
  candlesBlown = false;
  for (let i = 1; i <= CANDLE_COUNT; i++) {
    const flame = document.getElementById(`f${i}`);
    if (flame) flame.classList.remove('blown');
  }
  document.querySelectorAll('.smoke').forEach(s => s.remove());
  const hint = document.getElementById('cakeHint');
  if (hint) hint.style.opacity = '1';
  const msg = document.getElementById('typedMsg');
  if (msg) msg.textContent = '';
  const gif = document.getElementById('finalGif');
  if (gif) gif.classList.add('hidden');
}

/* ──────────────────────────────────────────────────────
   E. BIRTHDAY MESSAGE TYPEWRITER EFFECT
   ────────────────────────────────────────────────────── */
const BIRTHDAY_MESSAGE = "Wishing you a day full of laughter and joy… Happy Birthday Hamna! 🌸💖🎂";
const TYPE_SPEED = 55;

function typeMessage() {
  const msgEl = document.getElementById('typedMsg');
  if (!msgEl) return;

  let i = 0;
  msgEl.textContent = '';   

  const typeInterval = setInterval(() => {
    if (i < BIRTHDAY_MESSAGE.length) {
      msgEl.textContent += BIRTHDAY_MESSAGE[i];
      i++;
    } else {
      clearInterval(typeInterval);
      setTimeout(() => {
        const gif = document.getElementById('finalGif');
        if (gif) gif.classList.remove('hidden');
      }, 400);
    }
  }, TYPE_SPEED);
}

/* ──────────────────────────────────────────────────────
   F. INITIALISATION
   ────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const p1 = document.getElementById('page1');
  if (p1) p1.classList.add('active');

  for (let i = 0; i < 8; i++) {
    setTimeout(spawnHeart, i * 300);
  }
  console.log('🌸 Happy Birthday Hamna! Website loaded ✨');
});