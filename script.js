/* =========================================================================
   BIRTHDAY WISH — SCRIPT
   Everything you'd want to personalize lives in the CONFIG object below.
   Nothing else in this file needs to change for a normal edit.
   ========================================================================= */

const config = {
  // ---- Basics -------------------------------------------------------
  name: "Safina Sarah Zaheera",
  age: "19",
  yourName: "Faiq",

  // ---- Greeting (sambutan utama hari ini) -----------------------------
  message: "Happy birthday, Sayangg! Di usia kesembilan belas ini, semoga setiap langkahmu terasa hangat, tenang, dan selalu punya alasan untuk bikin kamu tersenyum bukan sekadar hari ini, tapi di setiap bab yang baru saja kamu mulai.",

  // ---- Wishes section (harapan ke depan & satu momen spesifik) ------
  specialWishes: "Di usia ke-19 ini, semoga urusanmu dipermudah, rencana yang lagi kamu kejar pelan-pelan ketemu jalannya, dan kamu selalu dikelilingi hal-hal yang bikin hati tenang.",
  memories: "Momen pas aku lagi deketin kamu dulu yang bales chatnya bisa berhari-hari dan jutek banget, tapi sekarang kalau sama kamu malah seru banget, ketawa bareng terus, dan bawaannya jadi kangen pengen ngobrol yang lama, punya waktu lama sama kamu, dan pengen hug and kith terus hehehehe.",

  // ---- Closing (penutup singkat & hangat) -----------------------------
  closing: "Happy birthday ke-19, kamu adalah wanita terbaik yang aku miliki. Semoga di usia ini kamu makin bahagia, makin sehat, dan kita makin sering punya waktu buat ketemu.",
  
  // ---- Letter (surat personal, tidak mengulang bagian lain) ---------
letter: "Happy birthday ke-19, My Love.\n\nMakasih udah sabar, asik diajak ngobrol, dan bikin semuanya jadi lebih ringan. Jujur, aku sering banget kangen sama kamu bukan cuma pas lagi nggak ada kerjaan, tapi di jam-jam random yang tiba-tiba bikin aku kepikiran kamu.\n\nEntah kenapa, kalau lagi ada kamu tuh bawaannya lebih tenang aja, dan hal-hal kecil yang biasanya lewat gitu aja jadi berasa ada artinya. Semoga di usia sekarang kamu makin sehat, urusanmu lancar terus, dan semoga kita nggak cuma ketemu lewat layar aja ke depannya.\n\n— Faiq",

  // ---- Gallery (ganti src dengan foto kalian & sesuaikan caption) ----
  gallery: [
    { src: "./img/foto1.jpg", alt: "Salah satu hari favorit" },
    { src: "./img/foto2.jpg", alt: "Foto yang bikin ingat suasana hari itu" },
    { src: "./img/foto3.jpg", alt: "Santai di tengah taman" },
    { src: "./img/foto4.jpg", alt: "Momen santai yang pengen diulang" },
    { src: "./img/foto5.jpg", alt: "Potongan waktu yang berharga" },
    { src: "./img/foto6.jpg", alt: "Jejak yang bikin kangen" },
  ],

  // ---- 10 reasons (singkat, konkret, dan beda sudut pandang) ---------
  reasons: [
    "Cara kamu dengerin cerita sering bikin aku ngerasa didengar beneran.",
    "Punya sisi lucu yang muncul di momen nggak terduga.",
    "Tetap berusaha walau kadang lagi capek.",
    "Jujur dan nggak dibuat-buat.",
    "Ingat hal-hal kecil yang kadang aku sendiri lupa.",
    "Bikin obrolan ringan jadi gampang nyambung.",
    "Punya empati yang kelihatan dari tindakan kecil.",
    "Asik diajak mikir bareng atau diskusi ringan tentang apa aja.",
    "Punya karakter yang khas dan gampang dikenali.",
    "Nggak pelit ngasih semangat pas aku lagi mager atau ragu.",
  ],

  // ---- Surprise popup -----------------------------------------------
  surpriseMessage: "Satu kejutan kecil buat Safina di usia ke-19. Happy birthday!",

  // ---- Gift box reveal ----------------------------------------------
  giftBoxMessage: "Jujur aku minta maaf ya kalau kadonya belum bisa aku kasih sekarang karena kondisi dan keadaanku lagi terbatas. kira-kira ada yang kamu mau ga?, mungkin nanti kita bisa kaya makan bareng atau apa gitu bilang ajah ya.",

  // ---- Rotating quotes ----------------------------------------------
  quotes: [
    "“Di antara semua waktu yang berjalan, punya kamu di sampingku jadi hal yang paling terbaik dan aku syukuri.”",
],

// Di dalam const config = { ... }
music: {
  title: "Until I Found You — Stephen Sanchez",
  src: "Until_I_Found_You.mp3",
},

};

