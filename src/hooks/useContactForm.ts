import { useRef, useState } from 'react';
import { ContactFormData, SubmitStatus } from '../types';
import { submitContact, type FormLocale } from '../lib/contact';

const EMPTY: ContactFormData = { name: '', email: '', phone: '', message: '' };

/** React state around the pure submitContact flow (src/lib/contact.ts). */
export function useContactForm(locale: FormLocale = 'en') {
  const [formData, setFormData] = useState<ContactFormData>(EMPTY);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const inFlight = useRef(false);

  const updateField = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setFormData(EMPTY);
    setSubmitStatus('idle');
    setStatusMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlight.current) return; // double-tap guard
    inFlight.current = true;
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setStatusMessage('');
    try {
      const r = await submitContact({
        form: formData,
        accessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
        fetchImpl: (url, init) => fetch(url, init),
        locale,
      });
      setSubmitStatus(r.status);
      setStatusMessage(r.message);
      if (r.resetForm) setFormData(EMPTY);
    } finally {
      inFlight.current = false;
      setIsSubmitting(false);
    }
  };

  return { formData, isSubmitting, submitStatus, statusMessage, updateField, resetForm, handleSubmit };
}
