Live Link : https://expensetracker-smoky-one.vercel.app/

# Expense Tracker

<video src="https://github.com/AmanPatre/marketing_mojito-AmanPatre/raw/main/public/demo_video.mp4" controls="controls" style="max-width: 100%;"></video>

A single-page expense tracking app built with Next.js (App Router) as part of an internship assignment. The goal was to build something genuinely useful — not a toy demo — while keeping the code clean and readable.

## What Was Built

The app lets you log daily expenses with a name, amount (in USD), and category (Food, Travel, Marketing, Utilities, or Other). Expenses appear as cards in a list and can be deleted individually. A summary panel on the right shows the running total and a visual breakdown by category — each bar updates in real time as you add or remove entries. Below that, a currency converter fetches live exchange rates and shows your total in whichever currency you pick.

The UI is fully responsive: it uses a sticky two-column layout on desktop and stacks to a single column on mobile, with the summary panel moving to the top so users always see their total without scrolling.

## API Used

Live exchange rates come from the **[Frankfurter API](https://www.frankfurter.app)** — a free, open-source service with no API key required. It supports USD, EUR, GBP, INR, AED and more. The fetch runs inside a `useEffect` and uses a cancellation flag to prevent stale state when the user switches currencies quickly.

## Challenges Faced

The trickiest part was handling the currency fetch cleanly. React's `useEffect` runs asynchronously, so if the user changes the currency dropdown fast, an earlier fetch could resolve after a later one and overwrite the correct value. The `cancelled` boolean flag inside the effect solves this — it's set to `true` in the cleanup function so any stale response just gets ignored.

Getting the category breakdown bar widths to feel right also took some thought — using percentage of the total (rather than fixed pixel widths) means they're proportional and animate smoothly when expenses change.

## What I'd Improve With More Time

- **Persistence**: Right now expenses reset on page refresh. Adding `localStorage` sync would take maybe 20 lines but would make the app genuinely usable day-to-day.
- **Edit support**: A way to correct a typo or wrong amount without deleting and re-adding.
- **Date tracking**: Logging when each expense was added and filtering by day/week/month.
- **Better mobile UX**: The form could collapse into a slide-up sheet on mobile to give more room for the expense list.
## Folder Structure

```text
task-code/
├── app/
│   ├── api/
│   │   └── exchange-rate/
│   │       └── route.ts         # Server-side proxy for the Frankfurter API
│   ├── globals.css              # Global styles and CSS variables (theme tokens)
│   ├── layout.tsx               # Root layout, loads the Inter font
│   ├── page.module.css          # Page-specific layout styles
│   └── page.tsx                 # Main page assembling the components
├── components/
│   ├── CurrencyConverter/
│   │   ├── CurrencyConverter.module.css
│   │   └── CurrencyConverter.tsx # Component handling the exchange rate logic
│   ├── ExpenseForm/
│   │   ├── ExpenseForm.module.css
│   │   └── ExpenseForm.tsx       # Input form for adding new expenses
│   ├── ExpenseList/
│   │   ├── ExpenseList.module.css
│   │   └── ExpenseList.tsx       # Component displaying individual expense cards
│   └── SummaryPanel/
│       ├── SummaryPanel.module.css
│       └── SummaryPanel.tsx      # Component displaying total and category breakdown
└── public/
    └── favicon.ico              # Marketing Mojito styled favicon
```

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
