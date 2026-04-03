# Finance Dashboard 💰

A modern finance dashboard built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Track your income and expenses, visualize spending patterns, and enjoy smooth animations – all in one responsive web app.

---

## 📋 Table of Contents

- [Features](#-features)
- [Overview of Approach](#-overview-of-approach)
- [Setup Instructions](#-setup-instructions)
- [Explanation of Features](#-explanation-of-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Future Enhancements](#-future-enhancements)
- [License](#-license)

---

## ✨ Features

| Category | Features |
|----------|----------|
| **Dashboard** | Real‑time balance summary, interactive expense charts (Chart.js), recent transactions, responsive layout |
| **Transaction Management** | Add / Edit / Delete, filter & sort, category tagging (Food, Transport, Bills, etc.), date‑range filtering |
| **Smooth Animations** | Page transitions, card hover effects, animated modals, staggered list entries (all via Framer Motion) |
| **Data Visualization** | Category‑wise breakdown, income vs. expense comparison, monthly/trend lines |

---

## 🧠 Overview of Approach

### Architecture
The app follows a **component‑based architecture** with pages for routing (`Dashboard`, `AddTransaction`, `TransactionHistory`). Reusable UI components (`SummaryCard`, `TransactionTable`, `TopCategoriesChart`) keep the code DRY and testable.

### State Management
- **Local component state** (`useState`) for form inputs, filters, and UI toggles.
- **Global transaction state** lifted to the `App` component and passed down via props (or Context if needed). Transactions are stored in memory (mock data) – easily replaceable with API calls.
- **Persistent storage** (optional): `localStorage` can be added in 5 lines to save transactions between sessions.

### Data Flow
1. User interacts with forms or filters → state updates.
2. Derived data (balance, category totals) is recomputed using `useMemo` for performance.
3. Charts re‑render automatically when data changes.
4. Animations trigger on mount, unmount, or user gestures.

### Animation Strategy (Framer Motion)
- **Page transitions**: Wrap route components in `<motion.div>` with `initial`/`animate`/`exit` props.
- **List animations**: Use `AnimatePresence` + `staggerChildren` for smooth add/remove effects.
- **Micro‑interactions**: `whileHover` and `whileTap` on cards, buttons, and modals.
- **Chart entrance**: Animate the chart container with a fade‑up effect.

### Styling
- **Tailwind CSS** for utility‑first styling – no custom CSS files (except `index.css` with Tailwind directives).
- **Responsive design** achieved with Tailwind’s responsive prefixes (`sm:`, `md:`, `lg:`).

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or later recommended)
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Karansri123/finance-dashboard.git
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server (Vite)
npm run dev

Built with ❤️ by Karan Srivastava