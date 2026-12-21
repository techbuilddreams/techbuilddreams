import { useState } from 'react';
import { ContactFormData, SubmitStatus } from '../types';
import { validateContactForm, buildContactPayload } from '../lib/contact';

const EMPTY: ContactFormData = { name: '', email: '', phone: '', message: '' };

const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

export function useContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(EMPTY);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');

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

    const invalid = validateContactForm(formData);
    if (invalid) {
      setSubmitStatus('error');
      setStatusMessage(invalid);
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      setSubmitStatus('error');
      setStatusMessage(
        'Contact form is not configured. Please email us directly at info@techbuilddreams.com'
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setStatusMessage('');

    try {
      const response = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildContactPayload(formData, accessKey)),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        setStatusMessage(
          "Thank you! We've received your message and will respond within 24 hours."
        );
        setFormData(EMPTY);
      } else {
        setSubmitStatus('error');
        setStatusMessage(
          'Something went wrong. Please email us directly at info@techbuilddreams.com'
        );
      }
    } catch {
      setSubmitStatus('error');
      setStatusMessage(
        'Something went wrong. Please email us directly at info@techbuilddreams.com'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    isSubmitting,
    submitStatus,
    statusMessage,
    updateField,
    resetForm,
    handleSubmit,
  };
}
