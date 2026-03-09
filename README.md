# HTML, CSS & JavaScript Quiz App

A simple 10-question general knowledge quiz built as a learning project to understand how HTML, CSS, and JavaScript work together.

---

## How to Run

1. Open the project folder in VSCode
2. Open `index.html`
3. Click **"Go Live"** in the bottom-right status bar (requires the Live Server extension)
4. A browser tab opens at `http://127.0.0.1:5500/index.html` and auto-refreshes on save

---

## Project Structure

```
HtmlCssJava/
├── index.html   ← The skeleton (structure)
├── style.css    ← The appearance (presentation)
├── script.js    ← The logic (behaviour)
└── README.md    ← This file
```

---

## How the Three Files Connect

Everything links from `index.html`. Two lines do all the work:

```html
<!-- In the <head> — loads the CSS -->
<link rel="stylesheet" href="style.css">

<!-- At the bottom of <body> — loads the JavaScript -->
<script src="script.js"></script>
```

The `<script>` tag goes at the **bottom** of `<body>` (not in `<head>`) so that the HTML elements are fully loaded before JavaScript tries to find them.

---

## How Each File Works

### index.html — Structure
- Defines the page skeleton using HTML elements
- Elements are given `id` attributes (e.g. `id="question-text"`) so CSS and JS can target them
- Does not contain any styling or logic itself

### style.css — Presentation
- Targets elements using their `id` (e.g. `#quiz-container`) or `class` (e.g. `.answer-btn`)
- `#` targets an id, `.` targets a class
- A **class** can be shared across many elements; an **id** should be unique on the page
- The `.hidden` class (`display: none`) is toggled by JavaScript to show/hide sections

### script.js — Behaviour
- Uses `document.getElementById("some-id")` to grab HTML elements and store them in variables
- Dynamically creates answer `<button>` elements using `document.createElement("button")`
- Attaches **event listeners** to buttons: `button.addEventListener("click", functionName)`
- Adds and removes CSS classes from elements using `element.classList.add()` / `.remove()`

---

## Key JavaScript Concepts Used

| Concept | Example in this project |
|---|---|
| Array of objects | `const questions = [{ question: "...", answers: [...], correct: "..." }]` |
| Functions | `function showQuestion() { ... }` |
| Event listeners | `nextBtn.addEventListener("click", () => { ... })` |
| DOM manipulation | `document.getElementById(...)`, `document.createElement(...)` |
| State variables | `let score = 0`, `let currentQuestionIndex = 0` |
| Conditional logic | `if / else if / else` for the result message |
| forEach loop | Iterating over answers to create buttons |

---

## Quiz Logic Flow

1. `showQuestion()` runs on page load — displays question 1 and creates answer buttons
2. User clicks an answer → `selectAnswer()` runs:
   - Correct: button turns **green**, score increments
   - Wrong: button turns **red**, correct answer turns **green**
   - "Next Question" button appears
3. User clicks Next → moves to next question, or calls `showResults()` after question 10
4. `showResults()` hides the question area and shows the score + message
5. "Try Again" → `restartQuiz()` resets all state and starts from question 1

---

## Score Messages

| Score | Message |
|---|---|
| 10/10 | Perfect score! Outstanding! |
| 7–9 | Great job! You did really well! |
| 5–6 | Not bad! A bit more practice and you'll ace it. |
| 0–4 | Keep trying! Review the topics and have another go. |

---

## CSS Concepts Used

| Concept | Where |
|---|---|
| Flexbox (`display: flex`) | Centering the card on the page; stacking answer buttons |
| `box-shadow` | Card shadow effect |
| `border-radius` | Rounded corners on card and buttons |
| `transition` | Smooth colour change on hover |
| `vh` units | `min-height: 100vh` = full viewport height |
| `box-sizing: border-box` | Makes padding not affect element width calculations |




How index.html and script.js connect
The HTML file is just a template with named slots. Look at this line in index.html:


<p id="question-text">Question goes here</p>
That id="question-text" is the key. It's like a label on a box. JavaScript finds that box by its label:


const questionText = document.getElementById("question-text");
Now questionText is a direct reference to that <p> element. When JS does:


questionText.textContent = q.question;
...it reaches into the HTML and changes what's written inside that <p> tag. The browser updates instantly. That's all the "connection" is — ids in HTML, grabbed by name in JS.

How showQuestion() knows which question it's on
This is the key — it's down to this variable at the top of script.js:


let currentQuestionIndex = 0;
Then inside showQuestion():


const q = questions[currentQuestionIndex];
questions is your array, and currentQuestionIndex is just a number used to pick the right item from it. So:

questions[0] → first question
questions[1] → second question
etc.
When you click Next, this runs:


currentQuestionIndex++;   // adds 1 to the index
showQuestion();           // then calls showQuestion() again
So showQuestion() itself doesn't track which question — it just reads whatever currentQuestionIndex currently is. The variable is what "remembers" where you are. This is called state — variables that store the current condition of the app.

The full picture

index.html                script.js
──────────────────        ──────────────────────────────
<p id="question-text">    getElementById("question-text")
                     ←──  .textContent = q.question
                    
<div id="answer-buttons"> getElementById("answer-buttons")
                     ←──  createElement("button") × 4
                    
<button id="next-btn">    addEventListener("click", ...)
                     ←──  currentQuestionIndex++
                          showQuestion()
HTML provides the structure and named slots. JavaScript finds those slots by id, fills them with data from the array, and listens for clicks to update state and re-run the process.