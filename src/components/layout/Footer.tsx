import React from 'react';
import { buildInfo } from '../../lib/buildInfo';
import { FooterView } from './FooterView';

/** Server shell: reads the build env here, where VERCEL_GIT_COMMIT_SHA exists. */
export const Footer: React.FC = () => <FooterView buildLabel={buildInfo(process.env).label} />;
