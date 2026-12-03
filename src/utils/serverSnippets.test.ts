import test from 'node:test';
import assert from 'node:assert/strict';
import { generateServerSnippet } from './serverSnippets';

test('generateServerSnippet emits strictly temporary 302 rules across platforms', () => {
  const dest = 'https://usuario.github.io/mantenimiento/?site=demo.com';

  const nginx = generateServerSnippet('nginx', dest, 'demo.com');
  assert.match(nginx.code, /return 302 https:\/\/usuario\.github\.io\/mantenimiento\/\?site=demo\.com;/);

  const cloudflare = generateServerSnippet('cloudflare', dest, 'demo.com');
  assert.match(cloudflare.code, /302/);

  const apache = generateServerSnippet('apache', dest, 'demo.com');
  assert.match(apache.code, /\[R=302,L\]/);

  const vercel = generateServerSnippet('vercel', dest, 'demo.com');
  assert.match(vercel.code, /"permanent": false/);

  const netlify = generateServerSnippet('netlify', dest, 'demo.com');
  assert.match(netlify.code, /302!/);
});
