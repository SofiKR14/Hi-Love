gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/* ---------- Intro animation ---------- */
window.addEventListener("load", () => {
  const tl = gsap.timeline({
    onComplete: () => {
      gsap.to("#intro", { opacity: 0, duration: 0.8, onComplete: () => {
        document.getElementById("intro").style.display = "none";
      }});
    }
  });
  tl.to("#heart-path", { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" })
    .to("#heart-path", { fill: "#C81D3B", duration: 0.6 }, "-=0.2")
    .to("#intro-heart", { scale: 1.3, duration: 0.5, ease: "power1.inOut", yoyo: true, repeat: 1 });
});

/* ---------- Hero hover: fill + smooth double-pulse heartbeat ---------- */
const heroText = document.getElementById("hero-text");

heroText.addEventListener("mouseenter", () => {
  heroText.classList.add("hovering");
});
heroText.addEventListener("mouseleave", () => {
  heroText.classList.remove("hovering");
});
heroText.addEventListener("touchstart", () => {
  heroText.classList.add("hovering");
  setTimeout(() => heroText.classList.remove("hovering"), 1400);
});

/* ---------- Click hero: border transforms pink -> gold, then slow scroll ---------- */
heroText.addEventListener("click", () => {
  document.getElementById("border-frame").classList.add("transformed");

  gsap.to(window, {
    duration: 3.5,
    delay: 0.4,
    scrollTo: { y: "#gallery", offsetY: 0 },
    ease: "power2.inOut"
  });
});

/* ---------- Scroll reveal + parallax drift for photos & quotes ---------- */
gsap.utils.toArray(".photo-frame").forEach((el, i) => {
  gsap.to(el, {
    opacity: 1, y: 0, rotate: 0, duration: 1,
    scrollTrigger: { trigger: el, start: "top 85%" }
  });
  gsap.to(el, {
    y: (i % 2 === 0 ? -40 : 40),
    ease: "none",
    scrollTrigger: {
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      scrub: true
    }
  });
});
gsap.utils.toArray(".quote").forEach((el) => {
  gsap.to(el, {
    opacity: 1, duration: 1.2,
    scrollTrigger: { trigger: el, start: "top 90%" }
  });
});

/* ---------- Music Player ---------- */
const playlist = [
  { title: "Daylight", artist: "Taylor Swift — Lover", art: "assets/album/lover.jpg", src: "assets/audio/daylight.mp3" },
  { title: "False God", artist: "Taylor Swift — Lover", art: "assets/album/lover.jpg", src: "assets/audio/falsegod.mp3" },
  { title: "Heavy", artist: "The Marías — CINEMA", art: "assets/album/cinema.jpg", src: "assets/audio/heavy.mp3" },
  { title: "Every Breath You Take", artist: "The Police", art: "assets/album/police.jpg", src: "assets/audio/everybreath.mp3" },
  { title: "About You", artist: "The 1975 — Being Funny in a Foreign Language", art: "assets/album/the1975.jpg", src: "assets/audio/aboutyou.mp3" }
];

let currentTrack = 0;
let playerInitialized = false;
const audioEl = document.getElementById("audio-el");
const albumArt = document.getElementById("album-art");
const songTitle = document.getElementById("song-title");
const songArtist = document.getElementById("song-artist");
const playBtn = document.getElementById("play-btn");
const trackListEl = document.getElementById("track-list");

function renderTrackList() {
  trackListEl.innerHTML = playlist.map((t, i) =>
    `<li data-i="${i}" class="${i === currentTrack ? "active" : ""}">${t.title} — ${t.artist}</li>`
  ).join("");
}

function loadTrack(i) {
  currentTrack = i;
  const t = playlist[i];
  albumArt.src = t.art;
  songTitle.textContent = t.title;
  songArtist.textContent = t.artist;
  audioEl.src = t.src;
  renderTrackList();
  playBtn.textContent = "▶";
}

trackListEl.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  loadTrack(parseInt(li.dataset.i));
  audioEl.play().catch(() => {});
  playBtn.textContent = "❚❚";
});

playBtn.addEventListener("click", () => {
  if (audioEl.paused) {
    audioEl.play().catch(() => {});
    playBtn.textContent = "❚❚";
  } else {
    audioEl.pause();
    playBtn.textContent = "▶";
  }
});

document.getElementById("next-btn").addEventListener("click", () => {
  loadTrack((currentTrack + 1) % playlist.length);
  audioEl.play().catch(() => {});
  playBtn.textContent = "❚❚";
});
document.getElementById("prev-btn").addEventListener("click", () => {
  loadTrack((currentTrack - 1 + playlist.length) % playlist.length);
  audioEl.play().catch(() => {});
  playBtn.textContent = "❚❚";
});

document.getElementById("click-me-btn").addEventListener("click", () => {
  const overlay = document.getElementById("player-overlay");
  overlay.classList.add("active");
  if (!playerInitialized) {
    loadTrack(currentTrack);
    playerInitialized = true;
  }
  gsap.fromTo("#glass-player", { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.6)" });
});
document.getElementById("close-player").addEventListener("click", () => {
  gsap.to("#glass-player", { scale: 0.85, opacity: 0, duration: 0.35, ease: "power1.in", onComplete: () => {
    document.getElementById("player-overlay").classList.remove("active");
  }});
});