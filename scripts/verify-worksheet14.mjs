// Run against a local Edge/Chrome debugging session for visual checks.
import { mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

const endpoint = process.env.BROWSER_ENDPOINT || 'http://localhost:9327';
const targets = await (await fetch(endpoint + '/json/list')).json();
const target = targets.find((item) => item.type === 'page');
if (!target) throw new Error('No browser page available.');
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolveOpen, reject) => {
  socket.addEventListener('open', resolveOpen, { once: true });
  socket.addEventListener('error', reject, { once: true });
});
let id = 0;
const pending = new Map();
socket.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data);
  if (!message.id || !pending.has(message.id)) return;
  const { resolve: done, reject } = pending.get(message.id);
  pending.delete(message.id);
  if (message.error) reject(new Error(message.error.message));
  else done(message.result);
});
function send(method, params = {}) {
  return new Promise((resolveCall, reject) => {
    const key = ++id;
    pending.set(key, { resolve: resolveCall, reject });
    socket.send(JSON.stringify({ id: key, method, params }));
  });
}
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}
try {
  await mkdir('docs/worksheet14-evidence', { recursive: true });
  await send('Page.enable');
  await send('Page.navigate', { url: pathToFileURL(resolve('dist/worksheet14/index.html')).href });
  for (let attempt = 0; attempt < 50; attempt++) {
    if (await evaluate("Boolean(document.querySelector('[data-action=report]'))")) break;
    await new Promise((done) => setTimeout(done, 100));
  }
  for (const width of [375, 768, 1280, 1440]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
    const dimensions = await evaluate('({ viewport: innerWidth, document: document.documentElement.scrollWidth })');
    assert.ok(dimensions.document <= dimensions.viewport, JSON.stringify(dimensions));
    console.log(width + 'px: no horizontal overflow');
    if (width === 375 || width === 1280) {
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      await writeFile('docs/worksheet14-evidence/after-' + width + '.png', Buffer.from(shot.data, 'base64'));
    }
  }
  await evaluate("document.querySelector('[data-action=report]').click(); document.querySelector('#reportForm').requestSubmit()");
  assert.ok(await evaluate("Boolean(document.querySelector('.field-error'))"));
  await evaluate("document.querySelector('[name=item]').click(); document.querySelector('[name=category]').click()");
  const documentNode = await send('DOM.getDocument');
  const photoInput = await send('DOM.querySelector', { nodeId: documentNode.root.nodeId, selector: '#reportPhotos' });
  await send('DOM.setFileInputFiles', { nodeId: photoInput.nodeId, files: [resolve('docs/worksheet14-evidence/after-375.png')] });
  for (let attempt = 0; attempt < 50; attempt++) {
    if (await evaluate("Boolean(document.querySelector('.photo-tile'))")) break;
    await new Promise((done) => setTimeout(done, 100));
  }
  await evaluate("document.querySelector('#reportForm').requestSubmit()");
  await new Promise((done) => setTimeout(done, 700));
  assert.ok(await evaluate("Boolean(document.querySelector('.report-chat-card img'))"));
  await send('Page.reload');
  await new Promise((done) => setTimeout(done, 500));
  assert.ok(await evaluate("Boolean(document.querySelector('.report-status-card')) && JSON.parse(localStorage.getItem('shopeefood-worksheet14-after-v1')).report.photos.length === 1"));
  await evaluate("document.querySelector('[data-action=report]').click()");
  assert.ok(await evaluate("!document.querySelector('#reportForm')"));
  const deadline = await evaluate("JSON.parse(localStorage.getItem('shopeefood-worksheet14-after-v1')).deadline");
  await evaluate("document.querySelector('[data-action=fast-forward]').click()");
  assert.equal(await evaluate("JSON.parse(localStorage.getItem('shopeefood-worksheet14-after-v1')).deadline"), deadline - 300000);
  await evaluate("document.querySelector('[data-action=chat]').click(); document.querySelector('#chatText').value = 'Pesanan kurang satu.'; document.querySelector('#chatForm').requestSubmit()");
  assert.ok(await evaluate("document.querySelector('.chat-time-banner').textContent.includes('Sisa waktu chat:')"));
  await evaluate("state.deadline = Date.now() + 599000; renderChat()");
  assert.ok(await evaluate("Boolean(document.querySelector('.chat-time-banner.warning')) && !document.querySelector('.time-banner-warning').hidden"));
  await evaluate("state.deadline = Date.now() + 3000000; renderChat()");
  await new Promise((done) => setTimeout(done, 1300));
  assert.ok(await evaluate("Boolean(document.querySelector('.mine')) && Boolean(document.querySelector('.message-row:not(.mine)'))"));
  const chatDocument = await send('DOM.getDocument');
  const chatPhoto = await send('DOM.querySelector', { nodeId: chatDocument.root.nodeId, selector: '#chatPhoto' });
  await send('DOM.setFileInputFiles', { nodeId: chatPhoto.nodeId, files: [resolve('docs/worksheet14-evidence/after-375.png')] });
  for (let attempt = 0; attempt < 50; attempt++) {
    if (await evaluate("Boolean(document.querySelector('.chat-attachment-preview'))")) break;
    await new Promise((done) => setTimeout(done, 100));
  }
  await evaluate("document.querySelector('#chatForm').requestSubmit()");
  assert.ok(await evaluate("Boolean(document.querySelector('.mine .message-image'))"));
  await new Promise((done) => setTimeout(done, 1300));
  assert.ok(await evaluate("Boolean(document.querySelector('#chatForm'))"));
  await evaluate("document.querySelector('[data-action=call]').click()");
  assert.ok(await evaluate("Boolean(document.querySelector('[data-end-call]'))"));
  await evaluate("document.querySelector('[data-end-call]').click(); document.querySelector('[data-action=back]').click(); document.querySelector('[data-action=simulate-response]').click()");
  assert.equal(await evaluate("JSON.parse(localStorage.getItem('shopeefood-worksheet14-after-v1')).report.status"), 'Selesai / Teratasi');
  await evaluate("for (let i = 0; i < 9; i++) document.querySelector('[data-action=fast-forward]').click()");
  assert.ok(await evaluate("Boolean(document.querySelector('.chat-time-banner.warning')) && !document.querySelector('.time-banner-warning').hidden"));
  await evaluate("document.querySelector('[data-action=expire]').click()");
  assert.ok(await evaluate("Boolean(document.querySelector('.chat-time-banner.expired')) && document.querySelector('[data-timer]').textContent === '00:00'"));
  await evaluate("document.querySelector('[data-action=chat]').click()");
  assert.ok(await evaluate("Boolean(document.querySelector('.expired-panel')) && !document.querySelector('#chatForm')"));
  await evaluate("document.querySelector('[data-action=escalate]').click()");
  assert.ok(await evaluate("JSON.parse(localStorage.getItem('shopeefood-worksheet14-after-v1')).escalated"));
  await evaluate("document.querySelector('[data-action=back]').click(); document.querySelector('[data-action=reset]').click(); document.querySelector('[data-confirm-reset]').click()");
  console.log('Report validation, chat, call, expiration, escalation and reset: pass');
  await send('Page.navigate', { url: pathToFileURL(resolve('dist/index.html')).href });
  for (let attempt = 0; attempt < 50; attempt++) {
    if (await evaluate("Boolean(document.querySelector('.order-card'))")) break;
    await new Promise((done) => setTimeout(done, 100));
  }
  for (const width of [375, 1280]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    await writeFile('docs/worksheet14-evidence/before-' + width + '.png', Buffer.from(shot.data, 'base64'));
  }
} finally {
  socket.close();
}
