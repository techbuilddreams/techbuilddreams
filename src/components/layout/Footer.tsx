import React from 'react';
import { buildInfo } from '../../lib/buildInfo';
import { FooterView } from './FooterView';

/** Server shell: env and clock are read here (at build time), never in the client view. */
export const Footer: React.FC = () => (
  <FooterView buildLabel={buildInfo(process.env).label} year={new Date().getFullYear()} />
);
