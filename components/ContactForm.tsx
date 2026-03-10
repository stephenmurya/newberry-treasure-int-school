"use client";

import { useState, FormEvent } from "react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  childAge: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  childAge: "",
  message: "",
};

export default function ContactForm() {
  const [formData, setFormData] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    // [PLACEHOLDER] — Replace this with your form submission logic (e.g. email service, API route)
    await new Promise((res) => setTimeout(res, 800));
    setSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-teal-light border border-teal/30 rounded-2xl p-8 text-center">
        <div className="text-3xl mb-3" aria-hidden="true">✓</div>
        <h3 className="font-heading text-xl text-navy mb-2">Thank You for Your Enquiry</h3>
        <p className="text-brand-muted text-sm">
          We have received your message and will be in touch shortly. You can also contact us
          directly using the details on this page.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full px-4 py-3 border border-brand-border rounded-lg text-sm text-brand-text bg-white placeholder-brand-muted/60 focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition";
  const labelClass = "block text-sm font-medium text-brand-text mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="name" className={labelClass}>
          Parent / Guardian Name <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          className={inputClass}
          placeholder="Your full name"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
            className={inputClass}
            placeholder="+234 ..."
          />
        </div>
      </div>

      <div>
        <label htmlFor="childAge" className={labelClass}>
          Child&apos;s Age / School Stage
        </label>
        <select
          id="childAge"
          name="childAge"
          value={formData.childAge}
          onChange={handleChange}
          className={inputClass}
        >
          <option value="">Select stage (optional)</option>
          <option value="creche">Crèche / Early Years</option>
          <option value="nursery">Nursery</option>
          <option value="primary">Primary</option>
          <option value="secondary">Secondary</option>
          <option value="unsure">Not sure yet</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className={inputClass}
          placeholder="Tell us about your child or what you would like to know about the school…"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto px-8 py-3 bg-teal text-white font-semibold rounded-lg hover:bg-teal-dark transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed text-sm"
      >
        {submitting ? "Sending…" : "Send Enquiry"}
      </button>

      <p className="text-xs text-brand-muted">
        We typically respond within one to two working days. Your information is kept confidential.
      </p>
    </form>
  );
}
