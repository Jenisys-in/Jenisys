"use client";
import React, { useState } from "react";
import { track } from "@/lib/track";
import { visitorId } from "@/lib/visitor";

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export default function NewsletterForm() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    if (!formData.name?.trim()) errors.name = "Name is required";
    if (!formData.email?.trim()) errors.email = "Email is required";
    else if (!validateEmail(formData.email)) errors.email = "Please enter a valid email address";
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, visitorId: visitorId() }),
      });
      if (response.ok) {
        track("newsletter_joined");
        setShowAlert(true);
        setFormData({ name: "", email: "" });
        setTimeout(() => setShowAlert(false), 3000);
      } else {
        const errorData = await response.json().catch(() => ({}));
        setFormErrors({ api: errorData.message || "Submission failed. Please try again." });
      }
    } catch {
      setFormErrors({ api: "Network error. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const field =
    "w-full rounded-md border border-line bg-deep min-h-[48px] px-3.5 py-2.5 text-[16px] text-ink placeholder:text-ink-muted focus:outline-none focus:border-signal focus-visible:ring-2 focus-visible:ring-signal transition-colors duration-150";

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid gap-2.5 sm:grid-cols-[1fr_1fr_auto] sm:items-start">
        <div>
          <label htmlFor="nl-name" className="sr-only">Your name</label>
          <input id="nl-name" type="text" placeholder="Your name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} className={field} aria-invalid={!!formErrors.name} aria-describedby={formErrors.name ? "nl-name-err" : undefined} />
          {formErrors.name && <p id="nl-name-err" className="mt-1.5 text-sm text-alert">{formErrors.name}</p>}
        </div>
        <div>
          <label htmlFor="nl-email" className="sr-only">Your email</label>
          <input id="nl-email" type="email" placeholder="Your email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} className={field} aria-invalid={!!formErrors.email} aria-describedby={formErrors.email ? "nl-email-err" : undefined} />
          {formErrors.email && <p id="nl-email-err" className="mt-1.5 text-sm text-alert">{formErrors.email}</p>}
        </div>
        <button type="submit" disabled={isSubmitting} className="j-btn j-btn-secondary disabled:opacity-50">
          {isSubmitting ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      {formErrors.api && <p role="alert" className="mt-2 text-sm text-alert">{formErrors.api}</p>}
      {showAlert && <p className="mt-2 text-sm text-gain" role="status">Thank you for subscribing!</p>}
    </form>
  );
}
