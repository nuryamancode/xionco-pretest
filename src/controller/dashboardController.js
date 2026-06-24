const db = require("../config/database");

const getDashboard = (req, res) => {
  try {
    const totalProduk = db.prepare("SELECT COUNT(*) as c FROM produk").get().c;
    const totalPembelian = db
      .prepare("SELECT COUNT(*) as c FROM pembelian WHERE status='aktif'")
      .get().c;
    const totalRevenue =
      db
        .prepare(
          "SELECT SUM(total_harga) as t FROM pembelian WHERE status='aktif'",
        )
        .get().t || 0;
    const recentPembelian = db
      .prepare(
        `
    SELECT p.*, pr.nama as nama_produk
    FROM pembelian p JOIN produk pr ON p.produk_id = pr.id
    ORDER BY p.id DESC LIMIT 5
  `,
      )
      .all();
    res.render("dashboard", {
      totalProduk,
      totalPembelian,
      totalRevenue,
      recentPembelian,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Terjadi kesalahan saat mengambil data dashboard");
  }
};

module.exports = {
  getDashboard,
};
