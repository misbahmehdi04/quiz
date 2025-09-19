 const quizData = [
    { question: "Choose the correct HTML element for the largest heading:", options: ["head", "h6", "heading", "h1"], answer: "h1" },
    { question: "What is the correct HTML element for playing video files? ", options: ["<media>", "<movie>", "<audio>", "<video>"], answer: "<video>" },
    { question: "Which language runs in the browser?", options: ["C++", "Java", "Python", "JavaScript"], answer: "JavaScript" },
    { question: "Which HTML element defines the title of a document?", options: ["<head>", "<meta>", "<title>", "<hd>"], answer: "<title>" },
    { question: "HTML stands for?", options: ["HyperText Markup Language", "HighText Markup Language", "Home Tool Markup Language", "Hyperlinks Markup Language"], answer: "HyperText Markup Language" }
  ];

  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const nextBtn = document.getElementById("next-btn");
  const resultEl = document.getElementById("result");

  let current = 0;
  let score = 0;

  function loadQuestion() {
    resultEl.innerText = "";
    optionsEl.innerHTML = "";
    nextBtn.style.display = "none";

    let q = quizData[current];
    questionEl.innerText = q.question;

    q.options.forEach(opt => {
      let btn = document.createElement("button");
      btn.innerText = opt;
      btn.classList.add("option");
      btn.onclick = () => checkAnswer(btn, q.answer);
      optionsEl.appendChild(btn);
    });
  }

  function checkAnswer(btn, correct) {
    if (btn.innerText === correct) {
      btn.style.background = "blue";
      score++;
    } 
    else {
      btn.style.background = "red";
    }

    Array.from(optionsEl.children).forEach(b => b.disabled = true);
    nextBtn.style.display = "inline-block";
  }

  function showResult() {
    questionEl.innerText = "Quiz Completed 🎉";
    optionsEl.innerHTML = "";
    nextBtn.innerText = "Play Again";
    resultEl.innerText = `Your Score: ${score} / ${quizData.length}`;
    nextBtn.style.display = "inline-block";
  }

  nextBtn.onclick = () => {
    current++;
    if (current < quizData.length) {
      loadQuestion();
    } 
    else {
      showResult();
      current = 0;
      score = 0;
    }
  };

  loadQuestion();