// ===== Foto profil =====
const frame = document.querySelector('.frame');
const foto = document.getElementById('foto');

// Jika foto.jpg belum ada, tampilkan placeholder "KF"
foto.addEventListener('error', () => frame.classList.add('empty'));
foto.addEventListener('load', () => frame.classList.remove('empty'));
if (foto.complete && foto.naturalWidth === 0) frame.classList.add('empty');

// ===== Tahun footer =====
document.getElementById('year').textContent = new Date().getFullYear();
