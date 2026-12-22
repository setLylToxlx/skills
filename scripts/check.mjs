import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { isUtf8 } from 'node:buffer';
import { pathToFileURL } from 'node:url';
import { parseDocument } from 'yaml';

const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const oid = /^[a-f0-9]{40}$/;
const entry = /^skills\/([a-z0-9]+(?:-[a-z0-9]+)*)\/([a-z0-9]+(?:-[a-z0-9]+)*)\/(SKILL\.md|metadata\.yaml|LICENSE)$/;
const text = value => typeof value === 'string' && value.trim() !== '' && value.length <= 256;
const list = value => Array.isArray(value) && value.length > 0 && value.every(text);

class CheckError extends Error {}

const governance = new Set([
  '.gitignore', 'README.md', 'CONTRIBUTING.md', 'package.json', 'package-lock.json',
  '.github/CODEOWNERS', '.github/PULL_REQUEST_TEMPLATE.md', '.github/workflows/contribution.yml',
  'scripts/check.mjs', 'tests/check.test.mjs',
]);

function requireCheck(ok, code) {
  if (!ok) throw new CheckError(code);
}

function mapping(value) {
  const doc = parseDocument(value, { schema: 'core', uniqueKeys: true });
  requireCheck(!doc.errors.length && !doc.warnings.length, 'invalid YAML');
  const data = doc.toJS({ maxAliasCount: 0 });
  requireCheck(data && Object.getPrototypeOf(data) === Object.prototype, 'expected mapping');
  return data;
}

// Pin full standard texts, never a set of keywords or a URL from a submission.
// MIT excludes the title and variable copyright line. Apache includes the appendix.
// https://opensource.org/license/mit and https://www.apache.org/licenses/LICENSE-2.0.txt
const mitBody = 'fe2a9817987f862eaced948f0468c7f51d2fedfc48c5c505b246a49a3870e9a5';
const apacheText = '0ffddef9e48f8a09aed5caf2d44f7ba1c1be2d9b8e0a6f693b1635b2d5566645';
const words = value => value.replace(/[ \t\r\n]+/g, ' ').trim();

function checkLicense(id, license, body) {
  if (id === 'Apache-2.0') {
    requireCheck(hash(words(license)) === apacheText, 'invalid Apache-2.0 license text');
    return body;
  }
  requireCheck(id === 'MIT', 'unsupported license');
  const lines = license.trim().split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  if (lines[0] === 'MIT License') lines.shift();
  const notice = /^Copyright (?:(?:\(c\)|©) )?(\d{4}) (.+)$/u.exec(lines.shift() ?? '');
  requireCheck(notice && Number(notice[1]) >= 1900 && Number(notice[1]) <= new Date().getUTCFullYear(),
    'invalid MIT copyright year or notice');
  const holder = notice[2].trim();
  requireCheck(holder.length <= 256 && /[\p{L}\p{N}]/u.test(holder) &&
    !/[\p{C}<>\[\]{}]/u.test(holder) &&
    !/^(?:tbd|unknown|none|n\/a|your name|copyright holder|full name)$/i.test(holder),
    'invalid MIT copyright holder');
  requireCheck(hash(words(lines.join(' '))) === mitBody, 'invalid MIT license text');

  // Only SKILL.md reaches single-file clients. Exclude the notice from the
  // minimum instruction length and compare the entire footer, including holder.
  const content = body.trim().replace(/\r\n/g, '\n');
  const start = content.lastIndexOf('\nCopyright ');
  requireCheck(start >= 0, 'missing MIT footer');
  const prefix = content.slice(0, start).trimEnd();
  const title = prefix.endsWith('\nMIT License') || prefix === 'MIT License';
  const instructions = title ? prefix.slice(0, -'MIT License'.length).trimEnd() : prefix;
  requireCheck(words(content.slice(instructions.length)) === words(license), 'MIT footer mismatch');
  return instructions;
}

