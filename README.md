# Timed Quiz App

A simple, single-page **web quiz application** with a fixed time limit per question. Users can read the rules, attempt multiple-choice questions with a countdown timer and visual progress bar, and see their final score with feedback.

## Features

- **Intro screen** with illustration and "Start Quiz" button.
- **Rules screen** explaining:
  - 15 seconds per question.
  - Answers cannot be changed after selection.
  - Options are disabled when time runs out.
  - You cannot exit the quiz while playing (via UI flow).
  - Scoring is based on number of correct answers.
- **Fixed-time questions**:
  - 15-second countdown shown for each question.
  - Horizontal timeline/progress bar that fills as time passes.
- **Multiple choice quiz**:
  - 5 predefined questions (HTML, CSS, PHP, SQL, XML) defined in `question.js`.
  - 4 options per question.
  - Current question number indicator (e.g., "2 of 5").
- **Answer validation & feedback**:
  - Immediately marks your selection as **correct** (green) or **incorrect** (red).
  - Automatically highlights the correct option if you choose the wrong one.
  - Disables all options after one is selected so you can’t change your answer.
- **Result screen**:
  - Shows a result illustration and completion message.
  - Displays your score: correct answers out of total questions.
  - Different feedback messages for high, medium, and low scores.
  - Buttons to **Replay** the quiz or **Quit** (reloads the page).
- **Responsive card-style layout**:
  - Centered quiz card with rounded corners and drop shadow.
  - Uses Font Awesome icons for correct/incorrect ticks and crosses.

## Project Structure

- `index.html` – Main page with intro, rules, quiz, and result sections.
- `style.css` – Styles for layout, quiz card, timer, options, and result box.
- `script.js` – Core quiz logic: navigation between screens, timers, option handling, scoring, and results.
- `question.js` – Question bank (array of questions, options, and correct answers).
- `img/` – Contains quiz illustration(s) used on the intro screen.

## How to Run

You do **not** need any build tools or backend. It is a pure HTML/CSS/JavaScript project.

### Option 1: Open directly in browser

1. Download or clone the repository.
2. Open `index.html` in your web browser (Chrome, Firefox, Edge, etc.).
3. You should see the intro screen with the quiz image and **Start Quiz** button.

### Option 2: Use a simple local server (recommended)

Using a local server is closer to how it will behave when hosted (e.g., on GitHub Pages).

On Windows with Python installed:

```bash
cd "d:/My projects/Quiz app"
python -m http.server 8000
```

Then open:

- http://localhost:8000/index.html

## How to Customize

- **Edit questions**: Update or add questions in `question.js` by modifying the `questions` array.
- **Change time limit**: In `script.js`, adjust the initial `timeValue` (default 15 seconds) and related timer logic if needed.
- **Update styling**: Tweak colors, fonts, and layout in `style.css`.
- **Change images**: Replace files in `img/` and update the `src` in `index.html`.

## Deployment

- You can host this project easily using **GitHub Pages**:
  - Push the project to a GitHub repository.
  - In the repository settings, enable GitHub Pages and set the source branch to `main`/`master` with root folder.
  - After publishing, your quiz will be available at your GitHub Pages URL.
