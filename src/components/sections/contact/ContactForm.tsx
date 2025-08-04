// src/components/sections/contact/ContactForm.tsx

import React, { useState } from "react";

interface FormState {
  name: string;
  email: string;
  company: string;
  website: string;
  social: string;
  what: string;
  requirement: string;
  channel: string;
}

const initialForm: FormState = {
  name: "",
  email: "",
  company: "",
  website: "",
  social: "",
  what: "",
  requirement: "",
  channel: "",
};

const fieldPlaceholders: { [K in keyof FormState]: string } = {
  name: "name is.",
  email: "email.",
  company: "company name",
  website: "website",
  social: "social media.",
  what: "what I do.",
  requirement: "describe requirement.",
  channel: "channel",
};

const ContactForm: React.FC = () => {
  const [form, setForm] = useState(initialForm);
  const [focus, setFocus] = useState<Partial<Record<keyof FormState, boolean>>>({});

  // Inline field styling: underline only, precise font, smooth transition, blank when empty
  const inputClass =
    "inline bg-transparent border-b-2 border-[#444] focus:border-white text-[#e8e8e8] font-switzer font-medium text-lg px-2 outline-none transition placeholder-[#727271] min-w-[80px]";

  // Use tight lineHeight and leading, match the rounded dark backdrop and section paddings
  return (
    <form
      className="max-w-2xl mx-auto px-8 py-10 rounded-xl bg-[#161616] shadow-[0_4px_24px_0_rgb(0,0,0,0.30)]"
      style={{
        lineHeight: "2.3", // forced so the sentence wraps like the design
        fontFamily: "Switzer, sans-serif",
        color: "#E8E8E8",
      }}
      autoComplete="off"
    >
      <p className="text-lg md:text-xl leading-[2.3] font-switzer text-[#e8e8e8]">
        <span role="img" aria-label="wave" className="mr-2">👋</span>
        Hey, my
        {/* Name input */}
        <input
          name="name"
          value={form.name}
          onFocus={() => setFocus((f) => ({ ...f, name: true }))}
          onBlur={() => setFocus((f) => ({ ...f, name: false }))}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={inputClass + " mx-2"}
          placeholder={focus.name ? "" : fieldPlaceholders.name}
          style={{
            width: form.name || focus.name ? undefined : "110px",
            transition: "width 0.2s",
          }}
        />
        and you can reach me at
        {/* Email input */}
        <input
          name="email"
          value={form.email}
          onFocus={() => setFocus((f) => ({ ...f, email: true }))}
          onBlur={() => setFocus((f) => ({ ...f, email: false }))}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className={inputClass + " mx-2"}
          placeholder={focus.email ? "" : fieldPlaceholders.email}
          style={{
            width: form.email || focus.email ? undefined : "100px",
          }}
        />
        .
      </p>
      <p className="mt-2 text-lg md:text-xl leading-[2.3] font-switzer text-[#e8e8e8]">
        My business is called
        {/* Company input */}
        <input
          name="company"
          value={form.company}
          onFocus={() => setFocus((f) => ({ ...f, company: true }))}
          onBlur={() => setFocus((f) => ({ ...f, company: false }))}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
          className={inputClass + " mx-2"}
          placeholder={focus.company ? "" : fieldPlaceholders.company}
          style={{
            width: form.company || focus.company ? undefined : "120px",
          }}
        />
        , you can search about it
        {/* Website input */}
        <input
          name="website"
          value={form.website}
          onFocus={() => setFocus((f) => ({ ...f, website: true }))}
          onBlur={() => setFocus((f) => ({ ...f, website: false }))}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
          className={inputClass + " mx-2"}
          placeholder={focus.website ? "" : fieldPlaceholders.website}
          style={{
            width: form.website || focus.website ? undefined : "100px",
          }}
        />
        and also find my profile at
        {/* Social media input */}
        <input
          name="social"
          value={form.social}
          onFocus={() => setFocus((f) => ({ ...f, social: true }))}
          onBlur={() => setFocus((f) => ({ ...f, social: false }))}
          onChange={(e) => setForm({ ...form, social: e.target.value })}
          className={inputClass + " mx-2"}
          placeholder={focus.social ? "" : fieldPlaceholders.social}
          style={{
            width: form.social || focus.social ? undefined : "110px",
          }}
        />
        .
      </p>
      <p className="mt-2 text-lg md:text-xl leading-[2.3] font-switzer text-[#e8e8e8]">
        Meanwhile, here's a little something about
        {/* What I do input */}
        <input
          name="what"
          value={form.what}
          onFocus={() => setFocus((f) => ({ ...f, what: true }))}
          onBlur={() => setFocus((f) => ({ ...f, what: false }))}
          onChange={(e) => setForm({ ...form, what: e.target.value })}
          className={inputClass + " mx-2"}
          placeholder={focus.what ? "" : fieldPlaceholders.what}
          style={{
            width: form.what || focus.what ? undefined : "120px",
          }}
        />
        . Am reaching out to you for
        {/* Describe requirement input */}
        <input
          name="requirement"
          value={form.requirement}
          onFocus={() => setFocus((f) => ({ ...f, requirement: true }))}
          onBlur={() => setFocus((f) => ({ ...f, requirement: false }))}
          onChange={(e) => setForm({ ...form, requirement: e.target.value })}
          className={inputClass + " mx-2"}
          placeholder={focus.requirement ? "" : fieldPlaceholders.requirement}
          style={{
            width: form.requirement || focus.requirement ? undefined : "160px",
          }}
        />
        . So I found you through
        {/* Channel input */}
        <input
          name="channel"
          value={form.channel}
          onFocus={() => setFocus((f) => ({ ...f, channel: true }))}
          onBlur={() => setFocus((f) => ({ ...f, channel: false }))}
          onChange={(e) => setForm({ ...form, channel: e.target.value })}
          className={inputClass + " mx-2"}
          placeholder={focus.channel ? "" : fieldPlaceholders.channel}
          style={{
            width: form.channel || focus.channel ? undefined : "100px",
          }}
        />
        , and glad I did!
      </p>
      <div className="flex justify-center mt-10">
        <button
          type="submit"
          className="bg-white text-black font-switzer font-medium px-6 py-2 rounded-full text-base hover:bg-[#F4F4F4] transition"
          style={{
            boxShadow: "0 2px 8px rgba(0,0,0,0.10)",
            minWidth: "220px",
            height: "46px",
            letterSpacing: "0.03em",
          }}
        >
          HIT SEND, LET'S TEAM UP
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
