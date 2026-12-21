import {
  Globe,
  Smartphone,
  PhoneCall,
  ShieldCheck,
  KeyRound,
  FileText,
  CheckCircle2,
  Eye,
  FlaskConical,
  Languages,
  type LucideIcon,
} from 'lucide-react';
import type { IconKey } from '../../types';

/** One line-icon set for the whole site (brand rule: no emojis). */
export const ICONS: Record<IconKey, LucideIcon> = {
  globe: Globe,
  smartphone: Smartphone,
  phoneCall: PhoneCall,
  shield: ShieldCheck,
  key: KeyRound,
  fileText: FileText,
  check: CheckCircle2,
  eye: Eye,
  flask: FlaskConical,
  languages: Languages,
};
