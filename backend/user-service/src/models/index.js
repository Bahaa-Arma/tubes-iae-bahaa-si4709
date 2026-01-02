const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nama: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  jenisKelamin: {
    type: DataTypes.ENUM('pria', 'wanita'),
    allowNull: true
  },
  tanggalLahir: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  role: {
    type: DataTypes.ENUM('user', 'trainer', 'admin'),
    defaultValue: 'user'
  },
  nomorTelepon: {
    type: DataTypes.STRING,
    allowNull: true
  },
  alamat: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  fotoProfil: {
    type: DataTypes.STRING,
    allowNull: true
  },
  aktif: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'users',
  timestamps: true
});

const Trainer = sequelize.define('Trainer', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  spesialisasi: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: []
  },
  sertifikasi: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: []
  },
  pengalaman: {
    type: DataTypes.INTEGER,
    comment: 'Tahun pengalaman'
  },
  biayaPerSesi: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true
  },
  rating: {
    type: DataTypes.DECIMAL(3, 2),
    defaultValue: 0.00
  }
}, {
  tableName: 'trainers',
  timestamps: true
});

User.hasOne(Trainer, { foreignKey: 'userId' });
Trainer.belongsTo(User, { foreignKey: 'userId' });

const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('Database synchronized');
  } catch (error) {
    console.error('Error synchronizing database:', error);
  }
};

module.exports = {
  sequelize,
  User,
  Trainer,
  syncDatabase
};