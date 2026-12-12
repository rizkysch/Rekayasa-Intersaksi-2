const { CHAT_WINDOW_MS, CATEGORIES, ORDER_ITEMS, createInitialState, formatRupiah, formatTimer, remainingMs, validateReport } = globalThis.ShopeeFoodDomain;

const STORAGE_KEY = 'shopeefood-resolution-v1';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const saved = JSON.parse(raw);
    if (saved.version !== 1 || !Number.isFinite(saved.deadline) || !Array.isArray(saved.messages)) return createInitialState();
    return saved;
  } catch {
    return createInitialState();
  }
}

let state = loadState();
let screen = 'order';
let modal = null;
let draft = { items: [], category: '', photos: [], note: '' };
let attachment = null;
let submitting = false;
let typing = false;
let toastTimer;
const app = document.querySelector('#app');
const modalRoot = document.querySelector('#modalRoot');
const toastNode = document.querySelector('#toast');

function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { showToast('Penyimpanan penuh. Hapus foto lama atau reset simulasi.', 'error'); }
}

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function showToast(message, kind = '') {
  toastNode.textContent = message;
  toastNode.className = `toast show ${kind}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastNode.className = 'toast'; }, 2800);
}

function statusLabel() {
  if (state.escalated) return ['Dieskalasi ke Pusat Bantuan', 'status-danger'];
  if (!state.report) return ['Belum ada laporan', 'status-info'];
  if (state.report.status === 'Selesai / Teratasi') return ['Selesai / Teratasi', 'status-success'];
  if (state.report.status === 'Sedang Diproses Restoran') return ['Sedang Diproses Restoran', 'status-info'];
  return ['Menunggu Respons Restoran', 'status-waiting'];
}

function timerClass(ms) { return ms <= 0 ? 'expired' : ms <= 10 * 60_000 ? 'warning' : ''; }

function renderOrder() {
  const left = remainingMs(state);
  const [label, statusClass] = statusLabel();
  app.innerHTML = `
    <div class="page-heading"><div class="eyebrow">Riwayat pesanan · Rincian</div><h1>Rincian Pesanan</h1><p class="subhead">Pesananmu telah diterima. Ada kendala? Kami bantu hubungkan langsung.</p></div>
    <section class="card order-card" aria-label="Ringkasan pesanan">
      <div class="restaurant-cover"><h2>Warung Sambal Ibu</h2></div>
      <div class="card-inner">
        <div class="order-meta"><span class="status-pill status-success">✓ Pesanan Selesai</span><span class="order-date">Diterima hari ini<br>12.42 WIB</span></div>
        <div class="items-list">${ORDER_ITEMS.map((item) => `<div class="menu-row"><div><div class="menu-name">${esc(item.name)}</div>${item.note ? `<div class="menu-note">Catatan: ${esc(item.note)}</div>` : ''}</div><span class="menu-qty">${item.qty}×</span></div>`).join('')}</div>
        <div class="order-total"><span>Total pesanan</span><span>${formatRupiah(54000)}</span></div>
      </div>
    </section>
    <section class="active-banner" aria-label="Jendela resolusi">
      <div class="clock-icon">◷</div><div class="banner-copy"><strong>${left > 0 ? 'Chat langsung tersedia' : 'Sesi chat telah berakhir'}</strong><span>${left > 0 ? 'Hubungi restoran dalam 60 menit setelah pesanan selesai.' : 'Kamu tetap dapat meminta bantuan melalui Pusat Bantuan.'}</span></div><span class="timer-pill ${timerClass(left)}" data-timer>${formatTimer(left)}</span>
    </section>
    <div class="action-stack"><button class="button button-primary" data-action="report" ${state.report ? 'aria-describedby="existing-report-note"' : ''}>⚠ Pesanan Kurang/Salah</button><button class="button button-secondary" data-action="chat">▤ Chat Restoran</button></div>
    ${state.report ? `<p id="existing-report-note" class="help-text" style="margin: -5px 0 12px">Laporan aktif sudah dibuat untuk pesanan ini. Kamu dapat melanjutkan di chat.</p>` : ''}
    ${state.report ? `<section class="card report-status-card"><div class="status-symbol">${state.escalated ? '!' : '◷'}</div><div class="report-status-copy"><strong>Status laporan</strong><span class="status-pill ${statusClass}" style="margin-top:5px">${esc(label)}</span><p>${state.report.items.map((id) => ORDER_ITEMS.find((item) => item.id === id)?.name).filter(Boolean).map(esc).join(', ')} · ${esc(state.report.category)}</p></div></section>` : ''}
    <div class="section-title-row"><h3>Rincian pembayaran</h3><span class="help-text">${formatRupiah(54000)}</span></div>
    <section class="card" style="padding:13px 16px"><div class="menu-row" style="padding-top:0"><span>Subtotal pesanan</span><span>${formatRupiah(47000)}</span></div><div class="menu-row" style="padding-bottom:0"><span>Ongkos kirim & biaya layanan</span><span>${formatRupiah(7000)}</span></div></section>
    <section class="card demo-card"><div class="demo-header"><h3>Kontrol simulasi</h3><span class="demo-tag">MODE PENGUJIAN</span></div><p>Uji alur waktu dan respons restoran. Data tersimpan di perangkat ini.</p><div class="demo-actions"><button class="button button-secondary" data-action="fast-forward">Percepat 5 menit</button><button class="button button-secondary" data-action="expire">Habiskan timer</button><button class="button button-secondary" data-action="simulate-response">Simulasi balasan restoran</button><button class="button button-quiet" data-action="reset">Reset simulasi</button></div></section>
  `;
  bindOrderActions();
}

function bindOrderActions() {
  app.querySelector('[data-action="report"]').addEventListener('click', () => {
    if (state.report) { showToast('Laporan untuk pesanan ini sudah aktif. Lanjutkan melalui chat.', 'error'); return; }
    if (remainingMs(state) <= 0) { showToast('Sesi chat telah berakhir. Kamu masih dapat membuka chat untuk eskalasi.', 'error'); return; }
    draft = { items: [], category: '', photos: [], note: '' };
    openModal('report');
  });
  app.querySelector('[data-action="chat"]').addEventListener('click', () => { screen = 'chat'; render(); });
  app.querySelector('[data-action="fast-forward"]').addEventListener('click', () => { state.deadline -= 5 * 60_000; persist(); render(); showToast('Timer dipercepat 5 menit.'); });
  app.querySelector('[data-action="expire"]').addEventListener('click', () => { state.deadline = Date.now(); persist(); render(); showToast('Timer berakhir. Input chat kini terkunci.'); });
  app.querySelector('[data-action="simulate-response"]').addEventListener('click', simulateRestaurantResponse);
  app.querySelector('[data-action="reset"]').addEventListener('click', () => openModal('reset'));
}

function reportSummaryMarkup() {
  if (!state.report) return '';
  const names = state.report.items.map((id) => ORDER_ITEMS.find((item) => item.id === id)?.name).filter(Boolean);
  return `<section class="report-chat-card"><h3>⚠ Ringkasan laporan pesanan</h3><p><strong>Item:</strong> ${names.map(esc).join(', ')}</p><p><strong>Kendala:</strong> ${esc(state.report.category)}</p>${state.report.note ? `<p><strong>Catatan:</strong> ${esc(state.report.note)}</p>` : ''}<p><strong>Status:</strong> ${esc(state.escalated ? 'Dieskalasi ke Pusat Bantuan' : state.report.status)}</p>${state.report.photos.length ? `<div class="report-photo-strip">${state.report.photos.map((photo) => `<img src="${photo.data}" alt="Bukti foto laporan">`).join('')}</div>` : ''}</section>`;
}

function messageMarkup(message) {
  if (message.sender === 'system') return '';
  const mine = message.sender === 'user';
  return `<div class="message-row ${mine ? 'mine' : ''}"><div class="message-bubble">${message.image ? `<img class="message-image" src="${message.image}" alt="Lampiran foto chat">` : ''}${message.text ? `<p>${esc(message.text)}</p>` : ''}<span class="message-time">${mine ? 'Kamu' : 'Warung Sambal Ibu'} · ${new Date(message.createdAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span></div></div>`;
}

function renderChat() {
  const left = remainingMs(state);
  const active = left > 0;
  app.innerHTML = `<section class="chat-page">
    <header class="chat-top"><div class="chat-top-main"><button class="icon-button" data-action="back" aria-label="Kembali ke rincian pesanan">←</button><div class="restaurant-avatar">🍜</div><div class="chat-merchant"><strong>Warung Sambal Ibu</strong><span class="verified-pill">✓ Merchant Terverifikasi</span></div></div><div class="chat-tools"><span class="timer-pill ${timerClass(left)}" data-timer>◷ ${formatTimer(left)}</span><button class="button button-secondary" data-action="call" ${active ? '' : 'disabled'}>☎ Hubungi Restoran</button></div></header>
    <div class="chat-body" id="chatBody"><div class="system-message">Pesanan #SF-284019 selesai. Jendela chat langsung aktif selama 60 menit.</div><div class="day-divider">Hari ini</div>${state.escalated && !state.report ? `<section class="report-status-card escalation-card"><div class="status-symbol">!</div><div class="report-status-copy"><strong>Permintaan diteruskan ke Pusat Bantuan</strong><p>Riwayat chat dan bukti yang tersedia tetap tersimpan.</p></div></section>` : ''}${reportSummaryMarkup()}${state.messages.filter((m) => m.sender !== 'system').map(messageMarkup).join('')}${typing ? `<div class="message-row"><div class="typing-indicator" aria-label="Restoran sedang mengetik"><i></i><i></i><i></i><span class="sr-only">Restoran sedang mengetik...</span></div></div>` : ''}${!state.report && !state.escalated && state.messages.length <= 1 ? `<div class="empty-chat">Sampaikan kendala pesanan dengan tenang. Restoran akan membantu memeriksanya.</div>` : ''}${active && state.report && !state.escalated ? `<button class="link-button" data-action="escalate">Perlu bantuan lanjutan? Hubungi Pusat Bantuan</button>` : ''}</div>
    ${active ? `<form class="chat-compose" id="chatForm"><div id="attachmentPreview"></div><div class="compose-row"><label class="button button-secondary attach-button" aria-label="Lampirkan foto">＋<input id="chatPhoto" type="file" accept="image/*" aria-label="Pilih foto untuk chat"></label><textarea class="compose-input" id="chatText" rows="1" placeholder="Tulis pesan..." aria-label="Tulis pesan ke restoran"></textarea><button class="button button-primary send-button" type="submit" aria-label="Kirim pesan">➤</button></div></form>` : `<div class="chat-compose"><section class="expired-panel"><strong>◷ Sesi chat langsung 60 menit telah berakhir</strong><p>Riwayat pesan dan bukti laporan tetap tersimpan. Pusat Bantuan dapat melanjutkan penangananmu.</p><button class="button button-danger button-full" data-action="escalate">Hubungi Pusat Bantuan</button></section></div>`}
  </section>`;
  app.querySelector('[data-action="back"]').addEventListener('click', () => { screen = 'order'; render(); });
  app.querySelector('[data-action="call"]').addEventListener('click', () => openModal('call'));
  app.querySelector('[data-action="escalate"]')?.addEventListener('click', escalate);
  if (active) bindChatComposer();
  const body = app.querySelector('#chatBody');
  body.scrollTop = body.scrollHeight;
}

function bindChatComposer() {
  const form = app.querySelector('#chatForm');
  const input = app.querySelector('#chatText');
  const file = app.querySelector('#chatPhoto');
  input.addEventListener('input', () => { input.style.height = 'auto'; input.style.height = `${Math.min(input.scrollHeight, 100)}px`; });
  file.addEventListener('change', async () => {
    const selected = file.files?.[0];
    if (!selected) return;
    if (!selected.type.startsWith('image/')) { showToast('Pilih file gambar untuk lampiran.', 'error'); file.value = ''; return; }
    try { attachment = await fileToData(selected); }
    catch { showToast('Foto belum dapat dibaca. Coba pilih ulang.', 'error'); return; }
    app.querySelector('#attachmentPreview').innerHTML = `<div class="chat-attachment-preview"><img src="${attachment.data}" alt="Pratinjau foto"><span>${esc(selected.name)}</span><button type="button" data-action="remove-attachment" aria-label="Hapus lampiran">Hapus</button></div>`;
    app.querySelector('[data-action="remove-attachment"]').addEventListener('click', () => { attachment = null; renderChat(); });
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (remainingMs(state) <= 0) { render(); return; }
    const text = input.value.trim();
    if (!text && !attachment) { showToast('Tulis pesan atau lampirkan foto terlebih dahulu.', 'error'); return; }
    state.messages.push({ id: crypto.randomUUID(), sender: 'user', text, image: attachment?.data || null, createdAt: Date.now() });
    persist(); attachment = null; typing = true; renderChat();
    setTimeout(() => {
      typing = false;
      const hasReport = Boolean(state.report);
      if (hasReport && state.report.status === 'Menunggu Respons Restoran') state.report.status = 'Sedang Diproses Restoran';
      state.messages.push({ id: crypto.randomUUID(), sender: 'merchant', text: hasReport ? 'Terima kasih sudah mengabari kami. Kami menerima pesan dan foto bukti, lalu akan segera memeriksa pesananmu.' : 'Halo! Terima kasih sudah menghubungi Warung Sambal Ibu. Ceritakan kendalanya, ya, kami siap membantu.', createdAt: Date.now() });
      persist();
      if (screen === 'chat') renderChat();
    }, 1100);
  });
}

function openModal(type) {
  modal = type;
  if (type === 'report') renderReportModal();
  else if (type === 'call') renderCallModal();
  else if (type === 'reset') renderResetModal();
}

function closeModal() { modal = null; modalRoot.innerHTML = ''; }

function renderReportModal(errors = {}) {
  if (state.report) { closeModal(); showToast('Laporan untuk pesanan ini sudah aktif.', 'error'); return; }
  modalRoot.innerHTML = `<div class="overlay" data-overlay><section class="modal" role="dialog" aria-modal="true" aria-labelledby="reportTitle"><div class="modal-head"><div><h2 id="reportTitle">Pesanan Kurang/Salah</h2><p>Ceritakan kendalanya. Kami bantu teruskan langsung ke restoran.</p></div><button class="close-button" data-close aria-label="Tutup formulir">×</button></div>
    ${Object.keys(errors).length ? `<div class="form-error-summary" role="alert">Periksa kembali bagian yang ditandai. Isian lain tetap tersimpan.</div>` : ''}
    <form id="reportForm" novalidate>
      <div class="form-section"><label class="form-label">Pilih item bermasalah <span class="required">*</span></label><div class="choice-list">${ORDER_ITEMS.map((item) => `<label class="choice-option"><input type="checkbox" name="item" value="${item.id}" ${draft.items.includes(item.id) ? 'checked' : ''}><span class="choice-copy"><strong>${esc(item.name)}</strong><span>${item.qty}× dipesan${item.note ? ` · Catatan: ${esc(item.note)}` : ''}</span></span></label>`).join('')}</div>${errors.items ? `<p class="field-error" role="alert">${esc(errors.items)}</p>` : ''}</div>
      <div class="form-section"><span class="form-label">Jenis kendala <span class="required">*</span></span><div class="category-options">${CATEGORIES.map((category) => `<label class="category-option"><input type="radio" name="category" value="${category}" ${draft.category === category ? 'checked' : ''}><span>${category}</span></label>`).join('')}</div>${errors.category ? `<p class="field-error" role="alert">${esc(errors.category)}</p>` : ''}</div>
      <div class="form-section"><span class="form-label">Foto bukti <span class="required">*</span></span><div class="upload-box"><label class="upload-trigger">▧ Unggah foto bukti<input id="reportPhotos" type="file" accept="image/*" multiple aria-label="Unggah foto bukti"></label><span class="upload-hint">Format gambar · Maksimal 5 foto</span><div class="photo-grid">${draft.photos.map((photo, index) => `<div class="photo-tile"><img src="${photo.data}" alt="Pratinjau bukti ${index + 1}"><button type="button" data-remove-photo="${index}" aria-label="Hapus foto ${index + 1}">×</button></div>`).join('')}</div></div>${errors.photos ? `<p class="field-error" role="alert">${esc(errors.photos)}</p>` : ''}</div>
      <div class="form-section"><label class="form-label" for="reportNote">Catatan tambahan <span class="help-text">(opsional)</span></label><textarea class="notes" id="reportNote" maxlength="300" placeholder="Contoh: Saya memesan dua porsi, tetapi yang diterima hanya satu.">${esc(draft.note)}</textarea><div class="counter-row"><span id="noteCounter">${draft.note.length}/300</span></div>${errors.note ? `<p class="field-error" role="alert">${esc(errors.note)}</p>` : ''}</div>
      <div class="modal-actions"><button class="button button-secondary" type="button" data-cancel>Batal</button><button class="button button-primary" type="submit" ${submitting ? 'disabled' : ''}>${submitting ? 'Mengirim…' : 'Kirim Laporan'}</button></div>
    </form></section></div>`;
  modalRoot.querySelector('[data-close]').addEventListener('click', closeModal);
  modalRoot.querySelector('[data-cancel]').addEventListener('click', closeModal);
  modalRoot.querySelector('[data-overlay]').addEventListener('click', (event) => { if (event.target === event.currentTarget) closeModal(); });
  const form = modalRoot.querySelector('#reportForm');
  form.querySelectorAll('[name="item"]').forEach((input) => input.addEventListener('change', () => {
    draft.items = [...form.querySelectorAll('[name="item"]:checked')].map((node) => node.value);
    if (errors.items) renderReportModal({ ...errors, items: undefined });
  }));
  form.querySelectorAll('[name="category"]').forEach((input) => input.addEventListener('change', () => { draft.category = input.value; }));
  form.querySelector('#reportNote').addEventListener('input', (event) => { draft.note = event.target.value; modalRoot.querySelector('#noteCounter').textContent = `${draft.note.length}/300`; });
  form.querySelector('#reportPhotos').addEventListener('change', async (event) => {
    const files = [...event.target.files || []];
    const room = Math.max(0, 5 - draft.photos.length);
    if (files.length > room) showToast('Maksimal 5 foto bukti.', 'error');
    for (const file of files.slice(0, room)) {
      if (!file.type.startsWith('image/')) { showToast('Pilih file gambar sebagai bukti.', 'error'); continue; }
      try { draft.photos.push(await fileToData(file)); }
      catch { showToast(`Foto ${file.name} tidak dapat dibaca.`, 'error'); }
    }
    renderReportModal();
  });
  modalRoot.querySelectorAll('[data-remove-photo]').forEach((button) => button.addEventListener('click', () => { draft.photos.splice(Number(button.dataset.removePhoto), 1); renderReportModal(); }));
  form.addEventListener('submit', (event) => { event.preventDefault(); submitReport(); });
}

async function fileToData(file) {
  return new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve({ name: file.name, data: reader.result }); reader.onerror = () => reject(reader.error); reader.readAsDataURL(file); });
}

function submitReport() {
  draft.items = [...modalRoot.querySelectorAll('[name="item"]:checked')].map((node) => node.value);
  draft.category = modalRoot.querySelector('[name="category"]:checked')?.value || '';
  draft.note = modalRoot.querySelector('#reportNote').value;
  const errors = validateReport(draft);
  if (Object.keys(errors).length) { renderReportModal(errors); return; }
  if (state.report || submitting) return;
  submitting = true;
  modalRoot.querySelector('button[type="submit"]').disabled = true;
  modalRoot.querySelector('button[type="submit"]').textContent = 'Mengirim…';
  setTimeout(() => {
    if (state.report) { submitting = false; closeModal(); showToast('Laporan untuk pesanan ini sudah aktif.', 'error'); return; }
    state.report = { id: crypto.randomUUID(), items: [...draft.items], category: draft.category, photos: [...draft.photos], note: draft.note, status: 'Menunggu Respons Restoran', createdAt: Date.now() };
    state.messages.push({ id: crypto.randomUUID(), sender: 'system', text: 'Laporan pesanan berhasil dikirim.', createdAt: Date.now() });
    persist(); submitting = false; closeModal(); screen = 'chat'; render(); showToast('Laporan terkirim. Restoran akan segera meninjaunya.', 'success');
  }, 500);
}

function simulateRestaurantResponse() {
  if (!state.report) {
    state.messages.push({ id: crypto.randomUUID(), sender: 'merchant', text: 'Halo! Kami siap membantu memeriksa pesananmu. Silakan ceritakan kendalanya.', createdAt: Date.now() });
    persist(); render(); showToast('Balasan simulasi restoran ditambahkan.'); return;
  }
  if (state.report.status === 'Menunggu Respons Restoran') {
    state.report.status = 'Sedang Diproses Restoran';
    state.messages.push({ id: crypto.randomUUID(), sender: 'merchant', text: 'Terima kasih sudah mengabari kami. Laporan dan foto bukti sudah kami terima. Kami sedang memeriksa pesananmu.', createdAt: Date.now() });
  } else if (state.report.status === 'Sedang Diproses Restoran') {
    state.report.status = 'Selesai / Teratasi';
    state.messages.push({ id: crypto.randomUUID(), sender: 'merchant', text: 'Pemeriksaan selesai. Kendala pesananmu sudah kami tindak lanjuti. Terima kasih telah memberi tahu kami.', createdAt: Date.now() });
  } else {
    state.messages.push({ id: crypto.randomUUID(), sender: 'merchant', text: 'Kami siap membantu jika masih ada hal lain yang perlu dikonfirmasi.', createdAt: Date.now() });
  }
  persist(); render(); showToast('Status/respons restoran diperbarui.', 'success');
}

function escalate() {
  if (state.escalated) { showToast('Permintaanmu sudah diteruskan ke Pusat Bantuan.'); return; }
  state.escalated = true;
  if (state.report) state.report.status = 'Dieskalasi ke Pusat Bantuan';
  state.messages.push({ id: crypto.randomUUID(), sender: 'system', text: 'Permintaan bantuan diteruskan ke Pusat Bantuan. Riwayat chat dan bukti laporan tetap terlampir.', createdAt: Date.now() });
  persist(); render(); showToast('Data laporan diteruskan ke Pusat Bantuan.', 'success');
}

function renderCallModal() {
  modalRoot.innerHTML = `<div class="overlay" data-overlay><section class="modal call-modal" role="dialog" aria-modal="true" aria-labelledby="callTitle"><div class="call-icon">☎</div><h2 id="callTitle">Hubungi Warung Sambal Ibu</h2><p>Simulasi panggilan langsung ke restoran untuk membantu menyelesaikan kendala pesanan.</p><span class="call-status">● Panggilan terhubung · 00:00</span><p class="help-text">Nomor restoran tidak dihubungkan pada prototipe ini.</p><button class="button button-danger button-full" data-end-call>Akhiri Panggilan</button></section></div>`;
  modalRoot.querySelector('[data-end-call]').addEventListener('click', () => { closeModal(); showToast('Panggilan simulasi diakhiri.'); });
  modalRoot.querySelector('[data-overlay]').addEventListener('click', (event) => { if (event.target === event.currentTarget) closeModal(); });
}

function renderResetModal() {
  modalRoot.innerHTML = `<div class="overlay" data-overlay><section class="modal call-modal" role="dialog" aria-modal="true" aria-labelledby="resetTitle"><h2 id="resetTitle">Reset simulasi?</h2><p>Riwayat chat, laporan, foto, status, dan timer akan dikembalikan ke kondisi awal.</p><div class="modal-actions"><button class="button button-secondary" data-cancel>Batalkan</button><button class="button button-danger" data-confirm-reset>Reset data</button></div></section></div>`;
  modalRoot.querySelector('[data-cancel]').addEventListener('click', closeModal);
  modalRoot.querySelector('[data-confirm-reset]').addEventListener('click', () => {
    state = createInitialState(); screen = 'order'; draft = { items: [], category: '', photos: [], note: '' }; attachment = null; persist(); closeModal(); render(); showToast('Simulasi kembali ke kondisi awal.', 'success');
  });
}

function render() {
  if (screen === 'order') renderOrder(); else renderChat();
}

document.querySelector('#backButton').addEventListener('click', () => { if (screen === 'chat') { screen = 'order'; render(); } else showToast('Kamu sedang melihat rincian pesanan.'); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && modal) closeModal(); });
window.addEventListener('storage', (event) => { if (event.key === STORAGE_KEY && event.newValue) { state = JSON.parse(event.newValue); render(); } });
let observedExpired = remainingMs(state) <= 0;
setInterval(() => {
  if (remainingMs(state) <= 0) {
    if (!observedExpired) { observedExpired = true; persist(); render(); }
    return;
  }
  observedExpired = false;
  const left = remainingMs(state);
  app.querySelectorAll('[data-timer]').forEach((node) => { node.textContent = `${node.closest('.chat-tools') ? '◷ ' : ''}${formatTimer(left)}`; node.className = `timer-pill ${timerClass(left)}`; });
  if (left % 1000 < 80) persist();
}, 250);

render();
