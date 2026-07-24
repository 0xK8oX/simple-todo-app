const { test, describe } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

describe('static files', () => {
  test('index.html exists and contains required elements', () => {
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    assert.ok(html.includes('id="todo-form"'));
    assert.ok(html.includes('id="todo-input"'));
    assert.ok(html.includes('id="todo-list"'));
    assert.ok(html.includes('app.js'));
    assert.ok(html.includes('styles.css'));
  });

  test('app.js exists and contains core functions', () => {
    const js = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
    assert.ok(js.includes('function addTodo'));
    assert.ok(js.includes('function toggleTodo'));
    assert.ok(js.includes('function deleteTodo'));
    assert.ok(js.includes('localStorage'));
    assert.ok(js.includes('crypto.randomUUID'));
  });

  test('styles.css exists', () => {
    const css = fs.readFileSync(path.join(__dirname, '..', 'styles.css'), 'utf8');
    assert.ok(css.length > 0);
  });
});
