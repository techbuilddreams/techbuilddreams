'use client';

import React from 'react';
import { MessageSquare } from 'lucide-react';
import { useContactForm } from '../../hooks/useContactForm';
import type { FormLocale } from '../../lib/contact';

const inputClass =
  'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white';

const COPY = {
  en: {
    title: 'Send a message',
    note: 'We reply within 24 hours. No spam, no pressure.',
    name: 'Your name',
    email: 'Email',
    phone: 'Phone',
    optional: '(optional)',
    message: 'What’s going on?',
    placeholder: 'In your own words: what should happen, and what happens instead?',
    send: 'Send message',
    sending: 'Sending…',
  },
  es: {
    title: 'Escríbenos',
    note: 'Respondemos en menos de 24 horas. Sin spam, sin presión.',
    name: 'Tu nombre',
    email: 'Email',
    phone: 'Teléfono',
    optional: '(opcional)',
    message: '¿Qué está pasando?',
    placeholder: 'Con tus palabras: ¿qué debería pasar y qué pasa en realidad?',
    send: 'Enviar mensaje',
    sending: 'Enviando…',
  },
} as const;

/** The contact form, in English or Spanish. Sending logic lives in src/lib/contact.ts. */
export const ContactForm: React.FC<{ locale?: FormLocale }> = ({ locale = 'en' }) => {
  const t = COPY[locale];
  const idPrefix = locale === 'es' ? 'contacto' : 'contact';
  const { formData, isSubmitting, submitStatus, statusMessage, updateField, handleSubmit } =
    useContactForm(locale);

  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8">
      <h3 className="text-xl font-semibold text-gray-900 mb-1">{t.title}</h3>
      <p className="text-sm text-gray-600 mb-6">{t.note}</p>

      {submitStatus !== 'idle' && (
        <div
          role="status"
          className={`mb-6 p-4 rounded-lg ${
            submitStatus === 'success'
              ? 'bg-green-100 text-green-800 border border-green-200'
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}
        >
          {statusMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
        <div>
          <label htmlFor={`${idPrefix}-name`} className="block text-sm font-medium text-gray-700 mb-2">
            {t.name} *
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            required
            autoComplete="name"
            value={formData.name}
            onChange={(e) => updateField('name', e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor={`${idPrefix}-email`} className="block text-sm font-medium text-gray-700 mb-2">
              {t.email} *
            </label>
            <input
              id={`${idPrefix}-email`}
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              onChange={(e) => updateField('email', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={`${idPrefix}-phone`} className="block text-sm font-medium text-gray-700 mb-2">
              {t.phone} <span className="text-gray-500 font-normal">{t.optional}</span>
            </label>
            <input
              id={`${idPrefix}-phone`}
              type="tel"
              autoComplete="tel"
              value={formData.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-message`} className="block text-sm font-medium text-gray-700 mb-2">
            {t.message} *
          </label>
          <textarea
            id={`${idPrefix}-message`}
            required
            rows={5}
            value={formData.message}
            onChange={(e) => updateField('message', e.target.value)}
            className={inputClass}
            placeholder={t.placeholder}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-700 text-white py-4 rounded-full font-semibold hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          <MessageSquare className="w-5 h-5 mr-2" aria-hidden="true" />
          {isSubmitting ? t.sending : t.send}
        </button>
      </form>
    </div>
  );
};
