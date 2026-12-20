import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { features } from '../src/features.mjs';
import { groups } from '../src/showcase.mjs';

const output = file => readFile(new URL('../dist/' + file, import.meta.url), 'utf8');
const home = await output('index.html');

test('the eight homepage priorities lead to working product pages with no script dependency', () => {
  const priorities = new Map([
    ['surfaces','/features/surfaces/'], ['storage','/storage/'], ['portals','/features/portals/'],
    ['sharing','/features/sharing/'], ['ai','/features/ai/'], ['automations','/features/automations/'],
    ['ransomware','/features/ransomware/'], ['security','/security/center/']
  ]);
  const highlights = [...home.matchAll(/data-highlight="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(highlights.sort(), [...priorities.keys()].sort());
  for (const [key,href] of priorities) {
    const part = home.split('data-highlight="'+key+'"')[1].split('data-highlight=')[0];
    assert.ok(part.includes('href="'+href+'"'), key);
  }
  for (const text of ['Windows File Explorer','For yourself','For your team','Across organisations','Live','Snapshot']) {
    assert.ok(home.includes(text),text);
  }
});

test('the grouped directory exposes every feature exactly once', async () => {
  const directory = (await output('features/index.html')).split('id="feature-results"')[1].split('class="feature-empty"')[0];
  assert.deepEqual(groups.flatMap(([, ,keys]) => keys).sort(), Object.keys(features).sort());
  const paths = [...directory.matchAll(/href="\/features\/([^/]+)\/"/g)].map(m => m[1]);
  assert.deepEqual(paths.sort(), Object.keys(features).sort());
});

test('both migrations describe the same repeat and scheduling options', async () => {
  for (const source of ['onedrive','google-drive']) {
    const detail = await output('features/'+source+'/index.html');
    assert.ok(home.includes('href="/features/'+source+'/"'));
    for (const text of ['Only new or changed files','Overwrite existing files','schedule one import','30 days']) {
      assert.ok(detail.includes(text),source+' '+text);
    }
  }
});

test('recovery coverage and limits stay consistent across product and trust pages', async () => {
  for (const file of ['index.html','features/ransomware/index.html','storage/index.html','security/center/index.html','trust/security-questionnaire.csv']) {
    const page = await output(file);
    assert.match(page,/ransomware/i);
    assert.match(page,/your own cloud/i);
    assert.match(page,/computer or server|computers or servers/i);
    assert.match(page,/history|versions/i);
    assert.doesNotMatch(page,/managed (?:storage|locations) only/i);
    assert.doesNotMatch(page,/\u2014|&(?:mdash|#8212|#x2014);|\b(?:preview|beta|coming soon)\b/i);
  }
});
