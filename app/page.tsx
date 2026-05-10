"use client";

import { useState } from "react";
import ExpenseForm from "@/components/ExpenseForm/ExpenseForm";
import ExpenseList from "@/components/ExpenseList/ExpenseList";
import SummaryPanel from "@/components/SummaryPanel/SummaryPanel";
import CurrencyConverter from "@/components/CurrencyConverter/CurrencyConverter";
import styles from "./page.module.css";

type Category = "Food" | "Travel" | "Marketing" | "Utilities" | "Other";

type Expense = {
  id: string;
  name: string;
  amount: number;
  category: Category;
};

export default function HomePage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  function handleAddExpense(expense: Expense) {
    setExpenses((prev) => [expense, ...prev]);
  }

  function handleDeleteExpense(id: string) {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  }

  const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>💰</span>
            <span className={styles.logoText}>ExpenseTracker</span>
          </div>
          <p className={styles.tagline}>Keep tabs on where your money goes</p>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.layout}>
          <div className={styles.leftCol}>
            <ExpenseForm onAdd={handleAddExpense} />
            <ExpenseList expenses={expenses} onDelete={handleDeleteExpense} />
          </div>

          <div className={styles.rightCol}>
            <SummaryPanel expenses={expenses} />
            <CurrencyConverter totalUSD={totalAmount} />
          </div>
        </div>
      </main>
    </div>
  );
}
