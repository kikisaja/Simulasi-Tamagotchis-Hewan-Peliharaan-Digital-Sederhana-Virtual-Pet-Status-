# 🐾 Virtual Pet Status (Simulasi Tamagotchi / Hewan Peliharaan Digital)

Aplikasi simulasi hewan peliharaan digital (*Virtual Pet Status*) berbasis JavaScript murni untuk merawat karakter pixel dengan memantau tingkat kebahagiaan (*Happiness*) dan energi (*Energy*) secara interaktif.

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **State Management & Boundary Clamping:**
   Mengelola objek status peliharaan serta menggunakan fungsi `Math.max()` dan `Math.min()` guna memastikan persentase bilah meter tetap berada dalam rentang 0 hingga 100.
2. **Background Timer Simulation (`setInterval`):**
   Menerapkan fungsi pewaktu otomatis untuk mengurangi atau memulihkan atribut status secara periodik seiring berjalannya waktu permainan.
3. **Interactive Event Handling & State Locking:**
   Mencegah aksi tertentu (seperti bermain atau makan) ketika hewan peliharaan sedang dalam mode tidur (`isSleeping`).

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Arena karakter pet, bilah status meter, & tombol aksi perawatan
├── style.css        # Desain Neobrutalism pink-pop, animasi bounce pet, & bayangan keras
└── script.js        # Logika state manajemen, interval waktu otomatis, & event handlers
