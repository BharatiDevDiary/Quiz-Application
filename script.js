// Quiz questions data
const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JavaScript", "CSS", "Python"],
        correct: 2
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["//", "<!-- -->", "#", "/* */"],
        correct: 0
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: 2
    },
    {
        question: "Which method is used to add an element at the end of an array in JavaScript?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correct: 0
    },
    {
        question: "Which tag is used to create a hyperlink in HTML?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        correct: 1
    },
    {
        question: "Which property is used to change text color in CSS?",
        options: ["text-color", "font-color", "color", "text-style"],
        correct: 2
    },
    {
        question: "How do you declare a variable in JavaScript?",
        options: ["variable x;", "var x;", "v x;", "let x = variable;"],
        correct: 1
    }
];

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionEl = document.getElementById('question');
const optionsEl = document.querySelector('.options');
const scoreEl = document.getElementById('score');
const finalScoreEl = document.getElementById('final-score');
const currentQEl = document.getElementById('current-q');
const totalQEl = document.getElementById('total-q');
const timeLeftEl = document.getElementById('time-left');
const resultMessageEl = document.getElementById('result-message');
const timerEl = document.querySelector('.timer');

// Quiz state variables
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 30;
let selectedOption = -1;

// Initialize the quiz
function initQuiz() {
    totalQEl.textContent = quizData.length;
    scoreEl.textContent = score;
    timeLeftEl.textContent = timeLeft;
    
    // Event listeners
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    restartBtn.addEventListener('click', restartQuiz);
    
    // Disable next button initially
    nextBtn.disabled = true;
    nextBtn.style.opacity = "0.6";
}

// Start the quiz
function startQuiz() {
    currentQuestion = 0;
    score = 0;
    scoreEl.textContent = score;
    
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    
    loadQuestion();
    startTimer();
}

// Load the current question
function loadQuestion() {
    resetOptions();
    selectedOption = -1;
    
    const currentQuiz = quizData[currentQuestion];
    questionEl.textContent = currentQuiz.question;
    currentQEl.textContent = currentQuestion + 1;
    
    // Create option buttons
    currentQuiz.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.textContent = `${index + 1}. ${option}`;
        button.dataset.index = index;
        button.addEventListener('click', () => selectOption(index));
        optionsEl.appendChild(button);
    });
    
    // Reset and disable next button
    nextBtn.disabled = true;
    nextBtn.style.opacity = "0.6";
    nextBtn.textContent = currentQuestion === quizData.length - 1 ? 
        "Finish Quiz" : "Next Question";
    
    // Reset timer display
    timerEl.classList.remove('warning');
}

// Select an option
function selectOption(selectedIndex) {
    if (selectedOption !== -1) return; // Prevent re-selection
    
    selectedOption = selectedIndex;
    const options = document.querySelectorAll('.option-btn');
    const correctIndex = quizData[currentQuestion].correct;
    
    // Mark selected option
    options[selectedIndex].classList.add('selected');
    
    // Check if correct and update score
    if (selectedIndex === correctIndex) {
        score += 10;
        scoreEl.textContent = score;
        options[selectedIndex].classList.add('correct');
    } else {
        options[selectedIndex].classList.add('wrong');
        options[correctIndex].classList.add('correct');
    }
    
    // Disable all options after selection
    options.forEach(option => {
        option.disabled = true;
    });
    
    // Enable next button
    nextBtn.disabled = false;
    nextBtn.style.opacity = "1";
    
    // Stop timer
    clearInterval(timer);
}

// Move to next question
function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion < quizData.length) {
        resetTimer();
        loadQuestion();
        startTimer();
    } else {
        showResults();
    }
}

// Timer functions
function startTimer() {
    timeLeft = 30;
    timeLeftEl.textContent = timeLeft;
    timeLeftEl.style.color = "#333";
    
    timer = setInterval(() => {
        timeLeft--;
        timeLeftEl.textContent = timeLeft;
        
        // Warning when time is running out
        if (timeLeft <= 10) {
            timerEl.classList.add('warning');
            timeLeftEl.style.color = "#ff5722";
        }
        
        // Time's up
        if (timeLeft <= 0) {
            clearInterval(timer);
            timeUp();
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timer);
    timeLeft = 30;
    timeLeftEl.textContent = timeLeft;
    timerEl.classList.remove('warning');
    timeLeftEl.style.color = "#333";
}

function timeUp() {
    if (selectedOption === -1) { // No option selected
        const options = document.querySelectorAll('.option-btn');
        const correctIndex = quizData[currentQuestion].correct;
        
        // Highlight correct answer
        options[correctIndex].classList.add('correct');
        
        // Disable all options
        options.forEach(option => {
            option.disabled = true;
        });
        
        // Enable next button
        nextBtn.disabled = false;
        nextBtn.style.opacity = "1";
    }
}

// Show results screen
function showResults() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    
    finalScoreEl.textContent = score;
    
    // Calculate percentage
    const totalQuestions = quizData.length;
    const percentage = (score / (totalQuestions * 10)) * 100;
    
    // Set result message based on score
    let message = "";
    let color = "";
    
    if (percentage >= 90) {
        message = "🎉 Outstanding! You're a web development expert!";
        color = "#28a745";
    } else if (percentage >= 70) {
        message = "👍 Excellent! Great job!";
        color = "#20c997";
    } else if (percentage >= 50) {
        message = "😊 Good! You have solid knowledge!";
        color = "#ffc107";
    } else if (percentage >= 30) {
        message = "📚 Not bad! Keep learning and practicing!";
        color = "#fd7e14";
    } else {
        message = "💪 Keep going! Practice makes perfect!";
        color = "#dc3545";
    }
    
    resultMessageEl.textContent = message;
    resultMessageEl.style.color = color;
    
    // Additional stats
    const correctAnswers = score / 10;
    resultMessageEl.innerHTML += `<br><small>You got ${correctAnswers} out of ${totalQuestions} questions correct!</small>`;
}

// Restart the quiz
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedOption = -1;
    
    scoreEl.textContent = score;
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
    
    clearInterval(timer);
    resetTimer();
}

// Reset options container
function resetOptions() {
    optionsEl.innerHTML = '';
}

// Initialize when page loads
window.addEventListener('DOMContentLoaded', initQuiz);