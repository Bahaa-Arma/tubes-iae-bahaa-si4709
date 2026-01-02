const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const PaketMembership = sequelize.define('PaketMembership', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  namaPaket: {
    type: DataTypes.STRING,
    allowNull: false
  },
  deskripsi: {
    type: DataTypes.TEXT
  },
  harga: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  durasi: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: 'Durasi dalam hari'
  },
  fitur: {
    type: DataTypes.TEXT,
    comment: 'Fitur yang didapat, stored as JSON string'
  },
  maksimalAksesPekan: {
    type: DataTypes.INTEGER,
    comment: 'Maksimal akses gym per minggu'
  },
  termasukTrainer: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  aktif: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'paket_membership',
  timestamps: true
});

const LanggananUser = sequelize.define('LanggananUser', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  paketId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: PaketMembership,
      key: 'id'
    }
  },
  tanggalMulai: {
    type: DataTypes.DATE,
    allowNull: false
  },
  tanggalBerakhir: {
    type: DataTypes.DATE,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('aktif', 'expired', 'dibatalkan'),
    defaultValue: 'aktif'
  },
  hargaBayar: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  metodePembayaran: {
    type: DataTypes.STRING
  },
  catatan: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'langganan_user',
  timestamps: true
});

const Pembayaran = sequelize.define('Pembayaran', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  langgananId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: LanggananUser,
      key: 'id'
    }
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  jumlah: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  tanggalPembayaran: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  metodePembayaran: {
    type: DataTypes.STRING,
    allowNull: false
  },
  statusPembayaran: {
    type: DataTypes.ENUM('pending', 'berhasil', 'gagal'),
    defaultValue: 'pending'
  },
  referensiPembayaran: {
    type: DataTypes.STRING,
    comment: 'Nomor referensi dari payment gateway'
  },
  catatan: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'pembayaran',
  timestamps: true
});

PaketMembership.hasMany(LanggananUser, { 
  foreignKey: 'paketId', 
  as: 'langganan' 
});
LanggananUser.belongsTo(PaketMembership, { 
  foreignKey: 'paketId', 
  as: 'paket' 
});

LanggananUser.hasMany(Pembayaran, { 
  foreignKey: 'langgananId', 
  as: 'pembayaran' 
});
Pembayaran.belongsTo(LanggananUser, { 
  foreignKey: 'langgananId', 
  as: 'langganan' 
});

module.exports = { PaketMembership, LanggananUser, Pembayaran };
