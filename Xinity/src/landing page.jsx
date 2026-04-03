<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Xnity Community — Marwadi University</title>
  <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;600&display=swap" rel="stylesheet"/>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    :root {
      --cyan: #00f5ff;
      --purple: #a855f7;
      --green: #00ff88;
      --bg: #04050f;
      --surface: #0c0e1a;
      --surface2: #111427;
      --text: #e2e8f0;
      --muted: #64748b;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    html { scroll-behavior: smooth; }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: 'Syne', sans-serif;
      overflow-x: hidden;
    }

    /* ── NOISE OVERLAY ── */
    body::before {
      content: '';
      position: fixed;
      inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
      pointer-events: none;
      z-index: 0;
    }

    /* ── SCROLLBAR ── */
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--cyan); border-radius: 2px; }

    /* ── GLOW UTILITY ── */
    .glow-cyan { text-shadow: 0 0 20px var(--cyan), 0 0 40px var(--cyan); }
    .glow-purple { text-shadow: 0 0 20px var(--purple), 0 0 40px var(--purple); }
    .glow-green { text-shadow: 0 0 20px var(--green); }
    .border-glow-cyan { box-shadow: 0 0 20px rgba(0,245,255,0.2), inset 0 0 20px rgba(0,245,255,0.04); }
    .border-glow-purple { box-shadow: 0 0 20px rgba(168,85,247,0.3), inset 0 0 20px rgba(168,85,247,0.05); }

    /* ── GRID BACKGROUND ── */
    .grid-bg {
      background-image:
        linear-gradient(rgba(0,245,255,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,245,255,0.04) 1px, transparent 1px);
      background-size: 60px 60px;
    }

    /* ── NAVBAR ── */
    #navbar {
      position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
      transition: all 0.4s ease;
      padding: 1.2rem 2rem;
    }
    #navbar.scrolled {
      background: rgba(4,5,15,0.92);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(0,245,255,0.12);
      padding: 0.8rem 2rem;
    }
    .nav-link {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.78rem;
      letter-spacing: 0.1em;
      color: var(--muted);
      text-transform: uppercase;
      transition: color 0.3s, text-shadow 0.3s;
      text-decoration: none;
    }
    .nav-link:hover { color: var(--cyan); text-shadow: 0 0 15px var(--cyan); }

    /* ── HERO ── */
    .hero-gradient {
      background: radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,245,255,0.12) 0%, transparent 60%),
                  radial-gradient(ellipse 60% 40% at 80% 60%, rgba(168,85,247,0.08) 0%, transparent 50%),
                  var(--bg);
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-18px); }
    }
    @keyframes pulse-ring {
      0% { transform: scale(1); opacity: 0.6; }
      100% { transform: scale(1.8); opacity: 0; }
    }
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }
    @keyframes slide-up {
      from { opacity: 0; transform: translateY(40px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slide-in-left {
      from { opacity: 0; transform: translateX(-40px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes slide-in-right {
      from { opacity: 0; transform: translateX(40px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes scale-in {
      from { opacity: 0; transform: scale(0.85); }
      to { opacity: 1; transform: scale(1); }
    }
    @keyframes rotate-slow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes scan-line {
      0% { top: 0; }
      100% { top: 100%; }
    }
    @keyframes counter {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes glitch {
      0%, 100% { clip-path: inset(0 0 100% 0); }
      20% { clip-path: inset(30% 0 40% 0); }
      40% { clip-path: inset(60% 0 10% 0); }
      60% { clip-path: inset(10% 0 70% 0); }
      80% { clip-path: inset(80% 0 5% 0); }
    }

    .animate-float { animation: float 4s ease-in-out infinite; }
    .animate-slide-up { animation: slide-up 0.7s ease forwards; }
    .animate-scale-in { animation: scale-in 0.6s ease forwards; }
    .animate-rotate-slow { animation: rotate-slow 20s linear infinite; }

    .cursor { animation: blink 1s step-start infinite; }

    /* Stagger delays */
    .delay-100 { animation-delay: 0.1s; opacity: 0; }
    .delay-200 { animation-delay: 0.2s; opacity: 0; }
    .delay-300 { animation-delay: 0.3s; opacity: 0; }
    .delay-400 { animation-delay: 0.4s; opacity: 0; }
    .delay-500 { animation-delay: 0.5s; opacity: 0; }
    .delay-700 { animation-delay: 0.7s; opacity: 0; }
    .delay-900 { animation-delay: 0.9s; opacity: 0; }

    /* ── BUTTONS ── */
    .btn-primary {
      position: relative; overflow: hidden;
      background: transparent;
      border: 1.5px solid var(--cyan);
      color: var(--cyan);
      padding: 0.85rem 2.2rem;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.8rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      display: inline-block;
    }
    .btn-primary::before {
      content: '';
      position: absolute;
      inset: 0;
      background: var(--cyan);
      transform: translateX(-101%);
      transition: transform 0.3s ease;
      z-index: -1;
    }
    .btn-primary:hover::before { transform: translateX(0); }
    .btn-primary:hover { color: var(--bg); box-shadow: 0 0 30px rgba(0,245,255,0.5); }

    .btn-secondary {
      background: rgba(168,85,247,0.12);
      border: 1.5px solid rgba(168,85,247,0.4);
      color: var(--purple);
      padding: 0.85rem 2.2rem;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.8rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      display: inline-block;
    }
    .btn-secondary:hover {
      background: rgba(168,85,247,0.25);
      box-shadow: 0 0 25px rgba(168,85,247,0.3);
    }

    /* ── CARDS ── */
    .card {
      background: var(--surface);
      border: 1px solid rgba(255,255,255,0.06);
      transition: all 0.4s ease;
      position: relative;
      overflow: hidden;
    }
    .card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(0,245,255,0.04) 0%, transparent 60%);
      opacity: 0;
      transition: opacity 0.4s ease;
    }
    .card:hover::before { opacity: 1; }
    .card:hover {
      border-color: rgba(0,245,255,0.2);
      transform: translateY(-4px);
      box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(0,245,255,0.08);
    }

    /* ── SECTION TITLE ── */
    .section-tag {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.72rem;
      letter-spacing: 0.25em;
      text-transform: uppercase;
      color: var(--cyan);
      display: flex;
      align-items: center;
      gap: 0.6rem;
    }
    .section-tag::before, .section-tag::after {
      content: '';
      height: 1px;
      width: 30px;
      background: var(--cyan);
      opacity: 0.5;
    }
    .section-title {
      font-family: 'Space Mono', monospace;
      font-weight: 700;
      line-height: 1.1;
    }

    /* ── HACKATHON CARDS ── */
    .hack-card {
      background: var(--surface);
      border: 1px solid rgba(255,255,255,0.07);
      padding: 2rem;
      position: relative;
      overflow: hidden;
      transition: all 0.4s ease;
      cursor: pointer;
    }
    .hack-card::after {
      content: '';
      position: absolute;
      bottom: 0; left: 0;
      height: 3px;
      width: 0;
      transition: width 0.4s ease;
    }
    .hack-card.cyan-accent::after { background: var(--cyan); }
    .hack-card.purple-accent::after { background: var(--purple); }
    .hack-card.green-accent::after { background: var(--green); }
    .hack-card:hover::after { width: 100%; }
    .hack-card:hover { transform: translateY(-6px); border-color: rgba(0,245,255,0.15); }

    /* ── TEAM MEMBER CARD ── */
    .team-card {
      background: var(--surface);
      border: 1px solid rgba(255,255,255,0.07);
      padding: 1.8rem 1.5rem;
      text-align: center;
      position: relative;
      overflow: hidden;
      transition: all 0.4s ease;
    }
    .team-card::before {
      content: '';
      position: absolute;
      top: 0; left: 50%; transform: translateX(-50%);
      height: 2px;
      width: 0;
      background: linear-gradient(90deg, transparent, var(--cyan), transparent);
      transition: width 0.4s ease;
    }
    .team-card:hover::before { width: 100%; }
    .team-card:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(0,0,0,0.4); }

    .avatar-ring {
      width: 80px; height: 80px;
      border-radius: 50%;
      border: 2px solid rgba(0,245,255,0.3);
      display: flex; align-items: center; justify-content: center;
      margin: 0 auto 1rem;
      position: relative;
      font-size: 2rem;
      background: var(--surface2);
    }
    .avatar-ring::before {
      content: '';
      position: absolute;
      inset: -4px;
      border-radius: 50%;
      border: 1px dashed rgba(0,245,255,0.2);
      animation: rotate-slow 10s linear infinite;
    }

    /* ── FAQ ── */
    .faq-item {
      border: 1px solid rgba(255,255,255,0.07);
      background: var(--surface);
      overflow: hidden;
      transition: border-color 0.3s ease;
    }
    .faq-item.open { border-color: rgba(0,245,255,0.2); }
    .faq-question {
      padding: 1.3rem 1.8rem;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: 600;
      font-size: 1rem;
      user-select: none;
    }
    .faq-answer {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.4s ease, padding 0.3s ease;
      font-family: 'Syne', sans-serif;
      font-size: 0.93rem;
      color: var(--muted);
      line-height: 1.7;
      padding: 0 1.8rem;
    }
    .faq-item.open .faq-answer {
      max-height: 200px;
      padding: 0 1.8rem 1.3rem;
    }
    .faq-icon {
      width: 24px; height: 24px;
      display: flex; align-items: center; justify-content: center;
      border: 1px solid rgba(0,245,255,0.3);
      border-radius: 50%;
      color: var(--cyan);
      font-size: 1.1rem;
      transition: transform 0.3s ease;
      flex-shrink: 0;
    }
    .faq-item.open .faq-icon { transform: rotate(45deg); }

    /* ── STATS ── */
    .stat-card {
      background: var(--surface);
      border: 1px solid rgba(255,255,255,0.07);
      padding: 2rem;
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    .stat-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 50% 0%, rgba(0,245,255,0.06) 0%, transparent 70%);
    }

    /* ── FOOTER ── */
    footer {
      background: var(--surface);
      border-top: 1px solid rgba(0,245,255,0.1);
    }
    .social-link {
      width: 44px; height: 44px;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      color: var(--muted);
      font-size: 1.1rem;
      transition: all 0.3s ease;
      text-decoration: none;
    }
    .social-link:hover {
      border-color: var(--cyan);
      color: var(--cyan);
      box-shadow: 0 0 15px rgba(0,245,255,0.3);
    }

    /* ── SCROLL REVEAL ── */
    .reveal {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }
    .reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }
    .reveal-left {
      opacity: 0;
      transform: translateX(-30px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }
    .reveal-left.visible {
      opacity: 1;
      transform: translateX(0);
    }
    .reveal-right {
      opacity: 0;
      transform: translateX(30px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }
    .reveal-right.visible {
      opacity: 1;
      transform: translateX(0);
    }

    /* ── HAMBURGER ── */
    .hamburger { cursor: pointer; display: none; flex-direction: column; gap: 5px; }
    .hamburger span { width: 25px; height: 2px; background: var(--cyan); transition: all 0.3s; display: block; }
    @media (max-width: 768px) {
      .hamburger { display: flex; }
      .nav-menu { display: none; position: absolute; top: 100%; left: 0; right: 0; background: rgba(4,5,15,0.97); border-bottom: 1px solid rgba(0,245,255,0.1); padding: 1rem 2rem; }
      .nav-menu.open { display: flex; flex-direction: column; gap: 1rem; }
    }

    /* ── HEXAGON DECORATION ── */
    .hex {
      width: 60px; height: 60px;
      background: rgba(0,245,255,0.05);
      clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
      position: absolute;
      animation: float 6s ease-in-out infinite;
    }

    /* ── PARTICLE DOTS ── */
    .particle {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      animation: float linear infinite;
    }

    /* ── BADGE ── */
    .badge {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.65rem;
      letter-spacing: 0.1em;
      padding: 0.25rem 0.7rem;
      border-radius: 2px;
      text-transform: uppercase;
    }
    .badge-cyan { background: rgba(0,245,255,0.1); color: var(--cyan); border: 1px solid rgba(0,245,255,0.25); }
    .badge-purple { background: rgba(168,85,247,0.1); color: var(--purple); border: 1px solid rgba(168,85,247,0.25); }
    .badge-green { background: rgba(0,255,136,0.1); color: var(--green); border: 1px solid rgba(0,255,136,0.25); }
    .badge-orange { background: rgba(251,146,60,0.1); color: #fb923c; border: 1px solid rgba(251,146,60,0.25); }

    /* progress bar */
    .progress-bar {
      height: 2px;
      background: rgba(255,255,255,0.07);
      position: relative;
      overflow: hidden;
    }
    .progress-fill {
      position: absolute;
      inset-y: 0; left: 0;
      background: linear-gradient(90deg, var(--cyan), var(--purple));
      transition: width 1.5s ease;
      width: 0;
    }

    /* timeline */
    .timeline-dot {
      width: 12px; height: 12px;
      border-radius: 50%;
      background: var(--cyan);
      box-shadow: 0 0 10px var(--cyan);
      flex-shrink: 0;
      margin-top: 4px;
    }

    /* newsletter */
    .input-field {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.1);
      color: var(--text);
      padding: 0.85rem 1.2rem;
      font-family: 'Syne', sans-serif;
      outline: none;
      transition: border-color 0.3s;
      width: 100%;
    }
    .input-field:focus { border-color: var(--cyan); box-shadow: 0 0 0 2px rgba(0,245,255,0.1); }
    .input-field::placeholder { color: var(--muted); }
  </style>
</head>
<body>

<!-- ══════════════════════ NAVBAR ══════════════════════ -->
<nav id="navbar">
  <div class="max-w-7xl mx-auto flex items-center justify-between">
    <a href="#" class="flex items-center gap-3">
      <div style="width:38px;height:38px;background:linear-gradient(135deg,#00f5ff22,#a855f722);border:1.5px solid rgba(0,245,255,0.4);display:flex;align-items:center;justify-content:center;clip-path:polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%);">
        <span style="font-family:'Space Mono',monospace;font-size:0.9rem;font-weight:700;color:#00f5ff;">X</span>
      </div>
      <span style="font-family:'Space Mono',monospace;font-weight:700;font-size:1.1rem;letter-spacing:0.05em;">
        <span style="color:#00f5ff;">X</span>nity
      </span>
    </a>

    <div class="hamburger" id="hamburger" onclick="toggleMenu()">
      <span></span><span></span><span></span>
    </div>

    <div class="hidden md:flex items-center gap-8" id="navLinks">
      <a href="#about" class="nav-link">About</a>
      <a href="#hackathons" class="nav-link">Hackathons</a>
      <a href="#team" class="nav-link">Team</a>
      <a href="#faq" class="nav-link">FAQ</a>
      <a href="#contact" class="nav-link">Contact</a>
      <a href="#join" class="btn-primary" style="padding:0.5rem 1.4rem;font-size:0.72rem;">Join Us</a>
    </div>

    <div class="nav-menu" id="mobileMenu">
      <a href="#about" class="nav-link" onclick="toggleMenu()">About</a>
      <a href="#hackathons" class="nav-link" onclick="toggleMenu()">Hackathons</a>
      <a href="#team" class="nav-link" onclick="toggleMenu()">Team</a>
      <a href="#faq" class="nav-link" onclick="toggleMenu()">FAQ</a>
      <a href="#contact" class="nav-link" onclick="toggleMenu()">Contact</a>
    </div>
  </div>
</nav>


<!-- ══════════════════════ HERO ══════════════════════ -->
<section class="hero-gradient grid-bg min-h-screen flex items-center relative overflow-hidden" style="padding-top:5rem;">
  <!-- decorative hexagons -->
  <div class="hex" style="top:15%;right:8%;width:80px;height:80px;animation-delay:0s;"></div>
  <div class="hex" style="top:60%;right:18%;width:45px;height:45px;animation-delay:2s;opacity:0.4;"></div>
  <div class="hex" style="top:30%;left:4%;width:55px;height:55px;animation-delay:1s;opacity:0.3;"></div>
  <div class="hex" style="bottom:20%;left:10%;width:35px;height:35px;animation-delay:3s;opacity:0.2;"></div>

  <!-- glow orbs -->
  <div style="position:absolute;top:20%;left:50%;transform:translateX(-50%);width:600px;height:600px;background:radial-gradient(circle,rgba(0,245,255,0.05) 0%,transparent 70%);pointer-events:none;"></div>
  <div style="position:absolute;bottom:10%;right:0;width:400px;height:400px;background:radial-gradient(circle,rgba(168,85,247,0.06) 0%,transparent 70%);pointer-events:none;"></div>

  <div class="max-w-7xl mx-auto px-6 w-full">
    <div class="grid md:grid-cols-2 gap-12 items-center">
      <!-- Left -->
      <div>
        <div class="section-tag animate-slide-up delay-100 mb-5">Marwadi University &nbsp;•&nbsp; Est. 2022</div>

        <h1 class="section-title text-5xl md:text-7xl mb-6 animate-slide-up delay-200" style="font-size:clamp(2.8rem,6vw,5rem);">
          Build.<br/>
          <span style="color:var(--cyan);" class="glow-cyan">Hack.</span><br/>
          <span style="color:var(--purple);" class="glow-purple">Innovate.</span>
        </h1>

        <p class="animate-slide-up delay-300 mb-8" style="color:var(--muted);font-size:1.05rem;line-height:1.8;max-width:480px;">
          Xnity Community is Marwadi University's premier tech collective — where students break limits, build the future, and compete on the biggest stages.
        </p>

        <!-- Terminal line -->
        <div class="animate-slide-up delay-400 mb-10" style="background:var(--surface);border:1px solid rgba(0,245,255,0.15);padding:1rem 1.4rem;max-width:420px;">
          <span style="color:var(--green);font-family:'JetBrains Mono',monospace;font-size:0.82rem;">$</span>
          <span style="color:var(--muted);font-family:'JetBrains Mono',monospace;font-size:0.82rem;"> xnity --</span>
          <span id="typewriter" style="color:var(--cyan);font-family:'JetBrains Mono',monospace;font-size:0.82rem;"></span>
          <span class="cursor" style="color:var(--cyan);font-family:'JetBrains Mono',monospace;">|</span>
        </div>

        <div class="flex flex-wrap gap-4 animate-slide-up delay-500">
          <a href="#join" class="btn-primary">Join the Community</a>
          <a href="#hackathons" class="btn-secondary">View Hackathons</a>
        </div>
      </div>

      <!-- Right — Animated Logo / Visual -->
      <div class="hidden md:flex items-center justify-center animate-float">
        <div style="position:relative;width:380px;height:380px;">
          <!-- outer ring -->
          <div style="position:absolute;inset:0;border:1px dashed rgba(0,245,255,0.15);border-radius:50%;animation:rotate-slow 30s linear infinite;"></div>
          <!-- middle ring -->
          <div style="position:absolute;inset:30px;border:1px dashed rgba(168,85,247,0.2);border-radius:50%;animation:rotate-slow 20s linear infinite reverse;"></div>
          <!-- inner circle -->
          <div style="position:absolute;inset:60px;background:radial-gradient(135deg,rgba(0,245,255,0.08),rgba(168,85,247,0.08));border:1.5px solid rgba(0,245,255,0.25);border-radius:50%;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(10px);">
            <div style="text-align:center;">
              <div style="font-family:'Space Mono',monospace;font-size:4rem;font-weight:700;color:var(--cyan);text-shadow:0 0 30px var(--cyan),0 0 60px rgba(0,245,255,0.5);">X</div>
              <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;letter-spacing:0.2em;color:var(--muted);margin-top:0.3rem;">NITY</div>
            </div>
          </div>
          <!-- dots on ring -->
          <div style="position:absolute;top:20px;left:50%;transform:translateX(-50%);width:8px;height:8px;background:var(--cyan);border-radius:50%;box-shadow:0 0 10px var(--cyan);"></div>
          <div style="position:absolute;bottom:20px;left:50%;transform:translateX(-50%);width:8px;height:8px;background:var(--purple);border-radius:50%;box-shadow:0 0 10px var(--purple);"></div>
          <div style="position:absolute;left:20px;top:50%;transform:translateY(-50%);width:8px;height:8px;background:var(--green);border-radius:50%;box-shadow:0 0 10px var(--green);"></div>
          <div style="position:absolute;right:20px;top:50%;transform:translateY(-50%);width:8px;height:8px;background:var(--cyan);border-radius:50%;box-shadow:0 0 10px var(--cyan);"></div>
        </div>
      </div>
    </div>

    <!-- Stats Bar -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 animate-slide-up delay-700">
      <div class="stat-card">
        <div style="font-family:'Space Mono',monospace;font-size:2.2rem;font-weight:700;color:var(--cyan);" class="counter" data-target="6">0</div>
        <div style="font-size:0.82rem;color:var(--muted);margin-top:0.3rem;font-family:'JetBrains Mono',monospace;letter-spacing:0.05em;">Hackathons Hosted</div>
      </div>
      <div class="stat-card">
        <div style="font-family:'Space Mono',monospace;font-size:2.2rem;font-weight:700;color:var(--purple);" class="counter" data-target="500">0</div>
        <div style="font-size:0.82rem;color:var(--muted);margin-top:0.3rem;font-family:'JetBrains Mono',monospace;letter-spacing:0.05em;">Students Reached</div>
      </div>
      <div class="stat-card">
        <div style="font-family:'Space Mono',monospace;font-size:2.2rem;font-weight:700;color:var(--green);" class="counter" data-target="120">0</div>
        <div style="font-size:0.82rem;color:var(--muted);margin-top:0.3rem;font-family:'JetBrains Mono',monospace;letter-spacing:0.05em;">Projects Built</div>
      </div>
      <div class="stat-card">
        <div style="font-family:'Space Mono',monospace;font-size:2.2rem;font-weight:700;color:#fb923c;" class="counter" data-target="30">0</div>
        <div style="font-size:0.82rem;color:var(--muted);margin-top:0.3rem;font-family:'JetBrains Mono',monospace;letter-spacing:0.05em;">Active Members</div>
      </div>
    </div>
  </div>

  <!-- scroll indicator -->
  <div style="position:absolute;bottom:2rem;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:0.4rem;opacity:0.4;">
    <span style="font-family:'JetBrains Mono',monospace;font-size:0.65rem;letter-spacing:0.2em;color:var(--muted);">SCROLL</span>
    <div style="width:1px;height:40px;background:linear-gradient(to bottom,var(--cyan),transparent);"></div>
  </div>
</section>


<!-- ══════════════════════ ABOUT ══════════════════════ -->
<section id="about" style="padding:6rem 0;background:var(--bg);">
  <div class="max-w-7xl mx-auto px-6">
    <div class="grid md:grid-cols-2 gap-16 items-center">

      <div class="reveal-left">
        <div class="section-tag mb-4">Who We Are</div>
        <h2 class="section-title text-4xl md:text-5xl mb-6">More Than Just a<br/><span style="color:var(--cyan);">Community.</span></h2>
        <p style="color:var(--muted);line-height:1.9;font-size:1rem;margin-bottom:1.5rem;">
          Xnity is a student-led tech community at <strong style="color:var(--text);">Marwadi University, Rajkot</strong> dedicated to fostering innovation, collaboration, and technical excellence. We organize hackathons, workshops, and coding events to give students a real-world platform.
        </p>
        <p style="color:var(--muted);line-height:1.9;font-size:1rem;margin-bottom:2rem;">
          Our mission is simple — <span style="color:var(--cyan);">bridge the gap between classroom learning and industry-ready skills</span> by building a space where ideas come to life.
        </p>

        <!-- pillars -->
        <div class="grid grid-cols-2 gap-4">
          <div style="background:var(--surface2);border:1px solid rgba(0,245,255,0.1);padding:1.2rem;border-left:3px solid var(--cyan);">
            <div style="font-size:1.5rem;margin-bottom:0.4rem;">🚀</div>
            <div style="font-weight:700;font-size:0.9rem;margin-bottom:0.3rem;">Launch Ideas</div>
            <div style="font-size:0.82rem;color:var(--muted);">From concept to demo in 24-48 hours.</div>
          </div>
          <div style="background:var(--surface2);border:1px solid rgba(168,85,247,0.1);padding:1.2rem;border-left:3px solid var(--purple);">
            <div style="font-size:1.5rem;margin-bottom:0.4rem;">🤝</div>
            <div style="font-weight:700;font-size:0.9rem;margin-bottom:0.3rem;">Collaborate</div>
            <div style="font-size:0.82rem;color:var(--muted);">Build with peers across departments.</div>
          </div>
          <div style="background:var(--surface2);border:1px solid rgba(0,255,136,0.1);padding:1.2rem;border-left:3px solid var(--green);">
            <div style="font-size:1.5rem;margin-bottom:0.4rem;">🏆</div>
            <div style="font-weight:700;font-size:0.9rem;margin-bottom:0.3rem;">Win & Shine</div>
            <div style="font-size:0.82rem;color:var(--muted);">Cash prizes, goodies & recognition.</div>
          </div>
          <div style="background:var(--surface2);border:1px solid rgba(251,146,60,0.1);padding:1.2rem;border-left:3px solid #fb923c;">
            <div style="font-size:1.5rem;margin-bottom:0.4rem;">📈</div>
            <div style="font-weight:700;font-size:0.9rem;margin-bottom:0.3rem;">Grow Skills</div>
            <div style="font-size:0.82rem;color:var(--muted);">Mentors, workshops & real feedback.</div>
          </div>
        </div>
      </div>

      <!-- Timeline -->
      <div class="reveal-right">
        <div style="font-family:'JetBrains Mono',monospace;font-size:0.75rem;letter-spacing:0.15em;color:var(--muted);margin-bottom:1.5rem;text-transform:uppercase;">Our Journey</div>
        <div style="display:flex;flex-direction:column;gap:0;">

          <div style="display:flex;gap:1.2rem;">
            <div style="display:flex;flex-direction:column;align-items:center;">
              <div class="timeline-dot"></div>
              <div style="width:1px;height:100%;background:rgba(0,245,255,0.15);flex:1;min-height:50px;"></div>
            </div>
            <div style="padding-bottom:2rem;">
              <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:var(--cyan);margin-bottom:0.3rem;">2022 — FOUNDED</div>
              <div style="font-weight:700;margin-bottom:0.3rem;">Xnity Born 🎉</div>
              <div style="font-size:0.88rem;color:var(--muted);">A small group of passionate students came together with a vision to make MU a hub of innovation.</div>
            </div>
          </div>

          <div style="display:flex;gap:1.2rem;">
            <div style="display:flex;flex-direction:column;align-items:center;">
              <div class="timeline-dot" style="background:var(--purple);box-shadow:0 0 10px var(--purple);"></div>
              <div style="width:1px;height:100%;background:rgba(168,85,247,0.15);flex:1;min-height:50px;"></div>
            </div>
            <div style="padding-bottom:2rem;">
              <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:var(--purple);margin-bottom:0.3rem;">2023 — FIRST HACKATHON</div>
              <div style="font-weight:700;margin-bottom:0.3rem;">HackXnity v1.0 🔥</div>
              <div style="font-size:0.88rem;color:var(--muted);">Launched our flagship hackathon with 200+ participants, 40+ teams, and incredible projects.</div>
            </div>
          </div>

          <div style="display:flex;gap:1.2rem;">
            <div style="display:flex;flex-direction:column;align-items:center;">
              <div class="timeline-dot" style="background:var(--green);box-shadow:0 0 10px var(--green);"></div>
              <div style="width:1px;height:100%;background:rgba(0,255,136,0.15);flex:1;min-height:50px;"></div>
            </div>
            <div style="padding-bottom:2rem;">
              <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:var(--green);margin-bottom:0.3rem;">2024 — SCALING UP</div>
              <div style="font-weight:700;margin-bottom:0.3rem;">5+ Events & Growing 🚀</div>
              <div style="font-size:0.88rem;color:var(--muted);">Hosted multiple themed hackathons, workshops, and coding challenges across departments.</div>
            </div>
          </div>

          <div style="display:flex;gap:1.2rem;">
            <div style="display:flex;flex-direction:column;align-items:center;">
              <div class="timeline-dot" style="background:#fb923c;box-shadow:0 0 10px #fb923c;"></div>
            </div>
            <div style="padding-bottom:1rem;">
              <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:#fb923c;margin-bottom:0.3rem;">2025 — NOW</div>
              <div style="font-weight:700;margin-bottom:0.3rem;">Bigger than Ever 💥</div>
              <div style="font-size:0.88rem;color:var(--muted);">500+ students touched. Xnity is now the go-to tech community at Marwadi University.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


<!-- ══════════════════════ HACKATHONS ══════════════════════ -->
<section id="hackathons" style="padding:6rem 0;background:var(--surface);">
  <div class="max-w-7xl mx-auto px-6">
    <div class="text-center reveal" style="margin-bottom:4rem;">
      <div class="section-tag" style="justify-content:center;margin-bottom:1rem;">Past Events</div>
      <h2 class="section-title text-4xl md:text-5xl">Hackathons We've <span style="color:var(--cyan);">Hosted</span></h2>
      <p style="color:var(--muted);margin-top:1rem;max-width:500px;margin-left:auto;margin-right:auto;font-size:0.95rem;">Every hackathon is a story of sleepless nights, bold ideas, and breakthroughs.</p>
    </div>

    <div class="grid md:grid-cols-3 gap-6">

      <div class="hack-card cyan-accent reveal" style="animation-delay:0.1s;">
        <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:1.5rem;">
          <span class="badge badge-cyan">Completed</span>
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:var(--muted);">Feb 2023</span>
        </div>
        <div style="font-size:2.5rem;margin-bottom:0.8rem;">⚡</div>
        <h3 style="font-family:'Space Mono',monospace;font-weight:700;font-size:1.3rem;margin-bottom:0.6rem;color:var(--cyan);">HackXnity v1.0</h3>
        <p style="color:var(--muted);font-size:0.88rem;line-height:1.7;margin-bottom:1.2rem;">The inaugural hackathon that started it all. Theme: <em>Smart Campus Solutions</em>. 24-hour sprint with 40+ teams competing.</p>
        <div class="progress-bar" style="margin-bottom:0.4rem;">
          <div class="progress-fill" data-width="85"></div>
        </div>
        <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:0.68rem;color:var(--muted);">
          <span>Participation Rate</span><span style="color:var(--cyan);">85%</span>
        </div>
        <div style="display:flex;gap:1rem;margin-top:1.2rem;font-size:0.82rem;color:var(--muted);">
          <span>👥 200+ Participants</span>
          <span>🏆 10 Winners</span>
        </div>
      </div>

      <div class="hack-card purple-accent reveal" style="animation-delay:0.2s;">
        <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:1.5rem;">
          <span class="badge badge-purple">Completed</span>
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:var(--muted);">Aug 2023</span>
        </div>
        <div style="font-size:2.5rem;margin-bottom:0.8rem;">🤖</div>
        <h3 style="font-family:'Space Mono',monospace;font-weight:700;font-size:1.3rem;margin-bottom:0.6rem;color:var(--purple);">AIThon 2023</h3>
        <p style="color:var(--muted);font-size:0.88rem;line-height:1.7;margin-bottom:1.2rem;">AI & ML focused hackathon. Theme: <em>AI for Social Good</em>. Students built intelligent solutions to real community problems.</p>
        <div class="progress-bar" style="margin-bottom:0.4rem;">
          <div class="progress-fill" data-width="78"></div>
        </div>
        <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:0.68rem;color:var(--muted);">
          <span>Participation Rate</span><span style="color:var(--purple);">78%</span>
        </div>
        <div style="display:flex;gap:1rem;margin-top:1.2rem;font-size:0.82rem;color:var(--muted);">
          <span>👥 150+ Participants</span>
          <span>🏆 8 Winners</span>
        </div>
      </div>

      <div class="hack-card green-accent reveal" style="animation-delay:0.3s;">
        <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:1.5rem;">
          <span class="badge badge-green">Completed</span>
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:var(--muted);">Jan 2024</span>
        </div>
        <div style="font-size:2.5rem;margin-bottom:0.8rem;">🌱</div>
        <h3 style="font-family:'Space Mono',monospace;font-weight:700;font-size:1.3rem;margin-bottom:0.6rem;color:var(--green);">GreenHack 2024</h3>
        <p style="color:var(--muted);font-size:0.88rem;line-height:1.7;margin-bottom:1.2rem;">Sustainability & ClimaTech hackathon. Theme: <em>Tech for Planet</em>. 48 hours of building eco-friendly solutions.</p>
        <div class="progress-bar" style="margin-bottom:0.4rem;">
          <div class="progress-fill" data-width="92"></div>
        </div>
        <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:0.68rem;color:var(--muted);">
          <span>Participation Rate</span><span style="color:var(--green);">92%</span>
        </div>
        <div style="display:flex;gap:1rem;margin-top:1.2rem;font-size:0.82rem;color:var(--muted);">
          <span>👥 250+ Participants</span>
          <span>🏆 12 Winners</span>
        </div>
      </div>

      <div class="hack-card cyan-accent reveal" style="animation-delay:0.4s;">
        <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:1.5rem;">
          <span class="badge badge-cyan">Completed</span>
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:var(--muted);">Jun 2024</span>
        </div>
        <div style="font-size:2.5rem;margin-bottom:0.8rem;">🌐</div>
        <h3 style="font-family:'Space Mono',monospace;font-weight:700;font-size:1.3rem;margin-bottom:0.6rem;color:var(--cyan);">WebWave 2024</h3>
        <p style="color:var(--muted);font-size:0.88rem;line-height:1.7;margin-bottom:1.2rem;">Full-stack web development hackathon. Theme: <em>Next-Gen Web Apps</em>. HTML to deployment in 36 hours.</p>
        <div class="progress-bar" style="margin-bottom:0.4rem;">
          <div class="progress-fill" data-width="88"></div>
        </div>
        <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:0.68rem;color:var(--muted);">
          <span>Participation Rate</span><span style="color:var(--cyan);">88%</span>
        </div>
        <div style="display:flex;gap:1rem;margin-top:1.2rem;font-size:0.82rem;color:var(--muted);">
          <span>👥 180+ Participants</span>
          <span>🏆 9 Winners</span>
        </div>
      </div>

      <div class="hack-card purple-accent reveal" style="animation-delay:0.5s;">
        <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:1.5rem;">
          <span class="badge badge-purple">Completed</span>
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;color:var(--muted);">Nov 2024</span>
        </div>
        <div style="font-size:2.5rem;margin-bottom:0.8rem;">🔐</div>
        <h3 style="font-family:'Space Mono',monospace;font-weight:700;font-size:1.3rem;margin-bottom:0.6rem;color:var(--purple);">CyberXnity 2024</h3>
        <p style="color:var(--muted);font-size:0.88rem;line-height:1.7;margin-bottom:1.2rem;">Cybersecurity & Capture The Flag challenge. Theme: <em>Hack the Hackers</em>. Intense CTF battles and security projects.</p>
        <div class="progress-bar" style="margin-bottom:0.4rem;">
          <div class="progress-fill" data-width="75"></div>
        </div>
        <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:0.68rem;color:var(--muted);">
          <span>Participation Rate</span><span style="color:var(--purple);">75%</span>
        </div>
        <div style="display:flex;gap:1rem;margin-top:1.2rem;font-size:0.82rem;color:var(--muted);">
          <span>👥 130+ Participants</span>
          <span>🏆 6 Winners</span>
        </div>
      </div>

      <!-- Upcoming -->
      <div class="hack-card reveal" style="animation-delay:0.6s;border-color:rgba(251,146,60,0.2);background:linear-gradient(135deg,rgba(251,146,60,0.04),var(--surface));">
        <div style="position:absolute;top:1.2rem;right:1.2rem;">
          <span class="badge badge-orange" style="animation:pulse-ring 2s ease infinite;">● Upcoming</span>
        </div>
        <div style="padding-top:1rem;">
          <div style="font-size:2.5rem;margin-bottom:0.8rem;">🚀</div>
          <h3 style="font-family:'Space Mono',monospace;font-weight:700;font-size:1.3rem;margin-bottom:0.6rem;color:#fb923c;">HackXnity v3.0</h3>
          <p style="color:var(--muted);font-size:0.88rem;line-height:1.7;margin-bottom:1.5rem;">Our biggest hackathon yet! Theme: <em>Build for Bharat</em>. 48-hour mega event with mentors, prizes, and industry judges.</p>
          <a href="#join" class="btn-primary" style="border-color:#fb923c;color:#fb923c;font-size:0.72rem;padding:0.6rem 1.5rem;">Register Now →</a>
        </div>
      </div>
    </div>
  </div>
</section>


<!-- ══════════════════════ TEAM ══════════════════════ -->
<section id="team" style="padding:6rem 0;background:var(--bg);">
  <div class="max-w-7xl mx-auto px-6">
    <div class="text-center reveal" style="margin-bottom:4rem;">
      <div class="section-tag" style="justify-content:center;margin-bottom:1rem;">The People</div>
      <h2 class="section-title text-4xl md:text-5xl">Meet the <span style="color:var(--purple);">Dream Team</span></h2>
      <p style="color:var(--muted);margin-top:1rem;font-size:0.95rem;">The minds behind every successful hackathon at Marwadi University.</p>
    </div>

    <!-- Core Leadership -->
    <div style="font-family:'JetBrains Mono',monospace;font-size:0.72rem;letter-spacing:0.2em;color:var(--cyan);text-transform:uppercase;text-align:center;margin-bottom:2rem;">— Core Leadership —</div>
    <div class="grid md:grid-cols-3 gap-6 mb-8">

      <div class="team-card reveal">
        <div class="avatar-ring" style="border-color:rgba(0,245,255,0.4);">👑</div>
        <h3 style="font-weight:800;font-size:1.1rem;margin-bottom:0.2rem;">Arjun Mehta</h3>
        <div style="font-family:'JetBrains Mono',monospace;font-size:0.72rem;color:var(--cyan);letter-spacing:0.1em;margin-bottom:0.8rem;">COMMUNITY LEAD</div>
        <p style="font-size:0.82rem;color:var(--muted);line-height:1.6;margin-bottom:1rem;">Visionary behind Xnity. CS final year. Loves DSA, system design, and cold brew coffee.</p>
        <div style="display:flex;gap:0.6rem;justify-content:center;">
          <span class="badge badge-cyan">Leadership</span>
          <span class="badge badge-purple">DSA</span>
        </div>
      </div>

      <div class="team-card reveal" style="animation-delay:0.1s;">
        <div class="avatar-ring" style="border-color:rgba(168,85,247,0.4);">⚡</div>
        <h3 style="font-weight:800;font-size:1.1rem;margin-bottom:0.2rem;">Priya Sharma</h3>
        <div style="font-family:'JetBrains Mono',monospace;font-size:0.72rem;color:var(--purple);letter-spacing:0.1em;margin-bottom:0.8rem;">CO-FOUNDER & TECH LEAD</div>
        <p style="font-size:0.82rem;color:var(--muted);line-height:1.6;margin-bottom:1rem;">Full-stack developer, hackathon veteran, and the reason our website doesn't break.</p>
        <div style="display:flex;gap:0.6rem;justify-content:center;">
          <span class="badge badge-purple">Full Stack</span>
          <span class="badge badge-green">React</span>
        </div>
      </div>

      <div class="team-card reveal" style="animation-delay:0.2s;">
        <div class="avatar-ring" style="border-color:rgba(0,255,136,0.4);">🎯</div>
        <h3 style="font-weight:800;font-size:1.1rem;margin-bottom:0.2rem;">Karan Patel</h3>
        <div style="font-family:'JetBrains Mono',monospace;font-size:0.72rem;color:var(--green);letter-spacing:0.1em;margin-bottom:0.8rem;">HEAD OF EVENTS</div>
        <p style="font-size:0.82rem;color:var(--muted);line-height:1.6;margin-bottom:1rem;">Logistics wizard. Has successfully organized 4 hackathons without losing his mind. Yet.</p>
        <div style="display:flex;gap:0.6rem;justify-content:center;">
          <span class="badge badge-green">Management</span>
          <span class="badge badge-cyan">Operations</span>
        </div>
      </div>
    </div>

    <!-- Core Team -->
    <div style="font-family:'JetBrains Mono',monospace;font-size:0.72rem;letter-spacing:0.2em;color:var(--muted);text-transform:uppercase;text-align:center;margin-bottom:2rem;">— Core Team —</div>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">

      <div class="team-card reveal" style="animation-delay:0.3s;">
        <div class="avatar-ring" style="width:60px;height:60px;font-size:1.5rem;border-color:rgba(251,146,60,0.3);">🎨</div>
        <h3 style="font-weight:700;font-size:0.95rem;margin-bottom:0.15rem;">Sneha Rao</h3>
        <div style="font-family:'JetBrains Mono',monospace;font-size:0.65rem;color:#fb923c;margin-bottom:0.5rem;">UI/UX LEAD</div>
        <p style="font-size:0.78rem;color:var(--muted);">Designs experiences that wow.</p>
      </div>

      <div class="team-card reveal" style="animation-delay:0.4s;">
        <div class="avatar-ring" style="width:60px;height:60px;font-size:1.5rem;border-color:rgba(0,245,255,0.3);">🔐</div>
        <h3 style="font-weight:700;font-size:0.95rem;margin-bottom:0.15rem;">Raj Gupta</h3>
        <div style="font-family:'JetBrains Mono',monospace;font-size:0.65rem;color:var(--cyan);margin-bottom:0.5rem;">SECURITY LEAD</div>
        <p style="font-size:0.78rem;color:var(--muted);">CTF champ & cyber defender.</p>
      </div>

      <div class="team-card reveal" style="animation-delay:0.5s;">
        <div class="avatar-ring" style="width:60px;height:60px;font-size:1.5rem;border-color:rgba(168,85,247,0.3);">📱</div>
        <h3 style="font-weight:700;font-size:0.95rem;margin-bottom:0.15rem;">Ananya Singh</h3>
        <div style="font-family:'JetBrains Mono',monospace;font-size:0.65rem;color:var(--purple);margin-bottom:0.5rem;">MOBILE DEV LEAD</div>
        <p style="font-size:0.78rem;color:var(--muted);">Flutter & React Native ninja.</p>
      </div>

      <div class="team-card reveal" style="animation-delay:0.6s;">
        <div class="avatar-ring" style="width:60px;height:60px;font-size:1.5rem;border-color:rgba(0,255,136,0.3);">📊</div>
        <h3 style="font-weight:700;font-size:0.95rem;margin-bottom:0.15rem;">Dev Shah</h3>
        <div style="font-family:'JetBrains Mono',monospace;font-size:0.65rem;color:var(--green);margin-bottom:0.5rem;">ML/AI LEAD</div>
        <p style="font-size:0.78rem;color:var(--muted);">Neural nets & data pipelines.</p>
      </div>
    </div>
  </div>
</section>


<!-- ══════════════════════ JOIN ══════════════════════ -->
<section id="join" style="padding:6rem 0;background:var(--surface);position:relative;overflow:hidden;">
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse 80% 80% at 50% 50%,rgba(0,245,255,0.05) 0%,transparent 70%);pointer-events:none;"></div>

  <div class="max-w-3xl mx-auto px-6 text-center reveal">
    <div class="section-tag" style="justify-content:center;margin-bottom:1rem;">Get Involved</div>
    <h2 class="section-title text-4xl md:text-5xl mb-6">Ready to <span style="color:var(--cyan);">Build</span> Something <span style="color:var(--purple);">Epic?</span></h2>
    <p style="color:var(--muted);margin-bottom:2.5rem;line-height:1.8;font-size:1rem;">Whether you're a coder, designer, problem-solver, or just curious — there's a place for you in Xnity. Drop your email and we'll keep you posted on upcoming hackathons and workshops.</p>

    <div style="display:flex;gap:0;max-width:500px;margin:0 auto 2rem;" class="flex-col md:flex-row">
      <input class="input-field" type="email" id="emailInput" placeholder="your@email.com" style="flex:1;border-right:none;" />
      <button onclick="handleJoin()" class="btn-primary" style="white-space:nowrap;border-left:none;">Join Xnity →</button>
    </div>
    <div id="joinMsg" style="display:none;color:var(--green);font-family:'JetBrains Mono',monospace;font-size:0.85rem;"></div>

    <div style="display:flex;gap:2rem;justify-content:center;margin-top:2rem;flex-wrap:wrap;">
      <div style="display:flex;align-items:center;gap:0.5rem;color:var(--muted);font-size:0.85rem;">
        <span style="color:var(--green);">✓</span> No spam, ever
      </div>
      <div style="display:flex;align-items:center;gap:0.5rem;color:var(--muted);font-size:0.85rem;">
        <span style="color:var(--green);">✓</span> Free to join
      </div>
      <div style="display:flex;align-items:center;gap:0.5rem;color:var(--muted);font-size:0.85rem;">
        <span style="color:var(--green);">✓</span> Hackathon invites
      </div>
    </div>
  </div>
</section>


<!-- ══════════════════════ FAQ ══════════════════════ -->
<section id="faq" style="padding:6rem 0;background:var(--bg);">
  <div class="max-w-3xl mx-auto px-6">
    <div class="text-center reveal" style="margin-bottom:4rem;">
      <div class="section-tag" style="justify-content:center;margin-bottom:1rem;">Got Questions?</div>
      <h2 class="section-title text-4xl">Frequently Asked <span style="color:var(--cyan);">Questions</span></h2>
    </div>

    <div style="display:flex;flex-direction:column;gap:0.8rem;">

      <div class="faq-item reveal" style="animation-delay:0.1s;">
        <div class="faq-question" onclick="toggleFaq(this)">
          <span>Who can join Xnity Community?</span>
          <div class="faq-icon">+</div>
        </div>
        <div class="faq-answer">Any student enrolled at Marwadi University can join Xnity! We welcome students from all branches and years — CSE, IT, ME, EE, Civil, MBA — everyone is welcome. No prior coding experience needed to participate in many of our events.</div>
      </div>

      <div class="faq-item reveal" style="animation-delay:0.15s;">
        <div class="faq-question" onclick="toggleFaq(this)">
          <span>Do I need a team to participate in hackathons?</span>
          <div class="faq-icon">+</div>
        </div>
        <div class="faq-answer">Most hackathons allow teams of 2-4 members. If you don't have a team, don't worry — we often have team formation events before hackathons so you can find like-minded people to build with!</div>
      </div>

      <div class="faq-item reveal" style="animation-delay:0.2s;">
        <div class="faq-question" onclick="toggleFaq(this)">
          <span>Are the hackathons free to participate in?</span>
          <div class="faq-icon">+</div>
        </div>
        <div class="faq-answer">Yes! All Xnity hackathons are completely free for Marwadi University students. We believe cost should never be a barrier to innovation. All you need to bring is your laptop, ideas, and energy!</div>
      </div>

      <div class="faq-item reveal" style="animation-delay:0.25s;">
        <div class="faq-question" onclick="toggleFaq(this)">
          <span>What kind of prizes are given?</span>
          <div class="faq-icon">+</div>
        </div>
        <div class="faq-answer">Winners receive cash prizes, certificates, goodies, and sometimes opportunities for internships or mentorship from industry partners. Top projects from select hackathons have also been presented to university leadership and potential investors.</div>
      </div>

      <div class="faq-item reveal" style="animation-delay:0.3s;">
        <div class="faq-question" onclick="toggleFaq(this)">
          <span>Can I become a core team member?</span>
          <div class="faq-icon">+</div>
        </div>
        <div class="faq-answer">Absolutely! We open recruitment for core team roles every semester. Look out for announcements on our Instagram and LinkedIn pages. We look for passionate individuals in areas like development, design, marketing, event management, and more.</div>
      </div>

      <div class="faq-item reveal" style="animation-delay:0.35s;">
        <div class="faq-question" onclick="toggleFaq(this)">
          <span>How are projects judged at hackathons?</span>
          <div class="faq-icon">+</div>
        </div>
        <div class="faq-answer">Projects are judged on criteria including innovation, technical complexity, real-world impact, presentation quality, and working demo. We bring in faculty mentors and sometimes industry professionals as judges to ensure fair and informed evaluation.</div>
      </div>

      <div class="faq-item reveal" style="animation-delay:0.4s;">
        <div class="faq-question" onclick="toggleFaq(this)">
          <span>How do I stay updated about upcoming events?</span>
          <div class="faq-icon">+</div>
        </div>
        <div class="faq-answer">Follow us on Instagram @xnity_mu and LinkedIn. You can also join our WhatsApp community by reaching out through the contact section below. Signing up above also ensures you get email notifications for upcoming hackathons.</div>
      </div>

    </div>
  </div>
</section>


<!-- ══════════════════════ CONTACT / FOOTER ══════════════════════ -->
<footer id="contact" style="background:var(--surface);border-top:1px solid rgba(0,245,255,0.08);">
  <!-- Contact Top -->
  <div style="padding:5rem 0;border-bottom:1px solid rgba(255,255,255,0.05);">
    <div class="max-w-7xl mx-auto px-6">
      <div class="grid md:grid-cols-3 gap-12">

        <!-- Brand -->
        <div class="reveal-left">
          <div style="display:flex;align-items:center;gap:0.8rem;margin-bottom:1.2rem;">
            <div style="width:44px;height:44px;background:linear-gradient(135deg,rgba(0,245,255,0.15),rgba(168,85,247,0.15));border:1.5px solid rgba(0,245,255,0.35);display:flex;align-items:center;justify-content:center;clip-path:polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%);">
              <span style="font-family:'Space Mono',monospace;font-size:1rem;font-weight:700;color:var(--cyan);">X</span>
            </div>
            <span style="font-family:'Space Mono',monospace;font-weight:700;font-size:1.2rem;"><span style="color:var(--cyan);">X</span>nity Community</span>
          </div>
          <p style="color:var(--muted);font-size:0.88rem;line-height:1.8;margin-bottom:1.5rem;">Empowering Marwadi University students to build, hack, and innovate. One hackathon at a time.</p>
          <div style="display:flex;gap:0.8rem;">
            <a href="https://linkedin.com" target="_blank" class="social-link" title="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="https://instagram.com" target="_blank" class="social-link" title="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="https://github.com" target="_blank" class="social-link" title="GitHub">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" class="social-link" title="Twitter/X">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="reveal" style="animation-delay:0.2s;">
          <h4 style="font-family:'Space Mono',monospace;font-weight:700;font-size:0.9rem;letter-spacing:0.05em;margin-bottom:1.5rem;color:var(--text);">Quick Links</h4>
          <div style="display:flex;flex-direction:column;gap:0.7rem;">
            <a href="#about" style="color:var(--muted);text-decoration:none;font-size:0.88rem;transition:color 0.3s;display:flex;align-items:center;gap:0.5rem;" onmouseover="this.style.color='var(--cyan)'" onmouseout="this.style.color='var(--muted)'">
              <span style="color:var(--cyan);font-size:0.7rem;">▶</span> About Xnity
            </a>
            <a href="#hackathons" style="color:var(--muted);text-decoration:none;font-size:0.88rem;transition:color 0.3s;display:flex;align-items:center;gap:0.5rem;" onmouseover="this.style.color='var(--cyan)'" onmouseout="this.style.color='var(--muted)'">
              <span style="color:var(--cyan);font-size:0.7rem;">▶</span> Hackathons
            </a>
            <a href="#team" style="color:var(--muted);text-decoration:none;font-size:0.88rem;transition:color 0.3s;display:flex;align-items:center;gap:0.5rem;" onmouseover="this.style.color='var(--cyan)'" onmouseout="this.style.color='var(--muted)'">
              <span style="color:var(--cyan);font-size:0.7rem;">▶</span> Team Members
            </a>
            <a href="#faq" style="color:var(--muted);text-decoration:none;font-size:0.88rem;transition:color 0.3s;display:flex;align-items:center;gap:0.5rem;" onmouseover="this.style.color='var(--cyan)'" onmouseout="this.style.color='var(--muted)'">
              <span style="color:var(--cyan);font-size:0.7rem;">▶</span> FAQ
            </a>
            <a href="#join" style="color:var(--muted);text-decoration:none;font-size:0.88rem;transition:color 0.3s;display:flex;align-items:center;gap:0.5rem;" onmouseover="this.style.color='var(--cyan)'" onmouseout="this.style.color='var(--muted)'">
              <span style="color:var(--cyan);font-size:0.7rem;">▶</span> Join Xnity
            </a>
          </div>
        </div>

        <!-- Contact Info -->
        <div class="reveal-right">
          <h4 style="font-family:'Space Mono',monospace;font-weight:700;font-size:0.9rem;letter-spacing:0.05em;margin-bottom:1.5rem;color:var(--text);">Get in Touch</h4>
          <div style="display:flex;flex-direction:column;gap:1rem;">

            <div style="display:flex;align-items:start;gap:0.9rem;">
              <div style="width:36px;height:36px;background:rgba(0,245,255,0.1);border:1px solid rgba(0,245,255,0.2);border-radius:6px;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px;">
                <svg width="15" height="15" fill="var(--cyan)" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              </div>
              <div>
                <div style="font-size:0.72rem;color:var(--muted);font-family:'JetBrains Mono',monospace;letter-spacing:0.1em;margin-bottom:0.2rem;">EMAIL</div>
                <a href="mailto:xnity@marwadiuniversity.ac.in" style="color:var(--text);text-decoration:none;font-size:0.88rem;transition:color 0.3s;" onmouseover="this.style.color='var(--cyan)'" onmouseout="this.style.color='var(--text)'">xnity@marwadiuniversity.ac.in</a>
              </div>
            </div>

            <div style="display:flex;align-items:start;gap:0.9rem;">
              <div style="width:36px;height:36px;background:rgba(168,85,247,0.1);border:1px solid rgba(168,85,247,0.2);border-radius:6px;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px;">
                <svg width="15" height="15" fill="var(--purple)" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
              </div>
              <div>
                <div style="font-size:0.72rem;color:var(--muted);font-family:'JetBrains Mono',monospace;letter-spacing:0.1em;margin-bottom:0.2rem;">PHONE / WHATSAPP</div>
                <a href="tel:+919876543210" style="color:var(--text);text-decoration:none;font-size:0.88rem;display:block;transition:color 0.3s;" onmouseover="this.style.color='var(--purple)'" onmouseout="this.style.color='var(--text)'">+91 98765 43210</a>
                <a href="tel:+919876543211" style="color:var(--muted);text-decoration:none;font-size:0.82rem;transition:color 0.3s;" onmouseover="this.style.color='var(--purple)'" onmouseout="this.style.color='var(--muted)'">+91 98765 43211</a>
              </div>
            </div>

            <div style="display:flex;align-items:start;gap:0.9rem;">
              <div style="width:36px;height:36px;background:rgba(0,255,136,0.1);border:1px solid rgba(0,255,136,0.2);border-radius:6px;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px;">
                <svg width="15" height="15" fill="var(--green)" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
              </div>
              <div>
                <div style="font-size:0.72rem;color:var(--muted);font-family:'JetBrains Mono',monospace;letter-spacing:0.1em;margin-bottom:0.2rem;">ADDRESS</div>
                <span style="color:var(--text);font-size:0.88rem;line-height:1.5;">Marwadi University, Rajkot<br/>Gujarat – 360003, India</span>
              </div>
            </div>

            <div style="display:flex;align-items:start;gap:0.9rem;">
              <div style="width:36px;height:36px;background:rgba(0,119,181,0.15);border:1px solid rgba(0,119,181,0.3);border-radius:6px;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px;">
                <svg width="15" height="15" fill="#0077b5" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </div>
              <div>
                <div style="font-size:0.72rem;color:var(--muted);font-family:'JetBrains Mono',monospace;letter-spacing:0.1em;margin-bottom:0.2rem;">LINKEDIN</div>
                <a href="https://linkedin.com/company/xnity-community" target="_blank" style="color:#0077b5;text-decoration:none;font-size:0.88rem;transition:opacity 0.3s;" onmouseover="this.style.opacity='0.7'" onmouseout="this.style.opacity='1'">linkedin.com/company/xnity</a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Footer Bottom -->
  <div style="padding:1.5rem 0;">
    <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <div style="font-family:'JetBrains Mono',monospace;font-size:0.72rem;color:var(--muted);">
        © 2025 Xnity Community • Marwadi University, Rajkot
      </div>
      <div style="font-family:'JetBrains Mono',monospace;font-size:0.72rem;color:var(--muted);display:flex;align-items:center;gap:0.4rem;">
        Built with <span style="color:#e25555;">♥</span> by Xnity Core Team
      </div>
      <div style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;color:rgba(0,245,255,0.4);">
        v3.0 • <span id="datetime"></span>
      </div>
    </div>
  </div>
</footer>


<!-- ══════════════════════ SCRIPTS ══════════════════════ -->
<script>
  // ── Navbar scroll
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  // ── Mobile menu
  function toggleMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
  }

  // ── Typewriter
  const words = ['join community', 'build something', 'hack the planet', 'win prizes', 'learn & grow'];
  let wIdx = 0, cIdx = 0, deleting = false;
  const typeEl = document.getElementById('typewriter');
  function type() {
    const word = words[wIdx];
    if (!deleting) {
      typeEl.textContent = word.substring(0, cIdx + 1);
      cIdx++;
      if (cIdx === word.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
      typeEl.textContent = word.substring(0, cIdx - 1);
      cIdx--;
      if (cIdx === 0) { deleting = false; wIdx = (wIdx + 1) % words.length; }
    }
    setTimeout(type, deleting ? 60 : 95);
  }
  setTimeout(type, 800);

  // ── Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Animate progress bars
        entry.target.querySelectorAll('.progress-fill').forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });
        // Animate counters
        entry.target.querySelectorAll('.counter').forEach(el => {
          animateCounter(el);
        });
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));

  // Counters in stats section (triggered on page load since it's in hero)
  setTimeout(() => {
    document.querySelectorAll('.counter').forEach(el => animateCounter(el));
    document.querySelectorAll('.progress-fill').forEach(bar => {
      bar.style.width = bar.dataset.width + '%';
    });
  }, 900);

  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current) + (target >= 100 ? '+' : '');
    }, 16);
  }

  // ── FAQ
  function toggleFaq(btn) {
    const item = btn.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  }

  // ── Join form
  function handleJoin() {
    const email = document.getElementById('emailInput').value;
    const msg = document.getElementById('joinMsg');
    if (!email || !email.includes('@')) {
      msg.style.display = 'block';
      msg.style.color = '#ef4444';
      msg.textContent = '⚠ Please enter a valid email address.';
      return;
    }
    msg.style.display = 'block';
    msg.style.color = 'var(--green)';
    msg.textContent = '✓ Welcome to Xnity! Check your inbox for confirmation.';
    document.getElementById('emailInput').value = '';
    setTimeout(() => msg.style.display = 'none', 4000);
  }

  // ── Datetime
  function updateTime() {
    const now = new Date();
    document.getElementById('datetime').textContent = now.toLocaleDateString('en-IN', { year:'numeric', month:'short', day:'numeric' });
  }
  updateTime();

  // ── Smooth scroll for mobile
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });
</script>

</body>
</html>