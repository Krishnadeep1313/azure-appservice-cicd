const express = require('express');
const app = express();
const port = process.env.PORT || 80;

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    countdownTarget: '2026-12-18T00:00:00-05:00'
  });
});

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AVENGERS: DOOMSDAY | December 18, 2026</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 100%;
      height: 100%;
      overflow: hidden;
      background-color: #030805;
      color: #ffffff;
      font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
    }

    /* Atmospheric Latverian stained-glass & mist backdrop */
    .backdrop {
      position: fixed;
      inset: 0;
      z-index: 0;
      background:
        radial-gradient(ellipse at 50% 18%, rgba(164, 214, 178, 0.28) 0%, rgba(36, 78, 52, 0.22) 28%, rgba(5, 14, 9, 0.92) 72%, #020503 100%);
    }
    .backdrop svg {
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.72;
    }
    .mist {
      position: fixed;
      inset: -10%;
      z-index: 1;
      background:
        radial-gradient(circle at 25% 45%, rgba(74, 148, 102, 0.14), transparent 45%),
        radial-gradient(circle at 78% 52%, rgba(92, 168, 118, 0.16), transparent 50%),
        radial-gradient(circle at 50% 80%, rgba(120, 190, 140, 0.12), transparent 45%);
      animation: drift 14s ease-in-out infinite alternate;
      pointer-events: none;
    }
    .vignette {
      position: fixed;
      inset: 0;
      z-index: 2;
      background: radial-gradient(circle at center, transparent 35%, rgba(0, 0, 0, 0.82) 100%);
      pointer-events: none;
    }
    @keyframes drift {
      0% { transform: scale(1) translate(0, 0); opacity: 0.75; }
      100% { transform: scale(1.06) translate(-1.5%, 1%); opacity: 1; }
    }

    /* Centered Teaser Timer */
    .stage {
      position: relative;
      z-index: 3;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }
    .timer-row {
      display: flex;
      align-items: flex-start;
      justify-content: center;
      gap: clamp(0.6rem, 2.2vw, 2.1rem);
      user-select: none;
    }
    .unit {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .digits {
      font-size: clamp(2.1rem, 6.2vw, 5.4rem);
      font-weight: 600;
      letter-spacing: 0.28em;
      padding-left: 0.28em; /* optically centers wide tracking */
      line-height: 1;
      color: #f8fafc;
      text-shadow: 0 0 24px rgba(255, 255, 255, 0.32), 0 2px 10px rgba(0, 0, 0, 0.85);
      font-variant-numeric: tabular-nums;
    }
    .colon {
      font-size: clamp(1.9rem, 5.4vw, 4.6rem);
      font-weight: 500;
      line-height: 1;
      color: rgba(248, 250, 252, 0.9);
      text-shadow: 0 0 18px rgba(255, 255, 255, 0.25);
      transform: translateY(2%);
    }
    .label {
      margin-top: clamp(0.65rem, 1.5vw, 1.15rem);
      font-size: clamp(0.55rem, 1.05vw, 0.88rem);
      font-weight: 500;
      letter-spacing: 0.36em;
      padding-left: 0.36em;
      color: rgba(241, 245, 249, 0.88);
      text-transform: uppercase;
      text-shadow: 0 1px 6px rgba(0, 0, 0, 0.9);
    }

    /* Bottom Teaser Footer */
    .footer-meta {
      position: fixed;
      bottom: 1.1rem;
      left: 50%;
      transform: translateX(-50%);
      z-index: 4;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.55rem;
      width: 100%;
      padding: 0 1rem;
    }
    .title-sub {
      font-size: clamp(0.68rem, 1.1vw, 0.85rem);
      letter-spacing: 0.42em;
      padding-left: 0.42em;
      color: rgba(209, 250, 229, 0.72);
      text-transform: uppercase;
    }
    .rating-box {
      display: inline-flex;
      border: 1px solid rgba(226, 232, 240, 0.55);
      background: rgba(5, 12, 8, 0.78);
      font-size: 0.55rem;
      letter-spacing: 0.08em;
      color: rgba(241, 245, 249, 0.8);
      text-transform: uppercase;
    }
    .rating-left {
      padding: 0.25rem 0.5rem;
      border-right: 1px solid rgba(226, 232, 240, 0.55);
      font-weight: 700;
      text-align: center;
      line-height: 1.2;
    }
    .rating-right {
      padding: 0.25rem 0.6rem;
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
        <radialGradient id="glassGlow" cx="50%" cy="22%" r="55%">
          <stop offset="0%" stop-color="#c6ecd2" stop-opacity="0.7" />
          <stop offset="45%" stop-color="#3a6b4c" stop-opacity="0.35" />
          <stop offset="100%" stop-color="#040b07" stop-opacity="0.95" />
        </radialGradient>
        <linearGradient id="beam" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#07120c" />
          <stop offset="50%" stop-color="#13261b" />
          <stop offset="100%" stop-color="#050a07" />
        </linearGradient>
      </defs>
      <!-- Illuminated stained glass pane -->
      <rect width="1600" height="900" fill="url(#glassGlow)" />
      <!-- Gothic window mullions & organic lead lines -->
      <g stroke="#08130d" stroke-width="14" fill="none" opacity="0.9">
        <polygon points="800,30 560,340 1040,340" />
        <line x1="800" y1="30" x2="800" y2="340" />
        <line x1="680" y1="185" x2="920" y2="185" />
        <path d="M580 340 Q640 240 720 340" />
        <path d="M880 340 Q960 220 1020 340" />
        <!-- Lower window -->
        <rect x="610" y="690" width="380" height="220" />
        <line x1="800" y1="690" x2="800" y2="910" />
        <line x1="610" y1="790" x2="990" y2="790" />
        <!-- Side lattice -->
        <path d="M0 120 Q180 260 140 520 T60 900" />
        <path d="M1600 100 Q1410 280 1460 540 T1540 900" />
        <line x1="120" y1="0" x2="260" y2="900" />
        <line x1="1480" y1="0" x2="1340" y2="900" />
      </g>
      <!-- Heavy architectural chevron beams -->
      <polygon points="0,780 620,20 710,20 90,900 0,900" fill="url(#beam)" />
      <polygon points="1600,780 980,20 890,20 1510,900 1600,900" fill="url(#beam)" />
      <polygon points="180,900 1280,450 1350,490 360,900" fill="#060e09" opacity="0.92" />
    </svg>
  </div>
  <div class="mist"></div>
  <div class="vignette"></div>

  <main class="stage">
    <div class="timer-row" id="timer">
      <div class="unit">
        <div class="digits" id="months">00</div>
        <div class="label">Months</div>
      </div>
      <div class="colon">:</div>
      <div class="unit">
        <div class="digits" id="days">00</div>
        <div class="label">Days</div>
      </div>
      <div class="colon">:</div>
      <div class="unit">
        <div class="digits" id="hours">00</div>
        <div class="label">Hours</div>
      </div>
      <div class="colon">:</div>
      <div class="unit">
        <div class="digits" id="minutes">00</div>
        <div class="label">Minutes</div>
      </div>
      <div class="colon">:</div>
      <div class="unit">
        <div class="digits" id="seconds">00</div>
        <div class="label">Seconds</div>
      </div>
    </div>
  </main>

  <footer class="footer-meta">
    <div class="title-sub">Avengers: Doomsday &bull; December 18, 2026</div>
    <div class="rating-box">
      <div class="rating-left">MARVEL<br/>STUDIOS</div>
      <div class="rating-right">LIVE VIA GITHUB ACTIONS &amp; ENTRA ID OIDC &bull; AZURE CONTAINER APPS</div>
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

      // Calculate exact calendar months remaining, then remaining time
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
  console.log(`Doomsday teaser timer listening on port ${port}`);
});
