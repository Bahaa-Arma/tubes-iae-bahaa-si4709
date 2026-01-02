const { PaketMembership, LanggananUser, Pembayaran } = require('../models');
const { Op } = require('sequelize');

exports.getAllPaket = async (req, res) => {
  try {
    const paket = await PaketMembership.findAll({
      where: { aktif: true },
      order: [['harga', 'ASC']]
    });

    res.json({
      sukses: true,
      data: paket
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.getPaketById = async (req, res) => {
  try {
    const paket = await PaketMembership.findByPk(req.params.id);

    if (!paket) {
      return res.status(404).json({ 
        sukses: false, 
        pesan: 'Paket tidak ditemukan' 
      });
    }

    res.json({
      sukses: true,
      data: paket
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.createPaket = async (req, res) => {
  try {
    const paket = await PaketMembership.create(req.body);

    res.status(201).json({
      sukses: true,
      pesan: 'Paket membership berhasil dibuat',
      data: paket
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.updatePaket = async (req, res) => {
  try {
    const paket = await PaketMembership.findByPk(req.params.id);

    if (!paket) {
      return res.status(404).json({ 
        sukses: false, 
        pesan: 'Paket tidak ditemukan' 
      });
    }

    await paket.update(req.body);

    res.json({
      sukses: true,
      pesan: 'Paket membership berhasil diupdate',
      data: paket
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.createLangganan = async (req, res) => {
  try {
    const { userId, paketId } = req.body;

    const paket = await PaketMembership.findByPk(paketId);
    if (!paket) {
      return res.status(404).json({ 
        sukses: false, 
        pesan: 'Paket tidak ditemukan' 
      });
    }

    const tanggalMulai = new Date();
    const tanggalBerakhir = new Date(tanggalMulai);
    tanggalBerakhir.setDate(tanggalBerakhir.getDate() + paket.durasi);

    const langganan = await LanggananUser.create({
      userId,
      paketId,
      tanggalMulai,
      tanggalBerakhir,
      hargaBayar: paket.harga,
      metodePembayaran: req.body.metodePembayaran,
      status: 'aktif'
    });

    res.status(201).json({
      sukses: true,
      pesan: 'Langganan berhasil dibuat',
      data: langganan
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.getLanggananByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const langganan = await LanggananUser.findAll({
      where: { userId },
      include: [{ model: PaketMembership, as: 'paket' }],
      order: [['tanggalMulai', 'DESC']]
    });

    res.json({
      sukses: true,
      data: langganan
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.getLanggananAktif = async (req, res) => {
  try {
    const { userId } = req.params;

    const langganan = await LanggananUser.findOne({
      where: { 
        userId, 
        status: 'aktif',
        tanggalBerakhir: {
          [Op.gte]: new Date()
        }
      },
      include: [{ model: PaketMembership, as: 'paket' }]
    });

    if (!langganan) {
      return res.status(404).json({ 
        sukses: false, 
        pesan: 'Tidak ada langganan aktif' 
      });
    }

    res.json({
      sukses: true,
      data: langganan
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.updateStatusLangganan = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const langganan = await LanggananUser.findByPk(id);

    if (!langganan) {
      return res.status(404).json({ 
        sukses: false, 
        pesan: 'Langganan tidak ditemukan' 
      });
    }

    await langganan.update({ status });

    res.json({
      sukses: true,
      pesan: 'Status langganan berhasil diupdate',
      data: langganan
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.createPembayaran = async (req, res) => {
  try {
    const pembayaran = await Pembayaran.create(req.body);

    res.status(201).json({
      sukses: true,
      pesan: 'Pembayaran berhasil dibuat',
      data: pembayaran
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.getPembayaranByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const pembayaran = await Pembayaran.findAll({
      where: { userId },
      include: [{ 
        model: LanggananUser, 
        as: 'langganan',
        include: [{ model: PaketMembership, as: 'paket' }]
      }],
      order: [['tanggalPembayaran', 'DESC']]
    });

    res.json({
      sukses: true,
      data: pembayaran
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};

exports.updateStatusPembayaran = async (req, res) => {
  try {
    const { id } = req.params;
    const { statusPembayaran } = req.body;

    const pembayaran = await Pembayaran.findByPk(id);

    if (!pembayaran) {
      return res.status(404).json({ 
        sukses: false, 
        pesan: 'Pembayaran tidak ditemukan' 
      });
    }

    await pembayaran.update({ statusPembayaran });

    res.json({
      sukses: true,
      pesan: 'Status pembayaran berhasil diupdate',
      data: pembayaran
    });
  } catch (error) {
    res.status(500).json({ 
      sukses: false, 
      pesan: 'Terjadi kesalahan server',
      error: error.message 
    });
  }
};
