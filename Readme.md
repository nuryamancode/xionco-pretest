# Pretest — Admin Toko & Chatbot AI

Repositori ini berisi hasil pengerjaan pretest selama 24 jam.

---

## Proyek 1 — Admin Page Pembelian

Sistem admin sederhana untuk mengelola data pembelian di toko, dibangun dengan Node.js + Express + EJS dan database SQL.

### Fitur

- Input data pembelian baru
- Cancel / hapus data pembelian
- Manajemen stok produk secara otomatis
- 10 produk pre-seeded di database

---

## Proyek 2 — Chatbot AI

Chatbot sederhana yang diintegrasikan dengan Gemini AI, dibangun menggunakan Node.js + Express + EJS.

### Fitur

- Chat real-time dengan AI (Gemini)
- UI chat bubble dengan indikator typing

---

## Cara Setup

```bash
git clone https://github.com/nuryamancode/xionco-test.git
cd xionco-test
npm install
```

Buat file `.env`:

```env
PORT=5000
API_KEY=XXXXX // Saya sudah kirim sekalian saat pengisian Form Pretest Url dan API KEYnya
```

Jalankan aplikasi:

```bash
npm run dev 
```
Note: saat pertama kali jalankan akan langsung seeder 10 Produk dan saat dijalankan kembali akan crash node. solusinya rebuild dlu

```bash
npm rebuild better-sqlite3 
```

Lalu akses di `http://localhost:5000`

---

## Teknologi yang Digunakan
- Node.js    : Runtime JavaScript
- Express.js : Web framework
- EJS        : Template engine (view)
- Sqlite3    : Database
- Gemini API : AI untuk chatbot integrasi
- Bootstrap  : Styling UI  
