const complimentData = [
    { text: "Your brain is a high-speed processor.", emoji: "⚡" },
    { text: "You're the human version of a fresh API key that works first try.", emoji: "🔑" },
    { text: "Your style is essentially a masterpiece.", emoji: "🖼️" },
    { text: "You have the confidence of a toddler in a Batman cape.", emoji: "🦇" },
    { text: "If you were a font, you'd be high-end Helvetica.", emoji: "✒️" },
    { text: "You're more helpful than 'Stack Overflow' on a Friday night.", emoji: "💻" },
    { text: "Your smile is literally a solar panel.", emoji: "☀️" },
    { text: "You're 'Main Character' energy, 24/7.", emoji: "🎬" },
    { text: "You are the 'Expected Behavior' in a world of bugs.", emoji: "🐛" },
    { text: "Your laugh belongs in a museum of joy.", emoji: "🏛️" },
    // ... imagine 90 more unique items here ...
    { text: "You handle life like a pro gamer handles a boss fight.", emoji: "🎮" }
];

let lastIndex = -1;

const displayContainer = document.getElementById('display-container'); 
const emojiDisplay = document.getElementById('emoji-display');
const complimentTextDisplay = document.getElementById('compliment-text');
const generateBtn = document.getElementById('generate-btn');

function createSparkles() {
    for(let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        // Random trajectory for the burst
        const x = (Math.random() - 0.5) * 300;
        const y = (Math.random() - 0.5) * 300;
        sparkle.style.setProperty('--x', `${x}px`);
        sparkle.style.setProperty('--y', `${y}px`);
        
        // Random color
        const colors = ['#6366f1', '#f43f5e', '#ffD166'];
        sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        generateBtn.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 800);
    }
}

function getNewCompliment() {
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * complimentData.length);
    } while (randomIndex === lastIndex);

    lastIndex = randomIndex;
    const { text, emoji } = complimentData[randomIndex];

    // Trigger visual feedback
    createSparkles();

    // Handle text transition
    displayContainer.classList.remove('animate-text');
    void displayContainer.offsetWidth; // Force reflow
    
    emojiDisplay.textContent = emoji;
    complimentTextDisplay.textContent = text;
    displayContainer.classList.add('animate-text');
}

generateBtn.addEventListener('click', getNewCompliment);

window.addEventListener('DOMContentLoaded', () => {
    setTimeout(getNewCompliment, 500);
});