const quizData = [
  {
    question: "Which language is used for web apps?",
    options: ["Python", "JavaScript", "C++", "Java"],
    answer: "JavaScript"
  },
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "HyperText Markup Language",
      "HyperText Marketing Language",
      "HyperText Mark Language"
    ],
    answer: "HyperText Markup Language"
  },
  {
    question: "CSS is mainly used for?",
    options: ["Styling", "Logic", "Database", "APIs"],
    answer: "Styling"
  },
  {
    question: "Which tag is used to create a hyperlink in HTML?",
    options: ["<link>", "<a>", "<href>", "<p>"],
    answer: "<a>"
  },
  {
    question: "Which property is used to change text color in CSS?",
    options: ["font-color", "text-style", "color", "background-color"],
    answer: "color"
  },
  {
    question: "Inside which HTML element do we put JavaScript code?",
    options: ["<js>", "<script>", "<javascript>", "<code>"],
    answer: "<script>"
  },
  {
    question: "Which CSS property controls the size of text?",
    options: ["font-size", "text-size", "font-style", "size"],
    answer: "font-size"
  },
  {
    question: "Which HTML attribute is used to display an image?",
    options: ["src", "href", "link", "img"],
    answer: "src"
  },
  {
    question: "How do you write a comment in JavaScript?",
    options: ["<!-- comment -->", "// comment", "/* comment */", "** comment **"],
    answer: "// comment"
  },
  {
    question: "Which HTML element is used for the largest heading?",
    options: ["<h6>", "<head>", "<h1>", "<heading>"],
    answer: "<h1>"
  },
  {
    question: "Which symbol is used for IDs in CSS?",
    options: [". (dot)", "# (hash)", "$ (dollar)", "@ (at)"],
    answer: "# (hash)"
  },
  {
    question: "Which method is used to output data in JavaScript console?",
    options: ["console.write()", "console.log()", "print()", "log.console()"],
    answer: "console.log()"
  },
  {
    question: "Which HTML element is used to create an unordered list?",
    options: ["<ol>", "<list>", "<ul>", "<li>"],
    answer: "<ul>"
  },
  {
    question: "Which CSS property is used to set background color?",
    options: ["bgcolor", "background", "color", "background-color"],
    answer: "background-color"
  },
  {
    question: "How do you declare a JavaScript variable?",
    options: ["variable carName;", "v carName;", "var carName;", "dim carName;"],
    answer: "var carName;"
  },
  {
    question: "Which tag is used to insert a line break in HTML?",
    options: ["<break>", "<br>", "<lb>", "<hr>"],
    answer: "<br>"
  },
  {
    question: "Which event occurs when a user clicks on an HTML element?",
    options: ["onmouseover", "onclick", "onchange", "onsubmit"],
    answer: "onclick"
  },
  {
    question: "Which CSS property is used to make text bold?",
    options: ["text-weight", "font-weight", "bold", "font-style"],
    answer: "font-weight"
  },
  {
    question: "Which function is used to show an alert box in JavaScript?",
    options: ["alert()", "prompt()", "msg()", "message()"],
    answer: "alert()"
  },
  {
    question: "Which attribute specifies an alternate text for an image?",
    options: ["alt", "title", "src", "name"],
    answer: "alt"
  }
];

let index = 0;
let score = 0;
let timer;
let timeLeft = 600; // 10 minutes

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");
const progressEl = document.getElementById("progress");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const timerEl = document.getElementById("timer");

function startQuiz() {
  document.getElementById("instructionBox").style.display = "none";
  document.getElementById("quizBox").style.display = "block";

  index = 0;
  score = 0;
  timeLeft = 600;

  restartBtn.style.display = "none"; 
  nextBtn.style.display = "inline-block"; 
  resultEl.innerText = "";

  startTimer();
  loadQuestion();
}

function startTimer() {
  timer = setInterval(() => {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    timerEl.innerText = `⏳ Time Left: ${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

    let percent = (timeLeft / 600) * 100;
    if (percent > 50) timerEl.style.color = "green";
    else if (percent > 20) timerEl.style.color = "orange";
    else timerEl.style.color = "red";

    timeLeft--;
    if (timeLeft < 0) {
      clearInterval(timer);
      showResult();
    }
  }, 1000);
}

function loadQuestion() {
  if (index >= quizData.length) return showResult();

  const current = quizData[index];
  questionEl.innerText = current.question;
  progressEl.innerText = `Question ${index + 1} of ${quizData.length}`;
  optionsEl.innerHTML = "";

  current.options.forEach(option => {
    const div = document.createElement("div");
    div.className = "option";
    div.innerText = option;
    div.onclick = () => checkAnswer(div, option);
    optionsEl.appendChild(div);
  });
}

function checkAnswer(selectedDiv, selected) {
  const correctAnswer = quizData[index].answer;

  document.querySelectorAll(".option").forEach(opt => {
    opt.style.pointerEvents = "none"; 
    if (opt.innerText === correctAnswer) opt.classList.add("correct");
    else if (opt === selectedDiv && selected !== correctAnswer) opt.classList.add("wrong");
    else opt.classList.add("disabled");
  });

  if (selected === correctAnswer) score += 2;
  else score -= 1;
}

function nextQuestion() {
  if (!document.querySelector(".option.correct") && !document.querySelector(".option.wrong")) {
    alert("Please select an option!");
    return;
  }

  index++;
  if (index >= quizData.length) showResult();
  else loadQuestion();
}

function showResult() {
  clearInterval(timer);
  optionsEl.innerHTML = "";
  questionEl.innerText = "Quiz Completed";
  progressEl.innerText = "";

  let totalScore = quizData.length * 2; 
  let percentage = (score / totalScore) * 100;

  let status = percentage >= 40 ? "✅ Pass" : "❌ Fail";

  resultEl.innerHTML = `
    Your Score: ${score}/${totalScore} <br>
    Percentage: ${percentage.toFixed(1)}% <br>
    ${status}
  `;

  nextBtn.style.display = "none";       
  restartBtn.style.display = "inline-block"; 
}

function restartQuiz() {
  clearInterval(timer);
  document.getElementById("quizBox").style.display = "none";
  document.getElementById("instructionBox").style.display = "block";
  resultEl.innerText = "";
}
