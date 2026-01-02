const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ProgramDiet = sequelize.define('ProgramDiet', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nama: {
    type: DataTypes.STRING,
    allowNull: false
  },
  deskripsi: {
    type: DataTypes.TEXT
  },
  tujuan: {
    type: DataTypes.STRING,
    comment: 'Contoh: Weight Loss, Muscle Gain, Maintenance'
  },
  targetKalori: {
    type: DataTypes.INTEGER,
    comment: 'Target kalori harian'
  },
  targetProtein: {
    type: DataTypes.INTEGER,
    comment: 'Target protein dalam gram'
  },
  targetKarbohidrat: {
    type: DataTypes.INTEGER,
    comment: 'Target karbohidrat dalam gram'
  },
  targetLemak: {
    type: DataTypes.INTEGER,
    comment: 'Target lemak dalam gram'
  },
  durasi: {
    type: DataTypes.INTEGER,
    comment: 'Durasi program dalam minggu'
  },
  trainerId: {
    type: DataTypes.INTEGER,
    comment: 'ID Trainer yang membuat program'
  }
}, {
  tableName: 'program_diet',
  timestamps: true
});

const MealPlan = sequelize.define('MealPlan', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  programDietId: {
    type: DataTypes.INTEGER,
    references: {
      model: ProgramDiet,
      key: 'id'
    }
  },
  hari: {
    type: DataTypes.INTEGER,
    comment: 'Hari ke- dalam program (1-7 untuk mingguan)'
  },
  namaMealPlan: {
    type: DataTypes.STRING
  },
  totalKalori: {
    type: DataTypes.INTEGER
  }
}, {
  tableName: 'meal_plan',
  timestamps: true
});

const Makanan = sequelize.define('Makanan', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  mealPlanId: {
    type: DataTypes.INTEGER,
    references: {
      model: MealPlan,
      key: 'id'
    }
  },
  waktuMakan: {
    type: DataTypes.STRING,
    comment: 'Contoh: Sarapan, Makan Siang, Snack, Makan Malam'
  },
  namaMakanan: {
    type: DataTypes.STRING,
    allowNull: false
  },
  porsi: {
    type: DataTypes.STRING,
    comment: 'Contoh: 200g, 1 cup, 2 potong'
  },
  kalori: {
    type: DataTypes.INTEGER
  },
  protein: {
    type: DataTypes.FLOAT,
    comment: 'Protein dalam gram'
  },
  karbohidrat: {
    type: DataTypes.FLOAT,
    comment: 'Karbohidrat dalam gram'
  },
  lemak: {
    type: DataTypes.FLOAT,
    comment: 'Lemak dalam gram'
  },
  serat: {
    type: DataTypes.FLOAT,
    comment: 'Serat dalam gram'
  },
  catatan: {
    type: DataTypes.TEXT
  },
  urutan: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'makanan',
  timestamps: true
});

const UserDiet = sequelize.define('UserDiet', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  programDietId: {
    type: DataTypes.INTEGER,
    references: {
      model: ProgramDiet,
      key: 'id'
    }
  },
  tanggalMulai: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  tanggalSelesai: {
    type: DataTypes.DATE
  },
  status: {
    type: DataTypes.ENUM('aktif', 'selesai', 'dibatalkan'),
    defaultValue: 'aktif'
  }
}, {
  tableName: 'user_diet',
  timestamps: true
});

ProgramDiet.hasMany(MealPlan, { foreignKey: 'programDietId', as: 'mealPlans' });
MealPlan.belongsTo(ProgramDiet, { foreignKey: 'programDietId', as: 'program' });

MealPlan.hasMany(Makanan, { foreignKey: 'mealPlanId', as: 'makanan' });
Makanan.belongsTo(MealPlan, { foreignKey: 'mealPlanId', as: 'mealPlan' });

ProgramDiet.hasMany(UserDiet, { foreignKey: 'programDietId', as: 'userDiets' });
UserDiet.belongsTo(ProgramDiet, { foreignKey: 'programDietId', as: 'program' });

module.exports = { ProgramDiet, MealPlan, Makanan, UserDiet };
