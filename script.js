document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const entryScreen = document.getElementById("entryScreen");
  const entryQuote = document.getElementById("entryQuote");
  const entryAuthor = document.getElementById("entryAuthor");
  const entryBtn = document.getElementById("entryBtn");
  const mainContainer = document.getElementById("mainContainer");
  const profileCard = document.getElementById("profileCard");
  const cardGlare = document.getElementById("cardGlare");
  const fxDock = document.getElementById("fxDock");
  const fxMasterBtn = document.getElementById("fxMasterBtn");

  const bgImage = document.getElementById("bgImage");
  const bgVideo = document.getElementById("bgVideo");
  const bgAudio = document.getElementById("bgAudio");

  const muteBtn = document.getElementById("muteBtn");
  const volumeSlider = document.getElementById("volumeSlider");
  const iconSoundOn = document.getElementById("iconSoundOn");
  const iconSoundOff = document.getElementById("iconSoundOff");

  const modeToggleBtn = document.getElementById("modeToggleBtn");
  const modeLabel = document.getElementById("modeLabel");

  const avatarWrap = document.querySelector(".avatar-wrap");
  const avatarImg = document.getElementById("avatarImg");
  const avatarFallback = document.getElementById("avatarFallback");
  const profileName = document.getElementById("profileName");
  const profileHandle = document.getElementById("profileHandle");

  const moodBox = document.querySelector(".mood-box");
  const moodLabel = document.getElementById("moodLabel");
  const moodQuote = document.getElementById("moodQuote");

  const socialsRow = document.getElementById("socialsRow");
  const projectsSection = document.getElementById("projectsSection");
  const projectsList = document.getElementById("projectsList");

  const eqBars = document.getElementById("eqBars");
  const trackTitle = document.getElementById("trackTitle");
  const trackArtist = document.getElementById("trackArtist");
  const visitorCount = document.getElementById("visitorCount");

  const modeKeys = Object.keys(CONFIG.modes);
  let currentModeKey = CONFIG.modes[CONFIG.defaultMode] ? CONFIG.defaultMode : modeKeys[0];
  let hasEntered = false;
  let isMuted = false;
  let currentVolume = 0.45;
  let lastVolume = 0.45;
  let currentAccent = "#fcee0a";

  // === BUILD THIN PROGRESS BAR & TIME INSIDE EXISTING MUSIC BAR ===
  const musicBar = document.getElementById("musicBar");
  const eqBtn = document.createElement("button");
  eqBtn.type = "button";
  eqBtn.className = "eq-btn";
  eqBtn.title = "Play / Pause (Space)";
  eqBtn.setAttribute("aria-label", "Play or Pause");
  eqBars.parentNode.insertBefore(eqBtn, eqBars);
  eqBtn.appendChild(eqBars);

  const trackTime = document.createElement("span");
  trackTime.className = "track-time";
  trackTime.textContent = "0:00 / 0:00";
  musicBar.appendChild(trackTime);

  const progressTrack = document.createElement("div");
  progressTrack.className = "progress-track";
  progressTrack.title = "Seek";
  const progressFill = document.createElement("div");
  progressFill.className = "progress-fill";
  progressTrack.appendChild(progressFill);
  musicBar.appendChild(progressTrack);

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function updateProgressUI() {
    const dur = bgAudio.duration;
    const cur = bgAudio.currentTime || 0;
    if (Number.isFinite(dur) && dur > 0) {
      const pct = Math.max(0, Math.min(100, (cur / dur) * 100));
      root.style.setProperty("--progress", `${pct.toFixed(2)}%`);
      trackTime.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
    } else {
      root.style.setProperty("--progress", "0%");
      trackTime.textContent = `${formatTime(cur)} / 0:00`;
    }
  }

  function togglePlayPause() {
    if (!hasEntered || !bgAudio.src) return;
    if (bgAudio.paused) {
      bgAudio.play().catch(() => {});
    } else {
      bgAudio.pause();
    }
  }

  eqBtn.addEventListener("click", togglePlayPause);

  progressTrack.addEventListener("click", (e) => {
    const dur = bgAudio.duration;
    if (!Number.isFinite(dur) || dur <= 0) return;
    const rect = progressTrack.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    bgAudio.currentTime = ratio * dur;
    updateProgressUI();
  });

  bgAudio.addEventListener("timeupdate", updateProgressUI);
  bgAudio.addEventListener("loadedmetadata", updateProgressUI);
  bgAudio.addEventListener("durationchange", updateProgressUI);

  // === FX STATE ===
  const fxState = {
    sandevistan: true,
    ripple: true,
    tilt: true,
    cursor: true
  };

  // === SOCIAL ICONS ===
  const SOCIAL_ICONS = {
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.6 15.6V8.4l6.27 3.6-6.27 3.6z"/></svg>`,
    discord: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.45.87-.61 1.25a18.27 18.27 0 0 0-5.48 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04A19.74 19.74 0 0 0 3.67 4.37a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.08.08 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.08.08 0 0 1 .08.01c.12.1.25.2.37.29a.08.08 0 0 1-.01.13 12.3 12.3 0 0 1-1.87.9.08.08 0 0 0-.04.11c.36.7.77 1.37 1.23 2a.08.08 0 0 0 .08.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42z"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    steam: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.98 0a12 12 0 0 0-11.92 10.65l6.43 2.66a3.43 3.43 0 0 1 1.94-.6l2.86-4.15v-.06a4.57 4.57 0 1 1 4.57 4.57h-.11l-4.08 2.91a3.43 3.43 0 0 1-6.84.28L.3 14.37A12 12 0 1 0 11.98 0zm-4.4 17.71-1.45-.6a2.57 2.57 0 0 0 4.74-.14 2.57 2.57 0 0 0-1.41-3.36l1.5.62a1.89 1.89 0 0 1-1.44 3.5l-1.94-.02zm8.28-6.64a3.05 3.05 0 1 0 0-6.1 3.05 3.05 0 0 0 0 6.1zm0-5.34a2.29 2.29 0 1 1 0 4.58 2.29 2.29 0 0 1 0-4.58z"/></svg>`,
    spotify: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.5 17.31a.75.75 0 0 1-1.03.25c-2.82-1.72-6.37-2.11-10.56-1.15a.75.75 0 1 1-.33-1.46c4.58-1.05 8.51-.6 11.67 1.33.36.22.47.68.25 1.03zm1.47-3.27a.94.94 0 0 1-1.29.31c-3.23-1.98-8.15-2.56-11.97-1.4a.94.94 0 1 1-.55-1.8c4.36-1.32 9.79-.68 13.5 1.6.44.27.58.85.31 1.29zm.13-3.4C15.22 8.33 8.83 8.12 5.14 9.24a1.12 1.12 0 1 1-.65-2.15c4.24-1.29 11.3-1.04 15.77 1.61a1.12 1.12 0 1 1-1.16 1.94z"/></svg>`,
    link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`
  };

  // === INIT PROFILE DATA ===
  document.title = CONFIG.siteTitle || CONFIG.name;
  entryBtn.textContent = CONFIG.entry.buttonText || "CLICK TO VIEW";

  if (CONFIG.entry.quote) {
    entryQuote.textContent = `"${CONFIG.entry.quote}"`;
  } else {
    entryQuote.classList.add("hidden");
  }

  if (CONFIG.entry.author) {
    entryAuthor.textContent = `— ${CONFIG.entry.author}`;
  } else {
    entryAuthor.classList.add("hidden");
  }

  profileName.textContent = CONFIG.name;
  profileHandle.textContent = CONFIG.handle;
  avatarFallback.textContent = (CONFIG.name || "E").charAt(0).toUpperCase();

  if (CONFIG.avatar) {
    avatarImg.src = CONFIG.avatar;
    avatarImg.onerror = () => avatarWrap.classList.add("no-img");
  } else {
    avatarWrap.classList.add("no-img");
  }

  // Render socials
  const validSocials = (CONFIG.socials || []).filter((s) => s.url && s.url.trim() !== "");
  if (validSocials.length === 0) {
    socialsRow.classList.add("hidden");
  } else {
    validSocials.forEach((social) => {
      const a = document.createElement("a");
      a.className = "social-link";
      a.href = social.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.title = social.name;
      a.setAttribute("aria-label", social.name);
      a.innerHTML = SOCIAL_ICONS[social.icon?.toLowerCase()] || SOCIAL_ICONS.link;
      socialsRow.appendChild(a);
    });
  }

  // Render projects
  const validProjects = (CONFIG.projects || []).filter((p) => p.title && p.url);
  if (validProjects.length === 0) {
    projectsSection.classList.add("hidden");
  } else {
    validProjects.forEach((proj) => {
      const a = document.createElement("a");
      a.className = "project-item";
      a.href = proj.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `
        <span class="project-title">${proj.title}</span>
        <span class="project-tag">${proj.tag || "OPEN →"}</span>
      `;
      projectsList.appendChild(a);
    });
  }

  // === BACKGROUND & AUDIO HELPERS ===
  function isVideoFile(path) {
    return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(path || "");
  }

  function applyBackground(src) {
    bgImage.classList.remove("active");
    bgVideo.classList.remove("active");
    bgVideo.pause();

    if (!src) return;

    if (isVideoFile(src)) {
      bgVideo.src = src;
      bgVideo.load();
      bgVideo.onloadeddata = () => {
        bgVideo.classList.add("active");
        bgVideo.play().catch(() => {});
      };
      bgVideo.onerror = () => bgVideo.classList.remove("active");
    } else {
      bgImage.onload = () => bgImage.classList.add("active");
      bgImage.onerror = () => bgImage.classList.remove("active");
      bgImage.src = src;
    }
  }

  function syncVolumeUI() {
    const shownVol = isMuted ? 0 : currentVolume;
    volumeSlider.value = String(shownVol);
    root.style.setProperty("--vol", `${Math.round(shownVol * 100)}%`);
  }

  function updateAudioVisuals() {
    const effectiveMuted = isMuted || currentVolume === 0;
    const playing = hasEntered && !effectiveMuted && !bgAudio.paused;
    eqBars.classList.toggle("paused", !playing);
    iconSoundOn.classList.toggle("hidden", effectiveMuted);
    iconSoundOff.classList.toggle("hidden", !effectiveMuted);
    syncVolumeUI();
  }

  function playTrack(src) {
    if (!src) return;
    bgAudio.pause();
    bgAudio.src = src;
    bgAudio.volume = currentVolume;
    bgAudio.muted = isMuted;
    root.style.setProperty("--progress", "0%");
    trackTime.textContent = "0:00 / 0:00";
    bgAudio.load();

    if (hasEntered) {
      bgAudio.play()
        .then(updateAudioVisuals)
        .catch(() => updateAudioVisuals());
    }
  }

  bgAudio.addEventListener("play", updateAudioVisuals);
  bgAudio.addEventListener("pause", updateAudioVisuals);
  bgAudio.addEventListener("error", () => eqBars.classList.add("paused"));

  // === VOLUME SLIDER & MUTE ===
  volumeSlider.addEventListener("input", (e) => {
    const val = parseFloat(e.target.value);
    currentVolume = val;
    if (val > 0) {
      lastVolume = val;
      isMuted = false;
    } else {
      isMuted = true;
    }
    bgAudio.volume = currentVolume;
    bgAudio.muted = isMuted;

    if (!isMuted && hasEntered && bgAudio.paused && bgAudio.src) {
      bgAudio.play().catch(() => {});
    }
    updateAudioVisuals();
  });

  function toggleMute() {
    if (isMuted || currentVolume === 0) {
      isMuted = false;
      currentVolume = lastVolume > 0 ? lastVolume : 0.45;
    } else {
      lastVolume = currentVolume;
      isMuted = true;
    }
    bgAudio.volume = currentVolume;
    bgAudio.muted = isMuted;

    if (!isMuted && hasEntered && bgAudio.paused && bgAudio.src) {
      bgAudio.play().catch(() => {});
    }
    updateAudioVisuals();
  }

  muteBtn.addEventListener("click", toggleMute);

  // === FX CANVAS STATE & HELPERS ===
  const fxCanvas = document.getElementById("fxCanvas");
  const fxCtx = fxCanvas.getContext("2d");
  const ghosts = [];
  const ripples = [];
  let lastMouseX = null;
  let lastMouseY = null;

  const EDGERUNNERS_POLY = [
    [1, 1], [15, 8.5], [9.2, 10.2], [12.2, 16.2], [10, 17.2], [7, 11.2], [3.5, 15]
  ];
  const CYBERPUNK_POLY = [
    [1, 1], [16, 7.5], [9.5, 9.5], [7.5, 16]
  ];

  const SANDEVISTAN_PALETTES = {
    edgerunners: [
      [252, 238, 10],
      [57, 255, 136],
      [0, 240, 255],
      [124, 58, 237]
    ],
    cyberpunk2077: [
      [255, 36, 66],
      [255, 106, 0],
      [165, 16, 30],
      [22, 8, 10]
    ]
  };

  function clearFxTrail() {
    ghosts.length = 0;
    ripples.length = 0;
    lastMouseX = null;
    lastMouseY = null;
  }

  // === MODE SWITCHER ===
  function applyMode(key, animateText = false) {
    const mode = CONFIG.modes[key];
    if (!mode) return;

    currentModeKey = key;
    currentAccent = mode.accent;
    root.style.setProperty("--accent", mode.accent);
    root.style.setProperty("--accent-glow", mode.accentGlow);

    document.body.classList.remove("mode-edgerunners", "mode-cyberpunk2077");
    document.body.classList.add(`mode-${key}`);

    clearFxTrail();

    modeLabel.textContent = mode.label;
    trackTitle.textContent = mode.trackTitle;
    trackArtist.textContent = mode.trackArtist;

    if (animateText) {
      moodBox.classList.add("switching");
      setTimeout(() => {
        moodLabel.textContent = mode.statusLabel;
        moodQuote.textContent = `"${mode.quote}"`;
        moodBox.classList.remove("switching");
      }, 180);
    } else {
      moodLabel.textContent = mode.statusLabel;
      moodQuote.textContent = `"${mode.quote}"`;
    }

    applyBackground(mode.background);
    playTrack(mode.music);
  }

  function cycleMode() {
    const idx = modeKeys.indexOf(currentModeKey);
    const nextKey = modeKeys[(idx + 1) % modeKeys.length];
    applyMode(nextKey, true);
  }

  modeToggleBtn.addEventListener("click", cycleMode);

  // === ENTRY SCREEN & KEYBOARD SHORTCUTS ===
  function enterSite() {
    if (hasEntered) return;
    hasEntered = true;
    entryScreen.classList.add("dismissed");
    mainContainer.classList.add("visible");
    fxDock.classList.add("visible");

    const mode = CONFIG.modes[currentModeKey];
    if (mode && mode.music) {
      bgAudio.volume = currentVolume;
      bgAudio.muted = isMuted;
      bgAudio.play()
        .then(updateAudioVisuals)
        .catch(() => updateAudioVisuals());
    }
  }

  entryScreen.addEventListener("click", enterSite);

  window.addEventListener("keydown", (e) => {
    const tag = e.target?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || e.target?.isContentEditable) return;

    if (!hasEntered) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        enterSite();
      }
      return;
    }

    if (e.code === "Space") {
      e.preventDefault();
      togglePlayPause();
    } else if (e.key === "m" || e.key === "M") {
      e.preventDefault();
      toggleMute();
    } else if (e.key === "t" || e.key === "T") {
      e.preventDefault();
      cycleMode();
    }
  });

  // === VISITOR COUNTER ===
  async function loadVisitorCounter() {
    const ns = encodeURIComponent(CONFIG.counterNamespace || "erowo3-github-io");
    const key = encodeURIComponent(CONFIG.counterKey || "visits");
    const localKey = `vc_${ns}_${key}`;

    try {
      const res = await fetch(`https://api.counterapi.dev/v1/${ns}/${key}/up`);
      if (!res.ok) throw new Error("Counter API error");
      const data = await res.json();
      const count = typeof data.count === "number" ? data.count : 1;
      localStorage.setItem(localKey, String(count));
      visitorCount.textContent = count.toLocaleString("en-US");
    } catch {
      const saved = parseInt(localStorage.getItem(localKey) || "0", 10) + 1;
      localStorage.setItem(localKey, String(saved));
      visitorCount.textContent = saved.toLocaleString("en-US");
    }
  }

  // === PARALLAX + 3D CARD TILT (DESKTOP) ===
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  let targetRx = 0;
  let targetRy = 0;
  let curRx = 0;
  let curRy = 0;

  function resetTilt() {
    targetRx = 0;
    targetRy = 0;
    curRx = 0;
    curRy = 0;
    profileCard.classList.remove("tilting");
    profileCard.style.transform = "rotateX(0deg) rotateY(0deg)";
  }

  if (isFinePointer) {
    window.addEventListener("mousemove", (e) => {
      const px = ((e.clientX / window.innerWidth) - 0.5) * -18;
      const py = ((e.clientY / window.innerHeight) - 0.5) * -14;
      root.style.setProperty("--px", `${px.toFixed(1)}px`);
      root.style.setProperty("--py", `${py.toFixed(1)}px`);
    });

    profileCard.addEventListener("mousemove", (e) => {
      if (!fxState.tilt) return;
      const rect = profileCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      targetRy = (x - 0.5) * 10;
      targetRx = (0.5 - y) * 10;

      cardGlare.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
      cardGlare.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
      profileCard.classList.add("tilting");
    });

    profileCard.addEventListener("mouseleave", () => {
      targetRx = 0;
      targetRy = 0;
      profileCard.classList.remove("tilting");
    });

    function animateTilt() {
      if (fxState.tilt) {
        curRx += (targetRx - curRx) * 0.12;
        curRy += (targetRy - curRy) * 0.12;
        if (Math.abs(curRx) > 0.01 || Math.abs(curRy) > 0.01) {
          profileCard.style.transform = `rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(2)}deg)`;
        } else {
          profileCard.style.transform = "rotateX(0deg) rotateY(0deg)";
        }
      }
      requestAnimationFrame(animateTilt);
    }
    animateTilt();
  }

  // === FX DOCK CONTROLS ===
  const fxButtons = Array.from(fxDock.querySelectorAll(".fx-pill[data-fx]"));

  function syncFxUI() {
    fxButtons.forEach((btn) => {
      const key = btn.dataset.fx;
      btn.classList.toggle("active", Boolean(fxState[key]));
    });

    document.body.classList.toggle("fx-cursor-on", fxState.cursor);

    if (!fxState.sandevistan) {
      ghosts.length = 0;
      lastMouseX = null;
      lastMouseY = null;
    }
    if (!fxState.ripple) {
      ripples.length = 0;
    }
    if (!fxState.tilt) {
      resetTilt();
    }

    const anyOn = Object.values(fxState).some(Boolean);
    fxMasterBtn.textContent = anyOn ? "TÜMÜ KAPAT" : "TÜMÜ AÇ";
  }

  fxButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.fx;
      fxState[key] = !fxState[key];
      syncFxUI();
    });
  });

  fxMasterBtn.addEventListener("click", () => {
    const anyOn = Object.values(fxState).some(Boolean);
    const nextVal = !anyOn;
    Object.keys(fxState).forEach((k) => {
      fxState[k] = nextVal;
    });
    syncFxUI();
  });

  // === SANDEVISTAN (ONE-BY-ONE GHOSTING) & CLICK RIPPLE ===
  function samplePalette(palette, t) {
    const clamped = Math.max(0, Math.min(1, t));
    const scaled = clamped * (palette.length - 1);
    const i = Math.min(palette.length - 2, Math.floor(scaled));
    const f = scaled - i;
    const c1 = palette[i];
    const c2 = palette[i + 1];
    const r = Math.round(c1[0] + (c2[0] - c1[0]) * f);
    const g = Math.round(c1[1] + (c2[1] - c1[1]) * f);
    const b = Math.round(c1[2] + (c2[2] - c1[2]) * f);
    return `rgb(${r}, ${g}, ${b})`;
  }

  function resizeFxCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = Math.floor(window.innerWidth * dpr);
    fxCanvas.height = Math.floor(window.innerHeight * dpr);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeFxCanvas();
  window.addEventListener("resize", resizeFxCanvas);

  if (isFinePointer) {
    window.addEventListener("mousemove", (e) => {
      if (!fxState.sandevistan) return;
      const now = performance.now();

      if (lastMouseX === null) {
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
        return;
      }

      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      const dist = Math.hypot(dx, dy);

      if (dist >= 22) {
        const prev = ghosts[ghosts.length - 1];
        const baseFadeStart = now + 90;
        const staggeredStart = prev ? Math.max(baseFadeStart, prev.fadeStart + 115) : baseFadeStart;
        const cappedStart = Math.min(staggeredStart, now + 660);

        ghosts.push({
          x: e.clientX,
          y: e.clientY,
          mode: currentModeKey,
          fadeStart: cappedStart,
          fadeDuration: 220
        });

        if (ghosts.length > 6) {
          ghosts.shift();
        }

        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
      }
    });
  }

  window.addEventListener("pointerdown", (e) => {
    if (!fxState.ripple) return;
    ripples.push({
      x: e.clientX,
      y: e.clientY,
      born: performance.now(),
      life: 360,
      color: currentAccent
    });
  });

  function drawCursorPolygon(ctx, poly, x, y) {
    ctx.save();
    ctx.translate(x - 1, y - 1 + 3);
    ctx.beginPath();
    ctx.moveTo(poly[0][0], poly[0][1]);
    for (let i = 1; i < poly.length; i++) {
      ctx.lineTo(poly[i][0], poly[i][1]);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function renderFx(now) {
    fxCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const total = ghosts.length;
    for (let i = 0; i < ghosts.length; i++) {
      const g = ghosts[i];
      let fadeProgress = 0;
      if (now >= g.fadeStart) {
        fadeProgress = (now - g.fadeStart) / g.fadeDuration;
        if (fadeProgress >= 1) {
          ghosts.splice(i, 1);
          i--;
          continue;
        }
      }

      const palette = SANDEVISTAN_PALETTES[g.mode] || SANDEVISTAN_PALETTES.edgerunners;
      const poly = g.mode === "cyberpunk2077" ? CYBERPUNK_POLY : EDGERUNNERS_POLY;
      const posT = total > 1 ? 1 - (i / (total - 1)) : 0;
      const color = samplePalette(palette, posT);

      const baseAlpha = 0.38 + (1 - posT) * 0.28;
      const alpha = baseAlpha * Math.pow(1 - fadeProgress, 1.5);

      fxCtx.save();
      fxCtx.globalAlpha = alpha;
      fxCtx.fillStyle = color;
      fxCtx.strokeStyle = g.mode === "cyberpunk2077" ? "rgba(10, 4, 5, 0.7)" : color;
      fxCtx.lineWidth = 0.85;
      fxCtx.shadowColor = color;
      fxCtx.shadowBlur = 7 * (1 - fadeProgress * 0.6);
      drawCursorPolygon(fxCtx, poly, g.x, g.y);
      fxCtx.restore();
    }

    for (let i = 0; i < ripples.length; i++) {
      const r = ripples[i];
      const progress = (now - r.born) / r.life;
      if (progress >= 1) {
        ripples.splice(i, 1);
        i--;
        continue;
      }

      const ease = 1 - Math.pow(1 - progress, 3);
      const radius = 3 + ease * 28;
      const alpha = (1 - progress) * 0.75;

      fxCtx.save();
      fxCtx.strokeStyle = r.color;
      fxCtx.shadowColor = r.color;
      fxCtx.shadowBlur = 8;
      fxCtx.globalAlpha = alpha;
      fxCtx.lineWidth = 1.4 * (1 - progress * 0.5);
      fxCtx.beginPath();
      fxCtx.arc(r.x, r.y, radius, 0, Math.PI * 2);
      fxCtx.stroke();
      fxCtx.restore();
    }

    requestAnimationFrame(renderFx);
  }
  requestAnimationFrame(renderFx);

  // === AMBIENT PARTICLES CANVAS ===
  const canvas = document.getElementById("ambientCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = Math.min(48, Math.floor((window.innerWidth * window.innerHeight) / 28000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.35 + 0.08),
      alpha: Math.random() * 0.45 + 0.1
    }));
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;

      if (p.y < -10) {
        p.y = canvas.height + 10;
        p.x = Math.random() * canvas.width;
      }
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = currentAccent;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(drawParticles);
  }

  resizeCanvas();
  createParticles();
  drawParticles();
  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
  });

  // === START ===
  eqBars.classList.add("paused");
  syncVolumeUI();
  syncFxUI();
  applyMode(currentModeKey, false);
  loadVisitorCounter();
});
