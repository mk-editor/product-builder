// Theme toggle logic
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

function setTheme(theme) {
    if (theme === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.textContent = '☀️'; // Sun emoji for dark mode
    } else {
        body.classList.remove('dark-mode');
        themeToggle.textContent = '🌙'; // Moon emoji for light mode
    }
    localStorage.setItem('theme', theme);
}

// Load theme on page load
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    setTheme(savedTheme);
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    // If no saved theme, check system preference
    setTheme('dark');
} else {
    setTheme('light');
}

themeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-mode')) {
        setTheme('light');
    } else {
        setTheme('dark');
    }
});

class LottoBall extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });

        const wrapper = document.createElement('div');
        wrapper.setAttribute('class', 'ball');

        const number = document.createElement('span');
        number.textContent = this.getAttribute('number');

        const style = document.createElement('style');
        const color = this.getColor(this.getAttribute('number'));
        style.textContent = `
            .ball {
                width: 50px;
                height: 50px;
                border-radius: 50%;
                background-color: ${color};
                color: white;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 1.5rem;
                font-weight: bold;
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2), inset 0 -3px 5px rgba(0,0,0,0.3);
                text-shadow: 0 0 5px rgba(0,0,0,0.4);
                transition: transform 0.3s ease;
            }
            .ball:hover {
                transform: scale(1.1);
            }
        `;

        shadow.appendChild(style);
        shadow.appendChild(wrapper);
        wrapper.appendChild(number);
    }

    getColor(number) {
        const num = parseInt(number, 10);
        if (num <= 10) return '#fbc400';
        if (num <= 20) return '#69c8f2';
        if (num <= 30) return '#ff7272';
        if (num <= 40) return '#aaa';
        return '#b0d840';
    }
}

customElements.define('lotto-ball', LottoBall);

const numberDisplay = document.querySelector('.number-display');
const generateBtn = document.querySelector('.generate-btn');
const historyList = document.querySelector('.history-list');

const history = [];

function generateNumbers() {
    const numbers = new Set();
    while (numbers.size < 6) {
        const randomNumber = Math.floor(Math.random() * 45) + 1;
        numbers.add(randomNumber);
    }
    return Array.from(numbers).sort((a, b) => a - b);
}

function updateDisplay(numbers) {
    numberDisplay.innerHTML = '';
    numbers.forEach(number => {
        const lottoBall = document.createElement('lotto-ball');
        lottoBall.setAttribute('number', number);
        numberDisplay.appendChild(lottoBall);
    });
}

function updateHistory(numbers) {
    history.unshift(numbers);
    if (history.length > 5) {
        history.pop();
    }

    historyList.innerHTML = '';
    history.forEach(entry => {
        const li = document.createElement('li');
        li.textContent = entry.join(', ');
        historyList.appendChild(li);
    });
}

generateBtn.addEventListener('click', () => {
    const newNumbers = generateNumbers();
    updateDisplay(newNumbers);
    updateHistory(newNumbers);
});

// Initial generation
const initialNumbers = generateNumbers();
updateDisplay(initialNumbers);
updateHistory(initialNumbers);
