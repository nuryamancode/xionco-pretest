const db = require("../config/database");

const getProducts = (req, res) => {
  try {
    const produk = db
      .prepare(
        `
        SELECT p.*, s.jumlah AS stock
        FROM produk p
        LEFT JOIN stock s ON p.id = s.produk_id
      `,
      )
      .all();

    res.render("products", {
      produk,
      success: req.query.success,
      error: req.query.error,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Terjadi kesalahan saat mengambil data produk");
  }
};

const createProducts = (req, res) => {
  const { nama, kategori, harga, stock } = req.body;
  try {
    const insertProduk = db.prepare(
      "INSERT INTO produk (nama, harga, kategori) VALUES (?, ?, ?)",
    );
    const insertStock = db.prepare(
      "INSERT INTO stock (produk_id, jumlah) VALUES (?, ?)",
    );
    const transaction = db.transaction(() => {
      const info = insertProduk.run(nama, parseFloat(harga), kategori);
      insertStock.run(info.lastInsertRowid, parseInt(stock) || 0);
    });
    transaction();
    res.redirect("/admin/produk?success=Produk berhasil ditambahkan");
  } catch (err) {
    console.error(err);
    res.redirect(`/admin/produk?error=${encodeURIComponent(err.message)}`);
  }
};

const updateProducts = (req, res) => {
  const { id } = req.params;
  const { nama, kategori, harga, stock } = req.body;
  try {
    const updateProduk = db.prepare(
      "UPDATE produk SET nama = ?, harga = ?, kategori = ? WHERE id = ?",
    );
    const updateStock = db.prepare(
      "UPDATE stock SET jumlah = ? WHERE produk_id = ?",
    );
    const transaction = db.transaction(() => {
      updateProduk.run(nama, parseFloat(harga), kategori, id);
      updateStock.run(parseInt(stock) || 0, id);
    });
    transaction();
    res.redirect("/admin/produk?success=Produk berhasil diperbarui");
  } catch (err) {
    console.error(err);
    res.redirect(`/admin/produk?error=${encodeURIComponent(err.message)}`);
  }
};

const deleteProducts = (req, res) => {
  const { id } = req.params;
  try {
    const deleteStock = db.prepare("DELETE FROM stock WHERE produk_id = ?");
    const deletePembelian = db.prepare(
      "DELETE FROM pembelian WHERE produk_id = ?",
    );
    const deleteProduk = db.prepare("DELETE FROM produk WHERE id = ?");
    const transaction = db.transaction(() => {
      deleteStock.run(id);
      deletePembelian.run(id);
      deleteProduk.run(id);
    });
    transaction();
    res.redirect("/admin/produk?success=Produk berhasil dihapus");
  } catch (err) {
    console.error(err);
    res.redirect(`/admin/produk?error=${encodeURIComponent(err.message)}`);
  }
};

module.exports = {
  getProducts,
  createProducts,
  updateProducts,
  deleteProducts
};
