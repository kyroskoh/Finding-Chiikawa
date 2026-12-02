import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname, '..');
const html = fs.readFileSync(path.join(root, 'dist/index.html'), 'utf8');
const source = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const assets = ['characters', 'station', 'waterpark', 'nightmarket', 'departmentstore', 'skiresort'];

async function game() {
  const context2d = new Proxy({}, { get: (object, key) => object[key] ?? (() => {}), set: (object, key, value) => (object[key] = value, true) });
  const elements = new Map();
  function element(id = '') {
    return {
      id, style: {}, textContent: '', innerHTML: '', clientWidth: 800, clientHeight: 600,
      classList: { toggle() {}, add() {}, remove() {} },
      firstChild: { getContext: () => context2d },
      append(node) { elements.set(node.id, node); },
      add() {}, getContext: () => context2d,
      setPointerCapture() {},
      getBoundingClientRect() { return { left: 0, top: 0, width: this.clientWidth, height: this.clientHeight }; },
      showModal() { this.open = true; }, close() { this.open = false; }, open: false,
    };
  }
  const document = {
    getElementById(id) { if (!elements.has(id)) elements.set(id, element(id)); return elements.get(id); },
    querySelector: () => element(), createElement: () => element(),
  };
  const sandbox = {
    document, devicePixelRatio: 1,
    Image: class { complete = true; naturalWidth = 1536; },
    Option: class {}, ResizeObserver: class { observe() {} },
    setInterval() {}, setTimeout() {}, clearTimeout() {}, console,
  };
  sandbox.window = sandbox;
  const context = vm.createContext(sandbox);
  vm.runInContext(source, context);
  await new Promise(setImmediate);
  return {
    run: code => vm.runInContext(code, context),
    json: code => JSON.parse(vm.runInContext(`JSON.stringify(${code})`, context)),
    elements,
  };
}

test('artwork files are valid PNGs and scene aspect ratios match the canvas', () => {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  for (const name of assets) {
    const bytes = fs.readFileSync(path.join(root, `dist/${name}.png`));
    assert.ok(bytes.subarray(0, 8).equals(signature), `${name} PNG signature`);
    assert.equal(bytes.toString('ascii', 12, 16), 'IHDR');
    assert.ok(bytes.length > 1000);
    if (name !== 'characters') assert.equal(bytes.readUInt32BE(16) / bytes.readUInt32BE(20), 1.5);
  }
});

