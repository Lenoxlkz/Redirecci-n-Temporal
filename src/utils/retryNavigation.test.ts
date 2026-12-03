import test from 'node:test';
import assert from 'node:assert/strict';
import { getSafeRetryTarget } from './retryNavigation';

test('getSafeRetryTarget accepts external http and https referrers', () => {
  assert.equal(
    getSafeRetryTarget('https://mi-sitio.com/ruta', 'https://usuario.github.io'),
    'https://mi-sitio.com/ruta'
  );
  assert.equal(
    getSafeRetryTarget('http://localhost:8080/', 'https://usuario.github.io'),
    'http://localhost:8080/'
  );
});

test('getSafeRetryTarget rejects unsafe schemes and same-origin loops', () => {
  assert.equal(getSafeRetryTarget('javascript:alert(1)', 'https://usuario.github.io'), null);
  assert.equal(getSafeRetryTarget('data:text/html,hi', 'https://usuario.github.io'), null);
  assert.equal(getSafeRetryTarget('https://usuario.github.io/302/', 'https://usuario.github.io'), null);
  assert.equal(getSafeRetryTarget('', 'https://usuario.github.io'), null);
});
