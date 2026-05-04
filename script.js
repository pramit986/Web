const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const questionText = document.getElementById('question');
const characterImg = document.getElementById('character');
const soundToggle = document.getElementById('sound-toggle');

const noTexts = [
    "Are you sure? 😢",
    "Think again 💔",
    "Please??? 🥺",
    "Don't do this to me! 😭",
    "I'll buy you food! 🍕",
    "Last chance! 🥺"
];

// URLs for gifs
const characterGifs = [
    "https://media.tenor.com/ef3B330PtaAAAAAj/cute-cat.gif", // default
    "https://media.tenor.com/2s3e-1NfKBAAAAAj/cat-crying.gif", // sad
    "https://media.tenor.com/7123A02-QeYAAAAj/crying-cat.gif", // crying
    "https://media.tenor.com/gK-s-VnL3ZcAAAAj/begging-cat.gif", // begging
    "https://media.tenor.com/HnWUqbGvQvMAAAAj/happy-cat.gif" // happy (success)
];

let noClickCount = 0;
let yesSize = 1;
let soundEnabled = true; // default true for icon sync

noBtn.addEventListener('click', () => {
    noClickCount++;
    
    // Change text
    questionText.innerText = noTexts[Math.min(noClickCount - 1, noTexts.length - 1)];
    
    // Change image based on count
    let gifIndex = Math.min(noClickCount, 3);
    characterImg.src = characterGifs[gifIndex];
    
    // Increase YES button size
    yesSize += 0.4;
    yesBtn.style.transform = `scale(${yesSize})`;
    
    // Move NO button randomly
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;
    
    noBtn.style.position = 'absolute';
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
});

yesBtn.addEventListener('click', () => {
    if (noClickCount < 3) {
        // Teasing state
        const teasingTexts = ["Not so fast 😏", "Say no first 😉", "You have to click No first! 🤭"];
        questionText.innerText = teasingTexts[Math.floor(Math.random() * teasingTexts.length)];
        
        // Apply shake
        yesBtn.classList.remove('shake');
        void yesBtn.offsetWidth; // Trigger reflow
        yesBtn.classList.add('shake');
        return;
    }
    
    // Success state
    questionText.innerText = "YAYYY 💖 You're mine now!";
    characterImg.src = characterGifs[4]; // Happy gif
    
    // Fullscreen feel for yes button
    yesBtn.style.transform = `scale(50)`;
    yesBtn.style.opacity = '0';
    
    setTimeout(() => {
        document.getElementById('main-container').style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
        document.getElementById('buttons-container').style.display = 'none';
        yesBtn.style.display = 'none';
        triggerConfetti();
    }, 500);
});

// Sound toggle
const bgMusic = document.getElementById('bg-music');
// Start muted to avoid browser block, then play on interaction
bgMusic.volume = 0.5;

let startTimeSet = false;
function playMusic() {
    if (!startTimeSet) {
        bgMusic.currentTime = 46;
        startTimeSet = true;
    }
    bgMusic.play().catch(e => console.log("Audio play failed:", e));
}

soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundToggle.innerText = soundEnabled ? '🔊' : '🔇';
    
    if (soundEnabled) {
        playMusic();
    } else {
        bgMusic.pause();
    }
});

// Play music on first interaction
document.addEventListener('click', function playMusicOnce(e) {
    // Only if they didn't click the sound toggle (to avoid double toggle logic)
    if (e.target !== soundToggle && soundEnabled && bgMusic.paused) {
        playMusic();
    }
    document.removeEventListener('click', playMusicOnce);
}, { once: true });

// Floating hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerText = ['💖', '💕', '💗', '💓', '🌸'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    
    document.getElementById('hearts-container').appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 500);

// Confetti function
function triggerConfetti() {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        }));
        confetti(Object.assign({}, defaults, { particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        }));
    }, 250);
}

// Interactive Lilies on Mouse Move
let lastLilyTime = 0;
document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastLilyTime > 100) { // Throttle to prevent too many elements
        createInteractiveLily(e.clientX, e.clientY);
        lastLilyTime = now;
    }
});

document.addEventListener('click', (e) => {
    // Burst of lilies on click
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createInteractiveLily(e.clientX + (Math.random() * 40 - 20), e.clientY + (Math.random() * 40 - 20));
        }, i * 50);
    }
});

function createInteractiveLily(x, y) {
    const lily = document.createElement('div');
    lily.classList.add('interactive-lily');
    lily.innerText = ['🌸', '🌺', '🪷', '✨'][Math.floor(Math.random() * 4)];
    lily.style.left = `${x}px`;
    lily.style.top = `${y}px`;
    
    document.body.appendChild(lily);
    
    setTimeout(() => {
        lily.remove();
    }, 1000);
}
