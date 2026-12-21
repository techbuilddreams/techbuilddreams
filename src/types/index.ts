export type IconKey =
  | 'globe'
  | 'smartphone'
  | 'phoneCall'
  | 'shield'
  | 'key'
  | 'fileText'
  | 'check'
  | 'eye'
  | 'flask'
  | 'languages';

export interface Service {
  icon: IconKey;
  title: string;
  description: string;
  features: string[];
  href: string;
  badge: string;
}

export interface Value {
  icon: IconKey;
  title: string;
  description: string;
}

export interface Customer {
  slug: string;
  name: string;
  url: string;
  description: string;
  category: string;
  challenge: string;
  solution: string;
  stack: string[];
  outcome: string;
  hasDetailPage: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export type SubmitStatus = 'idle' | 'success' | 'error';

export interface FAQ {
  question: string;
  answer: string;
}
