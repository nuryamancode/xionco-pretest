const Database = require("better-sqlite3");
const db = new Database("xionco_test.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS produk (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT NOT NULL,
    harga REAL NOT NULL,
    kategori TEXT
  );

  CREATE TABLE IF NOT EXISTS stock (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    produk_id INTEGER NOT NULL,
    jumlah INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (produk_id) REFERENCES produk(id)
  );

  CREATE TABLE IF NOT EXISTS pembelian (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    produk_id INTEGER NOT NULL,
    jumlah INTEGER NOT NULL,
    total_harga REAL NOT NULL,
    status TEXT DEFAULT 'aktif',
    tanggal TEXT DEFAULT (datetime('now','localtime')),
    FOREIGN KEY (produk_id) REFERENCES produk(id)
  );
`);

const count = db.prepare("SELECT COUNT(*) as c FROM produk").get();
if (count.c === 0) {
  const produkList = [
    { nama: "Laptop ASUS VivoBook", harga: 7500000, kategori: "Elektronik" },
    { nama: "Mouse Wireless Logitech", harga: 250000, kategori: "Aksesoris" },
    { nama: "Keyboard Mechanical", harga: 450000, kategori: "Aksesoris" },
    { nama: "Monitor 24 inch FHD", harga: 2300000, kategori: "Elektronik" },
    { nama: "Headset Gaming", harga: 350000, kategori: "Aksesoris" },
    { nama: "SSD 512GB Samsung", harga: 850000, kategori: "Storage" },
    { nama: "RAM 8GB DDR4", harga: 400000, kategori: "Komponen" },
    { nama: "Flash Disk 64GB", harga: 120000, kategori: "Storage" },
    { nama: "Webcam HD 1080p", harga: 300000, kategori: "Aksesoris" },
    { nama: "Charger Laptop Universal", harga: 180000, kategori: "Aksesoris" },
  ];

  const insertProduk = db.prepare(
    "INSERT INTO produk (nama, harga, kategori) VALUES (?, ?, ?)",
  );
  const insertStock = db.prepare(
    "INSERT INTO stock (produk_id, jumlah) VALUES (?, ?)",
  );

  produkList.forEach((p, i) => {
    const info = insertProduk.run(p.nama, p.harga, p.kategori);
    insertStock.run(info.lastInsertRowid, Math.floor(Math.random() * 50) + 10);
  });

  console.log("10 produk sudah di seed");
}

module.exports = db;
