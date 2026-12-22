const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');

test('About states brand vs ISC incorporated legal name and current studio scope', () => {
  const section = html.slice(html.indexOf('id="about"'), html.indexOf('id="contact"'));
  const paragraphs = [...section.matchAll(/<p class="about-copy">([^<]+)<\/p>/g)].map(match => match[1].replaceAll('&amp;', '&'));
  assert.equal(paragraphs.length, 3);
  assert.match(paragraphs[0], /Illicit Corporation \(incorporated in Saskatchewan as Illicit Interactive Corporation\)/);
  assert.match(paragraphs[0], /Métis-founded independent research & development lab in Saskatoon, Saskatchewan, Canada/);
  assert.match(paragraphs[1], /Overwolf \(Tebex, NitroPay, CurseForge\)/);
  assert.match(paragraphs[1], /Ex Corp \(CS Money, Scope, XPlay\)/);
  assert.match(paragraphs[1], /Klaus Veen's Treason/);
  assert.match(paragraphs[2], /Omerta Chat/);
  assert.match(paragraphs[2], /Вандам\(e\)баш/);
  assert.match(paragraphs[2], /Midnight Eight & Moving Day/);
  assert.match(paragraphs[2], /LockLink/);
  assert.match(html, /\.about-copy \+ \.about-copy \{ margin-top:18px; \}/);
});
