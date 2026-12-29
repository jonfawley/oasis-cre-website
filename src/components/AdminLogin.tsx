"use client";

import { FormEvent, useState } from "react";

export function AdminLogin({ passwordRequired }: { passwordRequired: boolean }) {
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const password = String(new FormData(event.currentTarget).get("password") ?? "");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!response.ok) {
      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      setError(payload.error || "Could not sign in.");
      return;
    }
    window.location.reload();
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      {passwordRequired ? (
        <label>
          Password
          <input name="password" type="password" required autoComplete="current-password" />
        </label>
      ) : (
        <p>Local preview is open because no review password is set on this machine.</p>
      )}
      <button className="btn btn-primary" type="submit">
        {passwordRequired ? "View submissions" : "Open submissions"}
      </button>
      {error ? <p className="form-error">{error}</p> : null}
    </form>
  );
}
