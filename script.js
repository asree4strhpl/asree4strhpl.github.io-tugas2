let tasks = [];
let editIndex = null;

const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const timeInput = document.getElementById('timeInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Fungsi Utama: Tambah atau Update
function addOrUpdateTask() {
    const text = taskInput.value.trim();
    const date = dateInput.value;
    const time = timeInput.value;

    if (!text) {
        alert("Isi kegiatan dulu ya!");
        return;
    }

    const taskData = { text, date, time };

    if (editIndex !== null) {
        // Mode Edit
        tasks[editIndex] = taskData;
        editIndex = null;
        addBtn.innerText = "Tambah Kegiatan";
        addBtn.classList.replace('bg-green-600', 'bg-blue-600');
    } else {
        // Mode Tambah Baru
        tasks.push(taskData);
    }

    clearInputs();
    renderTasks();
}

// Fungsi Menampilkan List ke Layar
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = "flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-lg group hover:border-blue-300 transition";
        
        li.innerHTML = `
            <div class="flex-1">
                <p class="font-medium text-slate-800">${task.text}</p>
                <p class="text-xs text-slate-500 italic">
                    ${task.date ? task.date : '-'} | ${task.time ? task.time : '-'}
                </p>
            </div>
            <div class="flex gap-2">
                <button onclick="editTask(${index})" class="text-blue-500 hover:text-blue-700 text-sm font-semibold">Edit</button>
                <button onclick="deleteTask(${index})" class="text-red-500 hover:text-red-700 text-sm font-semibold">Hapus</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

// Fungsi Hapus
function deleteTask(index) {
    if(confirm("Hapus kegiatan ini?")) {
        tasks.splice(index, 1);
        renderTasks();
    }
}

// Fungsi Persiapan Edit
function editTask(index) {
    const task = tasks[index];
    taskInput.value = task.text;
    dateInput.value = task.date;
    timeInput.value = task.time;
    
    editIndex = index;
    addBtn.innerText = "Simpan Perubahan";
    addBtn.classList.replace('bg-blue-600', 'bg-green-600');
    taskInput.focus();
}

function clearInputs() {
    taskInput.value = "";
    dateInput.value = "";
    timeInput.value = "";
}

// --- LOGIKA PARTIKEL BACKGROUND ---

const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particlesArray;

// Menyesuaikan ukuran canvas dengan layar
window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
});

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Blueprint Partikel
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 5 + 1;
        this.speedX = Math.random() * 1 - 0.5; // Kecepatan horizontal
        this.speedY = Math.random() * 1 - 0.5; // Kecepatan vertikal
        this.color = 'rgba(59, 130, 246, 0.2)'; // Warna biru Tailwind dengan transparansi
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Memantul jika menabrak pinggir layar
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 9000; // Jumlah partikel proporsional
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    requestAnimationFrame(animate);
}

init();
animate();