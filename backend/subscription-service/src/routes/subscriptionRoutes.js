const express = require('express');
const router = express.Router();
const subscriptionController = require('../controllers/subscriptionController');

router.get('/paket', subscriptionController.getAllPaket);
router.get('/paket/:id', subscriptionController.getPaketById);
router.post('/paket', subscriptionController.createPaket);
router.put('/paket/:id', subscriptionController.updatePaket);

router.post('/langganan', subscriptionController.createLangganan);
router.get('/langganan/user/:userId', subscriptionController.getLanggananByUser);
router.get('/langganan/aktif/:userId', subscriptionController.getLanggananAktif);
router.put('/langganan/:id/status', subscriptionController.updateStatusLangganan);

router.post('/pembayaran', subscriptionController.createPembayaran);
router.get('/pembayaran/user/:userId', subscriptionController.getPembayaranByUser);
router.put('/pembayaran/:id/status', subscriptionController.updateStatusPembayaran);

module.exports = router;
