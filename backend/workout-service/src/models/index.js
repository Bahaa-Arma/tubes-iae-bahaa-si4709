const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ProgramLatihan = sequelize.define('ProgramLatihan', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  trainerId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  namaProgram: {
    type: DataTypes.STRING,
    allowNull: false
  },
  deskripsi: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  tingkatKesulitan: {
    type: DataTypes.ENUM('pemula', 'menengah', 'lanjutan'),
    defaultValue: 'pemula'
  },
  targetOtot: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: []
  },
  durasi: {
    type: DataTypes.INTEGER,
    comment: 'Durasi dalam hari'
  },
  aktif: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'program_latihan',
  timestamps: true
});

const RutinitasLatihan = sequelize.define('RutinitasLatihan', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  programId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'program_latihan',
      key: 'id'
    }
  },
  hariKe: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  namaRutinitas: {
    type: DataTypes.STRING,
    allowNull: false
  },
  catatan: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'rutinitas_latihan',
  timestamps: true
});

const Latihan = sequelize.define('Latihan', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  rutinitasId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'rutinitas_latihan',
      key: 'id'
    }
  },
  namaLatihan: {
    type: DataTypes.STRING,
    allowNull: false
  },
  jenisLatihan: {
    type: DataTypes.ENUM('strength', 'cardio', 'flexibility', 'balance'),
    defaultValue: 'strength'
  },
  targetOtot: {
    type: DataTypes.STRING,
    allowNull: true
  },
  set: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  repetisi: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  durasi: {
    type: DataTypes.INTEGER,
    comment: 'Durasi dalam detik'
  },
  beban: {
    type: DataTypes.DECIMAL(5, 2),
    comment: 'Beban dalam kg'
  },
  istirahat: {
    type: DataTypes.INTEGER,
    comment: 'Istirahat dalam detik'
  },
  instruksi: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  videoUrl: {
    type: DataTypes.STRING,
    allowNull: true
  },
  urutan: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'latihan',
  timestamps: true
});

ProgramLatihan.hasMany(RutinitasLatihan, { 
  foreignKey: 'programId', 
  as: 'rutinitas' 
});
RutinitasLatihan.belongsTo(ProgramLatihan, { 
  foreignKey: 'programId' 
});

RutinitasLatihan.hasMany(Latihan, { 
  foreignKey: 'rutinitasId', 
  as: 'daftarLatihan' 
});
Latihan.belongsTo(RutinitasLatihan, { 
  foreignKey: 'rutinitasId' 
});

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
  ProgramLatihan,
  RutinitasLatihan,
  Latihan,
  syncDatabase
};