const audio = document.getElementById("bgMusic");
const musicTitle = document.getElementById("musicTitle");

if (config.music?.src && audio) {
  audio.src = config.music.src;
}
if (config.music?.title && musicTitle) {
  musicTitle.textContent = config.music.title;
}

/* ========================================================================
   INITIAL PAGE POPULATION
   ======================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  populateContent();
  buildGallery();
  buildReasons();
  initEnvelope();
  initLightbox();
  initThemeSwitcher();
  initMusicPlayer();
  initSurprise();
  initGiftBox();
  initGiftWishTelegram();
  initBirthdayCake();
  initVisitorCounter();
  initTypewriter();
  initCursorSparkles();
  initBgCanvas();
  initConfettiCanvas();
  initFullscreenToggle();

  const openBtn = document.getElementById("openSurpriseBtn");
  if (openBtn) {
    openBtn.addEventListener("click", openSurprise);
  }
});


function populateContent() {
  document.getElementById("landingName").textContent = config.name;
  document.title = `Happy Birthday, ${config.name}! 🎂`;
  
  document.getElementById("greetingAge").textContent = config.age ?
    `turning ${config.age} today` :
    "";
  document.getElementById("greetingMessage").textContent = config.message;
  
  document.getElementById("specialWishes").textContent = config.specialWishes;
  document.getElementById("memoriesText").textContent = config.memories;
  
  document.getElementById("letterText").textContent = config.letter;
  document.getElementById("closingMessage").textContent = config.closing;
  document.getElementById("footerSignature").textContent = `Made with ❤️ by ${config.yourName}`;
  
  document.getElementById("surpriseMessage").textContent = config.surpriseMessage;
  document.getElementById("giftMessage").textContent = config.giftBoxMessage;
  
  const quote = config.quotes[Math.floor(Math.random() * config.quotes.length)];
  document.getElementById("aiQuote").textContent = quote;
  
  const audio = document.getElementById("bgMusic");
const musicTitle = document.getElementById("musicTitle");

if (config.music?.src && audio) {
  audio.src = config.music.src;
}
if (config.music?.title && musicTitle) {
  musicTitle.textContent = config.music.title;
}
}

/* ========================================================================
   TYPEWRITER — greeting headline
   ======================================================================== */
function initTypewriter() {
  const el = document.getElementById("greetingTitle");
  const text = `🎉 Happy Birthday, ${config.name}! 🎂`;
  let i = 0;
  const type = () => {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(type, 55);
    } else {
      el.classList.remove("typewriter");
    }
  };
  
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        type();
        obs.disconnect();
      }
    });
  }, { threshold: 0.5 });
  obs.observe(document.getElementById("greeting"));
}

/* ========================================================================
   GALLERY STACK (CLICK & SWIPE TO SEND FRONT TO BACK) + LIGHTBOX
   ======================================================================== */
let stackOrder = [];
let lightboxIndex = 0;
let isAnimatingStack = false;

function buildGallery() {
  const grid = document.querySelector("#gallery .gallery-stack-wrap");
  stackOrder = config.gallery.map((_, idx) => idx);

  grid.innerHTML = `
      <div class="gallery-stack" id="galleryStack"></div>
      <div class="stack-controls">
        <button type="button" class="stack-btn" id="stackPrevBtn" aria-label="Previous photo">&#10094;</button>
        <span class="stack-counter" id="stackCounter"></span>
        <button type="button" class="stack-btn" id="stackNextBtn" aria-label="Next photo">&#10095;</button>
        <button type="button" class="stack-btn stack-zoom-btn" id="stackZoomBtn" aria-label="Perbesar foto">
          <span class="zoom-icon" aria-hidden="true">⤢</span>
          <span>Perbesar</span>
        </button>
      </div>
      <p class="stack-hint">Geser atau tap foto untuk memindah ke paling belakang</p>
  `;

  renderStack();

  document.getElementById("stackPrevBtn").addEventListener("click", () => {
    cycleStack("left");
  });

  document.getElementById("stackNextBtn").addEventListener("click", () => {
    cycleStack("right");
  });

  document.getElementById("stackZoomBtn").addEventListener("click", () => {
    if (stackOrder.length > 0) {
      openLightbox(stackOrder[0]);
    }
  });
}

