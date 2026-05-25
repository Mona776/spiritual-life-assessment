"use client";

import { useState } from "react";

export function AboutContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <p className="font-body-md text-on-surface-variant leading-relaxed py-8 text-center">
        感谢你的留言。我们已收到你的信息，会尽快回复。
      </p>
    );
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-1">
          <label className="font-label-caps text-[10px] text-on-surface-variant block mb-2 normal-case tracking-widest">
            姓名
          </label>
          <input
            type="text"
            required
            placeholder="你的称呼"
            className="w-full bg-transparent border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 outline-none text-on-surface transition-colors"
          />
        </div>
        <div className="md:col-span-1">
          <label className="font-label-caps text-[10px] text-on-surface-variant block mb-2 normal-case tracking-widest">
            电子邮箱
          </label>
          <input
            type="email"
            required
            placeholder="email@example.com"
            className="w-full bg-transparent border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 outline-none text-on-surface transition-colors"
          />
        </div>
      </div>
      <div>
        <label className="font-label-caps text-[10px] text-on-surface-variant block mb-2 normal-case tracking-widest">
          留言
        </label>
        <textarea
          required
          rows={4}
          placeholder="你想了解的问题或合作意向…"
          className="w-full bg-transparent border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 outline-none text-on-surface transition-colors resize-none"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-primary text-on-primary font-label-caps py-4 normal-case tracking-[0.2em] hover:bg-primary-container transition-colors"
      >
        发送留言
      </button>
    </form>
  );
}
