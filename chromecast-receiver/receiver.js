const context = cast.framework.CastReceiverContext.getInstance();
const playerManager = context.getPlayerManager();

// --- Slideshow Logic ---
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const slideIntervalTime = 5000; // 5 seconds

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

let slideInterval = setInterval(nextSlide, slideIntervalTime);
// -----------------------

const statusMsg = document.querySelector('#status-msg span');

// Player Logic
playerManager.addEventListener(
    cast.framework.events.EventType.PLAYER_STATE_CHANGED,
    (event) => {
        console.log('Player state changed: ' + event.playerState);

        if (event.playerState === 'PLAYING' || event.playerState === 'BUFFERING') {
            document.body.classList.add('media-playing');
            // Hide slideshow to save resources
        } else if (event.playerState === 'IDLE') {
            document.body.classList.remove('media-playing');
            statusMsg.textContent = 'Ready to Cast';
        } else if (event.playerState === 'PAUSED') {
            // Keep media visible, but maybe show overlay if we wanted
            // For now, treat as media playing
            document.body.classList.add('media-playing');
        }
    }
);

// Intercept LOAD request to potentially add custom data
playerManager.setMessageInterceptor(
    cast.framework.messages.MessageType.LOAD,
    (loadRequestData) => {
        console.log('Load request received', loadRequestData);
        // Could inject hotel ads or welcome video here
        return loadRequestData;
    }
);

// Start
context.start();
console.log('Delta Technology Hospitality Receiver Started');
