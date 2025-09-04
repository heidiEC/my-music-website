document.addEventListener('DOMContentLoaded', () => {
    // --- Globals ---
    const audioPlayer = document.getElementById('audio-player');
    const navLinks = document.querySelectorAll('.nav-link');
    const pageSections = document.querySelectorAll('.page-section');
    let currentSongItem = null;
    let isPlaying = false;

    // --- Tab Navigation ---
    const handleNavClick = (e) => {
        e.preventDefault();
        const targetId = e.currentTarget.getAttribute('href').substring(1);

        navLinks.forEach(link => link.classList.remove('active'));
        e.currentTarget.classList.add('active');

        pageSections.forEach(section => {
            section.classList.toggle('active', section.id === targetId);
        });
    };

    navLinks.forEach(link => link.addEventListener('click', handleNavClick));

    // --- Unified UI Updater ---
    const updatePlayerUI = () => {
        const heroPlayButton = document.getElementById('hero-play-button');
        const newestSongItem = document.querySelector('.song-item');

        // Update hero button state
        if (heroPlayButton) {
            if (isPlaying && currentSongItem === newestSongItem) {
                heroPlayButton.innerHTML = `<i class="fas fa-pause"></i> Pause`;
            } else {
                heroPlayButton.innerHTML = `<i class="fas fa-play"></i> Play`;
            }
        }

        // Update all song list items
        document.querySelectorAll('.song-item').forEach(item => {
            const buttonIcon = item.querySelector('.song-play-button i');
            if (item === currentSongItem && isPlaying) {
                item.classList.add('playing');
                if (buttonIcon) buttonIcon.className = 'fas fa-pause';
            } else {
                item.classList.remove('playing');
                if (buttonIcon) buttonIcon.className = 'fas fa-play';
            }
        });
    };

    // --- Audio Player Controls ---
    const playSong = (songItem) => {
        const songSrc = songItem.dataset.src;
        if (audioPlayer.src !== new URL(songSrc, window.location.href).href) {
            audioPlayer.src = songSrc;
        }
        audioPlayer.play();
        isPlaying = true;
        currentSongItem = songItem;
        updatePlayerUI();
    };

    const pauseSong = () => {
        audioPlayer.pause();
        isPlaying = false;
        updatePlayerUI();
    };

    audioPlayer.addEventListener('ended', pauseSong);

    // --- Event Listeners for Players ---
    const heroPlayButton = document.getElementById('hero-play-button');
    const newestSongItem = document.querySelector('.song-item');
    if (heroPlayButton && newestSongItem) {
        heroPlayButton.addEventListener('click', () => {
            if (isPlaying && currentSongItem === newestSongItem) {
                pauseSong();
            } else {
                playSong(newestSongItem);
            }
        });
    }

    document.querySelectorAll('.song-item').forEach(item => {
        const playButton = item.querySelector('.song-play-button');
        playButton.addEventListener('click', () => {
            if (isPlaying && currentSongItem === item) {
                pauseSong();
            } else {
                playSong(item);
            }
        });
    });

    // --- Lyrics Toggle ---
    document.querySelectorAll('.lyrics-toggle').forEach(toggle => {
        toggle.addEventListener('click', () => {
            const lyricsContent = toggle.closest('.song-item').querySelector('.lyrics-content');
            lyricsContent.classList.toggle('show');
            toggle.textContent = lyricsContent.classList.contains('show') ? 'Hide Lyrics' : 'Lyrics';
        });
    });

    // --- Photo Gallery Likes ---
    document.querySelectorAll('.like-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const heartIcon = button.querySelector('i');
            const likeCountSpan = button.querySelector('.like-count');
            let likeCount = parseInt(likeCountSpan.textContent);

            if (heartIcon.classList.contains('liked')) {
                heartIcon.classList.remove('liked');
                likeCount--;
            } else {
                heartIcon.classList.add('liked');
                likeCount++;
            }
            likeCountSpan.textContent = likeCount;
        });
    });

    // --- Photo Gallery Comments (Simulation) ---
    document.querySelectorAll('.comment-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const photoItem = button.closest('.photo-item');

            const existingForm = photoItem.querySelector('.comment-form');
            if (existingForm) {
                existingForm.remove();
                return;
            }

            const form = document.createElement('div');
            form.className = 'comment-form';
            form.innerHTML = `
                <input type="text" placeholder="Add a comment..." class="comment-input">
                <button class="comment-submit-btn">Post</button>
            `;
            photoItem.appendChild(form);
            form.querySelector('.comment-input').focus();

            form.querySelector('.comment-submit-btn').addEventListener('click', () => {
                const input = form.querySelector('.comment-input');
                if (input.value.trim() !== '') {
                    console.log(`New comment for ${photoItem.querySelector('img').alt}: ${input.value}`);
                    const commentCountSpan = button.querySelector('.comment-count');
                    commentCountSpan.textContent = parseInt(commentCountSpan.textContent) + 1;
                    form.remove();
                }
            });
        });
    });

    // --- Dynamic CSS for Comment Form ---
    const commentFormStyle = document.createElement('style');
    commentFormStyle.innerHTML = `
        .comment-form { position: absolute; bottom: 0; left: 0; width: 100%; background: #222; padding: 10px; display: flex; z-index: 10; }
        .comment-input { flex-grow: 1; background: #333; border: 1px solid var(--border-color); color: var(--text-color); padding: 8px; font-family: var(--font-family); }
        .comment-input:focus { outline: 1px solid var(--accent-color); }
        .comment-submit-btn { background: var(--accent-color); color: var(--bg-color); border: none; padding: 8px 12px; cursor: pointer; font-family: var(--font-family); }
    `;
    document.head.appendChild(commentFormStyle);
});