import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { countryNames, londonLive, regions } from '../src/regions.mjs';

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

test('each industry has a specific handover and its own working example markup', () => {
  const examples = [...html].filter(([route]) => /^\/industries\/.+\/$/.test(route));
  assert.ok(examples.length >= 6);
  const sets = new Set();
  for (const [route,body] of examples) {
    assert.ok(html.get('/industries/').includes(`href="${route}"`));
    const files = [...body.matchAll(/<input type="checkbox"[^>]*value="([^"]+)"/g)].map(([,file]) => file);
    assert.equal(files.length,3);
    assert.ok(body.includes(`aria-atomic="true">${files[0]}</p>`));
    assert.ok(body.includes('href="/trust/"'));
    sets.add(files.join());
  }
  assert.equal(sets.size,examples.length);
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
