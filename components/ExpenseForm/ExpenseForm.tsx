"use client";

import { useState } from "react";
import styles from "./ExpenseForm.module.css";

const CATEGORIES = ["Food", "Travel", "Marketing", "Utilities", "Other"] as const;
type Category = (typeof CATEGORIES)[number];

type Expense = {
  id: string;
  name: string;
  amount: number;
  category: Category;
};

type Props = {
  onAdd: (expense: Expense) => void;
};

export default function ExpenseForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<Category>("Food");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please give your expense a name.");
      return;
    }
    const parsedAmount = parseFloat(amount);
    if (!amount || isNaN(parsedAmount) || parsedAmount <= 0) {
      setError("Amount must be a positive number.");
      return;
    }

    const newExpense: Expense = {
      id: crypto.randomUUID(),
      name: name.trim(),
      amount: parsedAmount,
      category,
    };

    onAdd(newExpense);

    setName("");
    setAmount("");
    setCategory("Food");
    setError("");
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2 className={styles.heading}>Add Expense</h2>

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor="expense-name" className={styles.label}>
            Expense Name
          </label>
          <input
            id="expense-name"
            type="text"
            className={styles.input}
            placeholder="e.g. Lunch, Uber ride..."
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError("");
            }}
          />
        </div>

        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label htmlFor="expense-amount" className={styles.label}>
              Amount (USD)
            </label>
            <input
              id="expense-amount"
              type="number"
              min="0.01"
              step="0.01"
              className={styles.input}
              placeholder="0.00"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                if (error) setError("");
              }}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="expense-category" className={styles.label}>
              Category
            </label>
            <select
              id="expense-category"
              className={styles.select}
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <button type="submit" className={styles.submitBtn}>
        + Add Expense
      </button>
    </form>
  );
}