function inspect(folder, files) {
  const skill = files['SKILL.md'], metadata = files['metadata.yaml'], license = files.LICENSE;
  requireCheck(skill && metadata && license, 'incomplete skill');
  const meta = mapping(metadata.text);
  const keys = ['authors', 'license', 'maintainers', 'name', 'schema', 'upstream'];
  requireCheck(meta.schema === 'skill-contribution/v1' &&
    Object.keys(meta).length === keys.length && keys.every(k => Object.hasOwn(meta, k)), 'unexpected S1 fields');
  requireCheck(list(meta.authors) && list(meta.maintainers) &&
    meta.maintainers.every(login => login.length <= 39 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(login)),
    'invalid attribution');
  requireCheck(meta.upstream === null, 'upstream verification pending');
  requireCheck(text(meta.license) && license.text.trim().length >= 80, 'missing license evidence');
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(skill.text);
  requireCheck(match, 'missing skill instructions');
  const front = mapping(match[1]);
  requireCheck(text(meta.name) && front.name === meta.name && text(front.description) &&
    front.license === meta.license, 'name, description or license mismatch');
  requireCheck(Object.keys(front).every(k => ['name', 'description', 'license'].includes(k)),
    'undeclared capability or unsupported frontmatter');
  requireCheck(!/(?:\b(?:curl|wget)\b[^\n]*\|\s*(?:sh|bash)\b|\brm\s+-rf\b|\bnpm\s+(?:publish|install)\b)/i.test(skill.text),
    'requires executable-content review');
  const instructions = checkLicense(meta.license, license.text, match[2]);
  requireCheck(instructions.trim().length >= 80, 'missing skill instructions');
  const descriptor = { path: 'SKILL.md', mode: '100644', blob: skill.blob,
    digest: skill.sha256, sizeBytes: skill.size };
  return {
    path: folder + '/SKILL.md', blob: skill.blob, content_sha256: skill.sha256,
    package_digest: hash(JSON.stringify([descriptor])),
    metadata_sha256: metadata.sha256, license_sha256: license.sha256,
  };
}

// Only read immutable Git objects. Never import, check out or execute the proposed tree.
export function snapshot(cwd, commit) {
  requireCheck(oid.test(commit), 'full commit required');
  const git = (...args) => execFileSync('git', ['--no-replace-objects', ...args], {
    cwd, timeout: 15000, maxBuffer: 8 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'],
  });
  requireCheck(git('cat-file', '-t', commit).toString().trim() === 'commit', 'not a commit');
  const tree = git('ls-tree', '-rlz', commit);
  requireCheck(isUtf8(tree), 'invalid filename');
  const groups = new Map(), seen = new Set();
  let total = 0;
  for (const row of tree.toString().split('\0').filter(Boolean)) {
    const [, mode, kind, blob, size, path] = /^(\d+) (\w+) (\w+) +([\d-]+)\t([\s\S]+)$/.exec(row) ?? [];
    requireCheck(kind === 'blob' && mode === '100644' && oid.test(blob), 'no links, submodules or executables');
    if (governance.has(path)) continue;
    const parts = entry.exec(path);
    requireCheck(parts && path.length <= 240, 'invalid skill path');
    total += Number(size);
    requireCheck(Number(size) <= 1024 * 1024 && total <= 16 * 1024 * 1024, 'content size limit');
    const bytes = git('cat-file', 'blob', blob);
    requireCheck(isUtf8(bytes) && !bytes.includes(0), 'invalid text');
    const content = bytes.toString();
    requireCheck(!/-----BEGIN [A-Z ]*PRIVATE KEY-----|\b(?:gh[pousr]_|github_pat_|npm_)[A-Za-z0-9_]{20,}|\b(?:password|api[_-]?key|secret)\s*[:=]\s*\S{8,}/i.test(content),
      'possible credential');
    const dir = 'skills/' + parts[1] + '/' + parts[2];
    if (!groups.has(dir)) groups.set(dir, {});
    requireCheck(groups.size <= 300, 'entry count limit');
    groups.get(dir)[parts[3]] = { text: content, blob, size: bytes.length, sha256: hash(bytes) };
  }
  const entries = [];
  for (const [dir, files] of groups) {
    const item = inspect(dir, files);
    requireCheck(!seen.has(item.content_sha256), 'duplicate skill');
    seen.add(item.content_sha256);
    entries.push(item);
  }
  return { repository: 'https://github.com/setLylToxlx/skills', commit, entries };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    console.log(JSON.stringify(snapshot(process.cwd(), process.argv[2])));
  } catch (error) {
    // No untrusted YAML or content in CI logs.
    console.error('Contribution check failed.', error instanceof CheckError ? error.message : 'Invalid input or Git error.');
    process.exitCode = 1;
  }
}
