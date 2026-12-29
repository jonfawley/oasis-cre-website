"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import type { FormType } from "@/lib/inquiries";

type Props = {
  formType: FormType;
  listingId?: string;
  submitLabel: string;
};

export function InquiryForm({ formType, listingId = "", submitLabel }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const successRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (status === "sent") successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [status]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const response = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, formType, listingId }),
    });
    const payload = (await response.json().catch(() => ({}))) as { error?: string };
    if (!response.ok) {
      setStatus("error");
      setError(payload.error || "The form could not be sent. Please call or email Oasis.");
      return;
    }
    form.reset();
    setStatus("sent");
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="hp" aria-hidden="true">
        <label>
          Company website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Name <span className="req">*</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Email <span className="req">*</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label>
          Company
          <input name="company" autoComplete="organization" />
        </label>
      </div>
      {formType === "bov" ? (
        <>
          <label>
            Facility name <span className="req">*</span>
            <input name="facilityName" required />
          </label>
          <div className="form-row">
            <label>
              City <span className="req">*</span>
              <input name="city" required />
            </label>
            <label>
              State <span className="req">*</span>
              <input name="state" required />
            </label>
          </div>
          <div className="form-row">
            <label>
              Units
              <input name="units" inputMode="numeric" />
            </label>
            <label>
              Rentable square feet
              <input name="rentableSquareFeet" inputMode="numeric" />
            </label>
          </div>
        </>
      ) : null}
      {formType === "buyer" ? (
        <label>
          Markets of interest
          <input name="markets" placeholder="States, metros, or nationwide" />
        </label>
      ) : null}
      <label>
        {formType === "buyer" ? "Acquisition criteria" : "Message"}
        {formType !== "om" ? <span className="req"> *</span> : null}
        <textarea name="message" required={formType !== "om"} />
      </label>
      <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending" : submitLabel}
      </button>
      {status === "sent" ? <p className="form-success" ref={successRef}>Thank you. Oasis has received your request.</p> : null}
      {status === "error" ? <p className="form-error">{error}</p> : null}
      <p className="form-note">Oasis uses this information only to respond to your request. See the privacy page for details.</p>
    </form>
  );
}
