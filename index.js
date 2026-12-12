const express = require('express');
const app = express();
const port = process.env.PORT || 80;

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'HEALTHY',
    author: 'KRISHNADEEP CHUDASAMA',
    countdownTarget: '2026-12-18T00:00:00-05:00'
  });
});

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AVENGERS: DOOMSDAY | DECEMBER 18, 2026</title>
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-weight: 900 !important;
      text-transform: uppercase !important;
    }

    html, body {
      width: 100%;
      height: 100%;
      overflow: hidden;
      background-color: #010503;
      color: #e6fff0;
      font-family: 'Georgia', 'Times New Roman', 'Segoe UI', serif;
    }

    /* Deep sinister emerald atmosphere */
    .backdrop {
      position: fixed;
      inset: 0;
      z-index: 0;
      background:
        radial-gradient(circle at 50% 38%, rgba(0, 255, 102, 0.28) 0%, rgba(4, 120, 87, 0.26) 32%, rgba(2, 24, 14, 0.94) 68%, #010302 100%);
    }

    .backdrop svg {
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.88;
    }

    .emerald-fog {
      position: fixed;
      inset: -12%;
      z-index: 1;
      background:
        radial-gradient(circle at 22% 48%, rgba(0, 255, 102, 0.2), transparent 45%),
        radial-gradient(circle at 78% 50%, rgba(16, 185, 129, 0.24), transparent 48%),
        radial-gradient(circle at 50% 85%, rgba(5, 150, 105, 0.28), transparent 50%);
      animation: sinisterDrift 9s ease-in-out infinite alternate;
      pointer-events: none;
    }

    .scanlines {
      position: fixed;
      inset: 0;
      z-index: 2;
      background: repeating-linear-gradient(
        to bottom,
        rgba(0, 0, 0, 0) 0px,
        rgba(0, 0, 0, 0) 3px,
        rgba(0, 18, 8, 0.35) 4px
      );
      pointer-events: none;
    }

    .vignette {
      position: fixed;
      inset: 0;
      z-index: 3;
      background: radial-gradient(circle at center, transparent 28%, rgba(0, 0, 0, 0.92) 100%);
      pointer-events: none;
    }

    @keyframes sinisterDrift {
      0% { transform: scale(1) translate(0, 0); opacity: 0.72; }
      100% { transform: scale(1.08) translate(-1.5%, 1.5%); opacity: 1; }
    }

    @keyframes doomFlicker {
      0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% {
        text-shadow:
          0 0 10px #ffffff,
          0 0 24px #00ff66,
          0 0 48px #10b981,
          0 0 80px #047857,
          0 4px 14px #000000;
        opacity: 1;
      }
      20%, 24%, 55% {
        text-shadow:
          0 0 4px #00ff66,
          0 0 14px #064e3b;
        opacity: 0.78;
      }
    }

    @keyframes eyePulse {
      0%, 100% { opacity: 0.65; filter: drop-shadow(0 0 12px #00ff66); }
      50% { opacity: 1; filter: drop-shadow(0 0 28px #00ff66); }
    }

    .stage {
      position: relative;
      z-index: 4;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
      text-align: center;
    }

    .warning-header {
      font-size: clamp(0.75rem, 1.4vw, 1.05rem);
      letter-spacing: 0.45em;
      padding-left: 0.45em;
      color: #00ff66;
      text-shadow: 0 0 14px rgba(0, 255, 102, 0.8), 0 2px 8px #000000;
      margin-bottom: 1.4rem;
    }

    .timer-row {
      display: flex;
      align-items: flex-start;
      justify-content: center;
      gap: clamp(0.5rem, 2vw, 1.9rem);
      user-select: none;
    }

    .unit {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .digits {
      font-size: clamp(2.1rem, 6.4vw, 5.6rem);
      letter-spacing: 0.26em;
      padding-left: 0.26em;
      line-height: 1;
      color: #f0fff6;
      font-variant-numeric: tabular-nums;
      animation: doomFlicker 6s infinite;
    }

    .colon {
      font-size: clamp(1.9rem, 5.5vw, 4.7rem);
      line-height: 1;
      color: #00ff66;
      text-shadow: 0 0 18px #00ff66, 0 0 36px #059669;
      transform: translateY(2%);
    }

    .label {
      margin-top: clamp(0.65rem, 1.4vw, 1.1rem);
      font-size: clamp(0.55rem, 1.05vw, 0.88rem);
      letter-spacing: 0.36em;
      padding-left: 0.36em;
      color: #6ee7b7;
      text-shadow: 0 0 10px rgba(0, 255, 102, 0.55), 0 2px 6px #000000;
    }

    /* Author & P.S. Callout */
    .credit-card {
      margin-top: 2.2rem;
      padding: 0.95rem 1.6rem;
      background: rgba(2, 20, 11, 0.86);
      border: 1.5px solid #00ff66;
      box-shadow: 0 0 26px rgba(0, 255, 102, 0.28), inset 0 0 18px rgba(0, 255, 102, 0.14);
      max-width: 760px;
    }

    .author-line {
      font-size: clamp(0.85rem, 1.6vw, 1.15rem);
      letter-spacing: 0.24em;
      color: #00ff66;
      text-shadow: 0 0 12px rgba(0, 255, 102, 0.75);
      margin-bottom: 0.45rem;
    }

    .ps-line {
      font-size: clamp(0.75rem, 1.35vw, 0.98rem);
      letter-spacing: 0.16em;
      color: #d1fae5;
      text-shadow: 0 1px 6px #000000;
    }

    .footer-meta {
      position: fixed;
      bottom: 1rem;
      left: 50%;
      transform: translateX(-50%);
      z-index: 5;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.45rem;
      width: 100%;
      padding: 0 1rem;
    }

    .rating-box {
      display: inline-flex;
      border: 1.5px solid #10b981;
      background: rgba(1, 10, 5, 0.88);
      font-size: 0.56rem;
      letter-spacing: 0.1em;
      color: #a7f3d0;
      box-shadow: 0 0 16px rgba(0, 255, 102, 0.2);
    }

    .rating-left {
      padding: 0.25rem 0.55rem;
      border-right: 1.5px solid #10b981;
      color: #00ff66;
      text-align: center;
      line-height: 1.2;
    }

    .rating-right {
      padding: 0.25rem 0.65rem;
      display: flex;
      align-items: center;
      line-height: 1.2;
    }
  </style>
</head>
<body>
  <div class="backdrop">
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="emeraldAbyss" cx="50%" cy="35%" r="58%">
          <stop offset="0%" stop-color="#00ff66" stop-opacity="0.42" />
          <stop offset="40%" stop-color="#047857" stop-opacity="0.3" />
          <stop offset="100%" stop-color="#010402" stop-opacity="0.98" />
        </radialGradient>
        <linearGradient id="darkIron" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#030a06" />
          <stop offset="50%" stop-color="#0b1f14" />
          <stop offset="100%" stop-color="#020604" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill="url(#emeraldAbyss)" />

      <!-- Looming Sinister Hood & Glowing Eyes Silhouette -->
      <path d="M800 70 C620 70 535 230 545 470 C555 640 665 760 800 775 C935 760 1045 640 1055 470 C1065 230 980 70 800 70 Z"
            fill="#020905" stroke="#00ff66" stroke-width="2" opacity="0.55" />
      <g style="animation: eyePulse 3.2s ease-in-out infinite;">
        <polygon points="675,275 762,302 752,315 682,292" fill="#00ff66" />
        <polygon points="925,275 838,302 848,315 918,292" fill="#00ff66" />
      </g>

      <!-- Jagged Gothic Lattice & Emerald Energy Fractures -->
      <g stroke="#00ff66" stroke-width="1.5" fill="none" opacity="0.32">
        <polyline points="120,0 240,210 190,390 310,640 220,900" />
        <polyline points="1480,0 1360,210 1410,390 1290,640 1380,900" />
        <polyline points="420,0 510,180 460,340" />
        <polyline points="1180,0 1090,180 1140,340" />
      </g>

      <!-- Heavy Gothic Chevron Beams -->
      <polygon points="0,780 610,10 705,10 85,900 0,900" fill="url(#darkIron)" />
      <polygon points="1600,780 990,10 895,10 1515,900 1600,900" fill="url(#darkIron)" />
    </svg>
  </div>

  <div class="emerald-fog"></div>
  <div class="scanlines"></div>
  <div class="vignette"></div>

  <main class="stage">
    <div class="warning-header">AVENGERS: DOOMSDAY &bull; DECEMBER 18, 2026</div>

    <div class="timer-row" id="timer">
      <div class="unit">
        <div class="digits" id="months">00</div>
        <div class="label">MONTHS</div>
      </div>
      <div class="colon">:</div>
      <div class="unit">
        <div class="digits" id="days">00</div>
        <div class="label">DAYS</div>
      </div>
      <div class="colon">:</div>
      <div class="unit">
        <div class="digits" id="hours">00</div>
        <div class="label">HOURS</div>
      </div>
      <div class="colon">:</div>
      <div class="unit">
        <div class="digits" id="minutes">00</div>
        <div class="label">MINUTES</div>
      </div>
      <div class="colon">:</div>
      <div class="unit">
        <div class="digits" id="seconds">00</div>
        <div class="label">SECONDS</div>
      </div>
    </div>

    <div class="credit-card">
      <div class="author-line">BY KRISHNADEEP CHUDASAMA</div>
      <div class="ps-line">P.S. I AM NOT EXCITED TO WATCH THIS MOVIE</div>
    </div>
  </main>

  <footer class="footer-meta">
    <div class="rating-box">
      <div class="rating-left">MARVEL<br/>STUDIOS</div>
      <div class="rating-right">DEPLOYED VIA GITHUB ACTIONS &amp; ENTRA ID OIDC &bull; AZURE CONTAINER APPS</div>
    </div>
  </footer>

  <script>
    const target = new Date('2026-12-18T00:00:00-05:00');

    function updateTimer() {
      const now = new Date();
      if (now >= target) {
        document.getElementById('months').textContent = '00';
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
      }

      let months = (target.getFullYear() - now.getFullYear()) * 12 + (target.getMonth() - now.getMonth());
      const anchor = new Date(now.getTime());
      anchor.setMonth(anchor.getMonth() + months);
      if (anchor > target) {
        months -= 1;
        anchor.setMonth(anchor.getMonth() - 1);
      }

      const diffMs = target - anchor;
      const days = Math.floor(diffMs / 86400000);
      const hours = Math.floor((diffMs % 86400000) / 3600000);
      const minutes = Math.floor((diffMs % 3600000) / 60000);
      const seconds = Math.floor((diffMs % 60000) / 1000);

      document.getElementById('months').textContent = String(months).padStart(2, '0');
      document.getElementById('days').textContent = String(days).padStart(2, '0');
      document.getElementById('hours').textContent = String(hours).padStart(2, '0');
      document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
      document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }

    updateTimer();
    setInterval(updateTimer, 1000);
  </script>
</body>
</html>`);
});

app.listen(port, () => {
  console.log(`DOOMSDAY SCARY EMERALD TIMER LISTENING ON PORT ${port}`);
});