function renderStack() {
  const stackEl = document.getElementById("galleryStack");
  const counterEl = document.getElementById("stackCounter");
  if (!stackEl || stackOrder.length === 0) return;

  const total = stackOrder.length;
  const activePhotoIndex = stackOrder[0];
  const visibleCount = Math.min(total, 4);

  const cardsHtml = [];
  for (let depth = visibleCount - 1; depth >= 0; depth--) {
    const photoIdx = stackOrder[depth];
    const item = config.gallery[photoIdx];
    const zIndex = total - depth;
    const scale = Math.max(0.84, 1 - depth * 0.045);
    const translateY = depth * 12;
    const rotateDeg = depth === 0 ? 0 : (depth % 2 === 0 ? -2.5 : 2.5) * Math.min(depth, 2);
    const brightness = Math.max(0.65, 1 - depth * 0.1);

    cardsHtml.push(`
      <div
        class="stack-card"
        data-photo-index="${photoIdx}"
        data-depth="${depth}"
        style="
          z-index: ${zIndex};
          transform: translate3d(0, ${translateY}px, 0) scale(${scale}) rotate(${rotateDeg}deg);
          filter: brightness(${brightness});
          ${depth > 0 ? "pointer-events: none;" : ""}
        "
      >
        <img src="${item.src}" alt="${item.alt || "Memories"}" loading="lazy">
        ${depth === 0 && item.alt ? `<div class="stack-caption">${item.alt}</div>` : ""}
      </div>
    `);
  }

  stackEl.innerHTML = cardsHtml.join("");
  if (counterEl) {
    counterEl.textContent = `${activePhotoIndex + 1} / ${total}`;
  }

  bindTopCardGestures();
}

function bindTopCardGestures() {
  const topCard = document.querySelector('#galleryStack .stack-card[data-depth="0"]');
  if (!topCard) return;

  let startX = 0;
  let currentX = 0;
  let rafId = null;
  let isDragging = false;
  let moved = false;

  const applyDragTransform = () => {
    rafId = null;
    const rotate = currentX * 0.045;
    topCard.style.transform = `translate3d(${currentX}px, 0, 0) rotate(${rotate}deg)`;
  };

  const onPointerDown = (e) => {
    if (isAnimatingStack) return;
    isDragging = true;
    moved = false;
    startX = e.clientX;
    currentX = 0;
    topCard.classList.add("dragging");
    topCard.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!isDragging) return;
    currentX = e.clientX - startX;
    if (Math.abs(currentX) > 6) moved = true;
    if (!rafId) {
      rafId = requestAnimationFrame(applyDragTransform);
    }
  };

  const onPointerUp = () => {
    if (!isDragging) return;
    isDragging = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    topCard.classList.remove("dragging");

    if (Math.abs(currentX) > 65) {
      cycleStack(currentX < 0 ? "left" : "right", topCard);
    } else if (!moved) {
      cycleStack("right", topCard);
    } else {
      topCard.style.transition = "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)";
      topCard.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
    }
  };

  topCard.addEventListener("pointerdown", onPointerDown);
  topCard.addEventListener("pointermove", onPointerMove);
  topCard.addEventListener("pointerup", onPointerUp);
  topCard.addEventListener("pointercancel", onPointerUp);
}

function cycleStack(direction = "right", activeCard = null) {
  if (isAnimatingStack || stackOrder.length <= 1) return;
  isAnimatingStack = true;

  const topCard =
    activeCard || document.querySelector('#galleryStack .stack-card[data-depth="0"]');

  if (topCard) {
    topCard.classList.add(direction === "left" ? "exit-left" : "exit-right");
  }

  setTimeout(() => {
    const first = stackOrder.shift();
    stackOrder.push(first);
    renderStack();
    isAnimatingStack = false;
  }, 340);
}

