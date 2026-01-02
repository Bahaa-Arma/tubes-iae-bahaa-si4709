const express = require('express');
const router = express.Router();
const scheduleController = require('../controllers/scheduleController');

router.post('/jadwal-latihan', scheduleController.createJadwalLatihan);
router.get('/jadwal-latihan/user/:userId', scheduleController.getJadwalLatihanByUser);
router.put('/jadwal-latihan/:id', scheduleController.updateJadwalLatihan);
router.delete('/jadwal-latihan/:id', scheduleController.deleteJadwalLatihan);

router.post('/jadwal-diet', scheduleController.createJadwalDiet);
router.get('/jadwal-diet/user/:userId', scheduleController.getJadwalDietByUser);
router.put('/jadwal-diet/:id', scheduleController.updateJadwalDiet);

router.post('/reminder', scheduleController.createReminder);
router.get('/reminder/user/:userId', scheduleController.getRemindersByUser);

module.exports = router;
