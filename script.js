const questions = [
    {
        digit: "1",
        question: "В скольких городах мы были вместе?",
        options: ["5", "13", "30"],
        correct: 1,
        hint: "Посчитай все наши совместные поездки!"
    },
    {
        digit: "9",
        question: "Какую дату мы стабильно отмечали вместе?",
        options: ["8 марта", "23 февраля", "1 июня"],
        correct: 2,
        hint: "Вспомни нашу главную традицию"
    },
    {
        digit: "0",
        question: "В каком году образовалась компания с девочками?",
        options: ["В 2023", "В 2021", "В 2024"],
        correct: 0,
        hint: "Вспомни, с чего всё началось"
    },
    {
        digit: "4",
        question: "Какой самый частый вопрос был в переписке?",
        options: ["Куда идём?", "Ты где / ты вышла?", "Что задали?"],
        correct: 1,
        hint: "Без этого сообщения не начиналась ни одна прогулка"
    },
    {
        digit: "7",
        question: "Что мы сделали под столом воспитательницы в детском саду?",
        options: ["Разрисовали пол", "Покрасили волосы", "Отрезали волосы"],
        correct: 2,
        hint: "Ох уж эти парикмахерские эксперименты..."
    },
    {
        digit: "2",
        question: "Кто нас наругал, когда мы сбежали ночью из дома?",
        options: ["Бабушка", "Дедушка", "Лиза"],
        correct: 0,
        hint: "Вспомни, кто поймал нас с поличным"
    },
    {
        digit: "8",
        question: "Кого мы любили разыграть на 1-е апреля?",
        options: ["Елена Викторовна", "Наталья Ивановна", "Верхорубова"],
        correct: 1,
        hint: "Подумай, кто чаще всего попадался на наши шутки"
    },
    {
        digit: "5",
        question: "На каком всероссийском конкурсе наш коллектив занял первое место и был приглашён в Москву на финал?",
        options: ["Дети России", "Время талантов", "Сыны и дочери Отечества"],
        correct: 2,
        hint: "Наша главная победа!"
    },
    {
        digit: "3",
        question: "По каким поводам мой папа чаще всего звал тебя к нам в гости?",
        options: ["На ужин выпить пива", "На ужин", "На пиво"],
        correct: 0,
        hint: "Самое гостеприимное приглашение"
    },
    {
        digit: "6",
        question: "По дороге из какого города ты познакомилась с хоккеистом?",
        options: ["Москва", "Екатеринбург", "Пермь"],
        correct: 1,
        hint: "Вспомни ту самую дорогу"
    },
    {
        digit: "1",
        question: "По какому предмету ты открыла сборник за день до экзамена в 9 классе?",
        options: ["Русский", "Общество", "География"],
        correct: 2,
        hint: "Экстренная подготовка за 24 часа"
    },
    {
        digit: "9",
        question: "Как называлась шайка парней, с которыми нам пришлось пообщаться?",
        options: ["Шакалы", "Волки", "Гиены"],
        correct: 0,
        hint: "Название из животного мира"
    },
    {
        digit: "8",
        question: "Какую песню тебе пела Аля на дне рождения в библиотеке?",
        options: ["С днём рождения", "На большом воздушном шаре", "В лесу родилась ёлочка"],
        correct: 1,
        hint: "Хит Ёлки!"
    },
    {
        digit: "4",
        question: "Ты привезла мне подарок с моря, который я потеряла в реке. Что это было?",
        options: ["Ракушка", "Цепочка", "Браслет"],
        correct: 2,
        hint: "Морской сувенир"
    },
    {
        digit: "2",
        question: "В марте 2023 ты позвала меня на фотосессию. Что потом стало с фотками?",
        options: ["Ты их не скинула", "Я их выставила", "Я их распечатала"],
        correct: 0,
        hint: "Где же эти кадры сейчас?"
    },
    {
        digit: "7",
        question: "Утром мы выходили на пробежку. Что мы делали помимо бега?",
        options: ["Приседали", "Ели хлеб в пекарне", "Пели песни"],
        correct: 1,
        hint: "Истинный ЗОЖ во всей красе"
    },
    {
        digit: "0",
        question: "Кто советовался со мной при выборе подарка для тебя и в итоге привёз статуэтку совы?",
        options: ["Володя", "Ярик", "Ваня"],
        correct: 2,
        hint: "Вспомни дарителя той самой совы"
    },
    {
        digit: "5",
        question: "Летом мы полезли в садик. Что там случилось?",
        options: ["Порвалась кофта и ты провалилась в канализацию", "Нас спалили и наругали", "Ты потеряла сумку"],
        correct: 0,
        hint: "Самое эпичное приключение того лета"
    },
    {
        digit: "9",
        question: "Кто первый поздравил тебя с др в 2025 году, когда мы при полном параде ждали тебя?",
        options: ["Лиза", "Ваня", "Я"],
        correct: 1,
        hint: "Вспомни ту самую минуту поздравления!"
    }
];

let currentStep = 0;

const welcomeCard = document.getElementById("welcome-card");
const startBtn = document.getElementById("start-btn");
const safePanel = document.getElementById("safe-panel");
const quizCard = document.getElementById("quiz-card");

const digitsGrid = document.getElementById("digits-grid");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const optionsGrid = document.getElementById("options-grid");
const hintText = document.getElementById("hint-text");
const progressText = document.getElementById("progress-text");
const safeStatus = document.getElementById("safe-status");

// Кнопка запуска квеста со стартового экрана
startBtn.onclick = () => {
    welcomeCard.classList.add("hidden");
    safePanel.classList.remove("hidden");
    quizCard.classList.remove("hidden");
    initSafe();
    loadQuestion();
};

function initSafe() {
    digitsGrid.innerHTML = "";
    questions.forEach(() => {
        const cell = document.createElement("div");
        cell.className = "digit-cell";
        cell.textContent = "*";
        digitsGrid.appendChild(cell);
    });
    progressText.textContent = `0 / ${questions.length}`;
}

function loadQuestion() {
    const q = questions[currentStep];
    questionNumber.textContent = `Вопрос ${currentStep + 1} из ${questions.length}`;
    questionText.textContent = q.question;
    hintText.textContent = "";
    optionsGrid.innerHTML = "";

    q.options.forEach((optionText, index) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.textContent = optionText;
        btn.onclick = () => checkAnswer(index, btn);
        optionsGrid.appendChild(btn);
    });
}

function checkAnswer(selectedIndex, btnElement) {
    const q = questions[currentStep];

    if (selectedIndex === q.correct) {
        btnElement.classList.add("correct");

        const cells = document.querySelectorAll(".digit-cell");
        cells[currentStep].textContent = q.digit;
        cells[currentStep].classList.add("unlocked");

        currentStep++;
        progressText.textContent = `${currentStep} / ${questions.length}`;

        setTimeout(() => {
            if (currentStep < questions.length) {
                loadQuestion();
            } else {
                openSafe();
            }
        }, 600);
    } else {
        btnElement.classList.add("wrong");
        hintText.textContent = `Подсказка: ${q.hint}`;
        setTimeout(() => btnElement.classList.remove("wrong"), 500);
    }
}

function openSafe() {
    safeStatus.textContent = "🔓 СЕЙФ НАСТИ ОТКРЫТ!";
    safeStatus.style.color = "#34d399";
    quizCard.classList.add("hidden");
    document.getElementById("final-card").classList.remove("hidden");

    confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 }
    });
}
