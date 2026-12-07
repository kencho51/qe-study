#!/usr/bin/env node
/**
 * Print SHA-256 hex of a password. Never logs the password itself.
 *
 *   QE_STUDY_LOGIN_PASSWORD='...' node scripts/hash-password.mjs
 *   node scripts/hash-password.mjs   # then reads from env only
 *
 * Prefer the env var. A CLI arg is accepted for convenience but not echoed.
 */
import { createHash } from 'node:crypto';

const fromEnv = process.env.QE_STUDY_LOGIN_PASSWORD;
const fromArg = process.argv[2];
const password = fromEnv || fromArg;

if (!password) {
  console.error('Missing password.');
  console.error('Set QE_STUDY_LOGIN_PASSWORD, then run:');
  console.error('  node scripts/hash-password.mjs');
  console.error('Put the printed hex into GitHub Actions secret VITE_AUTH_HASH');
  console.error('(and optionally into a local .env as VITE_AUTH_HASH=...).');
  process.exit(1);
}

const hash = createHash('sha256').update(password, 'utf8').digest('hex');
console.log(hash);
