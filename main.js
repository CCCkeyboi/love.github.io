import { questions, results } from './quiz_data.js';

let currentQuestionIndex = 0;
let score = 0;

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const header = document.getElementById('header');

const questionNumberDisplay = document.getElementById('question-number');
const progressBar = document.getElementById('progress-bar');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

const resultTitle = document.getElementById('result-title');
const resultDesc = document.getElementById('result-desc');
const resultPersonality = document.getElementById('result-personality');
const resultReason = document.getElementById('result-reason');

function init() {
    lucide.createIcons();
    
    document.getElementById('btn-start').addEventListener('click', startQuiz);
    document.getElementById('btn-restart').addEventListener('click', restartQuiz);
}

function startQuiz() {
    gsap.to(startScreen, { opacity: 0, y: -20, duration: 0.4, onComplete: () => {
        startScreen.classList.add('hidden');
        quizScreen.classList.remove('hidden');
        renderQuestion();
        gsap.fromTo(quizScreen, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 });
    }});
}

function renderQuestion() {
    const q = questions[currentQuestionIndex];
    

    questionNumberDisplay.textContent = `Question ${String(currentQuestionIndex + 1).padStart(2, '0')} / ${questions.length}`;
    progressBar.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;
    

    gsap.fromTo(questionText, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.4 });
    questionText.textContent = q.question;
    
    optionsContainer.innerHTML = '';
    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn w-full text-left p-5 bg-white/50 backdrop-blur-sm rounded-2xl text-slate-700 hover:shadow-md';
        btn.textContent = opt.text;
        btn.style.opacity = '0';
        
        btn.addEventListener('click', () => handleOptionClick(opt.score));
        
        optionsContainer.appendChild(btn);
        

        gsap.to(btn, { opacity: 1, x: 0, delay: 0.1 * idx, duration: 0.4, clearProps: 'all' });
    });
}

function handleOptionClick(points) {
    score += points;
    
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    gsap.to(quizScreen, { opacity: 0, duration: 0.5, onComplete: () => {
        quizScreen.classList.add('hidden');
        header.classList.add('hidden');
        resultScreen.classList.remove('hidden');
        
        const result = results.find(r => score >= r.min && score <= r.max) || results[1];
        
        resultTitle.textContent = result.title;
        resultDesc.textContent = result.desc;
        resultPersonality.textContent = `“${result.personality}”`;
        resultReason.textContent = result.reason;
        
        gsap.fromTo(resultScreen, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" });
    }});
}

function restartQuiz() {
    gsap.to(resultScreen, { opacity: 0, duration: 0.4, onComplete: () => {
        currentQuestionIndex = 0;
        score = 0;
        resultScreen.classList.add('hidden');
        header.classList.remove('hidden');
        startScreen.classList.remove('hidden');
        gsap.to(startScreen, { opacity: 1, y: 0, duration: 0.4 });
    }});
}

document.addEventListener('DOMContentLoaded', init);
