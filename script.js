const songs = [
  { card: "card1", src: "./1song.mp3" },
  { card: "card2", src: "./2song.mp3" },
  { card: "card3", src: "./3song.mp3" },
  { card: "card4", src: "./4song.mp3" },
  { card: "card5", src: "./5song.mp3" },
  { card: "card6", src: "./6song.mp3" },
];

let currentIndex = 0;
let audio = new Audio(songs[0].src);

const progressBar = document.querySelector(".progress-bar");
const currentTimeEl = document.querySelector(".current-time");
const totalTimeEl = document.querySelector(".tottle-time");

const controls = document.querySelectorAll(".player-control-icon");
const prevBtn = controls[0];
const playBtn = controls[2];
const nextBtn = controls[4];

function loadSong(index) {
  audio.src = songs[index].src;
  audio.play();
  highlightCard();
}

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playBtn.style.opacity = "1";
  } else {
    audio.pause();
    playBtn.style.opacity = "0.6";
  }
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
});

audio.addEventListener("timeupdate", () => {
  progressBar.value = (audio.currentTime / audio.duration) * 100 || 0;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
  totalTimeEl.textContent = formatTime(audio.duration);
});

progressBar.addEventListener("input", () => {
  audio.currentTime = (progressBar.value / 100) * audio.duration;
});

songs.forEach((song, index) => {
  const card = document.querySelector(`.${song.card}`);
  if (!card) return;

  card.addEventListener("click", () => {
    currentIndex = index;
    loadSong(currentIndex);
  });
});

function highlightCard() {
  document.querySelectorAll(".card").forEach(card => {
    card.style.border = "none";
  });
  const active = document.querySelector(`.${songs[currentIndex].card}`);
  if (active) active.style.border = "2px solid #1db954";
}

function formatTime(sec) {
  if (isNaN(sec)) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
}

