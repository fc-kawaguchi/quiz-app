const questions = [
  {
    question: "日本で最も長い川はどれですか？",
    choices: ["利根川", "信濃川", "最上川", "石狩川"],
    answer: 1,
    choiceExplanations: [
      "利根川は全長322kmで日本2位の長さです。",
      "信濃川は全長367kmで日本最長の川です。",
      "最上川は全長229kmで山形県を流れる川です。",
      "石狩川は全長268kmで北海道最長の川ですが、全国では4位です。"
    ]
  },
  {
    question: "世界で最も国土面積が大きい国はどれですか？",
    choices: ["アメリカ", "中国", "カナダ", "ロシア"],
    answer: 3,
    choiceExplanations: [
      "アメリカの国土面積は約983万km²で世界3位です。",
      "中国の国土面積は約960万km²で世界4位です。",
      "カナダの国土面積は約998万km²で世界2位です。",
      "ロシアの国土面積は約1,710万km²で世界最大です。"
    ]
  },
  {
    question: "太陽系で最も大きい惑星はどれですか？",
    choices: ["土星", "木星", "天王星", "海王星"],
    answer: 1,
    choiceExplanations: [
      "土星は太陽系2番目に大きい惑星で、美しい環が特徴です。",
      "木星は直径が地球の約11倍で、太陽系最大の惑星です。",
      "天王星は太陽系3番目に大きい惑星で、横倒しに自転しています。",
      "海王星は太陽系4番目に大きい惑星で、最も遠い惑星です。"
    ]
  },
  {
    question: "日本の国鳥はどれですか？",
    choices: ["タンチョウ", "トキ", "キジ", "ウグイス"],
    answer: 2,
    choiceExplanations: [
      "タンチョウは特別天然記念物に指定されていますが、国鳥ではありません。",
      "トキも特別天然記念物ですが、国鳥ではありません。",
      "キジは1947年に日本の国鳥に指定されました。",
      "ウグイスは「春告鳥」として親しまれていますが、国鳥ではありません。"
    ]
  },
  {
    question: "ABO式血液型を発見した人物はだれですか？",
    choices: ["パスツール", "フレミング", "コッホ", "ランドシュタイナー"],
    answer: 3,
    choiceExplanations: [
      "パスツールは狂犬病ワクチンや低温殺菌法を開発したフランスの科学者です。",
      "フレミングは抗生物質ペニシリンを発見したイギリスの細菌学者です。",
      "コッホは結核菌やコレラ菌を発見したドイツの細菌学者です。",
      "カール・ランドシュタイナーは1901年にABO式血液型を発見し、ノーベル生理学・医学賞を受賞しました。"
    ]
  }
];

let currentIndex = 0;
let score = 0;
let answered = false;

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const retryBtn = document.getElementById('retry-btn');
const questionCount = document.getElementById('question-count');
const questionText = document.getElementById('question-text');
const choicesDiv = document.getElementById('choices');
const feedbackDiv = document.getElementById('feedback');
const progressBar = document.getElementById('progress-bar');
const scoreText = document.getElementById('score-text');
const scoreMessage = document.getElementById('score-message');

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', handleNext);
retryBtn.addEventListener('click', retryQuiz);

function showScreen(name) {
  [startScreen, quizScreen, resultScreen].forEach(s => s.classList.add('hidden'));
  if (name === 'start') startScreen.classList.remove('hidden');
  else if (name === 'quiz') quizScreen.classList.remove('hidden');
  else if (name === 'result') resultScreen.classList.remove('hidden');
}

function startQuiz() {
  currentIndex = 0;
  score = 0;
  showScreen('quiz');
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  const q = questions[currentIndex];

  progressBar.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
  questionCount.textContent = `問題 ${currentIndex + 1} / ${questions.length}`;
  questionText.textContent = q.question;

  choicesDiv.innerHTML = '';
  q.choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = choice;
    btn.addEventListener('click', () => selectAnswer(i));
    choicesDiv.appendChild(btn);
  });

  feedbackDiv.className = 'feedback hidden';
  feedbackDiv.textContent = '';

  nextBtn.classList.add('hidden');
  nextBtn.textContent = currentIndex < questions.length - 1 ? '次の問題へ' : '結果を見る';
}

function selectAnswer(index) {
  if (answered) return;
  answered = true;

  const q = questions[currentIndex];
  const btns = choicesDiv.querySelectorAll('.choice-btn');

  btns.forEach(btn => (btn.disabled = true));
  btns[q.answer].classList.add('correct');

  if (index === q.answer) {
    score++;
    feedbackDiv.className = 'feedback correct-feedback';
    feedbackDiv.textContent = `正解！ ${q.choiceExplanations[q.answer]}`;
  } else {
    btns[index].classList.add('incorrect');
    feedbackDiv.className = 'feedback incorrect-feedback';
    feedbackDiv.innerHTML = `不正解。${q.choiceExplanations[index]}<br>正解は「${q.choices[q.answer]}」です。${q.choiceExplanations[q.answer]}`;
  }

  nextBtn.classList.remove('hidden');
}

function handleNext() {
  currentIndex++;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  showScreen('result');
  scoreText.textContent = `${questions.length}問中 ${score}問 正解`;

  const ratio = score / questions.length;
  let message;
  if (ratio === 1)        message = '全問正解！素晴らしい成績です！';
  else if (ratio >= 0.8)  message = 'よくできました！';
  else if (ratio >= 0.6)  message = 'なかなかの成績です！';
  else if (ratio >= 0.4)  message = 'もう少し頑張りましょう！';
  else                    message = '次回はさらに頑張ってください！';

  scoreMessage.textContent = message;
}

function retryQuiz() {
  showScreen('start');
}
