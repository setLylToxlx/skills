import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { symlinkSync, mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { parse } from 'yaml';
import { snapshot } from '../scripts/check.mjs';

const license = `MIT License

Copyright (c) 2025 Example Authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
`;

function repo(t) {
  const root = mkdtempSync(join(tmpdir(), 's1-test-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
  git('init', '-q');
  const write = (path, value) => {
    mkdirSync(join(root, path, '..'), { recursive: true });
    writeFileSync(join(root, path), value);
  };
  const skill = '---\nname: demo\ndescription: Check a short text\nlicense: MIT\n---\n' +
    'Compare the supplied text with the stated requirements. Return only differences and cite each line.\n\n' + license;
  const meta = {schema:'skill-contribution/v1',name:'demo',authors:['Example'],maintainers:['example'],license:'MIT',upstream:null};
  function put(dir, changes = {}) {
    for (const [file, value] of Object.entries({
      'SKILL.md':skill, 'metadata.yaml':JSON.stringify(meta), LICENSE:license, ...changes,
    })) if (value !== null) write(dir + '/' + file, value);
  }
  function commit(stage = true) {
    if (stage) git('add','-A');
    git('-c','user.name=Test','-c','user.email=test@example.invalid','-c','commit.gpgsign=false','commit','-qm','test');
    return git('rev-parse','HEAD');
  }
  return {root,git,write,skill,license,meta,put,commit};
}

const dir = 'skills/example/demo';
test('bind file, metadata and license evidence to the Git commit, independent of the worktree', t => {
  const r = repo(t);
  r.put(dir);
  const first = r.commit();
  const a = snapshot(r.root, first);
  assert.equal(a.entries.length,1);
  assert.equal(a.entries[0].blob,r.git('rev-parse',first+':'+dir+'/SKILL.md'));
  r.write(dir+'/SKILL.md', r.skill.replace('Compare', 'Carefully compare'));
  assert.deepEqual(snapshot(r.root,first),a);
  const b = snapshot(r.root,r.commit());
  assert.notEqual(a.entries[0].package_digest,b.entries[0].package_digest);
  r.write(dir+'/LICENSE',r.license.replaceAll('\n', '\r\n'));
  const c = snapshot(r.root,r.commit());
  assert.equal(c.entries[0].package_digest,b.entries[0].package_digest);
  assert.notEqual(c.entries[0].license_sha256,b.entries[0].license_sha256);
  assert.notEqual(c.commit,b.commit);
  r.write(dir+'/metadata.yaml', JSON.stringify({...r.meta, authors:['Other Author']}));
  const d = snapshot(r.root,r.commit());
  assert.notEqual(c.entries[0].metadata_sha256,d.entries[0].metadata_sha256);
  assert.equal(c.entries[0].package_digest,d.entries[0].package_digest);
  assert.equal(c.entries[0].license_sha256,d.entries[0].license_sha256);
  assert.throws(()=>snapshot(r.root,'main'), /full commit/);
});

test('accept complete MIT terms with wrapped lines and an identifiable holder', t => {
  const r = repo(t);
  const notice = license.replace('(c) 2025 Example Authors', '© 2024 測試作者');
  r.put(dir, {
    LICENSE: notice.replace('Permission is', 'Permission\nis'),
    'SKILL.md': r.skill.replace(license, notice).replaceAll('\n', '\r\n'),
  });
  assert.equal(snapshot(r.root,r.commit()).entries.length,1);
});

test('reject fake, amended, incomplete and unsupported license evidence', t => {
  const r = repo(t);
  const cases = [
    ['Not a license. '.repeat(10), /copyright/],
    [license.replace('2025', '0000'), /year/],
    [license.replace('2025', '9999'), /year/],
    [license.replace('Example Authors', '<your name>'), /holder/],
    [license.replace('Example Authors', 'TBD'), /holder/],
    [license.replace('Example Authors', ''), /notice/],
    [license.replace('permission notice', 'other notice'), /license text/],
    [license.replace('sell', 'rent'), /license text/],
    [license.split('THE SOFTWARE IS PROVIDED')[0], /license text/],
    [license+'Additional terms apply.', /license text/],
  ];
  for (const [bad, error] of cases) {
    r.put(dir, {LICENSE:bad, 'SKILL.md':r.skill.replace(license, bad)});
    assert.throws(()=>snapshot(r.root,r.commit()), error);
  }
  for (const [id,error] of [['Apache-2.0', /Apache-2.0/], ['MIT-0', /unsupported/]]) {
    r.put(dir, {
      'metadata.yaml': JSON.stringify({...r.meta, license:id}),
      'SKILL.md': r.skill.replace('license: MIT', 'license: '+id),
    });
    assert.throws(()=>snapshot(r.root,r.commit()),error);
  }
});

test('single-file MIT delivery must include the matching license after real instructions', t => {
  const r = repo(t);
  for (const [body,error] of [
    [r.skill.replace(license, ''), /missing MIT footer/],
    [r.skill.replace('Example Authors', 'Different Holder'), /footer mismatch/],
    [r.skill.replace('sell', 'rent'), /footer mismatch/],
    [r.skill.replace(/^Compare.*$/m, 'Too short.'), /instructions/],
    [r.skill+'More instructions', /footer mismatch/],
  ]) {
    r.put(dir, {'SKILL.md':body});
    assert.throws(()=>snapshot(r.root,r.commit()),error);
  }
});

test('reject unsafe or incomplete contribution records', t => {
  const r = repo(t);
  const cases = [
    [{ LICENSE:null }, /incomplete/],
    [{ LICENSE:'MIT' }, /license evidence/],
    [{ 'metadata.yaml':JSON.stringify({...r.meta,approved:true}) }, /fields/],
    [{ 'metadata.yaml':JSON.stringify({...r.meta,upstream:{}}) }, /upstream/],
    [{ 'metadata.yaml':JSON.stringify({...r.meta,maintainers:[]}) }, /attribution/],
    [{ 'metadata.yaml':'name: demo\nname: other' }, /invalid YAML/],
    [{ 'SKILL.md':r.skill.replace('MIT','Apache-2.0') }, /mismatch/],
    [{ 'SKILL.md':r.skill+'\npassword: PLACEHOLDER_ONLY' }, /credential/],
    [{ 'SKILL.md':r.skill+'\n npm install package' }, /executable/],
    [{ 'SKILL.md':r.skill.replace('license:', 'allowed-tools: Shell\nlicense:') }, /capability/],
    [{ 'SKILL.md':Buffer.from([255]) }, /invalid text/],
    [{ 'scripts/run.sh':'exit 0' }, /path/],
  ];
  for (const [changes,pattern] of cases) {
    r.put(dir,changes);
    assert.throws(()=>snapshot(r.root,r.commit()),pattern);
  }
});
test('reject duplicate content, unsafe paths and non-regular files', t => {
  const r = repo(t);
  r.put(dir);
  r.put('skills/another/demo');
  assert.throws(()=>snapshot(r.root,r.commit()), /duplicate/);
  r.put('skills/bad_slug/demo');
  assert.throws(()=>snapshot(r.root,r.commit()), /path/);
});

test('reject executables, symlinks, misplaced files and tree ids', t => {
  const r = repo(t);
  r.put(dir);
  r.commit();
  r.git('update-index','--chmod=+x',dir+'/SKILL.md');
  assert.throws(()=>snapshot(r.root,r.commit(false)), /executables/);
  r.git('update-index','--chmod=-x',dir+'/SKILL.md');
  assert.throws(()=>snapshot(r.root,r.git('write-tree')), /not a commit/);
  r.write('misplaced/SKILL.md', r.skill);
  assert.throws(()=>snapshot(r.root,r.commit()), /path/);
  symlinkSync('README.md',join(r.root,'LINK'));
  assert.throws(()=>snapshot(r.root,r.commit()), /links/);
});
test('the trusted workflow never checks out a contribution or grants the checker write access', () => {
  const jobs = parse(readFileSync(new URL('../.github/workflows/contribution.yml',import.meta.url),'utf8')).jobs;
  assert.deepEqual(jobs.inspect.permissions,{contents:'read'});
  assert.deepEqual(jobs.report.permissions,{statuses:'write'});
  assert.deepEqual(jobs.inspect.steps.filter(s=>s.uses?.startsWith('actions/checkout')).map(s=>s.with.ref),
    ['${{ github.event.pull_request.base.sha }}']);
  assert.equal(jobs.report.steps.length,1);
  assert.match(jobs.report.steps[0].run,/statuses\/\$HEAD_SHA/);
});
