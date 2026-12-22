const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');

test('About stays concise and states brand vs ISC legal name', () => {
  const section = html.slice(html.indexOf('id="about"'), html.indexOf('id="contact"'));
  const paragraphs = [...section.matchAll(/<p class="about-copy">([^<]+)<\/p>/g)].map(match => match[1].replaceAll('&amp;', '&'));
  assert.equal(paragraphs.length, 2);
  assert.match(paragraphs[0], /Illicit Corporation \(incorporated in Saskatchewan as Illicit Interactive Corporation\)/);
  assert.match(paragraphs[0], /Saskatoon/);
  assert.match(paragraphs[1], /Overwolf/);
  assert.match(paragraphs[1], /Ex Corp \(XPlay\)/);
  assert.match(paragraphs[1], /Klaus Veen's Treason/);
  assert.match(html, /\.about-copy \+ \.about-copy \{ margin-top:16px; \}/);
});
