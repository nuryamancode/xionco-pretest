const db = require("../config/database");

const getPurchases = (req, res) => {
  try {
    const pembelian = db
      .prepare(
        `
    SELECT p.*, pr.nama as nama_produk
    FROM pembelian p JOIN produk pr ON p.produk_id = pr.id
    ORDER BY p.id DESC
  `,
      )
      .all();
    const produk = db.prepare("SELECT * FROM produk").all();
    res.render("purchases", { pembelian, produk });
  } catch (err) {
    console.error(err);
    res.status(500).send("Terjadi kesalahan saat mengambil data pembelian");
  }
};

const requestPurchases = (req, res) => {
  try {
    const { produk_id, jumlah } = req.body;
    const produk = db
      .prepare("SELECT * FROM produk WHERE id = ?")
      .get(produk_id);
    const stock = db
      .prepare("SELECT * FROM stock WHERE produk_id = ?")
      .get(produk_id);

    if (!produk || !stock || stock.jumlah < jumlah) {
      return res.redirect("/admin/pembelian?error=stock_kurang");
    }

    const total = produk.harga * jumlah;
    db.prepare(
      "INSERT INTO pembelian (produk_id, jumlah, total_harga) VALUES (?, ?, ?)",
    ).run(produk_id, jumlah, total);
    db.prepare("UPDATE stock SET jumlah = jumlah - ? WHERE produk_id = ?").run(
      jumlah,
      produk_id,
    );
    res.redirect("/admin/pembelian?success=1");
  } catch (err) {
    console.error(err);
    res.status(500).send("Terjadi kesalahan saat menambahkan pembelian");
  }
};

const cancelPurchases = (req, res) => {
  try {
    const p = db
      .prepare("SELECT * FROM pembelian WHERE id = ?")
      .get(req.params.id);
    if (p && p.status === "aktif") {
      db.prepare("UPDATE pembelian SET status = 'dibatalkan' WHERE id = ?").run(
        req.params.id,
      );
      db.prepare(
        "UPDATE stock SET jumlah = jumlah + ? WHERE produk_id = ?",
      ).run(p.jumlah, p.produk_id);
    }
    res.redirect("/admin/pembelian");
  } catch (err) {
    console.error(err);
    res.status(500).send("Terjadi kesalahan saat mencancel pembelian");
  }
};

module.exports = {
  getPurchases,
  requestPurchases,
  cancelPurchases,
};
