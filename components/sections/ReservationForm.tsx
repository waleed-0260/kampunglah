"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  partySize: string;
  occasion: string;
}

const initialForm: FormState = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  partySize: "2",
  occasion: "",
};

const timeSlots = [
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
];

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-kampung-wood">
        {label}
        {required && <span className="text-kampung-chili ml-0.5">*</span>}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full px-4 py-3 rounded-lg border border-kampung-rattan/25 bg-white/80 text-kampung-ink placeholder:text-kampung-ink/30 text-sm focus:outline-none focus:ring-2 focus:ring-kampung-rattan/40 focus:border-kampung-rattan transition-all";

export function ReservationForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    if (!form.email.trim() || !form.email.includes("@"))
      e.email = "Valid email is required";
    if (!form.date) e.date = "Please select a date";
    if (!form.time) e.time = "Please select a time";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1400));
    setSubmitting(false);
    setSubmitted(true);
  };

  const change =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  return (
    <div className="max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            className="flex flex-col items-center text-center gap-6 py-16"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200 }}
            >
              <CheckCircle size={64} className="text-kampung-leaf" strokeWidth={1.5} />
            </motion.div>
            <div>
              <h3 className="font-display text-3xl font-semibold text-kampung-wood mb-3">
                We'll see you soon
              </h3>
              <p className="text-kampung-ink/65 leading-relaxed">
                Thank you, {form.name}. Your reservation request has been received
                for{" "}
                <strong className="text-kampung-wood">
                  {form.date} at {form.time}
                </strong>{" "}
                for {form.partySize} guests.
              </p>
              <p className="text-kampung-ink/50 text-sm mt-3">
                We'll confirm via phone or email within a few hours. See you at
                the table.
              </p>
            </div>
            <button
              onClick={() => { setSubmitted(false); setForm(initialForm); }}
              className="text-sm text-kampung-rattan underline underline-offset-2 hover:text-kampung-wood transition-colors"
            >
              Make another reservation
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Full Name" required>
                <input
                  type="text"
                  value={form.name}
                  onChange={change("name")}
                  placeholder="Your name"
                  autoComplete="name"
                  aria-required="true"
                  className={cn(inputClass, errors.name && "border-kampung-chili/50 ring-1 ring-kampung-chili/30")}
                />
                {errors.name && (
                  <span className="text-xs text-kampung-chili">{errors.name}</span>
                )}
              </Field>

              <Field label="Phone Number" required>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={change("phone")}
                  placeholder="+60 12 345 6789"
                  autoComplete="tel"
                  aria-required="true"
                  className={cn(inputClass, errors.phone && "border-kampung-chili/50 ring-1 ring-kampung-chili/30")}
                />
                {errors.phone && (
                  <span className="text-xs text-kampung-chili">{errors.phone}</span>
                )}
              </Field>
            </div>

            <Field label="Email Address" required>
              <input
                type="email"
                value={form.email}
                onChange={change("email")}
                placeholder="you@email.com"
                autoComplete="email"
                aria-required="true"
                className={cn(inputClass, errors.email && "border-kampung-chili/50 ring-1 ring-kampung-chili/30")}
              />
              {errors.email && (
                <span className="text-xs text-kampung-chili">{errors.email}</span>
              )}
            </Field>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <Field label="Date" required>
                <input
                  type="date"
                  value={form.date}
                  onChange={change("date")}
                  min={new Date().toISOString().split("T")[0]}
                  aria-required="true"
                  className={cn(inputClass, errors.date && "border-kampung-chili/50 ring-1 ring-kampung-chili/30")}
                />
                {errors.date && (
                  <span className="text-xs text-kampung-chili">{errors.date}</span>
                )}
              </Field>

              <Field label="Time" required>
                <select
                  value={form.time}
                  onChange={change("time")}
                  aria-required="true"
                  className={cn(inputClass, "cursor-pointer", errors.time && "border-kampung-chili/50 ring-1 ring-kampung-chili/30")}
                >
                  <option value="">Select time</option>
                  {timeSlots.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {errors.time && (
                  <span className="text-xs text-kampung-chili">{errors.time}</span>
                )}
              </Field>

              <Field label="Party Size">
                <select
                  value={form.partySize}
                  onChange={change("partySize")}
                  className={cn(inputClass, "cursor-pointer")}
                >
                  {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={String(n)}>
                      {n} {n === 1 ? "guest" : "guests"}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Occasion or Special Requests">
              <textarea
                value={form.occasion}
                onChange={change("occasion")}
                rows={4}
                placeholder="Birthday, anniversary, dietary requirements, private event enquiry…"
                className={cn(inputClass, "resize-none")}
              />
            </Field>

            <p className="text-xs text-kampung-ink/40">
              We'll confirm your reservation by phone or email within a few hours.
              For same-day bookings please call us directly.
            </p>

            <button
              type="submit"
              disabled={submitting}
              className="flex items-center justify-center gap-3 w-full py-4 px-8 rounded-lg bg-kampung-chili text-white font-medium transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Sending your reservation…
                </>
              ) : (
                "Reserve My Table"
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
