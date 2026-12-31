"use client";

import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import {
  contactSchema,
  type ContactErrors,
  type ContactField,
  type ContactResponse,
} from "@/lib/contact";

type FormStatus = "idle" | "sending" | "success" | "error";

const fields: ContactField[] = ["name", "email", "message", "company"];

function readForm(form: HTMLFormElement) {
  const data = new FormData(form);
  return Object.fromEntries(
    fields.map((field) => [field, String(data.get(field) ?? "")]),
  );
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const sendingRef = useRef(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;

    const form = event.currentTarget;
    const result = contactSchema.safeParse(readForm(form));

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      setStatus("error");
      setMessage("Check the highlighted fields and try again.");
      return;
    }

    sendingRef.current = true;
    setErrors({});
    setStatus("sending");
    setMessage("Transmitting your signal…");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const payload = (await response.json()) as ContactResponse;

      setMessage(payload.message);
      setErrors(payload.errors ?? {});

      if (response.ok && payload.ok) {
        setStatus("success");
        formRef.current?.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
      setMessage(
        "The signal dropped before delivery. Check your connection and retry.",
      );
    } finally {
      sendingRef.current = false;
    }
  }

  const fieldError = (field: ContactField) => errors[field]?.[0];

  return (
    <form
      ref={formRef}
      className="contact-form glass-panel"
      method="post"
      action="/api/contact"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="contact-field">
        <label htmlFor="contact-name">Name</label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          minLength={2}
          maxLength={80}
          required
          aria-invalid={Boolean(fieldError("name"))}
          aria-describedby={
            fieldError("name") ? "contact-name-error" : undefined
          }
        />
        {fieldError("name") && (
          <p id="contact-name-error" className="contact-error">
            {fieldError("name")}
          </p>
        )}
      </div>

      <div className="contact-field">
        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          maxLength={254}
          required
          aria-invalid={Boolean(fieldError("email"))}
          aria-describedby={
            fieldError("email") ? "contact-email-error" : undefined
          }
        />
        {fieldError("email") && (
          <p id="contact-email-error" className="contact-error">
            {fieldError("email")}
          </p>
        )}
      </div>

      <div className="contact-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={7}
          minLength={20}
          maxLength={2000}
          required
          aria-invalid={Boolean(fieldError("message"))}
          aria-describedby={
            fieldError("message") ? "contact-message-error" : "message-hint"
          }
        />
        {fieldError("message") ? (
          <p id="contact-message-error" className="contact-error">
            {fieldError("message")}
          </p>
        ) : (
          <p id="message-hint" className="contact-hint">
            Include a little context so I can send a useful reply.
          </p>
        )}
      </div>

      <div hidden>
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending"
            ? "Transmitting…"
            : status === "error"
              ? "Retry transmission"
              : "Transmit signal"}
        </Button>
        <p
          className="contact-status"
          data-status={status}
          role={status === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {message}
        </p>
      </div>
    </form>
  );
}
