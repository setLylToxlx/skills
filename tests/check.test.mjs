import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { symlinkSync, mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { parse } from 'yaml';
import { snapshot } from '../scripts/check.mjs';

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
    'Compare the supplied text with the stated requirements. Return only differences and cite each line.';
  const license = 'Test license evidence, for parser validation only. '.repeat(3);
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
  r.write(dir+'/SKILL.md', r.skill+' Changed.');
  assert.deepEqual(snapshot(r.root,first),a);
  const b = snapshot(r.root,r.commit());
  assert.notEqual(a.entries[0].package_digest,b.entries[0].package_digest);
  r.write(dir+'/LICENSE',r.license+' New text.');
  const c = snapshot(r.root,r.commit());
  assert.equal(c.entries[0].package_digest,b.entries[0].package_digest);
  assert.notEqual(c.entries[0].license_sha256,b.entries[0].license_sha256);
  assert.notEqual(c.commit,b.commit);
  assert.throws(()=>snapshot(r.root,'main'), /full commit/);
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
