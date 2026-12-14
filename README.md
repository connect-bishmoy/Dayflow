# DayFlow — Your Daily Progress System

DayFlow is a modern, minimal daily progress tracker built for students and developers who want to stay consistent. Track habits, manage tasks, analyze your productivity with charts and a GitHub-style heatmap, and focus deeply with a built-in Pomodoro timer — all in one clean app.

**100% free. 100% local. No accounts, no servers, no tracking.**

---

## ✨ Features

### Daily Dashboard
- Personalized greeting (time-based) and today's date
- Productivity Score (0–100) calculated from today's habits and tasks
- Daily progress percentage with a live progress bar
- Habits completed vs total, and pending/overdue tasks at a glance
- Quick toggles for today's habits and top pending tasks

### Habit Tracker
- Create, edit and delete custom habits with color tags
- One-tap daily completion
- Current streak, best-ever streak, and 30-day consistency per habit
- Last-7-days mini week strip
- Full month calendar history modal with month navigation
- 30-day completion %

### Task Manager
- Add tasks with **High / Medium / Low** priority and optional deadlines
- Complete/uncomplete with a single click
- Filters: All, Pending, Completed, Overdue
- Smart sorting (pending first, by deadline, then priority)
- Overdue tasks highlighted automatically

### Analytics Dashboard
- **Activity Heatmap** — GitHub-style 26-week contribution grid
- **Weekly Activity** bar chart (last 7 days) via Chart.js
- **Monthly Activity** line chart (last 30 days)
- **Habit Consistency** horizontal bar chart (30-day completion %)
- Stats: current best streak, longest streak, 30-day consistency score, total focus sessions

### Focus Mode (Pomodoro)
- 25-minute focus sessions
- Short break (5 min) and long break (15 min)
- Animated circular progress ring
- Tracks completed focus sessions and total focus minutes
- Optional chime when a session completes
- Spacebar shortcut to start/pause when on Focus view

### Data Management
- Everything saved to **LocalStorage** automatically
- **Export JSON** — full backup of habits, tasks, sessions and settings
- **Export CSV** — 30-day progress log (habits, tasks, focus sessions, activity score)
- **Import JSON** — restore any previously exported backup
- **Clear All Data** with confirmation
- **Dark & Light themes** (GitHub-inspired palette)

---

## 🎨 Design

- Clean white background with subtle GitHub-green accents
- Minimal cards, crisp borders, no heavy gradients or glassmorphism
- Smooth micro-interactions and fade transitions
- GitHub-inspired contribution heatmap
- Fully responsive: mobile bottom navigation, tablet and desktop sidebar layout
- Built-in branding: green checkmark favicon and "DayFlow" wordmark

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, responsive grid/flex) |
| Logic | Vanilla JavaScript (ES6, modular sections) |
| Charts | Chart.js 4 (CDN) |
| Storage | Browser LocalStorage |
| Fonts | Google Fonts — Inter |

No frameworks. No build step. No paid APIs.

---

## 📦 Project Structure