function initLightbox() {
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightboxNext").addEventListener("click", () => stepLightbox(1));
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!document.getElementById("lightbox").classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });
}

function openLightbox(index) {
  lightboxIndex = index;
  renderLightbox();
  document.getElementById("lightbox").classList.add("open");
}

function stepLightbox(dir) {
  lightboxIndex = (lightboxIndex + dir + config.gallery.length) % config.gallery.length;
  renderLightbox();
}

function renderLightbox() {
  const item = config.gallery[lightboxIndex];
  const img = document.getElementById("lightboxImg");
  const caption = document.getElementById("lightboxCaption");
  const counter = document.getElementById("lightboxCounter");

  if (img) {
    img.src = item.src;
    img.alt = item.alt || "Gallery photo";
  }
  if (caption) {
    caption.textContent = item.alt || "";
  }
  if (counter) {
    counter.textContent = `${lightboxIndex + 1} / ${config.gallery.length}`;
  }
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}

/* ========================================================================
   REASONS
   ======================================================================== */
function buildReasons() {
  const grid = document.getElementById("reasonsGrid");
  grid.innerHTML = config.reasons
    .map(
      (reason, i) => `
      <div class="reason-card" data-aos="fade-up" data-aos-delay="${(i % 4) * 70}">
        <div class="reason-num">${String(i + 1).padStart(2, "0")}</div>
        <p>${reason}</p>
      </div>`
    )
    .join("");
  if (window.AOS) AOS.refresh();
}

/* ========================================================================
   ENVELOPE / LETTER
   ======================================================================== */
function initEnvelope() {
  const envelope = document.getElementById("envelope");
  envelope.addEventListener("click", () => {
    envelope.classList.toggle("open");
  });
}

/* ========================================================================
   THEME SWITCHER
   ======================================================================== */
function initThemeSwitcher() {
  const switcher = document.getElementById("themeSwitcher");
  const toggle = document.getElementById("themeToggle");
  const buttons = document.querySelectorAll(".theme-dot");
  if (!switcher || !toggle) return;

  const syncActiveDot = (themeName) => {
    buttons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.theme === themeName);
    });
  };

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = switcher.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const chosen = btn.dataset.theme;
      document.body.setAttribute("data-theme", chosen);
      localStorage.setItem("bday-theme", chosen);
      syncActiveDot(chosen);
      switcher.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (!switcher.contains(e.target)) {
      switcher.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  const saved = localStorage.getItem("bday-theme") || document.body.getAttribute("data-theme") || "gold";
  document.body.setAttribute("data-theme", saved);
  syncActiveDot(saved);
}

/* ========================================================================
   MUSIC PLAYER
   ======================================================================== */
function initMusicPlayer() {
  const audio = document.getElementById("bgMusic");
  const toggle = document.getElementById("musicToggle");
  const volume = document.getElementById("volumeSlider");
  const openBtn = document.getElementById("openSurpriseBtn");
  if (!audio || !toggle) return;

  if (volume) {
    audio.volume = Number(volume.value);
    volume.addEventListener("input", () => {
      audio.volume = Number(volume.value);
    });
  }

  const syncMusicUi = (isPlaying) => {
    toggle.classList.toggle("playing", isPlaying);
    const icon = toggle.querySelector(".music-icon");
    if (icon) icon.textContent = isPlaying ? "❚❚" : "♪";
    toggle.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");
  };

  toggle.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().then(() => syncMusicUi(true)).catch(() => {});
    } else {
      audio.pause();
      syncMusicUi(false);
    }
  });

  if (openBtn) {
    openBtn.addEventListener(
      "click",
      () => {
        audio.play().then(() => syncMusicUi(true)).catch(() => {});
      },
      { once: true }
    );
  }
}

/* ========================================================================
   SURPRISE BUTTON + MODAL + FLOATING HEARTS
   ======================================================================== */
