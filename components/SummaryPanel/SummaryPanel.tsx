"use client";

import styles from "./SummaryPanel.module.css";

type Category = "Food" | "Travel" | "Marketing" | "Utilities" | "Other";

type Expense = {
  id: string;
  name: string;
  amount: number;
  category: Category;
};

type Props = {
  expenses: Expense[];
};

const categoryColors: Record<Category, string> = {
  Food: "var(--color-food)",
  Travel: "var(--color-travel)",
  Marketing: "var(--color-marketing)",
  Utilities: "var(--color-utilities)",
  Other: "var(--color-other)",
};

export default function SummaryPanel({ expenses }: Props) {
  const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  const breakdown = expenses.reduce<Partial<Record<Category, number>>>(
    (acc, exp) => {
      acc[exp.category] = (acc[exp.category] ?? 0) + exp.amount;
      return acc;
    },
    {}
  );

  const breakdownEntries = Object.entries(breakdown) as [Category, number][];

  return (
    <div className={styles.panel}>
      <div className={styles.totalBlock}>
        <span className={styles.totalLabel}>Total Spent</span>
        <span className={styles.totalAmount}>${totalAmount.toFixed(2)}</span>
        <span className={styles.expenseCount}>
          {expenses.length} {expenses.length === 1 ? "expense" : "expenses"}
        </span>
      </div>

      {breakdownEntries.length > 0 && (
        <div className={styles.breakdown}>
          <p className={styles.breakdownTitle}>By Category</p>
          <div className={styles.breakdownList}>
            {breakdownEntries.map(([cat, total]) => {
              const pct = totalAmount > 0 ? (total / totalAmount) * 100 : 0;
              return (
                <div key={cat} className={styles.breakdownItem}>
                  <div className={styles.breakdownMeta}>
                    <span style={{ color: categoryColors[cat] }} className={styles.catName}>
                      {cat}
                    </span>
                    <span className={styles.catAmount}>${total.toFixed(2)}</span>
                  </div>
                  <div className={styles.barTrack}>
                    <div
                      className={styles.barFill}
                      style={{
                        width: `${pct}%`,
                        backgroundColor: categoryColors[cat],
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
