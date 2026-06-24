const express = require("express");
const router = express.Router();

const { getDashboard } = require("../controller/dashboardController");

const {
  getProducts,
  createProducts,
  updateProducts,
  deleteProducts,
} = require("../controller/productController");

const {
  getPurchases,
  requestPurchases,
  cancelPurchases,
} = require("../controller/purchaseController");

router.get("/dashboard", getDashboard);

// PRODUK
router.get("/produk", getProducts);
router.post("/produk/tambah", createProducts);
router.post("/produk/edit/:id", updateProducts);
router.post("/produk/hapus/:id", deleteProducts);

// PEMBELIAN
router.get("/pembelian", getPurchases);
router.post("/pembelian/tambah", requestPurchases);
router.post("/pembelian/cancel/:id", cancelPurchases);

module.exports = router;
