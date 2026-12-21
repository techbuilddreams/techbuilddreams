import pkg from '../../package.json';

export interface BuildInfo {
  version: string;
  sha: string | null;
  label: string;
}

const FULL_SHA = /^[0-9a-f]{7,40}$/;

/** "v2.5.0 · 419491d" — semver for humans, short SHA to pin the exact build. */
export function buildLabel({ version, sha }: { version: string; sha: string | null }): string {
  return sha ? `v${version} · ${sha.slice(0, 7)}` : `v${version}`;
}

/**
 * Pure: the caller passes the environment. On Vercel, VERCEL_GIT_COMMIT_SHA is
 * a system env var available at build time; locally it is absent and the label
 * falls back to the version alone. Anything that isn't a hex SHA is dropped.
 */
export function buildInfo(env: Record<string, string | undefined>): BuildInfo {
  const raw = env.VERCEL_GIT_COMMIT_SHA?.trim().toLowerCase() ?? '';
  const sha = FULL_SHA.test(raw) ? raw : null;
  const version = pkg.version;
  return { version, sha, label: buildLabel({ version, sha }) };
}
