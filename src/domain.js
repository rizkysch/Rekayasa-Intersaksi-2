(function registerShopeeFoodDomain() {
const CHAT_WINDOW_MS = 60 * 60 * 1000;
const ORDER_ITEMS = [
  { id: 'ayam', name: 'Ayam Geprek Sambal Matah', note: 'Level pedas sedang', price: 28000, qty: 1 },
  { id: 'es-teh', name: 'Es Teh Manis', note: '', price: 7000, qty: 2 },
  { id: 'tahu', name: 'Tahu Crispy', note: 'Sambal dipisah', price: 12000, qty: 1 }
];
const CATEGORIES = ['Item Kurang', 'Menu Tertukar/Salah', 'Catatan Diabaikan', 'Kemasan Rusak'];

function createInitialState(now = Date.now()) {
  return {
    version: 1,
    deadline: now + CHAT_WINDOW_MS,
    report: null,
    escalated: false,
    messages: [{ id: 'welcome', sender: 'system', text: 'Pesananmu sudah selesai. Kamu dapat menghubungi restoran selama 60 menit setelah pesanan diterima.', createdAt: now }]
  };
}

function remainingMs(state, now = Date.now()) { return Math.max(0, state.deadline - now); }

function formatTimer(ms) {
  const seconds = Math.ceil(Math.max(0, ms) / 1000);
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

function validateReport(draft) {
  const errors = {};
  if (!draft.items?.length) errors.items = 'Pilih minimal satu item menu yang mengalami kendala sebelum mengirim laporan.';
  if (!draft.category) errors.category = 'Pilih jenis kendala yang paling sesuai.';
  if (!draft.photos?.length) errors.photos = 'Unggah minimal satu foto bukti kondisi pesanan agar restoran dapat memverifikasi kendala.';
  if ((draft.note || '').length > 300) errors.note = 'Catatan tambahan maksimal 300 karakter.';
  return errors;
}

function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
}

globalThis.ShopeeFoodDomain = Object.freeze({
  CHAT_WINDOW_MS,
  ORDER_ITEMS,
  CATEGORIES,
  createInitialState,
  remainingMs,
  formatTimer,
  validateReport,
  formatRupiah
});
})();
