// ─── Quiz Data ───────────────────────────────────────────────────────────────
// An array of objects. Each object is one question with its answers and the correct one.

const questions = [
    {
        question: "What is the capital of France?",
        answers: ["Berlin", "Madrid", "Paris", "Rome"],
        correct: "Paris"
    },
    {
        question: "How many sides does a hexagon have?",
        answers: ["5", "6", "7", "8"],
        correct: "6"
    },
    {
        question: "Which planet is closest to the Sun?",
        answers: ["Venus", "Earth", "Mars", "Mercury"],
        correct: "Mercury"
    },
    {
        question: "What is 12 x 12?",
        answers: ["124", "144", "132", "148"],
        correct: "144"
    },
    {
        question: "Who wrote Romeo and Juliet?",
        answers: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
        correct: "William Shakespeare"
    },
    {
        question: "What is the chemical symbol for water?",
        answers: ["O2", "CO2", "H2O", "HO"],
        correct: "H2O"
    },
    {
        question: "In which year did World War II end?",
        answers: ["1943", "1944", "1945", "1946"],
        correct: "1945"
    },
    {
        question: "What is the largest ocean on Earth?",
        answers: ["Atlantic", "Indian", "Arctic", "Pacific"],
        correct: "Pacific"
    },
    {
        question: "How many days are in a leap year?",
        answers: ["364", "365", "366", "367"],
        correct: "366"
    },
    {
        question: "What colour do you get when you mix red and blue?",
        answers: ["Green", "Purple", "Orange", "Brown"],
        correct: "Purple"
    }
];

// ─── State Variables ──────────────────────────────────────────────────────────
// These track where we are in the quiz

let currentQuestionIndex = 0;  // which question we're on
let score = 0;                 // how many correct answers
let answerSelected = false;    // prevents clicking multiple answers

// ─── Get references to HTML elements ─────────────────────────────────────────
// We use document.getElementById to grab elements from index.html by their id

const questionNumber  = document.getElementById("question-number");
const questionText    = document.getElementById("question-text");
const answerButtons   = document.getElementById("answer-buttons");
const nextBtn         = document.getElementById("next-btn");
const questionArea    = document.getElementById("question-area");
const resultsArea     = document.getElementById("results-area");
const scoreText       = document.getElementById("score-text");
const resultMessage   = document.getElementById("result-message");
const restartBtn      = document.getElementById("restart-btn");

// ─── Functions ────────────────────────────────────────────────────────────────

// Loads and displays the current question
function showQuestion() {
    answerSelected = false;
    const q = questions[currentQuestionIndex];

    questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    questionText.textContent = q.question;

    // Clear old answer buttons before creating new ones
    answerButtons.innerHTML = "";

    // Create a button for each answer option
    q.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer;
        button.classList.add("answer-btn");

        // When a button is clicked, run the selectAnswer function
        button.addEventListener("click", () => selectAnswer(button, answer, q.correct));

        answerButtons.appendChild(button);
    });

    nextBtn.classList.add("hidden");
}

// Handles what happens when the user picks an answer
function selectAnswer(button, selected, correct) {
    if (answerSelected) return;  // ignore clicks if already answered
    answerSelected = true;

    if (selected === correct) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
        // Also highlight the correct answer
        Array.from(answerButtons.children).forEach(btn => {
            if (btn.textContent === correct) btn.classList.add("correct");
        });
    }

    nextBtn.classList.remove("hidden");
}

// Shows the final score and a message
function showResults() {
    questionArea.classList.add("hidden");
    nextBtn.classList.add("hidden");
    resultsArea.classList.remove("hidden");

    scoreText.textContent = `You scored ${score} out of ${questions.length}`;

    if (score === questions.length) {
        resultMessage.textContent = "Perfect score! Outstanding!";
    } else if (score >= 7) {
        resultMessage.textContent = "Great job! You did really well!";
    } else if (score >= 5) {
        resultMessage.textContent = "Not bad! A bit more practice and you'll ace it.";
    } else {
        resultMessage.textContent = "Keep trying! Review the topics and have another go.";
    }
}

// Resets everything back to the start
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    answerSelected = false;
    resultsArea.classList.add("hidden");
    questionArea.classList.remove("hidden");
    showQuestion();
}

// ─── Event Listeners ──────────────────────────────────────────────────────────

nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

restartBtn.addEventListener("click", restartQuiz);

// ─── Start the quiz ───────────────────────────────────────────────────────────
showQuestion();
