import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { features } from '../src/features.mjs';
import { industries } from '../src/industry-data.mjs';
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
  assert.match(home, /<option value="snapshot">Frozen selection<\/option>/);
});

test('storage leads, then a file can appear on the team and client Surfaces', () => {
  const hero = home.match(/<section class="hero"[^>]*>([\s\S]*?)<\/section>/)[1];
  const example = home.split('id="how-it-works"')[1].split('id="industries"')[0];
  assert.match(hero,/Store files anywhere\./);
  assert.doesNotMatch(hero,/\bproject\b|live Surface/i);
  assert.ok(home.indexOf('data-highlight="storage"') < home.indexOf('data-highlight="surfaces"'));
  assert.match(hero,/spread across countries, servers and cloud providers, yet working with them feels like using a single drive\./);
  assert.match(hero,/Stay in complete control\./);
  assert.doesNotMatch(hero,/our cloud|and ours/i);
  const accounting = industries.find(item => item.slug === 'accounting');
  assert.match(example, /class="surface-example"/);
  assert.ok(example.includes(accounting.brand));
  assert.ok(example.includes(accounting.files[1]));
  assert.match(hero, /href="https:\/\/app\.sharesurface\.com\/apply\.html"/);
  assert.ok(home.indexOf('data-highlight="storage"') < home.indexOf('data-highlight="ai"'));
});

test('the platform strip groups own hardware and cloud providers and links to Storage', async () => {
  const strip = home.split('id="deployment"')[1].split('</section>')[0];
  assert.match(strip,/href="\/storage\/"/);
  assert.doesNotMatch(strip,/cloudflare|embeds on|features\/embedding/i);
  const [hardware,cloud] = strip.split('>Cloud</span>');
  const logos = group => [...group.matchAll(/\/images\/deployment\/([\w-]+)\.svg/g)].map(match => match[1]);
  assert.match(hardware,/>Own hardware<\/span>/);
  assert.deepEqual(logos(hardware),['windows','apple','macos']);
  assert.deepEqual(logos(cloud),['aws','azure','google-cloud','oracle','alibaba-cloud','ibm-cloud']);
  assert.doesNotMatch(strip,/ShareSurface|wordmark|regions|countries|virtual machines|object storage|<details/i);
  const guide = await output('storage/index.html');
  assert.match(guide,/Windows virtual machine[\s\S]*?Google Cloud, Oracle Cloud, Alibaba Cloud or IBM Cloud/);
  assert.match(guide,/Amazon S3 buckets and Microsoft Azure Blob Storage containers/);
});

test('the homepage links to all four built-in editing and signing tools', () => {
  const tools = home.match(/<section[^>]*id="docs"[^>]*>([\s\S]*?)<\/section>/)[1];
  for (const tool of ['docs', 'spreadsheets', 'images', 'sign']) {
    assert.ok(tools.includes(`href="/features/${tool}/"`), tool);
  }
});

test('the opening illustration has three selectable file locations', () => {
  const labels = [...home.matchAll(/<label for="(pin-[a-z]+)"/g)].map(match => match[1]);
  assert.equal(new Set(labels).size, 3);
  for (const id of labels) assert.ok(home.includes('id="'+id+'" name="location-example"'));
  assert.equal(home.match(/class="pin-note"/g).length,3);
  assert.equal(home.match(/name="location-example"[^>]+ checked/g).length,1);
  assert.match(home,/folder-story\.webp/);
});

test('the five feature choices lead to five distinct interactive examples', () => {
  for (const key of ['sharing','ai','automations','ransomware','security']) {
    const control = home.split('data-show="'+key+'"')[1].split('>')[0];
    assert.ok(control.includes('aria-controls="story-'+key+'"'));
    assert.ok(home.includes('id="story-'+key+'" role="region" aria-labelledby="show-'+key+'"'));
  }
});

test('the industry gallery and individual covers use the same artwork', async () => {
  const overview = await output('industries/index.html');
  for (const {slug} of industries) {
    const picture = 'data-field="'+slug+'"';
    for (const page of [home,overview,await output('industries/'+slug+'/index.html')]) {
      assert.ok(page.includes(picture), slug);
    }
  }
});

test('the captioned tour and transcript tell the same story on both entry points', async () => {
  const vtt = (await output('media/walkthrough.vtt')).replaceAll('\r\n','\n');
  const cues = vtt.trim().split(/\n\n+/).slice(1);
  assert.match(cues[0], /^00:00:00\.000/);
  assert.match(cues.at(-1), /--> 00:00:30\.000/);
  const text = cues.map(cue => cue.split('\n').slice(1).join(' ')).join(' ');
  for (const body of [home, await output('guides/index.html')]) {
    assert.match(body, /<track default kind="captions"/);
    assert.ok(body.includes('<summary>Read transcript</summary><p>'+text+'</p>'));
    for (const label of ['Amazon S3','Azure Blob','Harbour','Cash flow.pdf','Reconciliation.xlsx']) {
      assert.ok(text.includes(label), label);
    }
  }
});

test('the AI and upload examples start with identical permissions and rules on both pages', async () => {
  for (const key of ['ai','automations']) {
    const example = page => page.split('data-workflow="'+key+'">')[1].split('class="wf-result"')[0];
    const widget = example(home);
    assert.equal(widget,example(await output('features/'+key+'/index.html')));
    if (key === 'ai') {
      assert.match(widget, /checked>Purchasing policies/);
      assert.match(widget, /checkbox">Supplier terms/);
      assert.match(widget,/Interviews.txt stays outside/);
      assert.match(widget,/Read-only/);
    } else {
      assert.equal(widget.match(/value="suggest" selected/g)?.length,2);
      assert.match(widget,/Automatically rename/);
      assert.match(widget,/Automatically tag/);
    }
  }
});

test('the recovery example has different available files at different restore points', () => {
  const recovery = home.split('data-recovery-example')[1].split('</article>')[0];
  const times = [...recovery.matchAll(/name="recovery-time" value="(\d\d:\d\d)"/g)].map(m => m[1]);
  const histories = [...recovery.matchAll(/data-saves="([^"]+)"/g)].map(m => m[1].split(' '));
  assert.ok(times.length > 1 && histories.length > 1);
  const counts = times.map(time => histories.filter(saves => saves.some(saved => saved <= time)).length);
  assert.ok(new Set(counts).size > 1);
  assert.match(recovery, /<button type="button">Restore sample files<\/button>/);
});

test('the security example pairs a restricted file with audit and block policies', () => {
  const policy = home.split('data-policy-example')[1].split('</article>')[0];
  assert.match(policy, /name="sample-policy" value="audit"/);
  assert.match(policy, /name="sample-policy" value="block" checked/);
  assert.match(policy, /Restricted/);
  assert.match(policy, /<summary>[^<]*audit history/i);
  assert.match(policy, /role="status"/);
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