function initSurprise() {
  const modal = document.getElementById("surpriseModal");
  const openBtn = document.getElementById("oneMoreSurpriseBtn");
  const closeBtn = document.getElementById("surpriseModalClose");
  const img = document.getElementById("surpriseGif");
  const downloadBtn =
    document.getElementById("downloadSurpriseBtn") ||
    document.getElementById("surpriseDirectDownloadBtn");
  const statusEl = document.getElementById("surpriseDownloadStatus");

  const getMediaSrc = () =>
    (img && (img.currentSrc || img.getAttribute("src"))) || "assets/images/surprise.gif";

  const getFilename = (src) => {
    const clean = (src || "").split("?")[0].split("#")[0];
    const match = clean.match(/\.(gif|png|jpe?g|webp)$/i);
    const ext = match ? match[1].toLowerCase() : "gif";
    const slug = (config.name || "safina")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return `surprise-${slug}.${ext}`;
  };

  const syncDownloadLink = () => {
    if (!downloadBtn) return;
    const src = getMediaSrc();
    downloadBtn.href = src;
    downloadBtn.download = getFilename(src);
  };

  if (openBtn && modal) {
    openBtn.addEventListener("click", () => {
      syncDownloadLink();
      if (statusEl) statusEl.textContent = "";
      modal.classList.add("open");
      spawnFloatingHearts(24);
      launchConfettiBurst();
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener("click", async (e) => {
      const src = getMediaSrc();
      const filename = getFilename(src);
      syncDownloadLink();

      if (window.location.protocol === "file:") return;

      e.preventDefault();
      downloadBtn.classList.add("is-loading");
      if (statusEl) {
        statusEl.textContent = "Menyiapkan file...";
        statusEl.style.color = "var(--text-dim)";
      }

      try {
        const res = await fetch(src);
        if (!res.ok) throw new Error("Fetch failed");
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1500);
        if (statusEl) {
          statusEl.textContent = "Download dimulai.";
          statusEl.style.color = "#8ef0b5";
        }
      } catch {
        if (statusEl) {
          statusEl.textContent = "Gagal mengunduh otomatis—cek file gambar di repo atau tekan lama gambar.";
          statusEl.style.color = "#ff8585";
        }
      } finally {
        downloadBtn.classList.remove("is-loading");
      }
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => modal.classList.remove("open"));
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target.id === "surpriseModal") modal.classList.remove("open");
    });
  }
}

function openSurprise() {
  document.getElementById("landing").scrollIntoView({ behavior: "smooth" });
  document.getElementById("greeting").scrollIntoView({ behavior: "smooth" });
  launchConfettiBurst();
  spawnFloatingHearts(14);
}

function spawnFloatingHearts(count = 16) {
  const hearts = ["❤️", "💕", "💖", "💗", "💘"];
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.className = "floating-heart";
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");
      heart.style.animationDuration = 3 + Math.random() * 2 + "s";
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 6000);
    }, i * 80);
  }
}

/* ========================================================================
   GIFT BOX REVEAL
   ======================================================================== */
function initGiftBox() {
  const box = document.getElementById("giftBox");
  const giftMessage = document.getElementById("giftMessage");
  const wishBox = document.getElementById("giftWishBox");
  if (!box) return;

  box.addEventListener("click", () => {
    if (giftMessage) giftMessage.classList.remove("hidden");
    if (wishBox) wishBox.classList.remove("hidden");
    box.textContent = "🎉";
    launchConfettiBurst();
    spawnEmojiRain(["🎈", "🎉", "✨", "🎂", "💛"], 20);
  }, { once: false });
}

/* ========================================================================
   VISITOR COUNTER (local, per-browser — swap for a real backend if desired)
   ======================================================================== */
function initVisitorCounter() {
  const el = document.getElementById("visitorCount");
  if (!el) return;

  const key = "bday-visits";
  const count = Number(localStorage.getItem(key) || 0) + 1;
  localStorage.setItem(key, count);
  el.textContent = count;
}

/* ========================================================================
   CURSOR SPARKLES
   ======================================================================== */
function initCursorSparkles() {
  let last = 0;
  window.addEventListener("pointermove", (e) => {
    const now = Date.now();
    if (now - last < 60) return; // throttle
    last = now;
    const sparkle = document.createElement("div");
    sparkle.textContent = "✨";
    sparkle.style.position = "fixed";
    sparkle.style.left = e.clientX + "px";
    sparkle.style.top = e.clientY + "px";
    sparkle.style.pointerEvents = "none";
    sparkle.style.fontSize = "0.8rem";
    sparkle.style.zIndex = 999;
    sparkle.style.transition = "transform 0.6s ease, opacity 0.6s ease";
    sparkle.style.opacity = "0.9";
    document.body.appendChild(sparkle);
    requestAnimationFrame(() => {
      sparkle.style.transform = `translate(${(Math.random() - 0.5) * 30}px, -${20 + Math.random() * 20}px)`;
      sparkle.style.opacity = "0";
    });
    setTimeout(() => sparkle.remove(), 650);
  });
}

