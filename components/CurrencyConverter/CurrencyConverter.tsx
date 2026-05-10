"use client";

import { useState, useEffect } from "react";
import styles from "./CurrencyConverter.module.css";

const CURRENCIES = ["USD", "EUR", "GBP", "INR", "JPY"] as const;
type Currency = (typeof CURRENCIES)[number];

type Props = {
  totalUSD: number;
};

export default function CurrencyConverter({ totalUSD }: Props) {
  const [targetCurrency, setTargetCurrency] = useState<Currency>("EUR");
  const [convertedAmount, setConvertedAmount] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (totalUSD === 0) {
      setConvertedAmount(0);
      return;
    }

    if (targetCurrency === "USD") {
      setConvertedAmount(totalUSD);
      return;
    }

    let cancelled = false;

    async function fetchRate() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(`/api/exchange-rate?to=${targetCurrency}`);

        if (!res.ok) throw new Error("Network response was not ok");

        const data = await res.json();
        const rate = data.rates[targetCurrency];

        if (!cancelled) {
          setConvertedAmount(totalUSD * rate);
        }
      } catch (err) {
        if (!cancelled) {
          setError("Couldn't fetch rate. Check your connection.");
          setConvertedAmount(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchRate();

    return () => {
      cancelled = true;
    };
  }, [totalUSD, targetCurrency]);

  const currencySymbols: Record<Currency, string> = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    INR: "₹",
    JPY: "¥",
  };

  return (
    <div className={styles.converter}>
      <h3 className={styles.heading}>Currency Conversion</h3>

      <div className={styles.row}>
        <span className={styles.label}>Convert to</span>
        <select
          id="target-currency"
          className={styles.select}
          value={targetCurrency}
          onChange={(e) => setTargetCurrency(e.target.value as Currency)}
        >
          {CURRENCIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.result}>
        {loading && (
          <span className={styles.loadingText}>Fetching rate...</span>
        )}
        {error && !loading && (
          <span className={styles.errorText}>{error}</span>
        )}
        {!loading && !error && convertedAmount !== null && (
          <>
            <span className={styles.convertedAmount}>
              {currencySymbols[targetCurrency]}
              {convertedAmount.toFixed(2)}
            </span>
            <span className={styles.currencyLabel}>{targetCurrency}</span>
          </>
        )}
      </div>

      <p className={styles.source}>
        Rates via{" "}
        <a
          href="https://www.frankfurter.app"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          Frankfurter API
        </a>
      </p>
    </div>
  );
}
