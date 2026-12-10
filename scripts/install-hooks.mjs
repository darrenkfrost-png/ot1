/**
 * Points git at .githooks so the pre-push checks run before every push.
 *
 * This is wired to the package.json "prepare" script, which npm runs on every
 * install — INCLUDING the host's build, where git may not exist and there may
 * be no .git folder. So it does nothing and exits 0 in those cases: installing
 * the site must never fail because the hook could not be set up.
 */
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';

try {
  execSync('git --version', { stdio: 'ignore' });
  // existsSync is true for both a .git directory and a worktree's .git file.
  if (!existsSync('.git')) process.exit(0);
  execSync('git config core.hooksPath .githooks', { stdio: 'ignore' });
  console.log('Git hooks installed: .githooks (pre-push runs tsc + the honesty audit).');
} catch {
  // No git, or not a repository, or the config write failed — all fine here.
}
process.exit(0);
