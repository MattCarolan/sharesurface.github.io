import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { countryNames, londonLive, regions } from '../src/regions.mjs';
import { industries } from '../src/industry-data.mjs';

const domain = 'https://sharesurface.com';
const read = relative => readFile(new URL('../dist/' + relative, import.meta.url),'utf8');
const sitemap = await read('sitemap.xml');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const html = new Map(await Promise.all(urls.map(async url => {
  const route = new URL(url).pathname;
  return [route,await read(route.slice(1)+'index.html')];
})));

test('the sitemap and text directory list each canonical page once',async () => {
  const index = await read('llms.txt');
  const references = [...index.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(match => match[1]);
  assert.equal(html.size, urls.length);
  assert.deepEqual(references.sort(), [...urls].sort());
  assert.ok(!html.has('/404.html'));
  assert.match(await read('404.html'), /name="robots" content="noindex"/);
  assert.ok((await read('robots.txt')).includes('Sitemap: '+domain+'/sitemap.xml'));
  for (const [route,text] of html) {
    assert.ok(text.includes(`<link rel="canonical" href="${domain}${route}">`),route);
    assert.doesNotMatch(text, /name="robots" content="noindex"/);
    const data = JSON.parse(text.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    const [page] = data['@graph'];
    assert.equal(page.url, domain+route);
    if (route === '/') {
      assert.ok(data['@graph'].some(entity => entity['@type']==='WebApplication' && entity.name==='ShareSurface'));
    } else {
      const trail = page.breadcrumb.itemListElement;
      assert.equal(trail.at(-1).item, page.url);
      assert.ok(trail.every(({item,position},i) => urls.includes(item) && position===i+1));
    }
  }
});

test('all pages are reachable by following ordinary links from home without scripts', () => {
  const reached = new Set(['/']);
  for (const route of reached) {
    for (const [,href] of html.get(route).matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
      const url = new URL(href,domain+route);
      if (url.origin === domain && html.has(url.pathname)) reached.add(url.pathname);
    }
  }
  assert.deepEqual([...html.keys()].filter(route => !reached.has(route)), []);
});

test('the security download mirrors each displayed answer and reference',async () => {
  const trust = html.get('/trust/');
  const csv = await read('trust/security-questionnaire.csv');
  const rows = csv.trim().split(/\r?\n/).slice(1);
  assert.equal(rows.length, [...trust.matchAll(/<h3>/g)].length);
  assert.ok(rows.length >= 16);
  for (const row of rows) {
    const [,question,answer,reference] = row.slice(1,-1).split('","').map(value => value.replaceAll('""','"'));
    assert.ok(trust.includes(`<h3>${question}</h3><p>${answer}</p>`),question);
    assert.ok(trust.includes(`href="${reference.replace(domain,'')}"`),reference);
  }
});

test('all six industries have direct homepage links and distinct shared Surfaces', () => {
  const main = html.get('/').match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  const targets = ['accounting', 'architecture-engineering', 'consulting', 'creative-agencies', 'financial-advisors', 'law-firms'];
  assert.deepEqual(industries.map(item => item.slug).sort(), targets);
  const sets = new Set();
  for (const {slug, set, project, tag, brand, audienceLabel, files} of industries) {
    const route = '/industries/' + slug + '/';
    const body = html.get(route);
    assert.ok(main.includes(`href="${route}"`), route);
    assert.ok(html.get('/industries/').includes(`href="${route}"`));
    for (const label of [set, project, tag, brand, audienceLabel, ...files]) {
      assert.ok(body.includes(label), route + ' missing ' + label);
    }
    assert.ok(body.includes('href="/trust/"'));
    sets.add(files.join());
  }
  assert.equal(sets.size,industries.length);
});

test('a shared Surface shows the files matching both tags before any edits', () => {
  const routes = ['/', '/features/surfaces/', '/features/portals/', ...industries.map(item => '/industries/' + item.slug + '/')];
  const tags = fragment => [...fragment.matchAll(/class="file-tag [^"]+">([^<]+)</g)].map(m => m[1]);
  for (const route of routes) {
    const body = html.get(route);
    const sample = body.match(/class="surface-example"[\s\S]*?<\/dialog>/)?.[0];
    assert.ok(sample, route);
    assert.match(sample, /class="live-audience">Shared with [^<]+</, route);
    assert.doesNotMatch(body, /portal-byline|Shared with ShareSurface/i, route);
    assert.doesNotMatch(sample, /type="checkbox"/, route);
    assert.match(sample, /class="brand-choices"/, route);
    assert.match(sample, /value="save">Save tags</, route);
    assert.equal(sample.includes('class="freeze-compare"'), route === '/features/surfaces/', route);

    const rule = tags(sample.split('class="surface-rule"')[1].split('</div>')[0]);
    assert.ok(sample.indexOf('class="file-hint"') < sample.indexOf('class="source-files"'), route);
    assert.equal(tags(sample.split('class="team-rule"')[1].split('</div>')[0])[0],rule[0],route);
    assert.equal(new Set(rule).size, 2, route);
    const rows = sample.split('class="client-files"')[0].split('class="source-file"').slice(1);
    assert.equal(rows.length, 3, route);
    const client = sample.split('class="client-output"')[1].split('class="link-state"')[0];
    for (const [index, row] of rows.entries()) {
      const file = row.match(/class="file-name">([^<]+)</)[1];
      assert.ok(row.includes(`aria-label="Edit tags for ${file}"`), route);
      const fileTags = tags(row);
      const matches = rule.every(tag => fileTags.includes(tag));
      assert.equal(matches, index === 0, route + ' tag match for ' + file);
      assert.equal(client.includes(file), matches, route + ' initial client access to ' + file);
    }
  }
});

test('workspace security controls and their limits are available without client-side scripts', () => {
  const guide = html.get('/security/center/');
  const trust = html.get('/trust/');
  for (const id of ['mfa', 'domains', 'policies', 'audit', 'holds']) {
    assert.ok(guide.includes('id="' + id + '"'));
    assert.ok(trust.includes('href="/security/center/#' + id + '"'));
  }
  for (const phrase of ['passkey', 'CSV', 'JSON', 'legal hold', 'immutable archive', 'provider lifecycle']) {
    assert.ok(guide.includes(phrase));
    assert.ok(trust.includes(phrase));
  }
});

test('managed regions and rollout status stay in sync across public references',async () => {
  const storage = html.get('/storage/');
  for (const [,name,places] of regions) {
    assert.ok(storage.includes(`<strong>${name}</strong>`));
    assert.ok(places.every(place => storage.includes(place)));
  }
  for (const text of [html.get('/help/'),html.get('/trust/'),await read('trust/security-questionnaire.csv')]) {
    assert.ok(text.includes(countryNames));
    assert.equal(text.includes('United Kingdom'),londonLive);
  }
  assert.equal(storage.includes('London'),londonLive);
});
