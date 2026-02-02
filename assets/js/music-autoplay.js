(function () {
  const KEY = "azkia_music_state";
  let audio = document.getElementById("bg-music");

  // Determine which music file to use based on current page
  function getMusicFile() {
    const path = window.location.pathname.toLowerCase();
    const filename = path.substring(path.lastIndexOf('/') + 1);
    
    // index.html and memorylane.html → music1.mp3
    if (filename === 'index.html' || filename === 'memorylane.html' || filename === '') {
      return "assets/music/music1.mp3";
    }
    // letter.html → music2.mp3
    else if (filename === 'letter.html') {
      return "assets/music/music2.mp3";
    }
    // games1-3, timeline, grandprize → music3.mp3
    else if (filename === 'games1.html' || filename === 'games2.html' || 
             filename === 'games3.html' || filename === 'timeline.html' || 
             filename === 'grandprize.html') {
      return "assets/music/music3.mp3";
    }
    // Default fallback
    return "assets/music/music1.mp3";
  }

  if (!audio) {
    audio = document.createElement("audio");
    audio.id = "bg-music";
    audio.src = getMusicFile();
    audio.loop = true;
    audio.autoplay = true;
    audio.muted = true;
    audio.style.display = "none";
    document.body.appendChild(audio);
  } else {
    // Update source if audio element already exists
    audio.src = getMusicFile();
  }

  if (localStorage.getItem(KEY) === "on") {
    audio.play().catch(()=>{});
  }

  function unlock() {
    audio.muted = false;
    audio.volume = 0.5;
    audio.play().catch(()=>{});
    localStorage.setItem(KEY, "on");
    document.removeEventListener("click", unlock);
    document.removeEventListener("scroll", unlock);
    document.removeEventListener("touchstart", unlock);
  }

  document.addEventListener("click", unlock);
  document.addEventListener("scroll", unlock);
  document.addEventListener("touchstart", unlock);
})();
