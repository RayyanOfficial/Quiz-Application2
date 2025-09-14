const quizData = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "Paris"
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Python", "C++", "JavaScript", "Java"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style System",
      "Cascading Style Sheets",
      "Computer Style Syntax",
      "Control Style Sheet"
    ],
    answer: "Cascading Style Sheets"
  }
];

const quizContainer = document.getElementById("quiz");
const resultContainer = document.getElementById("result");
const nextButton = document.getElementById("next");

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const q = quizData[currentQuestion];
  const options = q.options
    .map(
      (opt) =>
        `<label><input type="radio" name="question" value="${opt}"> ${opt}</label><br>`
    )
    .join("");

  quizContainer.innerHTML = `<div class="question">
                                <p>${q.question}</p>
                                ${options}
                             </div>`;
}

function showResult() {
  quizContainer.innerHTML = "";
  nextButton.style.display = "none";
  resultContainer.innerHTML = `You scored ${score} out of ${quizData.length}`;
}

nextButton.addEventListener("click", () => {
  const selected = document.querySelector("input[name='question']:checked");
  if (selected && selected.value === quizData[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

loadQuestion();
