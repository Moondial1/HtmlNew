const questions = [

  {
    question: "Что тебе больше нравится?",
    answers: [
      { text: "Делать красивые интерфейсы", type: "frontend" },
      { text: "Создавать серверную логику", type: "backend" },
      { text: "Анализировать данные", type: "data" },
      { text: "Делать игры", type: "game" }
    ]
  },

  {
    question: "Какой инструмент интереснее?",
    answers: [
      { text: "HTML / CSS", type: "frontend" },
      { text: "Node.js", type: "backend" },
      { text: "Python", type: "data" },
      { text: "Unity", type: "game" }
    ]
  },

  {
    question: "Любимый результат работы?",
    answers: [
      { text: "Красивый сайт", type: "frontend" },
      { text: "Быстрое API", type: "backend" },
      { text: "Интересные графики", type: "data" },
      { text: "Работающая игра", type: "game" }
    ]
  },

  {
    question: "Какой проект выберешь?",
    answers: [
      { text: "Лендинг", type: "frontend" },
      { text: "Интернет-сервис", type: "backend" },
      { text: "AI модель", type: "data" },
      { text: "3D игра", type: "game" }
    ]
  },

  {
    question: "Что звучит интереснее?",
    answers: [
      { text: "Анимации UI", type: "frontend" },
      { text: "Микросервисы", type: "backend" },
      { text: "Машинное обучение", type: "data" },
      { text: "Игровая физика", type: "game" }
    ]
  }

]

const results = {
  frontend: "🎨 Ты Frontend-разработчик! Тебе нравится создавать интерфейсы.",
  backend: "⚙️ Ты Backend-разработчик! Твоя стихия — серверная логика.",
  data: "📊 Ты Data Scientist! Ты любишь анализировать данные.",
  game: "🎮 Ты Game Developer! Ты создаешь игровые миры."
}

let currentQuestion = 0
let answers = []

const questionEl = document.getElementById("question")
const answersEl = document.getElementById("answers")
const nextBtn = document.getElementById("nextBtn")
const resultEl = document.getElementById("result")
const progress = document.getElementById("progress")
const container = document.getElementById("question-container")

function showQuestion() {

  let q = questions[currentQuestion]

  questionEl.textContent = q.question

  answersEl.innerHTML = ""

  q.answers.forEach(a => {

    let btn = document.createElement("div")
    btn.classList.add("answer")
    btn.textContent = a.text

    btn.onclick = () => {

      document.querySelectorAll(".answer").forEach(el => el.classList.remove("selected"))
      btn.classList.add("selected")

      answers[currentQuestion] = a.type
    }

    answersEl.appendChild(btn)

  })

  progress.style.width = ((currentQuestion) / questions.length) * 100 + "%"

}

nextBtn.onclick = () => {

  if (!answers[currentQuestion]) return

  container.classList.add("fade-out")

  setTimeout(() => {

    currentQuestion++

    if (currentQuestion >= questions.length) {

      showResult()
      return

    }

    container.classList.remove("fade-out")
    showQuestion()

  }, 400)

}

function showResult() {

  document.getElementById("question-container").classList.add("hidden")
  nextBtn.classList.add("hidden")

  let count = {}

  answers.forEach(a => {
    count[a] = (count[a] || 0) + 1
  })

  let type = Object.keys(count).reduce((a, b) => count[a] > count[b] ? a : b)

  resultEl.classList.remove("hidden")
  resultEl.textContent = results[type]

  progress.style.width = "100%"

}

showQuestion()


