const { ProgresTubuh, TargetProgres, LogAktivitas } = require('../models');
const { GraphQLError } = require('graphql');
const { Op } = require('sequelize');

const resolvers = {
  Query: {
    getProgresByUser: async (_, { userId }) => {
      try {
        if (!userId || userId <= 0) {
          throw new GraphQLError('ID user tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        return await ProgresTubuh.findAll({
          where: { userId },
          order: [['tanggal', 'DESC']]
        });
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error getProgresByUser:', error);
        throw new GraphQLError('Gagal mengambil data progres', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    getProgresById: async (_, { id }) => {
      try {
        if (!id || id <= 0) {
          throw new GraphQLError('ID progres tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        const progres = await ProgresTubuh.findByPk(id);
        if (!progres) {
          throw new GraphQLError('Progres tidak ditemukan', {
            extensions: { code: 'NOT_FOUND' }
          });
        }

        return progres;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error getProgresById:', error);
        throw new GraphQLError('Gagal mengambil progres', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    getProgresInRange: async (_, { userId, tanggalMulai, tanggalSelesai }) => {
      try {
        if (!userId || userId <= 0) {
          throw new GraphQLError('ID user tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }
        if (!tanggalMulai || !tanggalSelesai) {
          throw new GraphQLError('Tanggal mulai dan selesai wajib diisi', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        return await ProgresTubuh.findAll({
          where: {
            userId,
            tanggal: {
              [Op.between]: [tanggalMulai, tanggalSelesai]
            }
          },
          order: [['tanggal', 'ASC']]
        });
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error getProgresInRange:', error);
        throw new GraphQLError('Gagal mengambil progres', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    getStatistikProgres: async (_, { userId }) => {
      try {
        if (!userId || userId <= 0) {
          throw new GraphQLError('ID user tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        const progres = await ProgresTubuh.findAll({ where: { userId } });

        if (progres.length === 0) {
          return {
            totalEntri: 0,
            beratTertinggi: 0,
            beratTerendah: 0,
            beratRataRata: 0,
            perubahanBerat: 0,
            bodyFatRataRata: 0
          };
        }

        const beratList = progres.map(p => p.beratBadan).filter(b => b);
        const bodyFatList = progres.map(p => p.bodyFat).filter(b => b);

        return {
          totalEntri: progres.length,
          beratTertinggi: Math.max(...beratList),
          beratTerendah: Math.min(...beratList),
          beratRataRata: beratList.reduce((a, b) => a + b, 0) / beratList.length,
          perubahanBerat: beratList.length >= 2 ? beratList[beratList.length - 1] - beratList[0] : 0,
          bodyFatRataRata: bodyFatList.length > 0 ? bodyFatList.reduce((a, b) => a + b, 0) / bodyFatList.length : 0
        };
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error getStatistikProgres:', error);
        throw new GraphQLError('Gagal menghitung statistik', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    getTargetByUser: async (_, { userId }) => {
      try {
        if (!userId || userId <= 0) {
          throw new GraphQLError('ID user tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        return await TargetProgres.findAll({
          where: { userId },
          order: [['tanggalMulai', 'DESC']]
        });
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error getTargetByUser:', error);
        throw new GraphQLError('Gagal mengambil target', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    getTargetAktif: async (_, { userId }) => {
      try {
        if (!userId || userId <= 0) {
          throw new GraphQLError('ID user tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        return await TargetProgres.findAll({
          where: { userId, status: 'aktif' }
        });
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error getTargetAktif:', error);
        throw new GraphQLError('Gagal mengambil target aktif', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    getLogAktivitasByUser: async (_, { userId }) => {
      try {
        if (!userId || userId <= 0) {
          throw new GraphQLError('ID user tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        return await LogAktivitas.findAll({
          where: { userId },
          order: [['tanggal', 'DESC']]
        });
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error getLogAktivitasByUser:', error);
        throw new GraphQLError('Gagal mengambil log aktivitas', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    getLogInRange: async (_, { userId, tanggalMulai, tanggalSelesai }) => {
      try {
        if (!userId || userId <= 0) {
          throw new GraphQLError('ID user tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }
        if (!tanggalMulai || !tanggalSelesai) {
          throw new GraphQLError('Tanggal mulai dan selesai wajib diisi', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        return await LogAktivitas.findAll({
          where: {
            userId,
            tanggal: {
              [Op.between]: [tanggalMulai, tanggalSelesai]
            }
          },
          order: [['tanggal', 'ASC']]
        });
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error getLogInRange:', error);
        throw new GraphQLError('Gagal mengambil log aktivitas', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    }
  },

  Mutation: {
    createProgres: async (_, args) => {
      try {
        if (!args.userId || args.userId <= 0) {
          throw new GraphQLError('ID user tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }
        if (args.beratBadan && args.beratBadan <= 0) {
          throw new GraphQLError('Berat badan harus lebih dari 0', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        const progres = await ProgresTubuh.create({
          ...args,
          tanggal: args.tanggal || new Date()
        });

        if (progres.beratBadan && progres.tinggiBadan) {
          const tinggiMeter = progres.tinggiBadan / 100;
          progres.bmi = progres.beratBadan / (tinggiMeter * tinggiMeter);
          await progres.save();
        }

        return progres;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error createProgres:', error);
        throw new GraphQLError('Gagal membuat progres', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    updateProgres: async (_, { id, ...updateData }) => {
      try {
        if (!id || id <= 0) {
          throw new GraphQLError('ID progres tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        const progres = await ProgresTubuh.findByPk(id);
        if (!progres) {
          throw new GraphQLError('Progres tidak ditemukan', {
            extensions: { code: 'NOT_FOUND' }
          });
        }

        await progres.update(updateData);

        if (progres.beratBadan && progres.tinggiBadan) {
          const tinggiMeter = progres.tinggiBadan / 100;
          progres.bmi = progres.beratBadan / (tinggiMeter * tinggiMeter);
          await progres.save();
        }

        return progres;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error updateProgres:', error);
        throw new GraphQLError('Gagal update progres', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    deleteProgres: async (_, { id }) => {
      try {
        if (!id || id <= 0) {
          throw new GraphQLError('ID progres tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        const progres = await ProgresTubuh.findByPk(id);
        if (!progres) {
          throw new GraphQLError('Progres tidak ditemukan', {
            extensions: { code: 'NOT_FOUND' }
          });
        }

        await progres.destroy();
        return true;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error deleteProgres:', error);
        throw new GraphQLError('Gagal menghapus progres', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    createTarget: async (_, args) => {
      try {
        if (!args.userId || args.userId <= 0) {
          throw new GraphQLError('ID user tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }
        if (!args.jenisTarget || args.jenisTarget.trim().length === 0) {
          throw new GraphQLError('Jenis target wajib diisi', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }
        if (!args.nilaiTarget || args.nilaiTarget <= 0) {
          throw new GraphQLError('Nilai target harus lebih dari 0', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        return await TargetProgres.create({
          ...args,
          tanggalMulai: args.tanggalMulai || new Date(),
          status: 'aktif'
        });
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error createTarget:', error);
        throw new GraphQLError('Gagal membuat target', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    updateTargetStatus: async (_, { id, status }) => {
      try {
        if (!id || id <= 0) {
          throw new GraphQLError('ID target tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }
        if (!status || !['aktif', 'tercapai', 'dibatalkan'].includes(status)) {
          throw new GraphQLError('Status tidak valid (aktif/tercapai/dibatalkan)', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        const target = await TargetProgres.findByPk(id);
        if (!target) {
          throw new GraphQLError('Target tidak ditemukan', {
            extensions: { code: 'NOT_FOUND' }
          });
        }

        await target.update({ status });
        return target;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error updateTargetStatus:', error);
        throw new GraphQLError('Gagal update status target', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    createLogAktivitas: async (_, args) => {
      try {
        if (!args.userId || args.userId <= 0) {
          throw new GraphQLError('ID user tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }
        if (!args.jenisAktivitas || !args.namaAktivitas) {
          throw new GraphQLError('Jenis dan nama aktivitas wajib diisi', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        return await LogAktivitas.create({
          ...args,
          tanggal: args.tanggal || new Date()
        });
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error createLogAktivitas:', error);
        throw new GraphQLError('Gagal membuat log aktivitas', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    },

    deleteLogAktivitas: async (_, { id }) => {
      try {
        if (!id || id <= 0) {
          throw new GraphQLError('ID log tidak valid', {
            extensions: { code: 'BAD_USER_INPUT' }
          });
        }

        const log = await LogAktivitas.findByPk(id);
        if (!log) {
          throw new GraphQLError('Log aktivitas tidak ditemukan', {
            extensions: { code: 'NOT_FOUND' }
          });
        }

        await log.destroy();
        return true;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        console.error('Error deleteLogAktivitas:', error);
        throw new GraphQLError('Gagal menghapus log aktivitas', {
          extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
        });
      }
    }
  }
};

module.exports = resolvers;
