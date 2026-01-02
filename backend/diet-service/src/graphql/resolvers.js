const { ProgramDiet, MealPlan, Makanan, UserDiet } = require('../models');
const { GraphQLError } = require('graphql');

const resolvers = {
  Query: {
    getAllDietPrograms: async () => {
      try {
        return await ProgramDiet.findAll({
          include: [{ model: MealPlan, as: 'mealPlans' }]
        });
      } catch (error) {
        console.error('Error getAllDietPrograms:', error);
        throw new GraphQLError('Gagal mengambil data program diet', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    getDietProgramById: async (parent, { id }) => {
      try {
        if (!id || id <= 0) {
          throw new GraphQLError('ID program tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        const program = await ProgramDiet.findByPk(id, {
          include: [{
            model: MealPlan,
            as: 'mealPlans',
            include: [{ model: Makanan, as: 'makanan' }]
          }]
        });

        if (!program) {
          throw new GraphQLError('Program diet tidak ditemukan', {
            extensions: { code: 'NOT_FOUND' }
          });
        }

        return program;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error getDietProgramById:', error);
        throw new GraphQLError('Gagal mengambil program diet', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    getDietProgramsByTujuan: async (parent, { tujuan }) => {
      try {
        if (!tujuan || tujuan.trim().length === 0) {
          throw new GraphQLError('Tujuan wajib diisi', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        return await ProgramDiet.findAll({
          where: { tujuan },
          include: [{ model: MealPlan, as: 'mealPlans' }]
        });
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error getDietProgramsByTujuan:', error);
        throw new GraphQLError('Gagal mengambil program diet', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    getUserDiets: async (parent, { userId }) => {
      try {
        if (!userId || userId <= 0) {
          throw new GraphQLError('ID user tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        return await UserDiet.findAll({
          where: { userId },
          include: [{
            model: ProgramDiet,
            as: 'program',
            include: [{ model: MealPlan, as: 'mealPlans' }]
          }]
        });
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error getUserDiets:', error);
        throw new GraphQLError('Gagal mengambil diet user', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    getMealPlansByProgramId: async (parent, { programDietId }) => {
      try {
        if (!programDietId || programDietId <= 0) {
          throw new GraphQLError('ID program tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        return await MealPlan.findAll({
          where: { programDietId },
          include: [{ model: Makanan, as: 'makanan' }],
          order: [['hari', 'ASC']]
        });
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error getMealPlansByProgramId:', error);
        throw new GraphQLError('Gagal mengambil meal plans', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    }
  },

  Mutation: {
    createDietProgram: async (parent, args) => {
      try {
        if (!args.nama || args.nama.trim().length < 3) {
          throw new GraphQLError('Nama program minimal 3 karakter', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }
        if (!args.tujuan) {
          throw new GraphQLError('Tujuan wajib diisi', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }
        if (args.targetKalori && args.targetKalori <= 0) {
          throw new GraphQLError('Target kalori harus lebih dari 0', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        return await ProgramDiet.create(args);
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error createDietProgram:', error);
        throw new GraphQLError('Gagal membuat program diet', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    updateDietProgram: async (parent, { id, ...updateData }) => {
      try {
        if (!id || id <= 0) {
          throw new GraphQLError('ID program tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        const program = await ProgramDiet.findByPk(id);
        if (!program) {
          throw new GraphQLError('Program diet tidak ditemukan', {
            extensions: { code: 'NOT_FOUND' }
          });
        }

        if (updateData.namaProgram && updateData.namaProgram.trim().length < 3) {
          throw new GraphQLError('Nama program minimal 3 karakter', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        await program.update(updateData);
        return program;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error updateDietProgram:', error);
        throw new GraphQLError('Gagal update program diet', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    deleteDietProgram: async (parent, { id }) => {
      try {
        if (!id || id <= 0) {
          throw new GraphQLError('ID program tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        const program = await ProgramDiet.findByPk(id);
        if (!program) {
          throw new GraphQLError('Program diet tidak ditemukan', {
            extensions: { code: 'NOT_FOUND' }
          });
        }

        await program.destroy();
        return true;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error deleteDietProgram:', error);
        throw new GraphQLError('Gagal menghapus program diet', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    createMealPlan: async (parent, args) => {
      try {
        if (!args.programDietId || args.programDietId <= 0) {
          throw new GraphQLError('ID program tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }
        if (!args.hari || args.hari < 1) {
          throw new GraphQLError('Hari harus minimal 1', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }
        if (!args.waktuMakan) {
          throw new GraphQLError('Waktu makan wajib diisi', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        return await MealPlan.create(args);
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error createMealPlan:', error);
        throw new GraphQLError('Gagal membuat meal plan', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    createMakanan: async (parent, args) => {
      try {
        if (!args.mealPlanId || args.mealPlanId <= 0) {
          throw new GraphQLError('ID meal plan tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }
        if (!args.namaMakanan || args.namaMakanan.trim().length < 2) {
          throw new GraphQLError('Nama makanan minimal 2 karakter', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }
        if (args.kalori && args.kalori < 0) {
          throw new GraphQLError('Kalori tidak boleh negatif', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        return await Makanan.create(args);
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error createMakanan:', error);
        throw new GraphQLError('Gagal membuat makanan', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    assignDietToUser: async (parent, { userId, programDietId }) => {
      try {
        if (!userId || userId <= 0) {
          throw new GraphQLError('ID user tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }
        if (!programDietId || programDietId <= 0) {
          throw new GraphQLError('ID program tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        const program = await ProgramDiet.findByPk(programDietId);
        if (!program) {
          throw new GraphQLError('Program diet tidak ditemukan', {
            extensions: { code: 'NOT_FOUND' }
          });
        }

        const existingDiet = await UserDiet.findOne({
          where: { userId, status: 'aktif' }
        });
        if (existingDiet) {
          throw new GraphQLError('User sudah memiliki diet aktif', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        return await UserDiet.create({
          userId,
          programDietId,
          tanggalMulai: new Date(),
          status: 'aktif'
        });
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error assignDietToUser:', error);
        throw new GraphQLError('Gagal assign diet ke user', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    updateUserDietStatus: async (parent, { id, status }) => {
      try {
        if (!id || id <= 0) {
          throw new GraphQLError('ID user diet tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }
        if (!status || !['aktif', 'selesai', 'ditunda'].includes(status)) {
          throw new GraphQLError('Status tidak valid (aktif/selesai/ditunda)', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        const userDiet = await UserDiet.findByPk(id);
        if (!userDiet) {
          throw new GraphQLError('User diet tidak ditemukan', {
            extensions: { code: 'NOT_FOUND' }
          });
        }

        await userDiet.update({ 
          status,
          tanggalSelesai: status === 'selesai' ? new Date() : null
        });
        return userDiet;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error updateUserDietStatus:', error);
        throw new GraphQLError('Gagal update status diet', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    }
  }
};

module.exports = resolvers;
