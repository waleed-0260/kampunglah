"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const inputClass =
  "w-full px-4 py-3 rounded-lg border border-kampung-rattan/25 bg-white/80 text-kampung-ink placeholder:text-kampung-ink/30 text-sm focus:outline-none focus:ring-2 focus:ring-kampung-rattan/40 focus:border-kampung-rattan transition-all";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-kampung-wood">
        {label}{required && <span className="text-kampung-chili ml-0.5">*</span>}
      </span>
      {children}
    </label>
  );
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !form.email.includes("@")) e.email = "Valid email required";
    if (!form.message.trim()) e.message = "Please include a message";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
  };

  const change = (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          className="flex flex-col items-center text-center gap-5 py-12"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <CheckCircle size={52} className="text-kampung-leaf" strokeWidth={1.5} />
          <div>
            <h3 className="font-display text-2xl font-semibold text-kampung-wood mb-2">
              Message received
            </h3>
            <p className="text-kampung-ink/60 text-sm leading-relaxed max-w-sm">
              Thank you, {form.name}. We'll get back to you within 24 hours.
            </p>
          </div>
          <button
            onClick={() => { setSubmitted(false); setForm(initialForm); }}
            className="text-sm text-kampung-rattan underline underline-offset-2 hover:text-kampung-wood transition-colors"
          >
            Send another message
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-5"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Name" required>
              <input type="text" value={form.name} onChange={change("name")} placeholder="Your name" autoComplete="name"
                className={cn(inputClass, errors.name && "border-kampung-chili/50")} />
              {errors.name && <span className="text-xs text-kampung-chili">{errors.name}</span>}
            </Field>
            <Field label="Email" required>
              <input type="email" value={form.email} onChange={change("email")} placeholder="you@email.com" autoComplete="email"
                className={cn(inputClass, errors.email && "border-kampung-chili/50")} />
              {errors.email && <span className="text-xs text-kampung-chili">{errors.email}</span>}
            </Field>
          </div>
          <Field label="Subject">
            <select value={form.subject} onChange={change("subject")} className={cn(inputClass, "cursor-pointer")}>
              <option value="">Select a topic</option>
              <option value="reservation">Reservation enquiry</option>
              <option value="private-event">Private event / catering</option>
              <option value="feedback">Feedback</option>
              <option value="other">Other</option>
            </select>
          </Field>
          <Field label="Message" required>
            <textarea value={form.message} onChange={change("message")} rows={5} placeholder="Tell us what you need…"
              className={cn(inputClass, "resize-none", errors.message && "border-kampung-chili/50")} />
            {errors.message && <span className="text-xs text-kampung-chili">{errors.message}</span>}
          </Field>
          <button type="submit" disabled={submitting}
            className="flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-lg bg-kampung-chili text-white font-medium text-sm transition-opacity hover:opacity-90 disabled:opacity-60">
            {submitting ? <><Loader2 size={16} className="animate-spin" />Sending…</> : "Send Message"}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
