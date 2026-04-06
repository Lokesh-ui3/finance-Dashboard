# Finance Explorer Dashboard

A premium, interactive Finance Dashboard frontend application built to demonstrate senior-level frontend engineering capabilities. This project features enterprise-grade state management, complex 2-level drill-down charting, comprehensive data filtration, and automated unit testing.

## 🚀 Quick Start & Setup

1. **Prerequisites:** Ensure you have Node.js installed.
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Run the development server:**
   ```bash
   npm run dev
   ```
4. **Testing Suite:** To run the automated unit testing suite:
   ```bash
   npm test
   ```

---

## 🛠 Tech Stack

- **Core:** React 18 with TypeScript
- **Build Tool:** Vite + SWC
- **Server-State Management:** TanStack React Query `v5`
- **Global UI State:** React Context API
- **Styling:** Tailwind CSS (with `tailwindcss-animate`)
- **UI Components:** Radix UI / shadcn base components
- **Data Visualization:** Recharts
- **Animations:** Framer Motion
- **Testing:** Vitest & React Testing Library

---

## ✨ Advanced Features Implemented

### 1. Enterprise Component State (`React Query`)
Instead of simply holding transaction data in a massive, bloated React Context array, the application abstracts data fetching behind a simulated `mockApi.ts` layer. **TanStack React Query** handles caching, re-fetching, invalidation, and data hydration, exactly mimicking how a production frontend communicates with a REST API database.

### 2. 2-Level Interactive Drill-Down Charts
The visualizations are highly interactive to match industry-standard financial trackers (like Mint or YNAB):
- **Level 1 (Monthly Overview):** Displays a structured bar chart of aggregated income/expenses across active months for a selected year.
- **Level 2 (Daily view):** Clicking directly on a specific Month inside the chart triggers a drill-down into a matrix plotting every single day of that month individually.

### 3. Deep Global Syncing
When interacting with the visualizations (e.g., clicking on a month in the drill-down chart), the dashboard pushes those Date parameters to the global Context filter. This instantly syncs the **Transaction Table** and the **Pie Chart** to solely reflect the user's drilled-down state.

### 4. Client-Side Pagination
The `TransactionTable` cleanly delegates massive arrays of data through built-in pagination, displaying items efficiently at 10 items-per-page with smart boundaries and reactive state indexing.

### 5. Automated Unit Tests
Includes fundamental component and function testing via **Vitest**. The suite successfully spins up DOM tests to verify that components mount correctly and verifies that the `localStorage` Mock API fetches and stores data securely.

### 6. Core Dashboard Requirements
- **Role-Based UI:** Toggle between "Admin" and "Viewer" roles. Admins can add, edit, or delete transactions via modals, while Viewers have read-only access.
- **Data Export:** Capability to instantly export visible transactions to `CSV` or `JSON` formats.
- **Advanced Filtering:** Multi-layered filters allowing search by Name/Category, sorting by Date/Amount, and filtering down by precise Date intervals.
- **Persistent Themed Design:** Fully responsive dark/light mode that persists natively in the user's `localStorage`.
