/**
 * ==========================================================================
 * ROMANTIC PROPOSAL WEBSITE - JAVASCRIPT ENGINE (PAGE 1)
 * Particle Canvas, Web Audio Synthesizer, Panda Interactivity & Transitions
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const stage1 = document.getElementById('stage1');
  const stage2 = document.getElementById('stage2');
  const continueBtn = document.getElementById('continueBtn');
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const musicLabel = document.getElementById('musicLabel');
  const transitionCurtain = document.getElementById('transitionCurtain');

  // Password Verification Elements
  const passwordForm = document.getElementById('passwordForm');
  const passwordInput = document.getElementById('passwordInput');
  const passwordErrorHint = document.getElementById('passwordErrorHint');
  const verifyBtn = document.getElementById('verifyBtn');

  // Panda Animation Elements
  const pandaSvg = document.getElementById('pandaSvg');
  const pandaCharacter = document.getElementById('pandaCharacter');
  const eyesNormal = document.getElementById('eyesNormal');
  const eyesExcited = document.getElementById('eyesExcited');
  const pandaMouth = document.getElementById('pandaMouth');
  const pandaMouthOpen = document.getElementById('pandaMouthOpen');

  // ==========================================================================
  // 1. WEB AUDIO API - ROMANTIC HARP & PIANO CHORD SYNTHESIZER WITH GAIN
  // ==========================================================================
  let audioCtx = null;
  let audioGainNode = null;
  let isPlayingMusic = false;
  let musicInterval = null;
  let currentChordStep = 0;
  let baseVolume = 0.5;

  const volumeSlider = document.getElementById('musicVolumeSlider');
  const controlsContainer = document.getElementById('musicControlsContainer');

  // Load volume settings from localStorage
  const savedVol = localStorage.getItem('romanticProposal_musicVolume');
  if (savedVol !== null && volumeSlider) {
    baseVolume = parseFloat(savedVol);
    volumeSlider.value = baseVolume;
  }

  // Initialize Audio Context on first user gesture
  function initAudioContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
        audioGainNode = audioCtx.createGain();
        audioGainNode.gain.setValueAtTime(baseVolume * 0.15, audioCtx.currentTime);
        audioGainNode.connect(audioCtx.destination);
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  // Play a soft, dreamy synthetic harp/bell note
  function playHarpTone(freq, duration = 2.5, delay = 0) {
    if (!audioCtx || !isPlayingMusic || !audioGainNode) return;

    try {
      const startTime = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const noteGain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, startTime);
      filter.frequency.exponentialRampToValueAtTime(300, startTime + duration);

      noteGain.gain.setValueAtTime(0.001, startTime);
      noteGain.gain.linearRampToValueAtTime(0.5, startTime + 0.06);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(audioGainNode);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.1);
    } catch (e) {
      // Audio context safety catch
    }
  }

  // Romantic Ambient Chord Progression (Cmaj9 -> Am9 -> Fmaj7 -> Gsus4)
  const chordProgressions = [
    [261.63, 329.63, 392.00, 493.88, 587.33], // Cmaj9 (C4, E4, G4, B4, D5)
    [220.00, 261.63, 329.63, 392.00, 493.88], // Am9 (A3, C4, E4, G4, B4)
    [174.61, 261.63, 329.63, 349.23, 440.00], // Fmaj7 (F3, C4, E4, F4, A4)
    [196.00, 261.63, 293.66, 392.00, 523.25]  // Gsus4 (G3, C4, D4, G4, C5)
  ];

  function playRomanticArpeggio() {
    if (!isPlayingMusic || !audioCtx) return;

    const notes = chordProgressions[currentChordStep];
    currentChordStep = (currentChordStep + 1) % chordProgressions.length;

    // Arpeggiate chord with soft organic rhythm
    notes.forEach((freq, idx) => {
      playHarpTone(freq, 3.2, idx * 0.32);
    });
  }

  function startBackgroundMusic() {
    initAudioContext();
    isPlayingMusic = true;
    localStorage.setItem('romanticProposal_musicPlaying', 'true');
    if (controlsContainer) controlsContainer.classList.add('playing');
    if (musicLabel) musicLabel.textContent = 'Mute';
    playRomanticArpeggio();
    if (!musicInterval) {
      musicInterval = setInterval(playRomanticArpeggio, 3600);
    }
  }

  function stopBackgroundMusic() {
    isPlayingMusic = false;
    localStorage.setItem('romanticProposal_musicPlaying', 'false');
    if (controlsContainer) controlsContainer.classList.remove('playing');
    if (musicLabel) musicLabel.textContent = 'Play Music 🎵';
    if (musicInterval) {
      clearInterval(musicInterval);
      musicInterval = null;
    }
  }

  // Toggle Music Button Listener
  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', () => {
      if (isPlayingMusic) {
        stopBackgroundMusic();
      } else {
        startBackgroundMusic();
      }
    });
  }

  // Volume slider change listener
  if (volumeSlider) {
    volumeSlider.addEventListener('input', (e) => {
      baseVolume = parseFloat(e.target.value);
      localStorage.setItem('romanticProposal_musicVolume', baseVolume);
      if (audioGainNode && audioCtx) {
        audioGainNode.gain.setValueAtTime(baseVolume * 0.15, audioCtx.currentTime);
      }
    });
  }

  // Sound Effects (SFX): Key typing chime & Celebration Harp Flourish
  function playKeyChime() {
    initAudioContext();
    if (!audioCtx) return;
    try {
      const notes = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.50];
      const freq = notes[Math.floor(Math.random() * notes.length)];

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.4);
    } catch (e) {}
  }

  function playCelebrationFlourish() {
    initAudioContext();
    if (!audioCtx) return;

    try {
      const flourishNotes = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
      flourishNotes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const st = audioCtx.currentTime + i * 0.08;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, st);

        gain.gain.setValueAtTime(0.001, st);
        gain.gain.linearRampToValueAtTime(0.12, st + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, st + 1.6);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(st);
        osc.stop(st + 1.7);
      });
    } catch (e) {}
  }

  // ==========================================================================
  // 2. CANVAS PARTICLE SYSTEM (HEARTS, STARS & PETALS)
  // ==========================================================================
  const canvas = document.getElementById('particleCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(window.innerWidth / 20), 45);

    class FloatingParticle {
      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : height + 20;
        this.size = Math.random() * 14 + 8;
        this.speedY = -(Math.random() * 0.7 + 0.35);
        this.speedX = (Math.random() - 0.5) * 0.6;
        this.opacity = Math.random() * 0.5 + 0.25;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.02;
        this.type = Math.random() > 0.4 ? 'heart' : Math.random() > 0.5 ? 'star' : 'petal';
        this.color = [
          'rgba(255, 77, 109, ',
          'rgba(255, 117, 143, ',
          'rgba(255, 179, 193, ',
          'rgba(244, 182, 194, ',
          'rgba(255, 209, 102, '
        ][Math.floor(Math.random() * 5)];
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y * 0.01) * 0.3;
        this.rotation += this.rotSpeed;

        if (this.y < -30 || this.x < -30 || this.x > width + 30) {
          this.reset();
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.fillStyle = this.color + this.opacity + ')';
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color + '0.6)';

        if (this.type === 'heart') {
          const s = this.size * 0.06;
          ctx.beginPath();
          ctx.moveTo(0, s * -4);
          ctx.bezierCurveTo(s * 5, s * -10, s * 10, s * -2, 0, s * 8);
          ctx.bezierCurveTo(s * -10, s * -2, s * -5, s * -10, 0, s * -4);
          ctx.fill();
        } else if (this.type === 'star') {
          const s = this.size * 0.4;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.quadraticCurveTo(0, 0, s, 0);
          ctx.quadraticCurveTo(0, 0, 0, s);
          ctx.quadraticCurveTo(0, 0, -s, 0);
          ctx.quadraticCurveTo(0, 0, 0, -s);
          ctx.fill();
        } else {
          // Petal shape
          const s = this.size * 0.5;
          ctx.beginPath();
          ctx.ellipse(0, 0, s, s * 1.8, Math.PI / 4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new FloatingParticle());
    }

    // ==========================================================================
    // 3. HEART BURST CONFETTI EXPLOSION PHYSICS
    // ==========================================================================
    const burstParticles = [];

    class BurstHeart {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 9 + 4;
        this.vx = Math.cos(angle) * velocity;
        this.vy = Math.sin(angle) * velocity - 2.5;
        this.gravity = 0.16;
        this.friction = 0.96;
        this.size = Math.random() * 18 + 12;
        this.alpha = 1;
        this.decay = Math.random() * 0.015 + 0.01;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.1;
        this.color = [
          '#ff0054', '#ff5400', '#ffbd00', '#9e0059', '#ff4d6d', '#ff758f', '#ffffff'
        ][Math.floor(Math.random() * 7)];
      }

      update() {
        this.vx *= this.friction;
        this.vy = this.vy * this.friction + this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.rotation += this.rotSpeed;
        this.alpha -= this.decay;
      }

      draw() {
        if (this.alpha <= 0) return;
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.alpha);
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = this.color;

        const s = this.size * 0.06;
        ctx.beginPath();
        ctx.moveTo(0, s * -4);
        ctx.bezierCurveTo(s * 5, s * -10, s * 10, s * -2, 0, s * 8);
        ctx.bezierCurveTo(s * -10, s * -2, s * -5, s * -10, 0, s * -4);
        ctx.fill();

        ctx.restore();
      }
    }

    window.triggerHeartBurst = function(originX, originY) {
      for (let i = 0; i < 75; i++) {
        burstParticles.push(new BurstHeart(originX, originY));
      }
    };

    // Animation Loop
    function animateCanvas() {
      ctx.clearRect(0, 0, width, height);

      // Update & draw background floating particles
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }

      // Update & draw burst confetti particles
      for (let i = burstParticles.length - 1; i >= 0; i--) {
        burstParticles[i].update();
        burstParticles[i].draw();
        if (burstParticles[i].alpha <= 0) {
          burstParticles.splice(i, 1);
        }
      }

      requestAnimationFrame(animateCanvas);
    }
    animateCanvas();

    // Gentle Mouse Sparkle Trail
    let lastSpawn = 0;
    window.addEventListener('mousemove', (e) => {
      const now = Date.now();
      if (now - lastSpawn > 80 && burstParticles.length < 120) {
        lastSpawn = now;
        burstParticles.push(new BurstHeart(e.clientX, e.clientY));
      }
    });
  }

  // ==========================================================================
  // 4. CUTE PANDA BLINKING & INTERACTION LOGIC
  // ==========================================================================
  if (pandaSvg) {
    function scheduleBlink() {
      const nextBlink = Math.random() * 3200 + 2000;
      setTimeout(() => {
        if (pandaSvg) pandaSvg.classList.add('blinking');
        setTimeout(() => {
          if (pandaSvg) pandaSvg.classList.remove('blinking');
          scheduleBlink();
        }, 160);
      }, nextBlink);
    }
    scheduleBlink();
  }

  // Stage 1 Transition: click "Yes, I Am In ❤️"
  if (continueBtn) {
    continueBtn.addEventListener('click', (e) => {
      e.preventDefault();
      initAudioContext();

      // Play Celebration Audio
      playCelebrationFlourish();

      // If music was not started yet, automatically start gentle ambient melody
      if (!isPlayingMusic) {
        startBackgroundMusic();
      }

      // Heart burst confetti at button
      if (window.triggerHeartBurst) {
        const rect = continueBtn.getBoundingClientRect();
        window.triggerHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
      }

      // Panda Excited Animation: Jumping, heart-eyes, happy open smile
      if (pandaCharacter) pandaCharacter.classList.add('excited-jump');
      if (eyesNormal) eyesNormal.style.display = 'none';
      if (eyesExcited) eyesExcited.style.display = 'block';
      if (pandaMouth) pandaMouth.style.display = 'none';
      if (pandaMouthOpen) pandaMouthOpen.style.display = 'block';

      // Transition to Stage 2 Password Page
      setTimeout(() => {
        if (stage1) {
          stage1.classList.remove('active');
          stage1.style.display = 'none';
        }
        if (stage2) {
          stage2.style.display = 'flex';
          void stage2.offsetWidth; // force reflow
          stage2.classList.add('active');
        }
        // Focus the password input
        if (passwordInput) passwordInput.focus();
      }, 1100);
    });
  }

  // Password Input Listeners
  if (passwordInput) {
    passwordInput.addEventListener('focus', () => {
      initAudioContext();
      if (passwordErrorHint) passwordErrorHint.classList.remove('show');
    });

    passwordInput.addEventListener('input', () => {
      playKeyChime();
      if (passwordErrorHint) passwordErrorHint.classList.remove('show');
    });
  }

  // Cute Wrong Password Quotes
  const wrongPasswordMessages = [
    "Oops, Try Again ❤️",
    "That's Not Our Secret 😘",
    "Only Soundharya Knows This ❤️"
  ];

  // Password Form Verification
  function verifyPassword() {
    if (!passwordInput) return;
    const value = passwordInput.value.trim();

    if (value === "0704") {
      // CORRECT PASSWORD
      playCelebrationFlourish();
      
      // Giant heart explosion
      if (window.triggerHeartBurst) {
        window.triggerHeartBurst(window.innerWidth / 2, window.innerHeight / 2);
      }

      // Set partner name default to "Soundharya"
      localStorage.setItem('romanticProposal_partnerName', 'Soundharya');

      // Update button text
      if (verifyBtn) {
        verifyBtn.style.background = 'linear-gradient(135deg, #2a9d8f, #264653)';
        verifyBtn.style.boxShadow = '0 0 25px rgba(42, 157, 143, 0.6)';
      }
      if (verifyBtnText) {
        verifyBtnText.textContent = "Access Granted, Soundharya ❤️";
      }

      // Activate curtain transition and navigate
      setTimeout(() => {
        if (transitionCurtain) {
          transitionCurtain.classList.add('active');
        }
        setTimeout(() => {
          window.location.href = 'page2.html';
        }, 1200);
      }, 2000);

    } else {
      // WRONG PASSWORD
      // Select cute wrong message
      const randomMsg = wrongPasswordMessages[Math.floor(Math.random() * wrongPasswordMessages.length)];
      if (passwordErrorHint) {
        passwordErrorHint.innerHTML = `<span>${randomMsg}</span>`;
        passwordErrorHint.classList.add('show');
      }

      // Shake Card feedback
      const cardEl = document.getElementById('loveLetterCard');
      if (cardEl) {
        cardEl.classList.add('shake-card');
        setTimeout(() => cardEl.classList.remove('shake-card'), 550);
      }

      // Panda reaction (momentarily reset stage 1 panda to normal face in background)
      if (eyesNormal) eyesNormal.style.display = 'block';
      if (eyesExcited) eyesExcited.style.display = 'none';
      if (pandaMouth) pandaMouth.style.display = 'block';
      if (pandaMouthOpen) pandaMouthOpen.style.display = 'none';

      passwordInput.value = '';
      passwordInput.focus();
    }
  }

  if (passwordForm) {
    passwordForm.addEventListener('submit', (e) => {
      e.preventDefault();
      verifyPassword();
    });
  }
});
