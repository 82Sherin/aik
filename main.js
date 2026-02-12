window.addEventListener("load", function () {
    const playBtn = document.getElementById('play-btn');
    const audio = document.getElementById('background-audio');
    const playIcon = document.querySelector('.play-icon');

    // Auto-play audio on page load
    audio.play().catch(error => {
        // Some browsers block autoplay, so keep button visible if it fails
        console.log("Autoplay blocked, user must click play button");
    });

    // Toggle play/stop
    playBtn.addEventListener('click', function () {
        if (audio.paused) {
            audio.play();
            // Change to stop icon (square)
            playIcon.style.borderLeft = 'none';
            playIcon.style.borderTop = 'none';
            playIcon.style.borderBottom = 'none';
            playIcon.style.width = '20px';
            playIcon.style.height = '20px';
            playIcon.style.backgroundColor = '#080442';
        } else {
            audio.pause();
            audio.currentTime = 0; // Reset to beginning
            // Change back to play icon (triangle)
            playIcon.style.borderLeft = '20px solid #080442';
            playIcon.style.borderTop = '12px solid transparent';
            playIcon.style.borderBottom = '12px solid transparent';
            playIcon.style.width = '0';
            playIcon.style.height = '0';
            playIcon.style.backgroundColor = 'transparent';
        }
    });

    // ESC key to navigate to next page (desktop only)
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            window.location.href = 'logg_in_aik.html';
        }
    });
});