/* ========================================================================
   EMOJI RAIN (used by gift box + can be called any time)
   ======================================================================== */
function spawnEmojiRain(emojis, count = 20) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const drop = document.createElement("div");
      drop.className = "emoji-drop";
      drop.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      drop.style.left = Math.random() * 100 + "vw";
      drop.style.animationDuration = 2.5 + Math.random() * 2 + "s";
      document.body.appendChild(drop);
      setTimeout(() => drop.remove(), 5000);
    }, i * 60);
  }
}

/* ========================================================================
   FULLSCREEN TOGGLE
   ======================================================================== */
function initFullscreenToggle() {
  const btn = document.getElementById("fullscreenToggle");
  if (!btn) return;
  
  btn.addEventListener("click", () => {
    const doc = document;
    const isFullscreen = doc.fullscreenElement || doc.webkitFullscreenElement;
    
    if (!isFullscreen) {
      const el = doc.documentElement;
      const request =
        el.requestFullscreen ||
        el.webkitRequestFullscreen ||
        el.msRequestFullscreen;
      if (request) request.call(el).catch(() => {});
    } else {
      const exit =
        doc.exitFullscreen ||
        doc.webkitExitFullscreen ||
        doc.msExitFullscreen;
      if (exit) exit.call(doc).catch(() => {});
    }
  });
  
  const syncIcon = () => {
    const isFullscreen = document.fullscreenElement || document.webkitFullscreenElement;
    btn.textContent = isFullscreen ? "✕" : "⛶";
    btn.classList.toggle("is-fullscreen", !!isFullscreen);
    btn.setAttribute("aria-label", isFullscreen ? "Exit fullscreen" : "Enter fullscreen");
  };
  document.addEventListener("fullscreenchange", syncIcon);
  document.addEventListener("webkitfullscreenchange", syncIcon);
}

/* ========================================================================
   BACKGROUND CANVAS — stars + gentle sparkle field (ambient, always on)
   ======================================================================== */
