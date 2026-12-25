import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { getKeys } from '@/languages';

const initialState = { name: "", email: "", message: "" };

const Contact = () => {
  const { locale } = useRouter();
  const texts = getKeys("contact", locale) as any;
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'invalid' | 'error'>('idle');
  const sending = status === 'sending';

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((previous) => ({ ...previous, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setStatus('invalid');

    setStatus('sending');
    try {
      const res = await fetch('/api/mail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) return setStatus('error');
      setForm(initialState);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const shared = { onChange: change, disabled: sending, required: true, maxLength: 5000, className: 'field' };

  return (
    <section id="contact" className="bg-water pb-20 pt-10 sm:pb-28 sm:pt-16">
      <div className="shell grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-[clamp(3rem,7.5vw,6rem)] font-extrabold leading-[.92] tracking-[-0.04em]">{texts.title}</h2>
          <p className="mt-8 text-xl">
            {texts.formDescription}<br />
            <a href="mailto:caionunes3000@gmail.com" className="font-bold underline decoration-1 underline-offset-4 hover:decoration-2">caionunes3000@gmail.com</a>
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="mb-1.5 block font-bold">{texts.nameLabel}</label>
            <input {...shared} value={form.name} type="text" id="name" name="name" autoComplete="name" />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block font-bold">{texts.emailLabel}</label>
            <input {...shared} value={form.email} type="email" id="email" name="email" autoComplete="email" />
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block font-bold">{texts.messageLabel}</label>
            <textarea {...shared} value={form.message} id="message" name="message" rows={5} />
          </div>
          <button type="submit" disabled={sending} className="button-sun w-full sm:w-auto">{sending ? texts.sending : texts.buttonLabel}</button>
          <p role="status" className="font-bold">
            {status !== 'idle' && !sending && texts[status]}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
