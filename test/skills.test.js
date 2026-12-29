import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const root = new URL('../skills/', import.meta.url);
const names = readdirSync(root);
const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');

for (const name of names) {
  const text = readFileSync(new URL(`${name}/SKILL.md`, root), 'utf8');
  test(`${name}: an agent can load it and knows when to use it`, () => {
    const [, head, body] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    const field = (key) => head.match(new RegExp(`^${key}: (.+)$`, 'm'))?.[1];
    assert.equal(field('name'), name);
    assert.match(name, /^[a-z0-9-]{1,64}$/);
    assert.ok(field('description').length <= 1024);
    assert.match(field('description'), /\bUse (when|before|after|for)\b/);
    assert.match(body, /^## Steps$/m);
    assert.ok(body.split('\n').length < 80, 'too long, the agent reads all of it');
  });
  test(`${name}: is in the README`, () => assert.ok(readme.includes(`skills/${name}/SKILL.md`)));
}
