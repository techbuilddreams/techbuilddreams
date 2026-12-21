import { NextResponse } from 'next/server';
import { buildInfo } from '@/lib/buildInfo';

// Smoke tests and humans ask "which version is live?" here.
export function GET() {
  return NextResponse.json(buildInfo(process.env), {
    headers: { 'Cache-Control': 'no-store' },
  });
}
