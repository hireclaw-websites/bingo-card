/**
 * BingoCard Generator
 * Features: Theme selection, 5x5 grid, free space, click to mark, win detection
 */

// Theme data with bingo items
const themes = {
    meeting: {
        name: "Meeting Bingo",
        items: [
            "\"Can you hear me?\"",
            "\"You're on mute\"",
            "Dog barking in background",
            "Someone eating on camera",
            "\"Let's take this offline\"",
            "Awkward silence",
            "\"Sorry, I was multitasking\"",
            "Screen share fails",
            "Echo/feedback noise",
            "Someone joins late",
            "\"Can you see my screen?\"",
            "Kids interrupting",
            "\"Let's circle back\"",
            "Someone walks by in background",
            "Technical difficulties",
            "\"I'll send a follow-up email\"",
            "Typing sounds",
            "Meeting runs over time",
            "\"Does everyone have the agenda?\"",
            "Someone uses virtual background",
            "Connection issues",
            "\"Let's park that thought\"",
            "Phone ringing",
            "Someone's camera off"
        ]
    },
    party: {
        name: "Party Bingo",
        items: [
            "Someone spills a drink",
            "Dance floor gets crowded",
            "Photo booth session",
            "Birthday song sung",
            "Someone takes a selfie",
            "DJ plays throwback song",
            "Group photo taken",
            "Someone loses their drink",
            "Dance-off happens",
            "Party hat worn",
            "Confetti thrown",
            "Someone tells a joke",
            "Karaoke performance",
            "Group sing-along",
            "Someone takes shoes off",
            "Pizza arrives",
            "Balloon pops",
            "Someone does the worm",
            "Cupcake eaten",
            "Limbo game played",
            "Party favor given",
            "Someone makes a toast",
            "Group chant starts",
            "Surprise guest arrives"
        ]
    },
    roadtrip: {
        name: "Road Trip Bingo",
        items: [
            "Spot a cow",
            "See a windmill",
            "Pass a semi truck",
            "Spot a billboard",
            "Go through a tunnel",
            "Cross a bridge",
            "See a license plate from another state",
            "Spot a classic car",
            "Pass a rest stop",
            "See a mountain",
            "Spot a river/lake",
            "Pass a construction zone",
            "See a funny bumper sticker",
            "Spot a convertible",
            "Go over a speed bump",
            "See a train",
            "Pass a gas station",
            "Spot a motorhome",
            "See a wind turbine",
            "Pass a police car",
            "Spot a horse",
            "See a waterfall",
            "Pass through a small town",
            "See a roadside attraction"
        ]
    }
};

// Game state
let currentGrid = [];
let markedCells = new Set();

// DOM elements
const themeSelect = document.getElementById('theme');
const generateBtn = document.getElementById('generateBtn');
const printBtn = document.getElementById('printBtn');
const bingoGrid = document.getElementById('bingoGrid');
const winMessage = document.getElementById('winMessage');

/**
 * Shuffle array using Fisher-Yates algorithm
 */
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

/**
 * Generate a new bingo card
 */
function generateCard() {
    const theme = themeSelect.value;
    const themeData = themes[theme];
    
    // Get 24 random items (25th is free space in center)
    const shuffledItems = shuffleArray(themeData.items);
    const selectedItems = shuffledItems.slice(0, 24);
    
    // Build 5x5 grid with free space in center (index 12)
    currentGrid = [];
    let itemIndex = 0;
    
    for (let i = 0; i < 25; i++) {
        if (i === 12) {
            currentGrid.push({ text: "FREE SPACE", isFree: true });
        } else {
            currentGrid.push({ text: selectedItems[itemIndex], isFree: false });
            itemIndex++;
        }
    }
    
    // Reset marked cells and auto-mark free space
    markedCells = new Set([12]);
    winMessage.classList.add('hidden');
    
    renderGrid();
}

/**
 * Render the bingo grid
 */
function renderGrid() {
    bingoGrid.innerHTML = '';
    
    currentGrid.forEach((cell, index) => {
        const cellElement = document.createElement('div');
        cellElement.className = 'bingo-cell';
        cellElement.textContent = cell.text;
        cellElement.dataset.index = index;
        
        if (cell.isFree) {
            cellElement.classList.add('free-space');
        }
        
        if (markedCells.has(index)) {
            cellElement.classList.add('marked');
        }
        
        cellElement.addEventListener('click', () => toggleCell(index));
        bingoGrid.appendChild(cellElement);
    });
}

/**
 * Toggle cell marked state
 */
function toggleCell(index) {
    // Can't unmark free space
    if (currentGrid[index].isFree) return;
    
    if (markedCells.has(index)) {
        markedCells.delete(index);
    } else {
        markedCells.add(index);
    }
    
    renderGrid();
    checkWin();
}

/**
 * Check for winning conditions
 */
function checkWin() {
    const winningLines = [
        // Rows
        [0, 1, 2, 3, 4],
        [5, 6, 7, 8, 9],
        [10, 11, 12, 13, 14],
        [15, 16, 17, 18, 19],
        [20, 21, 22, 23, 24],
        // Columns
        [0, 5, 10, 15, 20],
        [1, 6, 11, 16, 21],
        [2, 7, 12, 17, 22],
        [3, 8, 13, 18, 23],
        [4, 9, 14, 19, 24],
        // Diagonals
        [0, 6, 12, 18, 24],
        [4, 8, 12, 16, 20]
    ];
    
    const hasWin = winningLines.some(line => 
        line.every(index => markedCells.has(index))
    );
    
    if (hasWin) {
        winMessage.classList.remove('hidden');
    }
}

/**
 * Print the bingo card
 */
function printCard() {
    window.print();
}

// Event listeners
generateBtn.addEventListener('click', generateCard);
printBtn.addEventListener('click', printCard);
themeSelect.addEventListener('change', generateCard);

// Initialize on load
generateCard();
