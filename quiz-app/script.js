let questions = [
  { q: "HTML stands for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "None"], answer: 0 },
  { q: "CSS used for?", options: ["Styling", "Database", "Server"], answer: 0 },
  { q: "JS stands for?", options: ["JavaScript", "JavaSystem", "JustScript"], answer: 0 },
  { q: "Which tag for link?", options: ["<a>", "<link>", "<href>"], answer: 0 },
  { q: "CSS file extension?", options: [".css", ".html", ".js"], answer: 0 },
  { q: "HTML version now?", options: ["HTML5", "HTML3", "HTML1"], answer: 0 },
  { q: "JS runs in?", options: ["Browser", "Database", "Compiler"], answer: 0 },
  { q: "Which is backend?", options: ["Node.js", "HTML", "CSS"], answer: 0 },
  { q: "DOM means?", options: ["Document Object Model", "Data Object Map", "None"], answer: 0 },
  { q: "Which is framework?", options: ["React", "HTML", "CSS"], answer: 0 }
];

let current = 0;
let score = 0;
let time = 0;
let timer;

function startQuiz() {
  let name = document.getElementById("username").value;

  if (name === "") {
    alert("Enter your name");
    return;
  }

  document.getElementById("loginBox").classList.add("hidden");
  document.getElementById("quizBox").classList.remove("hidden");
  document.getElementById("userDisplay").innerText = "User: " + name;

  loadQuestion();
  startTimer();
}

function loadQuestion() {
  let q = questions[current];
  document.getElementById("questionBox").innerHTML = "<h2>" + q.q + "</h2>";

  let optionsHtml = "";
  q.options.forEach((opt, index) => {
    optionsHtml += `<button onclick="selectAnswer(${index})">${opt}</button>`;
  });

  document.getElementById("optionsBox").innerHTML = optionsHtml;
}

function selectAnswer(index) {
  if (index === questions[current].answer) {
    score++;
  }
}

function nextQuestion() {
  current++;

  if (current < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  clearInterval(timer);

  document.getElementById("quizBox").classList.add("hidden");
  document.getElementById("resultBox").classList.remove("hidden");

  document.getElementById("resultText").innerHTML =
    `Your Score: ${score} / ${questions.length}<br>Time Taken: ${time} seconds`;
}

function startTimer() {
  timer = setInterval(() => {
    time++;
    document.getElementById("timer").innerText = "Time: " + time + " sec";
  }, 1000);
}