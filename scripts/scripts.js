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
  