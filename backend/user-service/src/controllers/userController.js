const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, Trainer } = require('../models');

const register = async (req, res) => {
  try {
    const { nama, email, password, role } = req.body;

    // Validasi field required
    if (!nama || !email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Nama, email, dan password wajib diisi',
        errors: {
          nama: !nama ? 'Nama wajib diisi' : null,
          email: !email ? 'Email wajib diisi' : null,
          password: !password ? 'Password wajib diisi' : null
        }
      });
    }

    // Validasi nama minimal 3 karakter
    if (nama.trim().length < 3) {
      return res.status(400).json({ 
        success: false, 
        message: 'Nama minimal 3 karakter',
        errors: { nama: 'Nama minimal 3 karakter' }
      });
    }

    // Validasi format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Format email tidak valid',
        errors: { email: 'Format email tidak valid' }
      });
    }

    // Validasi password minimal 6 karakter
    if (password.length < 6) {
      return res.status(400).json({ 
        success: false, 
        message: 'Password minimal 6 karakter',
        errors: { password: 'Password minimal 6 karakter' }
      });
    }

    // Validasi role (jika disediakan)
    const validRoles = ['user', 'trainer', 'admin'];
    if (role && !validRoles.includes(role)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Role tidak valid. Pilih: user, trainer, atau admin',
        errors: { role: 'Role tidak valid' }
      });
    }

    // Cek email sudah terdaftar
    const existingUser = await User.findOne({ where: { email: email.toLowerCase() } });
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email sudah terdaftar. Silakan gunakan email lain atau login.',
        errors: { email: 'Email sudah terdaftar' }
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      nama: nama.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: role || 'user'
    });

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      message: 'Registrasi berhasil',
      data: {
        user: {
          id: user.id,
          nama: user.nama,
          email: user.email,
          role: user.role
        },
        token
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    
    // Handle Sequelize validation errors
    if (error.name === 'SequelizeValidationError') {
      const errors = {};
      error.errors.forEach(err => {
        errors[err.path] = err.message;
      });
      return res.status(400).json({ 
        success: false, 
        message: 'Validasi gagal',
        errors 
      });
    }

    // Handle Sequelize unique constraint errors
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ 
        success: false, 
        message: 'Email sudah terdaftar',
        errors: { email: 'Email sudah terdaftar' }
      });
    }

    res.status(500).json({ 
      success: false, 
      message: 'Terjadi kesalahan server. Silakan coba lagi.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validasi field required
    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email dan password wajib diisi',
        errors: {
          email: !email ? 'Email wajib diisi' : null,
          password: !password ? 'Password wajib diisi' : null
        }
      });
    }

    // Validasi format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Format email tidak valid',
        errors: { email: 'Format email tidak valid' }
      });
    }

    const user = await User.findOne({ where: { email: email.toLowerCase() } });
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Email atau password salah',
        errors: { auth: 'Kredensial tidak valid' }
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ 
        success: false, 
        message: 'Email atau password salah',
        errors: { auth: 'Kredensial tidak valid' }
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: 'Login berhasil',
      data: {
        user: {
          id: user.id,
          nama: user.nama,
          email: user.email,
          role: user.role
        },
        token
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Terjadi kesalahan server. Silakan coba lagi.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password'] },
      include: [{ model: Trainer, required: false }]
    });

    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User tidak ditemukan' 
      });
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Terjadi kesalahan', 
      error: error.message 
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { 
      nama, 
      jenisKelamin, 
      tanggalLahir, 
      nomorTelepon, 
      alamat, 
      fotoProfil,
      tinggi,
      berat,
      tujuanFitness
    } = req.body;

    const user = await User.findByPk(req.user.id);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User tidak ditemukan' 
      });
    }

    await user.update({
      nama: nama || user.nama,
      jenisKelamin: jenisKelamin || user.jenisKelamin,
      tanggalLahir: tanggalLahir || user.tanggalLahir,
      nomorTelepon: nomorTelepon || user.nomorTelepon,
      alamat: alamat || user.alamat,
      fotoProfil: fotoProfil || user.fotoProfil,
      tinggi: tinggi !== undefined ? tinggi : user.tinggi,
      berat: berat !== undefined ? berat : user.berat,
      tujuanFitness: tujuanFitness || user.tujuanFitness
    });

    res.json({
      success: true,
      message: 'Profil berhasil diupdate',
      data: user
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Terjadi kesalahan', 
      error: error.message 
    });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] },
      include: [{ model: Trainer, required: false }]
    });

    res.json({
      success: true,
      data: users
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Terjadi kesalahan', 
      error: error.message 
    });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] },
      include: [{ model: Trainer, required: false }]
    });

    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User tidak ditemukan' 
      });
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Terjadi kesalahan', 
      error: error.message 
    });
  }
};

const createTrainer = async (req, res) => {
  try {
    const { 
      spesialisasi, 
      sertifikasi, 
      pengalaman, 
      biayaPerSesi 
    } = req.body;

    const user = await User.findByPk(req.user.id);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User tidak ditemukan' 
      });
    }

    if (user.role !== 'trainer') {
      await user.update({ role: 'trainer' });
    }

    const existingTrainer = await Trainer.findOne({ 
      where: { userId: req.user.id } 
    });
    
    if (existingTrainer) {
      return res.status(400).json({ 
        success: false, 
        message: 'Profil trainer sudah ada' 
      });
    }

    const trainer = await Trainer.create({
      userId: req.user.id,
      spesialisasi,
      sertifikasi,
      pengalaman,
      biayaPerSesi
    });

    res.status(201).json({
      success: true,
      message: 'Profil trainer berhasil dibuat',
      data: trainer
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Terjadi kesalahan', 
      error: error.message 
    });
  }
};

const getAllTrainers = async (req, res) => {
  try {
    const trainers = await Trainer.findAll({
      include: [{
        model: User,
        attributes: { exclude: ['password'] }
      }]
    });

    res.json({
      success: true,
      data: trainers
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Terjadi kesalahan', 
      error: error.message 
    });
  }
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  getAllUsers,
  getUserById,
  createTrainer,
  getAllTrainers
};