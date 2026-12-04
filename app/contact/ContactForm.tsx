"use client";
import { useState } from "react";
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const subject = encodeURIComponent(
          `Appointment enquiry — ${f.get("name")}`,
        );
        const body = encodeURIComponent(
          `Name: ${f.get("name")}\nPhone: ${f.get("phone")}\nEmail: ${f.get("email")}\nPreferred clinic: ${f.get("clinic")}\nTreatment: ${f.get("treatment")}\nMessage: ${f.get("message")}`,
        );
        window.location.href = `mailto:rddentalcare@gmail.com?subject=${subject}&body=${body}`;
        setSent(true);
      }}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[10px] font-bold uppercase tracking-widest text-[#53647b]">
          Full name
          <input
            required
            name="name"
            className="mt-2 w-full border border-[#ddd5c7] bg-white px-4 py-4 text-sm font-normal normal-case tracking-normal outline-none focus:border-[#b38b3d]"
            placeholder="Your name"
          />
        </label>
        <label className="block text-[10px] font-bold uppercase tracking-widest text-[#53647b]">
          Phone number
          <input
            required
            name="phone"
            type="tel"
            className="mt-2 w-full border border-[#ddd5c7] bg-white px-4 py-4 text-sm font-normal normal-case tracking-normal outline-none focus:border-[#b38b3d]"
            placeholder="Your phone number"
          />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[10px] font-bold uppercase tracking-widest text-[#53647b]">
          Email address
          <input
            name="email"
            type="email"
            className="mt-2 w-full border border-[#ddd5c7] bg-white px-4 py-4 text-sm font-normal normal-case tracking-normal outline-none focus:border-[#b38b3d]"
            placeholder="you@example.com"
          />
        </label>
        <label className="block text-[10px] font-bold uppercase tracking-widest text-[#53647b]">
          Preferred clinic
          <select
            name="clinic"
            className="mt-2 w-full border border-[#ddd5c7] bg-white px-4 py-4 text-sm font-normal normal-case tracking-normal outline-none focus:border-[#b38b3d]"
          >
            <option>Kodambakkam</option>
            <option>Perambur</option>
            <option>Rangarajapuram</option>
            <option>Guindy</option>
          </select>
        </label>
      </div>
      <label className="block text-[10px] font-bold uppercase tracking-widest text-[#53647b]">
        Treatment of interest
        <input
          name="treatment"
          className="mt-2 w-full border border-[#ddd5c7] bg-white px-4 py-4 text-sm font-normal normal-case tracking-normal outline-none focus:border-[#b38b3d]"
          placeholder="Optional"
        />
      </label>
      <label className="block text-[10px] font-bold uppercase tracking-widest text-[#53647b]">
        How can we help?
        <textarea
          name="message"
          rows={4}
          className="mt-2 w-full resize-y border border-[#ddd5c7] bg-white px-4 py-4 text-sm font-normal normal-case tracking-normal outline-none focus:border-[#b38b3d]"
          placeholder="Tell us a little about your enquiry"
        />
      </label>
      <button className="bg-[#b38b3d] px-8 py-5 text-[10px] font-bold uppercase tracking-[.18em] text-white transition hover:bg-[#102b50]">
        Send enquiry ↗
      </button>
      {sent && (
        <p className="text-xs leading-5 text-[#4c725f]">
          Your email app should open with the enquiry details. Please send the
          email to complete your enquiry.
        </p>
      )}
      
    </form>
  );
}
