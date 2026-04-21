"use client";

import { FormEvent, useState } from "react";
import styles from "./NewsletterForm.module.css";

type Status = "idle" | "submitting" | "success" | "error";

interface NewsletterFormProps {
  source: string;
  placeholder?: string;
  cta?: string;
  successMessage?: string;
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterForm({
  source,
  placeholder = "you@yourlab.org",
  cta = "Subscribe",
  successMessage = "You're on the list. Next issue arrives Sunday.",
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!emailRe.test(email.trim())) {
      setStatus("error");
      setMessage("Enter a valid email address.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source }),
      });
      const body = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!res.ok || !body.ok) {
        throw new Error(body.error ?? `status ${res.status}`);
      }

      setStatus("success");
      setMessage(successMessage);
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? `Couldn't subscribe — ${err.message}`
          : "Couldn't subscribe right now.",
      );
    }
  };

  const invalid = status === "error";
  const disabled = status === "submitting";

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.row}>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder={placeholder}
          aria-label="Email address"
          aria-invalid={invalid}
          className={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={disabled}
        />
        <button
          type="submit"
          className={styles.submit}
          disabled={disabled}
          aria-busy={disabled}
        >
          {status === "submitting" ? "…" : cta}
        </button>
      </div>
      <div
        className={`${styles.status} ${invalid ? styles.error : ""} ${
          status === "success" ? styles.success : ""
        }`}
        role="status"
        aria-live="polite"
      >
        {message}
      </div>
    </form>
  );
}
