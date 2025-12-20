// ===============================
// SONG LIST (ROOT FILES)
// ===============================
const songs = [
  { card: "card1", src: "./1song.mp3" },
  { card: "card2", src: "./2song.mp3" },
  { card: "card3", src: "./3song.mp3" },
  { card: "card4", src: "./4song.mp3" },
  { card: "card5", src: "./5song.mp3" },
  { card: "card6", src: "./6song.mp3" },
  { card: "card7", src: "./7song.mp3" },
];

let currentIndex = 0;
let audio = new Audio(songs[0].src);

// ===============================
// ELEMENTS
// ===============================
const progressBar = document.querySelector(".progress-bar");
const currentTimeEl = document.querySelector(".current-time");
const totalTimeEl = document.querySelector(".tottle-time");
const playBtn = document.querySelector(".play52");
const prevBtn = document.querySelectorAll(".player-control-icon")[0];
const nextBtn = document.querySelectorAll(".player-control-icon")[4];

// ===============================
// LOAD SONG
// ===============================
function loadSong(index) {
  audio.src = songs[index].src;
  audio.load();
  highlightCard();
  audio.play();
  updatePlayIcon(true);
}

// ===============================
// PLAY / PAUSE
// ===============================
playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    updatePlayIcon(true);
  } else {
    audio.pause();
    updatePlayIcon(false);
  }
});

// ===============================
// NEXT / PREV
// ===============================
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex =
    (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
});

// ===============================
// AUTO NEXT ON END
// ===============================
audio.addEventListener("ended", () => {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
});

// ===============================
// TIME UPDATE
// ===============================
audio.addEventListener("timeupdate", () => {
  progressBar.value = (audio.currentTime / audio.duration) * 100 || 0;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
  totalTimeEl.textContent = formatTime(audio.duration);
});

// ===============================
// SEEK BAR
// ===============================
progressBar.addEventListener("input", () => {
  audio.currentTime = (progressBar.value / 100) * audio.duration;
});

// ===============================
// CARD CLICK
// ===============================
songs.forEach((song, index) => {
  const card = document.querySelector(`.${song.card}`);
  if (!card) return;

  card.addEventListener("click", () => {
    currentIndex = index;
    loadSong(currentIndex);
  });
});

// ===============================
// PLAY ICON SWITCH
// ===============================
function updatePlayIcon(isPlaying) {
  playBtn.style.opacity = isPlaying ? "1" : "0.6";
}

// ===============================
// ACTIVE CARD HIGHLIGHT
// ===============================
function highlightCard() {
  document.querySelectorAll(".card").forEach((c) => {
    c.style.border = "none";
  });

  const active = document.querySelector(`.${songs[currentIndex].card}`);
  if (active) {
    active.style.border = "2px solid #1db954";
  }
}

// ===============================
// TIME FORMAT
// ===============================
function formatTime(sec) {
  if (isNaN(sec)) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
