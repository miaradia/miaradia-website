'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function ContactForm() {
  const t = useTranslations('Contact');
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus('loading');

    try {
      const response = await fetch('https://formsubmit.co/ajax/assomiaradia@gmail.com', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        setStatus('error');
        return;
      }

      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  const clearStatus = () => {
    if (status !== 'idle' && status !== 'loading') {
      setStatus('idle');
    }
  };

  return (
    <div className="h-full rounded-2xl border border-gray-100 bg-white p-8 shadow-sm lg:p-10">
      <div aria-live="polite" aria-atomic="true">
        {status === 'success' && (
          <div role="status" className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800">
            <p className="font-bold">{t('success_title')}</p>
            <p className="mt-1">{t('success_message')}</p>
          </div>
        )}

        {status === 'error' && (
          <div role="alert" className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-800">
            <p>{t('error_message')}</p>
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        onChange={clearStatus}
        aria-busy={status === 'loading'}
        className="space-y-5"
      >
        <input type="hidden" name="_subject" value={t('form_subject')} />
        <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-firstname" className="mb-2 block text-sm font-semibold text-gray-700">
              {t('firstname')} *
            </label>
            <input
              id="contact-firstname"
              type="text"
              name="firstname"
              autoComplete="given-name"
              maxLength={80}
              placeholder={t('placeholder_firstname')}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand-green focus:ring-2 focus:ring-brand-green/20"
              required
            />
          </div>
          <div>
            <label htmlFor="contact-lastname" className="mb-2 block text-sm font-semibold text-gray-700">
              {t('lastname')} *
            </label>
            <input
              id="contact-lastname"
              type="text"
              name="lastname"
              autoComplete="family-name"
              maxLength={80}
              placeholder={t('placeholder_lastname')}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand-green focus:ring-2 focus:ring-brand-green/20"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-gray-700">
            {t('email')} *
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            maxLength={254}
            placeholder={t('placeholder_email')}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand-green focus:ring-2 focus:ring-brand-green/20"
            required
          />
        </div>

        <div>
          <label htmlFor="contact-subject" className="mb-2 block text-sm font-semibold text-gray-700">
            {t('subject')} *
          </label>
          <input
            id="contact-subject"
            type="text"
            name="subject"
            maxLength={150}
            placeholder={t('placeholder_subject')}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand-green focus:ring-2 focus:ring-brand-green/20"
            required
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-gray-700">
            {t('message')} *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            maxLength={5000}
            placeholder={t('placeholder_message')}
            className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand-green focus:ring-2 focus:ring-brand-green/20"
            required
          />
        </div>

        <div className="flex items-start gap-3">
          <input
            id="contact-consent"
            type="checkbox"
            name="consent"
            value="yes"
            className="mt-1 h-4 w-4 rounded border-gray-300 text-brand-green focus:ring-brand-green"
            required
          />
          <label htmlFor="contact-consent" className="text-sm leading-relaxed text-gray-600">
            {t('consent')}
          </label>
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          className={`w-full rounded-xl py-4 font-bold text-white shadow-md transition ${
            status === 'loading'
              ? 'cursor-not-allowed bg-gray-400'
              : 'bg-brand-green hover:bg-brand-green-dark hover:shadow-lg'
          }`}
        >
          {status === 'loading' ? t('sending') : t('submit')}
        </button>
      </form>
    </div>
  );
}
