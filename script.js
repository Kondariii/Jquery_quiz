const questions = [
  {
    question: 'Co robi funkcja $ w jQuery?',
    options: ['Wybiera elementy DOM', 'Wysyła żądania HTTP', 'Uruchamia licznik', 'Kompiluje kod'],
    answer: 'Wybiera elementy DOM'
  },
  {
    question: 'Która metoda dodaje obsługę kliknięcia?',
    options: ['onClick()', 'click()', 'addEvent()', 'bindClick()'],
    answer: 'click()'
  },
  {
    question: 'Jak ukryć element w jQuery?',
    options: ['.hide()', '.invisible()', 'display:none', '.remove()'],
    answer: '.hide()'
  },
  {
    question: 'Która metoda pobiera tekst?',
    options: ['text()', 'html()', 'val()', 'content()'],
    answer: 'text()'
  },
  {
    question: 'jQuery to biblioteka dla jakiego języka?',
    options: ['Python', 'JavaScript', 'Ruby', 'C++'],
    answer: 'JavaScript'
  }
];

let currentIndex = 0;
let score = 0;

const startBtn = document.getElementById('start');
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultsScreen = document.getElementById('results-screen');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const countEl = document.getElementById('count');
const nextBtn = document.getElementById('next');
const scoreEl = document.getElementById('score');
const feedbackEl = document.getElementById('feedback');
const restartBtn = document.getElementById('restart');

function show(element) {
  element.classList.remove('hidden');
}

function hide(element) {
  element.classList.add('hidden');
}

function startQuiz() {
  currentIndex = 0;
  score = 0;
  hide(startScreen);
  show(questionScreen);
  nextBtn.disabled = true;
  renderQuestion();
}

function renderQuestion() {
  const item = questions[currentIndex];
  questionEl.textContent = item.question;
  countEl.textContent = `Pytanie ${currentIndex + 1} z ${questions.length}`;

  optionsEl.innerHTML = '';

  item.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.textContent = opt;
    btn.addEventListener('click', () => {
      optionsEl.querySelectorAll('.option').forEach(n => n.classList.remove('selected'));
      btn.classList.add('selected');
      nextBtn.disabled = false;
    });
    optionsEl.appendChild(btn);
  });
}

function goNext() {
  const selected = optionsEl.querySelector('.option.selected');
  if (selected && selected.textContent === questions[currentIndex].answer) {
    score += 1;
  }

  currentIndex += 1;
  nextBtn.disabled = true;

  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  hide(questionScreen);
  show(resultsScreen);
  scoreEl.textContent = `${score}/${questions.length}`;
  feedbackEl.innerHTML = '';
  questions.forEach((q, i) => {
    const div = document.createElement('div');
    div.textContent = `Q${i + 1}: ${q.question} — ${q.answer}`;
    feedbackEl.appendChild(div);
  });
}

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', goNext);
restartBtn.addEventListener('click', () => {
  hide(resultsScreen);
  show(startScreen);
});
