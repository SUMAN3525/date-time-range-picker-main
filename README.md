# Date & Time Range Picker

A fully custom Date & Time Range Picker built from scratch using **React**, **TypeScript**, **Tailwind CSS**, and **Storybook**.

This component allows users to select a start and end date, specify times, and choose a timezone — with full keyboard accessibility and no third-party UI libraries.

---

## ✨ Features

- 📅 Calendar-based date range selection
- ⌨️ Full keyboard navigation (ARIA grid)
- ⏰ Start & end time inputs with validation
- 🌍 Timezone selection using IANA timezones
- ♿ Accessible by default (semantic roles & focus management)
- 📘 Documented in Storybook
- ❌ No UI libraries (Radix, MUI, Chakra, etc.)
- ❌ No AI-generated UI builders

---

## 🛠 Tech Stack

- React (Vite)
- TypeScript
- Tailwind CSS
- Storybook

---

## 🧠 Design Decisions

### 1. No JavaScript `Date` objects for state
Dates, times, and timezones are stored separately to avoid implicit timezone conversion and DST-related bugs.

### 2. Keyboard-first design
The calendar is implemented using ARIA `grid` and `gridcell` roles, enabling full navigation via arrow keys and selection via Enter/Space.

### 3. Timezone as metadata
Timezone selection does not auto-convert dates/times. Conversion is intentionally deferred to submission or backend handling.

---

## ▶️ Running the project

### Install dependencies
```bash
npm install