test('startup loads the station and contains local asset paths and author credit', async () => {
  const g = await game();
  assert.equal(g.elements.get('levelname').textContent, 'Grand Central Station');
  assert.equal(g.run('targets.length'), 3);
  assert.match(html, /Made with ❤️ by/);
  assert.match(html, /https:\/\/github.com\/kyroskoh/);
  assert.doesNotMatch(source, /(?:src\s*=\s*|\.src\s*=\s*)['"]https?:/);
  for (const name of assets) assert.ok(source.includes(name), `${name} asset reference`);
});

test('all five levels have exactly three unique targets within mapped crowd zones', async () => {
  const g = await game();
  for (let level = 0; level < 5; level++) {
    g.run(`level=${level};start()`);
    assert.ok(g.run('people.length') > 100);
    assert.equal(g.run('targets.length'), 3);
    assert.equal(g.run('new Set(targets.map(p=>p.id)).size'), 3);
    assert.equal(g.run('targets.every(p=>people.includes(p)&&people.filter(q=>key(q)===key(p)).length===1)'), true);
    assert.equal(g.run('people.every(p=>crowdZones[level].some(poly=>inPolygon(p.x/W,p.y/H,poly))||(level===1&&waterZones.some(poly=>inPolygon(p.x/W,p.y/H,poly))))'), true);
    assert.equal(g.run('targets.every(p=>p.x>0&&p.x<W&&p.y>0&&p.y<H)'), true);
  }
});

test('touch-style clicks find each target, score once and finish the level', async () => {
  const g = await game();
  for (let i = 0; i < 3; i++) {
    g.run(`{const p=targets[${i}],ev={pointerId:1,clientX:ox+p.x*scale,clientY:oy+(p.y-5)*scale,preventDefault(){}};canvas.onpointerdown(ev);canvas.onpointerup(ev)}`);
    assert.equal(g.run('found.size'), i + 1);
  }
  assert.ok(g.run('score') > 0);
  assert.equal(g.elements.get('modal').open, true);
  const before = g.run('score');
  g.run(`{const p=targets[0],ev={pointerId:1,clientX:ox+p.x*scale,clientY:oy+(p.y-5)*scale,preventDefault(){}};canvas.onpointerdown(ev);canvas.onpointerup(ev)}`);
  assert.equal(g.run('score'), before);
});

test('hints cost points, skip found targets and stop after three uses', async () => {
  const g = await game();
  g.run('score=200;found.add(0);update();');
  g.elements.get('hint').onclick();
  assert.equal(g.run('hintId'), 1);
  assert.equal(g.run('hints'), 2);
  assert.equal(g.run('score'), 150);
  g.elements.get('hint').onclick();
  g.elements.get('hint').onclick();
  g.elements.get('hint').onclick();
  assert.equal(g.run('hints'), 0);
  assert.equal(g.run('score'), 50);
  assert.equal(g.elements.get('hint').disabled, true);
});

test('panning centers a fitted axis and stops at zoomed map edges', async () => {
  const g = await game();
  g.run('fit();ox=9000;oy=-9000;clampPan()');
  assert.equal(g.run('ox'), 0);
  assert.equal(g.run('oy'), g.run('(canvas.clientHeight-H*scale)/2'));
  g.run('scale=1;ox=9000;oy=-9000;clampPan()');
  assert.deepEqual(g.json('[ox,oy]'), [0, -800]);
  g.run('ox=-9000;oy=9000;clampPan()');
  assert.deepEqual(g.json('[ox,oy]'), [-1300, 0]);
  g.run('zoom(100)');
  assert.equal(g.run('scale'), g.run('fitScale*5'));
  g.run('zoom(.00001)');
  assert.equal(g.run('scale'), g.run('fitScale'));
});

test('dragging does not count as a guess; pointer cancellation releases the drag', async () => {
  const g = await game();
  g.run('score=200;canvas.onpointerdown({pointerId:1,clientX:100,clientY:100,preventDefault(){}});canvas.onpointermove({pointerId:1,clientX:700,clientY:500});canvas.onpointerup({pointerId:1,clientX:700,clientY:500})');
  assert.equal(g.run('score'), 200);
  assert.equal(g.run('found.size'), 0);
  g.run('canvas.onpointerdown({pointerId:1,clientX:100,clientY:100,preventDefault(){}});canvas.onpointercancel()');
  assert.equal(g.run('pointer'), null);
});

test('resizing preserves relative zoom while reapplying scene bounds', async () => {
  const g = await game();
  g.run('zoom(2);canvas.clientWidth=360;canvas.clientHeight=480;resize()');
  assert.equal(g.run('scale/fitScale'), 2);
  assert.equal(g.run('canvas.width'), 360);
  assert.equal(g.run('canvas.height'), 480);
  assert.equal(g.run('oy'), g.run('(480-H*scale)/2'));
});

test('pause blocks guesses and hints; restart resets the round', async () => {
  const g = await game();
  g.elements.get('pause').onclick();
  assert.equal(g.run('paused'), true);
  g.elements.get('hint').onclick();
  assert.equal(g.run('hints'), 3);
  g.run('canvas.onpointerdown({pointerId:1,clientX:100,clientY:100,preventDefault(){}})');
  assert.equal(g.run('pointer'), null);
  g.run('score=800;seconds=90;hints=1;found.add(0)');
  g.elements.get('restart').onclick();
  assert.deepEqual(g.json('[score,seconds,hints,found.size,paused]'), [0, 0, 3, 0, false]);
  assert.equal(g.run('scale'), g.run('fitScale'));
});
