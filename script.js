
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used to style websites?",
        options: [
            "Python",
            "CSS",
            "Java",
            "SQL"
        ],
        answer: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript (single line)?",
        options: [
            "<!-- -->",
            "#",
            "//",
            "**"
        ],
        answer: 2
    },
    {
        question: "Which company developed JavaScript's original engine?",
        options: [
            "Microsoft",
            "Netscape",
            "Google",
            "Apple"
        ],
        answer: 1
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        options: [
            "<link>",
            "<href>",
            "<a>",
            "<url>"
        ],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-btn");

function loadQuestion() {
    selectedAnswer = null;

    const current = questions[currentQuestion];

    questionElement.textContent =
        currentQuestion + 1 + ". " + current.question;

    optionsElement.innerHTML = "";

    current.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option-btn");

        button.onclick = function () {
            selectAnswer(index, button);
        };

        optionsElement.appendChild(button);
    });

    nextButton.disabled = true;
    nextButton.style.opacity = "0.5";
}

function selectAnswer(index, button) {
    selectedAnswer = index;

    document.querySelectorAll(".option-btn").forEach(btn => {
        btn.classList.remove("selected");
    });

    button.classList.add("selected");

    nextButton.disabled = false;
    nextButton.style.opacity = "1";
}

nextButton.onclick = function () {
    if (selectedAnswer === null) return;

    if (selectedAnswer === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
};

function showResult() {
    document.getElementById("quiz-box").classList.add("hidden");

    document.getElementById("result-box").classList.remove("hidden");

    document.getElementById("score").textContent =
        "Your score: " + score + " / " + questions.length;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("result-box").classList.add("hidden");
    document.getElementById("quiz-box").classList.remove("hidden");

    loadQuestion();
}

loadQuestion();
