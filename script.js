const questions = [
    {
        question: "What is HTML?",
        answers: ["Programming Language", "Markup Language", "Database", "Operating System"],
        correct: 1
    },
    {
        question: "What is CSS used for?",
        answers: ["Logic", "Styling", "Database", "Server"],
        correct: 1
    },
    {
        question: "Which language is used for web logic?",
        answers: ["HTML", "CSS", "JavaScript", "Python"],
        correct: 2
    },
    {
        question: "Which tag is used for a link in HTML?",
        answers: ["<link>", "<a>", "<href>", "<url>"],
        correct: 1
    },
    {
        question: "Which property changes text color in CSS?",
        answers: ["font-color", "text-color", "color", "background"],
        correct: 2
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        answers: ["//", "<!-- -->", "##", "**"],
        correct: 0
    },
    {
        question: "Which company developed JavaScript?",
        answers: ["Google", "Microsoft", "Netscape", "Apple"],
        correct: 2
    },
    {
        question: "Which HTML tag is used for images?",
        answers: ["<image>", "<img>", "<src>", "<pic>"],
        correct: 1
    },
    {
        question: "Which CSS property controls layout?",
        answers: ["display", "position", "flex", "All of these"],
        correct: 3
    },
    {
        question: "What does API stand for?",
        answers: ["Application Programming Interface", "App Process Integration", "Advanced Program Input", "None"],
        correct: 0
    }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

function loadQuestion() {
    const q = questions[current];
    questionEl.innerText = q.question;
    answersEl.innerHTML = "";

    q.answers.forEach((ans, index) => {
        const btn = document.createElement("button");
        btn.innerText = ans;

        btn.onclick = () => checkAnswer(index, btn);

        answersEl.appendChild(btn);
    });
}

function checkAnswer(index, button) {
    const correctIndex = questions[current].correct;
    const buttons = document.querySelectorAll("#answers button");

    buttons.forEach(btn => btn.disabled = true);

    if (index === correctIndex) {
        score++;
        button.style.background = "green";
    } else {
        button.style.background = "red";
        buttons[correctIndex].style.background = "green";
    }
}

nextBtn.addEventListener("click", () => {
    current++;

    if (current < questions.length) {
        loadQuestion();
    } else {
        questionEl.innerText = "Quiz Finished 🎉";
        answersEl.innerHTML = "";
        nextBtn.style.display = "none";
        scoreEl.innerText = "Your Score: " + score + " / " + questions.length;
    }
});

loadQuestion();