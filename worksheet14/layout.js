// The After layout uses the same order data and interaction handlers as its own app.
function renderAfterOrder() {
  const left = remainingMs(state);
  const [label, statusClass] = statusLabel();
  app.innerHTML = `
    <div class="iteration-heading">
      <div class="eyebrow">Worksheet 14 · After Version</div>
      <h1>Rincian Pesanan</h1>
      <p class="subhead">Periksa pesanan dan hubungi restoran jika ada kendala.</p>
    </div>
    <div class="iteration-grid">
      <section class="card order-card iteration-order" aria-label="Ringkasan pesanan">
        <div class="restaurant-cover"><h2>Warung Sambal Ibu</h2></div>
        <div class="card-inner">
          <div class="order-meta"><span class="status-pill status-success">✓ Pesanan Selesai</span><span class="order-date">Diterima hari ini<br>12.42 WIB</span></div>
          <h3 class="items-heading">Item pesanan</h3>
          <div class="items-list">${ORDER_ITEMS.map((item) => `<div class="menu-row"><div><div class="menu-name">${esc(item.name)}</div>${item.note ? `<div class="menu-note">Catatan: ${esc(item.note)}</div>` : ''}</div><span class="menu-qty">${item.qty}×</span></div>`).join('')}</div>
          <div class="order-total"><span>Total pesanan</span><span>${formatRupiah(54000)}</span></div>
        </div>
      </section>
      <section class="card iteration-support" aria-label="Bantuan pesanan">
        <div class="support-heading"><span class="support-icon" aria-hidden="true">◷</span><div><div class="eyebrow">Bantuan pesanan</div><h2>Hubungi restoran</h2></div></div>
        <div class="active-banner chat-time-banner ${timerClass(left)}">
          <span class="time-banner-label">◷ Sisa waktu chat: <span class="timer-pill ${timerClass(left)}" data-timer>${formatTimer(left)}</span></span>
          <span class="time-banner-warning" ${left > 10 * 60_000 ? 'hidden' : ''}>${left > 0 ? 'Hampir habis' : 'Sesi berakhir'}</span>
        </div>
        <div class="action-stack"><button class="button button-primary" data-action="report">⚠ Pesanan Kurang/Salah</button><button class="button button-secondary" data-action="chat">▤ Chat Restoran</button></div>
        ${state.report ? `<section class="card report-status-card"><div class="status-symbol">◷</div><div class="report-status-copy"><strong>Status laporan</strong><span class="status-pill ${statusClass}">${esc(label)}</span><p>${state.report.items.map((id) => ORDER_ITEMS.find((item) => item.id === id)?.name).filter(Boolean).map(esc).join(', ')} · ${esc(state.report.category)}</p></div></section>` : '<p class="support-hint">Pilih Pesanan Kurang/Salah untuk mengirim laporan beserta foto bukti.</p>'}
      </section>
      <section class="card iteration-payment"><h3>Rincian pembayaran</h3><div class="menu-row"><span>Subtotal pesanan</span><span>${formatRupiah(47000)}</span></div><div class="menu-row"><span>Ongkos kirim & biaya layanan</span><span>${formatRupiah(7000)}</span></div></section>
      <section class="card demo-card iteration-demo"><div class="demo-header"><h3>Kontrol simulasi</h3><span class="demo-tag">MODE PENGUJIAN</span></div><p>Uji waktu dan respons restoran. Data After tersimpan terpisah di perangkat ini.</p><div class="demo-actions"><button class="button button-secondary" data-action="fast-forward">Percepat 5 menit</button><button class="button button-secondary" data-action="expire">Habiskan timer</button><button class="button button-secondary" data-action="simulate-response">Simulasi balasan restoran</button><button class="button button-quiet" data-action="reset">Reset simulasi</button></div></section>
    </div>`;
  bindOrderActions();
}
