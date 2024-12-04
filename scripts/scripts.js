function performSearch(event) {
    event.preventDefault();
    const query = document.getElementById('searchInput').value.toLowerCase();
    const content = document.getElementById('content');
    const elements = content.querySelectorAll('h1, h2, p, li');
  
    elements.forEach(element => {
      if (element.textContent.toLowerCase().includes(query)) {
        element.style.backgroundColor = 'yellow';
      } else {
        element.style.backgroundColor = '';
      }
    });
  }
  
  function storeAnswer(question, answer) {
    let quizData = JSON.parse(localStorage.getItem('quizData')) || {};
    quizData[question] = answer;
    localStorage.setItem('quizData', JSON.stringify(quizData));
  }
  
  function finishQuiz() {
    let quizData = JSON.parse(localStorage.getItem('quizData')) || {};
    let correctAnswers = 0;
    let totalQuestions = Object.keys(quizData).length;
  
    for (let key in quizData) {
      if (quizData[key] === 'correct') {
        correctAnswers++;
      }
    }
  
    alert(`You answered ${correctAnswers} out of ${totalQuestions} questions correctly.`);
    localStorage.removeItem('quizData');
  }
  
  const questions = [
    {
      question: "What is smishing?",
      options: [
        "Phishing via SMS",
        "Phishing via phone call",
        "Phishing via email",
        "Phishing via social media",
      ],
      correct: 0,
    },
    {
      question: "What should you do if you receive a suspicious email?",
      options: [
        "Do not click any links and report it",
        "Click the link to see what it is",
        "Reply to the sender",
        "Ignore it",
      ],
      correct: 0,
    },
    {
      question: "What is vishing?",
      options: [
        "Phishing via phone call",
        "Phishing via SMS",
        "Phishing via social media",
        "Phishing via email",
      ],
      correct: 0,
    },
    {
      question: "Which is a sign of a phishing email?",
      options: [
        "Urgency to take immediate action",
        "Formal greeting",
        "No spelling errors",
        "Personalized content",
      ],
      correct: 0,
    },
    {
      question: "What is spear phishing?",
      options: [
        "Targeted phishing attack",
        "Random phishing attack",
        "Phishing via social media",
        "Phishing using malware",
      ],
      correct: 0,
    },
    {
      question: "How can you verify a link in an email?",
      options: [
        "Hover over the link to see the URL",
        "Click on the link directly",
        "Ignore the link",
        "Reply to ask if it's safe",
      ],
      correct: 0,
    },
    {
      question: "What is a common target for phishing attacks?",
      options: [
        "Personal information",
        "Public records",
        "Weather forecasts",
        "News articles",
      ],
      correct: 0,
    },
    {
      question: "Which tool can help protect against phishing?",
      options: ["Spam filter", "Calculator", "Weather app", "Calendar"],
      correct: 0,
    },
    {
      question: "What should you do if you clicked a phishing link?",
      options: [
        "Change your passwords immediately",
        "Do nothing",
        "Send the link to friends",
        "Close your email",
      ],
      correct: 0,
    },
  ];

  let currentQuestionIndex = 1;
  const questionContainer = document.getElementById("question-container");

  function loadQuestions() {
    questions.forEach((q, index) => {
      // Shuffle the options array
      const shuffledOptions = q.options
        .map((option, i) => ({ option, isCorrect: i === q.correct }))
        .sort(() => Math.random() - 0.5);
      const questionCard = document.createElement("div");
      questionCard.classList.add("card", "mb-4");
      questionCard.innerHTML = `
        <div class="card-body">
          <h5 class="card-title">Question ${index + 2}: ${q.question}</h5>
          ${shuffledOptions
            .map(
              ({ option, isCorrect }) =>
                `<button class="btn btn-outline-secondary mb-2" onclick="checkAnswer(this, '${
                  isCorrect ? "correct" : "incorrect"
                }')">${option}</button>`
            )
            .join("")}
        </div>
      `;
      questionContainer.appendChild(questionCard);
    });
  }

  function checkAnswer(button, correctness) {
    if (correctness === "correct") {
      button.classList.remove(
        "btn-outline-primary",
        "btn-outline-secondary"
      );
      button.classList.add("btn-correct");
    } else {
      button.classList.remove(
        "btn-outline-primary",
        "btn-outline-secondary"
      );
      button.classList.add("btn-incorrect");
    }
    disableOtherButtons(button);
    updateProgress();
  }

  function disableOtherButtons(selectedButton) {
    const buttons = selectedButton.parentElement.querySelectorAll("button");
    buttons.forEach((button) => {
      button.disabled = true;
    });
  }

  function updateProgress() {
    currentQuestionIndex++;
    document.getElementById(
      "progress"
    ).textContent = `Question ${currentQuestionIndex} of 10`;
  }

  function finishQuiz() {
    let quizData = [];
    const allQuestions = document.querySelectorAll(".card");
    allQuestions.forEach((card, index) => {
      const questionText = card.querySelector(".card-title").textContent;
      const buttons = card.querySelectorAll("button");
      let selectedOptionIndex = -1;
      let correctOptionIndex = -1;
      buttons.forEach((button, i) => {
        if (button.classList.contains("btn-correct")) {
          correctOptionIndex = i;
        }
        if (
          button.disabled &&
          (button.classList.contains("btn-incorrect") ||
            button.classList.contains("btn-correct"))
        ) {
          selectedOptionIndex = i;
        }
      });
      quizData.push({
        question: questionText,
        options: Array.from(buttons).map((button) => button.textContent),
        correct: correctOptionIndex,
        selected: selectedOptionIndex,
      });
    });
    localStorage.setItem("quizData", JSON.stringify(quizData));
    window.location.href = "quiz-result.html";
  }

  loadQuestions();

  