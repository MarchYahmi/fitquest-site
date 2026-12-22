'use client';

import { useState } from 'react';
import { config } from '../lib/config';

const field =
  'w-full bg-transparent border-2 border-chalk/50 px-4 py-3 text-chalk placeholder-chalk/50 focus:border-chalk';

export default function PartnerForm({ t }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');

    try {
      const response = await fetch(config.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          organization: formData.organization,
          message: formData.message,
          _subject: `FitQuest Partner Request - ${formData.organization}`
        })
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', organization: '', message: '' });
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="partner" className="on-ink bg-ink text-chalk">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <h2 className="stretch-wide text-3xl md:text-4xl font-extrabold leading-tight tracking-tight">
            {t.organizers.title}
          </h2>
          <p className="mt-5 max-w-[42ch] text-chalk/70 leading-snug">{t.organizers.subtitle}</p>
        </div>

        <div className="md:col-span-7">
          {formStatus === 'success' ? (
            <p role="status" className="border-2 border-chalk px-6 py-8 text-lg font-semibold">
              {t.organizers.form.success}
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t.organizers.form.name}
                  aria-label={t.organizers.form.name}
                  required
                  className={field}
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t.organizers.form.email}
                  aria-label={t.organizers.form.email}
                  required
                  className={field}
                />
              </div>
              <input
                type="text"
                name="organization"
                value={formData.organization}
                onChange={handleChange}
                placeholder={t.organizers.form.organization}
                aria-label={t.organizers.form.organization}
                required
                className={field}
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={t.organizers.form.message}
                aria-label={t.organizers.form.message}
                rows={4}
                className={`${field} resize-none`}
              />

              {formStatus === 'error' && (
                <p role="alert" className="font-semibold">{t.organizers.form.error}</p>
              )}

              <button
                type="submit"
                disabled={formStatus === 'sending'}
                className="bg-signal text-chalk font-bold px-8 py-3 hover:bg-chalk hover:text-ink disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {formStatus === 'sending' ? '...' : t.organizers.form.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
