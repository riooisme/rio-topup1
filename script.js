
// Polished script with same flows: login, topup, bayar
function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

document.addEventListener('DOMContentLoaded', function() {
  const preGame = getQueryParam('game');
  if(preGame) {
    const gameInput = document.getElementById('game');
    if(gameInput) gameInput.value = decodeURIComponent(preGame);
  }
  if(location.pathname.endsWith('bayar.html')) renderSummaryFromStorage();
  // update mini summary in topup
  const mini = document.getElementById('miniSummary');
  const data = JSON.parse(localStorage.getItem('rio_topup') || 'null');
  if(mini && data) mini.innerHTML = `<strong>${data.game}</strong><br>ID: ${data.userId}<br>${data.nominal}`;
});

// login
const loginForm = document.getElementById('loginForm');
if(loginForm){
  loginForm.addEventListener('submit', function(e){
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    if(!username) return alert('Masukkan username');
    localStorage.setItem('rio_user', username);
    alert('Login berhasil. Selamat datang, ' + username + '!');
    window.location.href = 'topup.html';
  });
}

// topup
const topupForm = document.getElementById('formTopup');
if(topupForm){
  topupForm.addEventListener('submit', function(e){
    e.preventDefault();
    const game = document.getElementById('game').value || '';
    const userId = document.getElementById('userId').value.trim();
    const server = document.getElementById('server').value.trim();
    const nominal = document.getElementById('nominal').value;
    const payment = document.getElementById('payment').value;
    if(!game || !userId || !nominal || !payment){
      return alert('Lengkapi semua kolom wajib');
    }
    const topupData = {game,userId,server,nominal,payment,ts:Date.now()};
    localStorage.setItem('rio_topup', JSON.stringify(topupData));
    window.location.href = 'bayar.html';
  });
}

function renderSummaryFromStorage(){
  const summaryEl = document.getElementById('summary');
  const payResult = document.getElementById('payResult');
  const data = JSON.parse(localStorage.getItem('rio_topup') || 'null');
  const user = localStorage.getItem('rio_user') || 'Tamu';
  if(!data){
    summaryEl.innerHTML = '<p>Tidak ada data top up. Kembali ke <a href="topup.html">Top Up</a>.</p>';
    return;
  }
  const date = new Date(data.ts);
  summaryEl.innerHTML = `
    <p><strong>Pemesan:</strong> ${user}</p>
    <p><strong>Game:</strong> ${data.game}</p>
    <p><strong>ID:</strong> ${data.userId}</p>
    <p><strong>Server:</strong> ${data.server || '-'}</p>
    <p><strong>Nominal:</strong> ${data.nominal}</p>
    <p><strong>Metode Pilihan:</strong> ${data.payment}</p>
    <p><strong>Waktu:</strong> ${date.toLocaleString()}</p>
  `;
  if(payResult) payResult.style.display = 'none';
}

function confirmPayment(method){
  const payResult = document.getElementById('payResult');
  if(!payResult) return;
  const data = JSON.parse(localStorage.getItem('rio_topup') || 'null');
  if(!data) return alert('Tidak ada transaksi untuk dikonfirmasi.');
  payResult.style.display = 'block';
  payResult.innerHTML = '✅ Pembayaran terkonfirmasi via ' + method + '.<br>Transaksi untuk ' + data.game + ' (' + data.nominal + ') akan segera diproses. Terima kasih, Rio!';
  localStorage.removeItem('rio_topup');
}
