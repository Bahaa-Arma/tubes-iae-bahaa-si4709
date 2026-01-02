const { JadwalLatihan, JadwalDiet, Reminder } = require('../models');
const { Op } = require('sequelize');

exports.createJadwalLatihan = async (req, res) => {
  try {
    const jadwal = await JadwalLatihan.create({
      userId: req.body.userId,
      programId: req.body.programId,
      hari: req.body.hari,
      waktu: req.body.waktu,
      status: req.body.status || 'terjadwal',
      keterangan: req.body.keterangan
    });

    res.status(201).json({
      sukses: true,
      pesan: 'Jadwal latihan berhasil dibuat',
      data: jadwal
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.getJadwalLatihanByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const jadwal = await JadwalLatihan.findAll({
      where: { userId },
      order: [['hari', 'ASC'], ['waktu', 'ASC']]
    });

    res.json({
      sukses: true,
      data: jadwal
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.updateJadwalLatihan = async (req, res) => {
  try {
    const jadwal = await JadwalLatihan.findByPk(req.params.id);
    
    if (!jadwal) {
      return res.status(404).json({ 
        sukses: false, 
        pesan: 'Jadwal tidak ditemukan' 
      });
    }

    await jadwal.update(req.body);

    res.json({
      sukses: true,
      pesan: 'Jadwal latihan berhasil diupdate',
      data: jadwal
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.deleteJadwalLatihan = async (req, res) => {
  try {
    const jadwal = await JadwalLatihan.findByPk(req.params.id);
    
    if (!jadwal) {
      return res.status(404).json({ 
        sukses: false, 
        pesan: 'Jadwal tidak ditemukan' 
      });
    }

    await jadwal.destroy();

    res.json({
      sukses: true,
      pesan: 'Jadwal latihan berhasil dihapus'
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.createJadwalDiet = async (req, res) => {
  try {
    const jadwal = await JadwalDiet.create({
      userId: req.body.userId,
      programId: req.body.programId,
      hari: req.body.hari,
      waktuMakan: req.body.waktuMakan,
      keterangan: req.body.keterangan
    });

    res.status(201).json({
      sukses: true,
      pesan: 'Jadwal diet berhasil dibuat',
      data: jadwal
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.getJadwalDietByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const jadwal = await JadwalDiet.findAll({
      where: { userId },
      order: [['hari', 'ASC'], ['waktuMakan', 'ASC']]
    });

    res.json({
      sukses: true,
      data: jadwal
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.updateJadwalDiet = async (req, res) => {
  try {
    const jadwal = await JadwalDiet.findByPk(req.params.id);
    
    if (!jadwal) {
      return res.status(404).json({ 
        sukses: false, 
        pesan: 'Jadwal tidak ditemukan' 
      });
    }

    await jadwal.update(req.body);

    res.json({
      sukses: true,
      pesan: 'Jadwal diet berhasil diupdate',
      data: jadwal
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.createReminder = async (req, res) => {
  try {
    const reminder = await Reminder.create(req.body);

    res.status(201).json({
      sukses: true,
      pesan: 'Reminder berhasil dibuat',
      data: reminder
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.getRemindersByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const reminders = await Reminder.findAll({
      where: { userId, aktif: true },
      order: [['waktuReminder', 'ASC']]
    });

    res.json({
      sukses: true,
      data: reminders
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};
