const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ProgresTubuh = sequelize.define('ProgresTubuh', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  tanggal: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  beratBadan: {
    type: DataTypes.FLOAT,
    comment: 'Berat badan dalam kg'
  },
  tinggiBadan: {
    type: DataTypes.FLOAT,
    comment: 'Tinggi badan dalam cm'
  },
  bodyFat: {
    type: DataTypes.FLOAT,
    comment: 'Body fat percentage'
  },
  muscleMass: {
    type: DataTypes.FLOAT,
    comment: 'Massa otot dalam kg'
  },
  bmi: {
    type: DataTypes.FLOAT,
    comment: 'Body Mass Index'
  },
  lingkarDada: {
    type: DataTypes.FLOAT,
    comment: 'Ukuran lingkar dada dalam cm'
  },
  lingkarPinggang: {
    type: DataTypes.FLOAT,
    comment: 'Ukuran lingkar pinggang dalam cm'
  },
  lingkarPinggul: {
    type: DataTypes.FLOAT,
    comment: 'Ukuran lingkar pinggul dalam cm'
  },
  lingkarLengan: {
    type: DataTypes.FLOAT,
    comment: 'Ukuran lingkar lengan dalam cm'
  },
  lingkarPaha: {
    type: DataTypes.FLOAT,
    comment: 'Ukuran lingkar paha dalam cm'
  },
  foto: {
    type: DataTypes.STRING,
    comment: 'URL foto progress'
  },
  catatan: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'progres_tubuh',
  timestamps: true
});

const TargetProgres = sequelize.define('TargetProgres', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  jenisTarget: {
    type: DataTypes.STRING,
    allowNull: false,
    comment: 'Contoh: Berat Badan, Body Fat, Muscle Mass'
  },
  nilaiTarget: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  nilaiAwal: {
    type: DataTypes.FLOAT
  },
  nilaiSaatIni: {
    type: DataTypes.FLOAT
  },
  tanggalMulai: {
    type: DataTypes.DATEONLY,
    defaultValue: DataTypes.NOW
  },
  tanggalTarget: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('aktif', 'tercapai', 'gagal'),
    defaultValue: 'aktif'
  },
  catatan: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'target_progres',
  timestamps: true
});

const LogAktivitas = sequelize.define('LogAktivitas', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  tanggal: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  jenisAktivitas: {
    type: DataTypes.STRING,
    allowNull: false,
    comment: 'Contoh: Latihan, Diet, Cardio'
  },
  namaAktivitas: {
    type: DataTypes.STRING,
    allowNull: false
  },
  durasi: {
    type: DataTypes.INTEGER,
    comment: 'Durasi dalam menit'
  },
  kaloriTerbakar: {
    type: DataTypes.INTEGER
  },
  intensitas: {
    type: DataTypes.ENUM('ringan', 'sedang', 'berat'),
    defaultValue: 'sedang'
  },
  catatan: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'log_aktivitas',
  timestamps: true
});

module.exports = { ProgresTubuh, TargetProgres, LogAktivitas };
