// === 1. LOGIKA JAM DAN TANGGAL REAL-TIME ===
function updateTime() {
    const now = new Date();
    
    // Format Waktu (Jam:Menit:Detik)
    document.getElementById('clock').innerText = now.toLocaleTimeString('id-ID');
    
    // Format Tanggal (Contoh: Selasa, 27 Januari 2026)
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('date').innerText = now.toLocaleDateString('id-ID', options);
}
setInterval(updateTime, 1000); // Update setiap 1 detik
updateTime(); // Panggil sekali saat awal

// === 2. LOGIKA FOCUS TIMER (25 MENIT) ===
let timerInterval;
let timeLeft = 25 * 60; // 25 menit dalam detik
const display = document.getElementById('timerDisplay');

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    // Tambah angka 0 di depan jika di bawah 10 (misal: 05)
    display.innerText = ${minutes}:${seconds < 10 ? '0' : ''}${seconds};
}

function startTimer() {
    if (timerInterval) return; // Mencegah klik ganda
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            alert("Sesi fokus selesai! Waktunya istirahat.");
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    stopTimer();
    timeLeft = 25 * 60;
    updateTimerDisplay();
}

// === 3. LOGIKA DAFTAR TUGAS (TASKS) ===
function addTask() {
    const input = document.getElementById('taskInput');
    if (!input.value.trim()) return; // Jangan tambah jika kosong
    
    const ul = document.getElementById('taskList');
    const li = document.createElement('li');
    li.className = 'task-item';
    
    li.innerHTML = `
        <div>
            <input type="checkbox"> <span>${input.value}</span>
        </div>
        <button class="btn-delete" onclick="this.parentElement.remove()">Delete</button>
    `;
    
    ul.appendChild(li);
    input.value = ''; // Kosongkan input
}

// === 4. LOGIKA QUICK LINKS ===
function addLink() {
    const nameInput = document.getElementById('linkName');
    const urlInput = document.getElementById('linkUrl');
    
    if (!nameInput.value || !urlInput.value) return;
    
    const container = document.getElementById('linksContainer');
    const a = document.createElement('a');
    a.href = urlInput.value.startsWith('http') ? urlInput.value : 'https://' + urlInput.value;
    a.target = '_blank';
    a.className = 'link-btn';
    
    a.innerHTML = ${nameInput.value} <span>x</span>;
    
    // Fungsi untuk menghapus link saat 'x' diklik
    a.querySelector('span').onclick = (e) => {
        e.preventDefault(); // Mencegah membuka link
        a.remove();
    };
    
    container.appendChild(a);
    nameInput.value = ''; // Kosongkan input
    urlInput.value = '';
}
