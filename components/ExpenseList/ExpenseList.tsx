"use client";

import styles from "./ExpenseList.module.css";

type Category = "Food" | "Travel" | "Marketing" | "Utilities" | "Other";

type Expense = {
  id: string;
  name: string;
  amount: number;
  category: Category;
};

type Props = {
  expenses: Expense[];
  onDelete: (id: string) => void;
};

const categoryColors: Record<Category, string> = {
  Food: "var(--color-food)",
  Travel: "var(--color-travel)",
  Marketing: "var(--color-marketing)",
  Utilities: "var(--color-utilities)",
  Other: "var(--color-other)",
};

const categoryEmoji: Record<Category, string> = {
  Food: "🍔",
  Travel: "✈️",
  Marketing: "📣",
  Utilities: "⚡",
  Other: "📦",
};

export default function ExpenseList({ expenses, onDelete }: Props) {
  if (expenses.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>💸</span>
        <p>No expenses yet. Add one above!</p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.heading}>Expenses</h2>
      <div className={styles.list}>
        {expenses.map((expense) => (
          <div key={expense.id} className={styles.card}>
            <div className={styles.cardLeft}>
              <span
                className={styles.categoryBadge}
                style={{ backgroundColor: categoryColors[expense.category] + "22", color: categoryColors[expense.category] }}
              >
                {categoryEmoji[expense.category]} {expense.category}
              </span>
              <p className={styles.expenseName}>{expense.name}</p>
            </div>
            <div className={styles.cardRight}>
              <span className={styles.amount}>
                ${expense.amount.toFixed(2)}
              </span>
              <button
                className={styles.deleteBtn}
                onClick={() => onDelete(expense.id)}
                aria-label={`Delete ${expense.name}`}
                title="Delete expense"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
