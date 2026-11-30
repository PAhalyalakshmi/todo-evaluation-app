<!-- <p align="center">
<img src="https://raw.githubusercontent.com/maciekt07/TodoApp/main/public/logo192.png" width="128px" />
</p> -->

# 📝 React.js Todo App — Enhanced with Date Filters & Task Priority Management

<p align="center"><i>A fast and modern Todo app built with React, TypeScript, and Material UI, enhanced with due-date filtering, task priority management, P2P Task Sync with WebRTC, theme customization, and offline PWA support.</i></p>

<img src="https://raw.githubusercontent.com/maciekt07/TodoApp/main/screenshots/baner.png" />

## ✨ Enhancements Added

### 📅 Smart Date Filters (`FilterBar` & `timeUtils`)

- Filter tasks dynamically by due-date status: **All Dates**, **Today**, **Upcoming**, **Overdue**, and **No Deadline**.
- Uses timezone-safe local calendar day comparisons (`isDeadlineToday`, `isDeadlineOverdue`, `isDeadlineUpcoming`, and `matchesDateFilter`) in `src/utils/timeUtils.ts`.
- Automatically excludes completed tasks from **Overdue** filters while keeping incomplete past-due tasks highlighted.

### 🚩 Task Priority Management (`PriorityBadge`)

- Assign and update priority levels (**High**, **Medium**, **Low**) when creating (`AddTask.tsx`) or editing (`EditTask.tsx`) tasks.
- Colour-coded, accessible `<PriorityBadge />` chips displayed on every task card (`TaskItem.tsx`).
- Filter tasks by priority level in `<FilterBar />` and sort tasks by priority weight (`High` → `Medium` → `Low`) inside `TasksList.tsx`.

### 🧠 Clean State Management & Modular Architecture

- **Separation of Concerns:** UI filter states (`dateFilter`, `priorityFilter`, `search`, `sortOption`) are managed independently in `TaskContext` / `TaskProvider` (persisted via `sessionStorage`), cleanly separated from task business data stored in `UserContext`.
- **Combined Filtering & Reset:** Combine Date, Priority, Category, and Search filters simultaneously with instant result counts and a one-click **Reset Filters** action.

### 🧪 Unit Testing

- Added Vitest unit test suites in `src/utils/__tests__/timeUtils.test.ts` covering today, upcoming, overdue (completed vs. incomplete), and no-deadline edge cases.

---

## 💻 Tech Stack

<ul style="display: flex; flex-direction: column; gap:10px;">
  <li style="vertical-align: middle;">
    <img src="https://go-skill-icons.vercel.app/api/icons?i=react" alt="react" width="24" style="vertical-align: middle; margin-right: 4px;" /> React
  </li>
  <li style="vertical-align: middle;">
    <img src="https://go-skill-icons.vercel.app/api/icons?i=typescript" alt="typescript" width="20" style="vertical-align: middle;margin-right: 4px;" /> TypeScript
  </li>
  <li style="vertical-align: middle;">
    <img src="https://go-skill-icons.vercel.app/api/icons?i=vite" alt="vite" width="24" style="vertical-align: middle;margin-right: 4px;" /> Vite
  </li>
  <li style="vertical-align: middle;">
    <img src="https://go-skill-icons.vercel.app/api/icons?i=vitest" alt="vitest" width="24" style="vertical-align: middle;margin-right: 4px;" /> Vitest
  </li>
  <li style="vertical-align: middle;">
    <img src="https://go-skill-icons.vercel.app/api/icons?i=emotion" alt="emotion" width="24" style="vertical-align: middle;margin-right: 4px;" /> Emotion
  </li>
  <li style="vertical-align: middle;">
    <img src="https://go-skill-icons.vercel.app/api/icons?i=mui" alt="mui" width="24" style="vertical-align: middle;margin-right: 4px;" /> Material UI (MUI)
  </li>
</ul>

---

## 📂 Key Project Structure

```text
src/
├── components/
│   ├── FilterBar.tsx          # Date & priority filter controls + reset button
│   ├── PriorityBadge.tsx      # Accessible colour-coded High/Medium/Low priority chip
│   └── tasks/
│       ├── EditTask.tsx       # Modal form supporting priority & deadline editing
│       ├── TaskItem.tsx       # Task card displaying PriorityBadge & deadline status
│       └── TasksList.tsx      # Combined date, priority, category & search filtering
├── contexts/
│   ├── TaskContext.tsx        # Typed UI filter & task action contracts
│   └── TaskProvider.tsx       # UI filter state management (separated from task storage)
├── pages/
│   ├── AddTask.tsx            # Task creation form with priority & deadline selection
│   └── Home.tsx               # Main dashboard view
├── types/
│   └── user.ts                # PriorityLevel, DateFilterOption, and Task interfaces
└── utils/
    ├── timeUtils.ts           # Pure date comparison & formatting helpers
    └── __tests__/
        └── timeUtils.test.ts  # Vitest unit tests for date filtering logic

⚡ Core Features
🔗 Share Tasks by Link or QR Code   Easily share your tasks with others using a link or QR code.

🎨 Color Themes & Dark Mode   Choose from various color themes and toggle between light and dark modes to suit your preferences.

🗣️ Task Reading AloudOption to have tasks read aloud using the native SpeechSynthesis API, with a selection of voices to choose from.

📥 Import/Export TasksUsers can import and export tasks to/from JSON files to back up tasks or transfer them across devices.

📴 Progressive Web App (PWA)Installable on desktop and mobile devices with offline support, shortcuts, and app badges.

👨‍💻 Installation & Scripts

Install dependencies:npm install

Start the development server:npm run dev

The app will run at http://localhost:5173/.

Run unit tests:Bashnpm test -- --run

Type-check and build for production:npm run build

Run linter:npm run lint

[!TIP]For mobile device testing, use npm run dev:host to preview the app on your local network with HTTPS and a QR code in the terminal.

Credits

Base application originally created by Maciej Twaróg and licensed under MIT. Enhanced with Date Filters and Task Priority Management.
```
