const express = require('express');
const router = express.Router();
const shipmentsController = require('../controllers/shipmentsController');

/**
 * @openapi
 * /api/distribusi:
 *   get:
 *     summary: Ambil semua data pengiriman (Data agregat dari Dapur, Menu, & Sekolah)
 *     tags: [Distribusi]
 */
router.get('/', shipmentsController.getAllShipments);

/**
 * @openapi
 * /api/distribusi/{id}:
 *   get:
 *     summary: Ambil detail data pengiriman berdasarkan ID
 *     tags: [Distribusi]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID pengiriman
 *         schema:
 *           type: string
 */
router.get('/:id', shipmentsController.getShipmentById);

/**
 * @openapi
 * /api/distribusi:
 *   post:
 *     summary: Buat jadwal pengiriman baru
 *     tags: [Distribusi]
 */
router.post('/', shipmentsController.createShipment);

/**
 * @openapi
 * /api/distribusi/{id}:
 *   put:
 *     summary: Update status pengiriman & waktu sampai otomatis
 *     tags: [Distribusi]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID pengiriman yang akan diupdate
 *         schema:
 *           type: string
 */
router.put('/:id', shipmentsController.updateShipment);

/**
 * @openapi
 * /api/distribusi/{id}:
 *   delete:
 *     summary: Hapus riwayat pengiriman
 *     tags: [Distribusi]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID pengiriman yang akan dihapus
 *         schema:
 *           type: string
 */
router.delete('/:id', shipmentsController.deleteShipment);

module.exports = router;