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
  /**
   * Whose project it is. 'client' = a business paid us to build it; 'own' = our product,
   * built and run by us. Never blur the two: a prospect who finds out stops trusting the rest.
   */
  relationship: 'client' | 'own';
  /** We built and launched it; the client runs it now, so the live site may no longer be our work. */
  handedOff?: boolean;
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
