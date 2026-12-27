#!/usr/bin/env node
/**
 * Sync the private hrbuilds/poteto repo into a local cache with git.
 *
 * Unauthenticated raw.githubusercontent.com URLs 404 for a private repo,
 * so this script clones and pulls with git (SSH, or HTTPS via gh / git credentials).
 *
 * Usage:
 *   node scripts/pull-poteto.mjs
 *   node scripts/pull-poteto.mjs --dir ~/.cache/poteto
 *   POTETO_PULL_DIR=/path node scripts/pull-poteto.mjs
 *
 * First run:  git clone --depth 1 <remote> <cache>
 * Later runs: git -C <cache> pull --ff-only
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';

const SSH_URL = 'git@github.com:hrbuilds/poteto.git';
const HTTPS_URL = 'https://github.com/hrbuilds/poteto.git';

function usage() {
  console.log(`Usage: node scripts/pull-poteto.mjs [--dir <cacheDir>] [--repo <gitUrl>] [--help]

Syncs the private hrbuilds/poteto repo into a local cache with git.
First run clones with --depth 1. Later runs do git pull --ff-only.

Options:
  --dir <path>    Local cache directory (default: $POTETO_PULL_DIR or ~/.cache/poteto)
  --repo <url>    Git remote to clone (default: $POTETO_REPO_URL, else SSH then HTTPS)
  --help          Show this help

Env:
  POTETO_PULL_DIR   Override default cache directory
  POTETO_REPO_URL   Override git remote
`);
}

function parseArgs(argv) {
  const out = {
    dir: process.env.POTETO_PULL_DIR || null,
    repo: process.env.POTETO_REPO_URL || null,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') out.help = true;
    else if (a === '--dir') out.dir = argv[++i];
    else if (a.startsWith('--dir=')) out.dir = a.slice('--dir='.length);
    else if (a === '--repo') out.repo = argv[++i];
    else if (a.startsWith('--repo=')) out.repo = a.slice('--repo='.length);
    else throw new Error(`Unknown argument: ${a}`);
  }
  return out;
}

function defaultDir() {
  try {
    const home = homedir();
    if (home) return join(home, '.cache', 'poteto');
  } catch {
    /* fall through */
  }
  return resolve('poteto-cache');
}

function gitEnv() {
  return {
    ...process.env,
    GIT_TERMINAL_PROMPT: '0',
    GIT_SSH_COMMAND: process.env.GIT_SSH_COMMAND || 'ssh -o BatchMode=yes',
  };
}

function runGit(args, opts = {}) {
  const res = spawnSync('git', args, {
    encoding: 'utf8',
    env: gitEnv(),
    ...opts,
  });
  return {
    status: res.status,
    stdout: (res.stdout || '').trim(),
    stderr: (res.stderr || '').trim(),
    error: res.error,
  };
}

function isGitRepo(dir) {
  if (!existsSync(join(dir, '.git'))) return false;
  const res = runGit(['-C', dir, 'rev-parse', '--is-inside-work-tree']);
  return res.status === 0 && res.stdout === 'true';
}

function dirNonEmpty(dir) {
  if (!existsSync(dir)) return false;
  const st = statSync(dir);
  if (!st.isDirectory()) return true;
  return readdirSync(dir).length > 0;
}

function authHint(detail) {
  return [
    'pull-poteto: could not sync private repo hrbuilds/poteto.',
    'This repo is private, so git needs SSH or GitHub credentials.',
    'Set up one of:',
    '  - SSH: add a key that can read hrbuilds/poteto, then retry',
    '  - GitHub CLI: gh auth login   (then gh auth setup-git if git still cannot authenticate)',
    '  - Or pass a remote you can already read: --repo <gitUrl> or POTETO_REPO_URL',
    detail ? `\nGit said:\n${detail}` : '',
  ].filter(Boolean).join('\n');
}

function looksLikeAuthFailure(text) {
  const t = (text || '').toLowerCase();
  return (
    t.includes('permission denied') ||
    t.includes('authentication failed') ||
    t.includes('could not read username') ||
    t.includes('could not read password') ||
    t.includes('repository not found') ||
    t.includes('access denied') ||
    t.includes('terminal prompts disabled') ||
    t.includes('host key verification failed') ||
    t.includes('403') ||
    t.includes('401')
  );
}

function cloneInto(url, cacheDir) {
  mkdirSync(dirname(cacheDir), { recursive: true });
  return runGit(['clone', '--depth', '1', '--branch', 'main', url, cacheDir]);
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    usage();
    return;
  }
  const cacheDir = resolve(args.dir || defaultDir());

  const gitCheck = runGit(['--version']);
  if (gitCheck.error || gitCheck.status !== 0) {
    console.error('pull-poteto: git is not installed or not on PATH.');
    process.exit(1);
  }

  if (existsSync(cacheDir) && isGitRepo(cacheDir)) {
    const before = runGit(['-C', cacheDir, 'rev-parse', 'HEAD']);
    const pull = runGit(['-C', cacheDir, 'pull', '--ff-only']);
    if (pull.status !== 0) {
      const detail = [pull.stderr, pull.stdout].filter(Boolean).join('\n');
      if (looksLikeAuthFailure(detail)) {
        console.error(authHint(detail));
      } else {
        console.error(`pull-poteto: git pull --ff-only failed in ${cacheDir}\n${detail}`);
      }
      process.exit(1);
    }
    const after = runGit(['-C', cacheDir, 'rev-parse', 'HEAD']);
    const changed = before.stdout && after.stdout && before.stdout !== after.stdout;
    console.log(`pulled: ${changed ? 'updated' : 'already current'} ${after.stdout || ''} → ${cacheDir}`.replace(/\s+/g, ' '));
    return;
  }

  if (dirNonEmpty(cacheDir)) {
    console.error(`pull-poteto: ${cacheDir} exists and is not a git checkout of hrbuilds/poteto. Move it aside or pass --dir to another path.`);
    process.exit(1);
  }

  const remotes = args.repo ? [args.repo] : [SSH_URL, HTTPS_URL];
  const failures = [];
  for (const url of remotes) {
    const cloned = cloneInto(url, cacheDir);
    if (cloned.status === 0) {
      const head = runGit(['-C', cacheDir, 'rev-parse', '--short', 'HEAD']);
      console.log(`pulled: cloned ${url} ${head.stdout || ''} → ${cacheDir}`.replace(/\s+/g, ' '));
      return;
    }
    failures.push(`${url}\n${[cloned.stderr, cloned.stdout].filter(Boolean).join('\n')}`);
    // A failed clone can leave a partial directory. Remove it only if we created it and it is a git dir or empty-ish.
    if (existsSync(cacheDir)) {
      spawnSync('rm', ['-rf', cacheDir]);
    }
  }

  const detail = failures.join('\n\n');
  if (looksLikeAuthFailure(detail) || !args.repo) {
    console.error(authHint(detail));
  } else {
    console.error(`pull-poteto: git clone failed\n${detail}`);
  }
  process.exit(1);
}

try {
  main();
} catch (err) {
  console.error(`pull-poteto: ${err && err.message ? err.message : err}`);
  process.exit(1);
}
