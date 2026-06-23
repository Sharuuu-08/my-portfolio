function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Hero Typography Script Grid Setup
const text = "Hello! I'm Sharunya Venkateshwaran.";
let trackingIndex = 0;

function handleTypingAnimation() {
  if (trackingIndex < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(trackingIndex);
    trackingIndex++;
    setTimeout(handleTypingAnimation, 60);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  handleTypingAnimation();
  initViewObservers();
  setupSliderLoop();
  trackLiveMouseTelemetry();
  initSectionPeekerObserver();
});

function toggleTheme() {
  document.body.classList.toggle("light");
}

function initViewObservers() {
  const elements = document.querySelectorAll(".reveal");
  const viewer = new IntersectionObserver((entries) => {
    entries.forEach(item => {
      if (item.isIntersecting) item.target.classList.add("visible");
    });
  }, { threshold: 0.02 });
  elements.forEach(el => viewer.observe(el));
}

function setupSliderLoop() {
  const slider = document.getElementById("timelineSlider");
  if (!slider) return;
  slider.addEventListener("input", (e) => setTimelineStep(parseInt(e.target.value)));
}

function setTimelineStep(val) {
  const slider = document.getElementById("timelineSlider");
  if (slider) slider.value = val;
  document.querySelectorAll(".interactive-time-card").forEach(c => c.classList.remove("active"));
  document.querySelectorAll(".label-node").forEach(l => l.classList.remove("active"));
  document.getElementById(`time-node-${val}`).classList.add("active");
  const targetedLabels = document.querySelectorAll(".label-node");
  if (targetedLabels[val - 1]) targetedLabels[val - 1].classList.add("active");
}

function trackLiveMouseTelemetry() {
  const xDisplay = document.getElementById("hudX");
  const yDisplay = document.getElementById("hudY");
  window.addEventListener("mousemove", (e) => {
    if(xDisplay && yDisplay) {
      xDisplay.innerText = (e.clientX / window.innerWidth).toFixed(2);
      yDisplay.innerText = (e.clientY / window.innerHeight).toFixed(2);
    }
  });
}

// INTERACTIVE QUOTE DICTIONARY FOR THE GLOBAL SECTION PEEKER
const botQuotes = [
  "Optimizing layout matrices now...",
  "Only you can truly see you. Keep scaling!",
  "Is respect taller than affection in this module?",
  "Calculating automation flow limits... looks stable.",
  "Warning: High creativity levels detected inside this section!",
  "Building reflections from deep within the core structure.",
  "Never turn pages just to weep. Smile at your trajectory!"
];

let peekerTimer;

function initSectionPeekerObserver() {
  const peekerNode = document.getElementById("globalPeekingBot");
  const quoteDisplay = document.getElementById("peekerQuote");
  const sections = document.querySelectorAll("section");

  const peekerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.target.id !== 'home') {
        clearTimeout(peekerTimer);
        
        const randomPhrase = botQuotes[Math.floor(Math.random() * botQuotes.length)];
        if(quoteDisplay) quoteDisplay.innerText = randomPhrase;
        
        if(peekerNode) peekerNode.classList.add("reveal-bot");

        peekerTimer = setTimeout(() => {
          if(peekerNode) peekerNode.classList.remove("reveal-bot");
        }, 4000);
      }
    });
  }, { threshold: 0.25 });

  sections.forEach(sec => peekerObserver.observe(sec));
}

let particleVelocityMultiplier = 1;
function toggleMatrixSpeed() {
  particleVelocityMultiplier = particleVelocityMultiplier === 1 ? 4 : 1;
}

// BACKGROUND GEOMETRIC FIELD GENERATOR
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let systemNodes = [];
for (let x = 0; x < 60; x++) {
  systemNodes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.2 + 0.5,
    mx: (Math.random() - 0.5) * 0.3,
    my: (Math.random() - 0.5) * 0.3
  });
}

function computeMatrixBackground() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const lightActive = document.body.classList.contains("light");
  ctx.fillStyle = lightActive ? "rgba(179, 134, 133, 0.25)" : "rgba(226, 182, 181, 0.15)";
  ctx.strokeStyle = lightActive ? "rgba(179, 134, 133, 0.03)" : "rgba(226, 182, 181, 0.03)";

  systemNodes.forEach((p1, i) => {
    ctx.beginPath();
    ctx.arc(p1.x, p1.y, p1.r, 0, Math.PI * 2);
    ctx.fill();
    
    p1.x += p1.mx * particleVelocityMultiplier; 
    p1.y += p1.my * particleVelocityMultiplier;
    
    if (p1.x < 0 || p1.x > canvas.width) p1.mx *= -1;
    if (p1.y < 0 || p1.y > canvas.height) p1.my *= -1;

    for (let j = i + 1; j < systemNodes.length; j++) {
      let p2 = systemNodes[j];
      let dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      if (dist < 130) {
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      }
    }
  });
  requestAnimationFrame(computeMatrixBackground);
}
computeMatrixBackground();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});