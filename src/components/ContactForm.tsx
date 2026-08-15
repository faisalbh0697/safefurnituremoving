"use client";

import { useState, type FormEvent } from "react";
import { useLocale } from "./LocaleProvider";

type FormStatus = "idle" | "loading" | "success" | "error";

interface FormState {
  name: string;
  phone: string;
  email: string;
  message: string;
}

const INITIAL: FormState = { name: "", phone: "", email: "", message: "" };

export function ContactForm() {
  const { t } = useLocale();
  const copy = t.contact;
  const [values, setValues] = useState<FormState>(INITIAL);
  const [status, setStatus] = useState<FormStatus>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        throw new Error("request failed");
      }
      setStatus("success");
      setValues(INITIAL);
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-6">
      <h2 className="text-xl font-extrabold text-navy sm:text-2xl">{copy.formTitle}</h2>

      <label className="block text-sm font-semibold text-zinc-700">
        {copy.name}
        <input
          name="name"
          required
          value={values.name}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-3 text-base outline-none focus:border-brand"
          placeholder={copy.name}
        />
      </label>

      <label className="block text-sm font-semibold text-zinc-700">
        {copy.phone}
        <input
          name="phone"
          required
          value={values.phone}
          onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
          className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-3 text-base outline-none focus:border-brand"
          placeholder={copy.phone}
          dir="ltr"
        />
      </label>

      <label className="block text-sm font-semibold text-zinc-700">
        {copy.email}
        <input
          name="email"
          type="email"
          required
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-3 text-base outline-none focus:border-brand"
          placeholder={copy.email}
          dir="ltr"
        />
      </label>

      <label className="block text-sm font-semibold text-zinc-700">
        {copy.message}
        <textarea
          name="message"
          required
          rows={5}
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
          className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-3 text-base outline-none focus:border-brand"
          placeholder={copy.message}
        />
      </label>

      {status === "success" ? (
        <p className="rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-800" role="status">
          {copy.success}
        </p>
      ) : null}
      {status === "error" ? (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {copy.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-md bg-brand px-4 py-3 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60"
      >
        {status === "loading" ? copy.sending : copy.send}
      </button>
    </form>
  );
}
