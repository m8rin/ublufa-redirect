const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const html = readFileSync(require('node:path').join(__dirname, 'index.html'), 'utf8');
const source = html.match(/<script>([\s\S]*?)<\/script>/)[1];

test('перенаправление сохраняет главную, матч, профиль, путь и параметры', () => {
  for (const route of ['/', '/#/game/1125790', '/#/player/%D0%B8%D0%B3%D1%80%D0%BE%D0%BA', '/?source=share#/team/example', '/some/path?x=1#part']) {
    const original = new URL(route, 'https://ublufa.ru');
    let redirected;
    vm.runInNewContext(source, { URL, location: { pathname: original.pathname, search: original.search, hash: original.hash, replace: value => { redirected = value; } } });
    assert.equal(redirected, 'https://highlights.ublufa.ru' + original.pathname + original.search + original.hash);
  }
});

test('адрес назначения всегда остаётся на домене хайлайтов', () => {
  let redirected;
  vm.runInNewContext(source, { URL, location: { pathname: '//example.com', search: '?next=https://example.com', hash: '#/game/1', replace: value => { redirected = value; } } });
  assert.equal(new URL(redirected).hostname, 'highlights.ublufa.ru');
});
