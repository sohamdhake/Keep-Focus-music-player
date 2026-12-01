"use strict";

const TRACKS = [
    { id: 1, title: "Maharashtra Maza 6 (Cover)", artist: "Shahir Sable", duration: "4:14", src: "./music/1.mp3" },
    { id: 2, title: "Unstoppable (Cover)", artist: "Sia", duration: "3:37", src: "./music/2.mp3" },
    { id: 3, title: "Believer (Cover)", artist: "Imagine Dragons", duration: "3:24", src: "./music/3.mp3" },
    { id: 4, title: "Shape of You (Cover)", artist: "Ed Sheeran", duration: "3:44", src: "./music/4.mp3" },
    { id: 5, title: "Heat Waves (Cover)", artist: "Glass Animals", duration: "4:22", src: "./music/5.mp3" },
    { id: 6, title: "Despacito (Cover)", artist: "Luis Fonsi", duration: "3:50", src: "./music/6.mp3" }
];

function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) {
        return "0:00";
    }
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
}

document.addEventListener("DOMContentLoaded", () => {
    const audio = document.getElementById("audio-player");
    const trackListEl = document.getElementById("track-list");
    const mainPlayBtn = document.getElementById("main-play-btn");
    const playerPlayBtn = document.getElementById("play-pause-btn");
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");
    const muteBtn = document.getElementById("mute-btn");
    const seekBar = document.getElementById("seek-bar");
    const volumeBar = document.getElementById("volume-bar");
    const currentTimeEl = document.getElementById("current-time");
    const totalDurationEl = document.getElementById("total-duration");
    const nowPlayingTitle = document.getElementById("now-playing-title");
    const nowPlayingArtist = document.getElementById("now-playing-artist");
    const statusMessageEl = document.getElementById("status-message");
    const trackCountEl = document.getElementById("track-count");

    let currentIndex = -1;

    audio.volume = Number(volumeBar.value);
    trackCountEl.textContent = `${TRACKS.length} tracks`;

    function showStatus(message) {
        if (!message) {
            statusMessageEl.textContent = "";
            statusMessageEl.hidden = true;
            return;
        }
        statusMessageEl.textContent = message;
        statusMessageEl.hidden = false;
    }

    function updatePlayUI(isPlaying) {
        [mainPlayBtn, playerPlayBtn].forEach((btn) => {
            btn.classList.toggle("is-playing", isPlaying);
            btn.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
        });
    }

    function updateRowHighlight() {
        const rows = trackListEl.querySelectorAll("tr");
        rows.forEach((row, index) => {
            const isActive = index === currentIndex;
            row.classList.toggle("highlight", isActive);
            row.setAttribute("aria-selected", String(isActive));
        });
    }

    function updateNowPlaying(track) {
        nowPlayingTitle.textContent = track.title;
        nowPlayingArtist.textContent = track.artist;
        totalDurationEl.textContent = track.duration;
    }

    function renderTrackList() {
        const fragment = document.createDocumentFragment();

        TRACKS.forEach((track, index) => {
            const row = document.createElement("tr");
            row.dataset.index = String(index);
            row.tabIndex = 0;
            row.setAttribute("role", "button");
            row.setAttribute("aria-label", `Play ${track.title} by ${track.artist}`);

            const numCell = document.createElement("td");
            numCell.textContent = String(track.id);

            const titleCell = document.createElement("td");
            titleCell.textContent = track.title;

            const artistCell = document.createElement("td");
            artistCell.textContent = track.artist;

            const durationCell = document.createElement("td");
            durationCell.textContent = track.duration;
            durationCell.className = "track-duration";

            row.append(numCell, titleCell, artistCell, durationCell);
            fragment.appendChild(row);
        });

        trackListEl.appendChild(fragment);
    }

    async function startPlayback() {
        try {
            showStatus("");
            await audio.play();
            updatePlayUI(true);
            updateRowHighlight();
        } catch (error) {
            updatePlayUI(false);
            if (error.name === "NotAllowedError") {
                showStatus("Playback was blocked by your browser. Click Play to start.");
            } else {
                showStatus("Audio file could not be loaded. Add 1.mp3–6.mp3 in music/ to play tracks locally.");
            }
        }
    }

    function playTrack(index) {
        if (index < 0 || index >= TRACKS.length) {
            return;
        }

        const isSameTrack = currentIndex === index && Boolean(audio.getAttribute("src"));
        if (isSameTrack) {
            togglePlayPause();
            return;
        }

        currentIndex = index;
        const track = TRACKS[currentIndex];
        audio.src = track.src;
        seekBar.value = "0";
        currentTimeEl.textContent = "0:00";
        updateNowPlaying(track);
        updateRowHighlight();
        startPlayback();
    }

    function togglePlayPause() {
        if (currentIndex === -1 || !audio.getAttribute("src")) {
            playTrack(0);
            return;
        }

        if (audio.paused) {
            startPlayback();
        } else {
            audio.pause();
            updatePlayUI(false);
        }
    }

    function playPrevious() {
        if (currentIndex <= 0) {
            playTrack(TRACKS.length - 1);
        } else {
            playTrack(currentIndex - 1);
        }
    }

    function playNext() {
        if (currentIndex === -1 || currentIndex >= TRACKS.length - 1) {
            playTrack(0);
        } else {
            playTrack(currentIndex + 1);
        }
    }

    renderTrackList();

    trackListEl.addEventListener("click", (event) => {
        const row = event.target.closest("tr");
        if (!row) {
            return;
        }
        playTrack(Number(row.dataset.index));
    });

    trackListEl.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") {
            return;
        }
        const row = event.target.closest("tr");
        if (!row) {
            return;
        }
        event.preventDefault();
        playTrack(Number(row.dataset.index));
    });

    mainPlayBtn.addEventListener("click", togglePlayPause);
    playerPlayBtn.addEventListener("click", togglePlayPause);
    prevBtn.addEventListener("click", playPrevious);
    nextBtn.addEventListener("click", playNext);

    seekBar.addEventListener("input", () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
            audio.currentTime = (Number(seekBar.value) / 100) * audio.duration;
        }
    });

    volumeBar.addEventListener("input", () => {
        audio.volume = Number(volumeBar.value);
        audio.muted = audio.volume === 0;
        muteBtn.classList.toggle("is-muted", audio.muted);
    });

    muteBtn.addEventListener("click", () => {
        audio.muted = !audio.muted;
        if (!audio.muted && audio.volume === 0) {
            audio.volume = 0.8;
            volumeBar.value = "0.8";
        }
        muteBtn.classList.toggle("is-muted", audio.muted);
        muteBtn.setAttribute("aria-label", audio.muted ? "Unmute" : "Mute");
    });

    audio.addEventListener("loadedmetadata", () => {
        if (!Number.isFinite(audio.duration)) {
            return;
        }
        const formatted = formatTime(audio.duration);
        totalDurationEl.textContent = formatted;
        const activeRow = trackListEl.querySelector(`tr[data-index="${currentIndex}"] .track-duration`);
        if (activeRow) {
            activeRow.textContent = formatted;
        }
    });

    audio.addEventListener("timeupdate", () => {
        currentTimeEl.textContent = formatTime(audio.currentTime);
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
            seekBar.value = String((audio.currentTime / audio.duration) * 100);
        }
    });

    audio.addEventListener("ended", () => {
        if (currentIndex < TRACKS.length - 1) {
            playTrack(currentIndex + 1);
        } else {
            updatePlayUI(false);
            seekBar.value = "0";
            currentTimeEl.textContent = "0:00";
        }
    });

    audio.addEventListener("error", () => {
        updatePlayUI(false);
        showStatus("Audio file could not be loaded. Add 1.mp3–6.mp3 in music/ to play tracks locally.");
    });

    document.addEventListener("keydown", (event) => {
        if (event.code !== "Space") {
            return;
        }
        const tag = document.activeElement?.tagName;
        if (tag === "INPUT" || tag === "BUTTON" || document.activeElement?.closest("tr")) {
            return;
        }
        event.preventDefault();
        togglePlayPause();
    });
});
