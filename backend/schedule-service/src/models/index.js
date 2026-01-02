const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const JadwalLatihan = sequelize.define('JadwalLatihan', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  programId: {
    type: DataTypes.INTEGER,
    comment: 'Referensi ke workout-service'
  },
  hari: {
    type: DataTypes.STRING,
    allowNull: false
  },
  waktu: {
    type: DataTypes.STRING
  },
  status: {
    type: DataTypes.ENUM('terjadwal', 'selesai', 'dibatalkan'),
    defaultValue: 'terjadwal'
  },
  keterangan: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'jadwal_latihan',
  timestamps: true
});

const JadwalDiet = sequelize.define('JadwalDiet', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  programId: {
    type: DataTypes.INTEGER,
    comment: 'Referensi ke diet-service'
  },
  hari: {
    type: DataTypes.STRING,
    allowNull: false
  },
  waktuMakan: {
    type: DataTypes.STRING
  },
  status: {
    type: DataTypes.ENUM('terjadwal', 'selesai', 'dilewati'),
    defaultValue: 'terjadwal'
  },
  keterangan: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'jadwal_diet',
  timestamps: true
});

const Reminder = sequelize.define('Reminder', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  jenisReminder: {
    type: DataTypes.ENUM('latihan', 'diet', 'umum'),
    allowNull: false
  },
  jadwalId: {
    type: DataTypes.INTEGER,
    comment: 'ID dari jadwal latihan atau jadwal diet'
  },
  judul: {
    type: DataTypes.STRING,
    allowNull: false
  },
  pesan: {
    type: DataTypes.TEXT
  },
  waktuReminder: {
    type: DataTypes.DATE,
    allowNull: false
  },
  aktif: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  sudahDikirim: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'reminder',
  timestamps: true
});

module.exports = { JadwalLatihan, JadwalDiet, Reminder };
