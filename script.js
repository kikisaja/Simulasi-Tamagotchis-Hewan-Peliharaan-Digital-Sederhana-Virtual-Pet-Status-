// --- AMBIL ELEMEN DOM ---
const valHappiness = document.getElementById("val-happiness");
const valEnergy = document.getElementById("val-energy");
const fillHappiness = document.getElementById("fill-happiness");
const fillEnergy = document.getElementById("fill-energy");
const petAvatar = document.getElementById("pet-avatar");
const petArena = document.getElementById("pet-arena");
const petMessage = document.getElementById("pet-message");

// Status Awal Peliharaan
let petState = {
    happiness: 80,
    energy: 70,
    isSleeping: false
};

// --- 1. RENDER STATUS KE DOM ---
function updateStatusUI() {
    // Batasi nilai antara 0 - 100
    petState.happiness = Math.max(0, Math.min(100, petState.happiness));
    petState.energy = Math.max(0, Math.min(100, petState.energy));

    valHappiness.textContent = `${petState.happiness}%`;
    valEnergy.textContent = `${petState.energy}%`;

    fillHappiness.style.width = `${petState.happiness}%`;
    fillEnergy.style.width = `${petState.energy}%`;

    // Ubah ekspresi avatar berdasarkan kondisi terkini
    if (petState.isSleeping) {
        petAvatar.textContent = "💤";
    } else if (petState.happiness < 30 || petState.energy < 30) {
        petAvatar.textContent = "😿";
    } else {
        petAvatar.textContent = "🐱";
    }
}

// --- 2. AKSI PERAWATAN ---
window.feedPet = function() {
    if (petState.isSleeping) {
        petMessage.textContent = "Mochi sedang tidur! Jangan dibangunkan. 💤";
        return;
    }
    petState.energy += 15;
    petState.happiness += 5;
    petMessage.textContent = "Mochi melahap makanan dengan lahap! 🍖 (+ Energi)";
    triggerAnimation();
};

window.drinkPet = function() {
    if (petState.isSleeping) {
        petMessage.textContent = "Mochi sedang tidur! 💤";
        return;
    }
    petState.energy += 10;
    petMessage.textContent = "Mochi minum air segar! 💧 (+ Energi)";
    triggerAnimation();
};

window.playPet = function() {
    if (petState.isSleeping) {
        petMessage.textContent = "Mochi sedang tidur nyenyak! 💤";
        return;
    }
    if (petState.energy < 15) {
        petMessage.textContent = "Mochi terlalu lelah untuk bermain! Beri makan atau tidur dulu. 😴";
        return;
    }
    petState.happiness += 20;
    petState.energy -= 15;
    petMessage.textContent = "Mochi sangat senang bermain bola! 🎾 (+ Kebahagiaan)";
    triggerAnimation();
};

window.sleepPet = function() {
    petState.isSleeping = !petState.isSleeping;
    if (petState.isSleeping) {
        petMessage.textContent = "Mochi pergi tidur untuk memulihkan tenaga... 💤";
        petArena.style.backgroundColor = "#e2e8f0";
    } else {
        petMessage.textContent = "Mochi bangun dengan segar! ✨";
        petArena.style.backgroundColor = "#f8fafc";
    }
    updateStatusUI();
};

// Efek animasi reaksi singkat
function triggerAnimation() {
    petArena.classList.add("bounce");
    setTimeout(() => {
        petArena.classList.remove("bounce");
    }, 800);
    updateStatusUI();
}

// --- 3. AUTO-DECREASE STATUS (WAKTU BERJALAN) ---
setInterval(() => {
    if (!petState.isSleeping) {
        // Status berkurang perlahan seiring waktu
        petState.happiness -= 2;
        petState.energy -= 3;

        if (petState.happiness <= 0 || petState.energy <= 0) {
            petMessage.textContent = "⚠️ Mochi sangat sedih dan kelelahan! Segera rawat dia!";
        }
    } else {
        // Jika tidur, energi pulih perlahan
        petState.energy += 5;
    }
    updateStatusUI();
}, 4000); // Berjalan setiap 4 detik

// Inisialisasi awal
updateStatusUI();