function initBgCanvas() {
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");
  let stars = [];
  
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.floor((canvas.width * canvas.height) / 9000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.2,
      speed: Math.random() * 0.3 + 0.05,
      twinkle: Math.random() * Math.PI * 2,
    }));
  }
  window.addEventListener("resize", resize);
  resize();
  
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.twinkle += 0.02;
      const alpha = 0.4 + Math.sin(s.twinkle) * 0.4;
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${Math.max(0, alpha)})`;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      s.y += s.speed;
      if (s.y > canvas.height) s.y = 0;
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* ========================================================================
   CONFETTI + FIREWORKS CANVAS
   ======================================================================== */
let fxCtx, fxCanvas;
let confettiParticles = [];
let fireworkParticles = [];

function initConfettiCanvas() {
  fxCanvas = document.getElementById("fx-canvas");
  fxCtx = fxCanvas.getContext("2d");
  
  function resize() {
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();
  
  function loop() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    updateConfetti();
    updateFireworks();
    requestAnimationFrame(loop);
  }
  loop();
  
  // A gentle confetti burst on load to welcome the visitor.
  launchConfettiBurst(30);
}

function launchConfettiBurst(count = 60) {
  const colors = ["#e8b86d", "#f2a9bd", "#cfa1e0", "#7fb0e8", "#ffffff"];
  for (let i = 0; i < count; i++) {
    confettiParticles.push({
      x: Math.random() * fxCanvas.width,
      y: -20 - Math.random() * 200,
      w: 6 + Math.random() * 6,
      h: 10 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vy: 2 + Math.random() * 3,
      vx: -1.5 + Math.random() * 3,
      rotation: Math.random() * 360,
      rotSpeed: -6 + Math.random() * 12,
      life: 0,
    });
  }
}

function updateConfetti() {
  confettiParticles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.rotSpeed;
    p.life++;
    fxCtx.save();
    fxCtx.translate(p.x, p.y);
    fxCtx.rotate((p.rotation * Math.PI) / 180);
    fxCtx.fillStyle = p.color;
    fxCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    fxCtx.restore();
  });
  confettiParticles = confettiParticles.filter((p) => p.y < fxCanvas.height + 40 && p.life < 500);
}

function launchFireworks() {
  const bursts = 6;
  for (let b = 0; b < bursts; b++) {
    setTimeout(() => {
      const cx = Math.random() * fxCanvas.width * 0.8 + fxCanvas.width * 0.1;
      const cy = Math.random() * fxCanvas.height * 0.4 + fxCanvas.height * 0.1;
      const color = `hsl(${Math.random() * 360}, 90%, 65%)`;
      const particles = 40;
      for (let i = 0; i < particles; i++) {
        const angle = (i / particles) * Math.PI * 2;
        const speed = 2 + Math.random() * 3;
        fireworkParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color,
          life: 0,
          maxLife: 60 + Math.random() * 20,
        });
      }
    }, b * 400);
  }
  // Also drop confetti to layer the celebration
  launchConfettiBurst(80);
}

function updateFireworks() {
  fireworkParticles.forEach((p) => {
    p.vy += 0.03; // gravity
    p.x += p.vx;
    p.y += p.vy;
    p.life++;
    const alpha = Math.max(0, 1 - p.life / p.maxLife);
    fxCtx.beginPath();
    fxCtx.fillStyle = p.color.replace(")", `,${alpha})`).replace("hsl", "hsla");
    fxCtx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
    fxCtx.fill();
  });
  fireworkParticles = fireworkParticles.filter((p) => p.life < p.maxLife);
}

function initBirthdayCake() {
  const cakeStage = document.getElementById("cakeStage");
  const closingSection = document.getElementById("closing");
  if (!cakeStage) return;

  const triggerCakeAnimation = () => {
    cakeStage.classList.remove("is-animated");
    void cakeStage.offsetWidth; // reset animasi biar bisa diputar ulang
    cakeStage.classList.add("is-animated");
    cakeStage.classList.remove("blown-out");
  };

  if (closingSection && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            triggerCakeAnimation();
          }
        });
      },
      { threshold: 0.35 }
    );
    observer.observe(closingSection);
  } else {
    triggerCakeAnimation();
  }

  cakeStage.addEventListener("click", () => {
    cakeStage.classList.toggle("blown-out");
    if (cakeStage.classList.contains("blown-out") && typeof launchConfetti === "function") {
      launchConfetti();
    }
  });
}

function initGiftWishTelegram() {
  const input = document.getElementById("giftWishInput");
  const sendBtn = document.getElementById("sendWishTelegramBtn");
  const statusEl = document.getElementById("wishStatusMsg");
  if (!input || !sendBtn || !statusEl) return;

  const BOT_TOKEN = "9100275809:AAFzP5BPMdKe9SZzgKJhVwu8sWeCbLnVLT4";
  const CHAT_ID = "6409410624";
  let isSending = false;

  const setStatus = (msg, isError = false) => {
    statusEl.textContent = msg;
    statusEl.style.color = isError ? "#ff8585" : "#8ef0b5";
  };

  sendBtn.addEventListener("click", async () => {
    if (isSending) return;

    const wishText = input.value.trim();
    if (!wishText) {
      setStatus("Tulis dulu dong kado atau hal yang kamu mau ya.", true);
      input.focus();
      return;
    }

    const message =
      `🎁 *Wish Kado Ulang Tahun ke-19 Safina*\n` +
      `Dari: ${config.name}\n` +
      `Untuk: ${config.yourName}\n\n` +
      `"${wishText}"`;

    isSending = true;
    sendBtn.disabled = true;
    setStatus("Mengirim wish ke Telegram Faiq...");

    try {
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: "Markdown",
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data.description || "Gagal mengirim pesan");
      }

      input.value = "";
      setStatus("Terkirim! Pesan wish kamu sudah masuk dan notifnya sudah bunyi di Telegram Faiq.");
      if (typeof launchConfettiBurst === "function") launchConfettiBurst(40);
    } catch (err) {
      setStatus("Gagal mengirim wish. Coba periksa koneksi internet lalu kirim lagi ya.", true);
    } finally {
      isSending = false;
      sendBtn.disabled = false;
    }
  });
}
initBirthdayCake();
