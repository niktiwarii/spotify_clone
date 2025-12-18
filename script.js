// ===============================
// CARD → SONG MAPPING
// ===============================
const cardSongMap = {
  card1: "music/1song.mp3",
  card2: "music/2song.mp3",
  card3: "music/3song.mp3",
  card4: "music/4song.mp3",
  card5: "music/5song.mp3",
  card6: "music/6song.mp3",
  card7: "music/7song.mp3",
};

// ===============================
// ELEMENTS
// ===============================
const progressBar = document.querySelector(".progress-bar");
const currentTimeEl = document.querySelector(".current-time");
const totalTimeEl = document.querySelector(".tottle-time");
const playPauseBtn = document.querySelector(".play52");

// ===============================
// AUDIO STATE
// ===============================
const audioPlayers = {};
let currentAudio = null;

// ===============================
// CREATE AUDIO & CARD EVENTS
// ===============================
Object.keys(cardSongMap).forEach((cardClass) => {
  const audio = new Audio(cardSongMap[cardClass]);
  audioPlayers[cardClass] = audio;

  const card = document.querySelector(`.${cardClass}`);
  if (!card) return;

  card.addEventListener("click", () => {
    handleCardClick(audio);
  });

  // Update progress & time while playing
  audio.addEventListener("timeupdate", () => {
    if (audio === currentAudio) updateProgress(audio);
  });

  // Set duration once metadata loads
  audio.addEventListener("loadedmetadata", () => {
    if (audio === currentAudio) {
      totalTimeEl.textContent = formatTime(audio.duration);
    }
  });
});

// ===============================
// CARD CLICK LOGIC
// ===============================
function handleCardClick(selectedAudio) {
  // Same song → toggle play/pause
  if (currentAudio === selectedAudio) {
    togglePlayPause();
    return;
  }

  // Stop previous
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }

  // Play new
  currentAudio = selectedAudio;
  currentAudio.play();
  totalTimeEl.textContent = formatTime(currentAudio.duration || 0);
}

// ===============================
// PLAY / PAUSE ICON
// ===============================
playPauseBtn.addEventListener("click", () => {
  togglePlayPause();
});

// ===============================
// TOGGLE PLAY / PAUSE
// ===============================
function togglePlayPause() {
  if (!currentAudio) return;

  if (currentAudio.paused) {
    currentAudio.play();
  } else {
    currentAudio.pause();
  }
}

// ===============================
// PROGRESS BAR UPDATE
// ===============================
function updateProgress(audio) {
  const progressPercent = (audio.currentTime / audio.duration) * 100;
  progressBar.value = progressPercent || 0;
  currentTimeEl.textContent = formatTime(audio.currentTime);
}

// ===============================
// SEEK USING PROGRESS BAR
// ===============================
progressBar.addEventListener("input", () => {
  if (!currentAudio) return;
  currentAudio.currentTime =
    (progressBar.value / 100) * currentAudio.duration;
});

// ===============================
// TIME FORMAT (MM:SS)
// ===============================
function formatTime(seconds) {
  if (isNaN(seconds)) return "00:00";
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}
