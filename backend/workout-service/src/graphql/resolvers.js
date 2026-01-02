const { ProgramLatihan, RutinitasLatihan, Latihan } = require('../models');
const { GraphQLError } = require('graphql');

const resolvers = {
    Query: {
        getAllPrograms: async () => {
            try {
                return await ProgramLatihan.findAll({
                    include: [{
                        model: RutinitasLatihan,
                        as: 'rutinitas',
                        include: [{
                            model: Latihan,
                            as: 'daftarLatihan'
                        }]
                    }]
                });
            } catch (error) {
                console.error('Error getAllPrograms:', error);
                throw new GraphQLError('Gagal mengambil data program latihan', {
                    extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
                });
            }
        },

        getProgramById: async (_, { id }) => {
            try {
                if (!id || id <= 0) {
                    throw new GraphQLError('ID program tidak valid', {
                        extensions: { code: 'BAD_USER_INPUT' }
                    });
                }

                const program = await ProgramLatihan.findByPk(id, {
                    include: [{
                        model: RutinitasLatihan,
                        as: 'rutinitas',
                        include: [{
                            model: Latihan,
                            as: 'daftarLatihan'
                        }]
                    }]
                });

                if (!program) {
                    throw new GraphQLError('Program latihan tidak ditemukan', {
                        extensions: { code: 'NOT_FOUND' }
                    });
                }

                return program;
            } catch (error) {
                if (error instanceof GraphQLError) throw error;
                console.error('Error getProgramById:', error);
                throw new GraphQLError('Gagal mengambil program latihan', {
                    extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
                });
            }
        },

        getProgramsByUser: async (_, { userId }) => {
            try {
                if (!userId || userId <= 0) {
                    throw new GraphQLError('ID user tidak valid', {
                        extensions: { code: 'BAD_USER_INPUT' }
                    });
                }

                return await ProgramLatihan.findAll({
                    where: { userId },
                    include: [{
                        model: RutinitasLatihan,
                        as: 'rutinitas',
                        include: [{
                            model: Latihan,
                            as: 'daftarLatihan'
                        }]
                    }]
                });
            } catch (error) {
                if (error instanceof GraphQLError) throw error;
                console.error('Error getProgramsByUser:', error);
                throw new GraphQLError('Gagal mengambil program user', {
                    extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
                });
            }
        },

        getRutinitasByProgram: async (_, { programId }) => {
            try {
                if (!programId || programId <= 0) {
                    throw new GraphQLError('ID program tidak valid', {
                        extensions: { code: 'BAD_USER_INPUT' }
                    });
                }

                return await RutinitasLatihan.findAll({
                    where: { programId },
                    include: [{
                        model: Latihan,
                        as: 'daftarLatihan'
                    }]
                });
            } catch (error) {
                if (error instanceof GraphQLError) throw error;
                console.error('Error getRutinitasByProgram:', error);
                throw new GraphQLError('Gagal mengambil rutinitas', {
                    extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
                });
            }
        },

        getLatihanByRutinitas: async (_, { rutinitasId }) => {
            try {
                if (!rutinitasId || rutinitasId <= 0) {
                    throw new GraphQLError('ID rutinitas tidak valid', {
                        extensions: { code: 'BAD_USER_INPUT' }
                    });
                }

                return await Latihan.findAll({
                    where: { rutinitasId },
                    order: [['urutan', 'ASC']]
                });
            } catch (error) {
                if (error instanceof GraphQLError) throw error;
                console.error('Error getLatihanByRutinitas:', error);
                throw new GraphQLError('Gagal mengambil latihan', {
                    extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
                });
            }
        }
    },

    Mutation: {
        createProgram: async (_, { input }) => {
            try {
                if (!input.namaProgram || input.namaProgram.trim().length < 3) {
                    throw new GraphQLError('Nama program minimal 3 karakter', {
                        extensions: { code: 'BAD_USER_INPUT' }
                    });
                }
                if (!input.tingkatKesulitan) {
                    throw new GraphQLError('Tingkat kesulitan wajib diisi', {
                        extensions: { code: 'BAD_USER_INPUT' }
                    });
                }

                return await ProgramLatihan.create(input);
            } catch (error) {
                if (error instanceof GraphQLError) throw error;
                console.error('Error createProgram:', error);
                throw new GraphQLError('Gagal membuat program latihan', {
                    extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
                });
            }
        },

        updateProgram: async (_, { id, input }) => {
            try {
                if (!id || id <= 0) {
                    throw new GraphQLError('ID program tidak valid', {
                        extensions: { code: 'BAD_USER_INPUT' }
                    });
                }

                const program = await ProgramLatihan.findByPk(id);
                if (!program) {
                    throw new GraphQLError('Program tidak ditemukan', {
                        extensions: { code: 'NOT_FOUND' }
                    });
                }

                if (input.namaProgram && input.namaProgram.trim().length < 3) {
                    throw new GraphQLError('Nama program minimal 3 karakter', {
                        extensions: { code: 'BAD_USER_INPUT' }
                    });
                }

                await program.update(input);
                return program;
            } catch (error) {
                if (error instanceof GraphQLError) throw error;
                console.error('Error updateProgram:', error);
                throw new GraphQLError('Gagal update program latihan', {
                    extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
                });
            }
        },

        deleteProgram: async (_, { id }) => {
            try {
                if (!id || id <= 0) {
                    throw new GraphQLError('ID program tidak valid', {
                        extensions: { code: 'BAD_USER_INPUT' }
                    });
                }

                const program = await ProgramLatihan.findByPk(id);
                if (!program) {
                    throw new GraphQLError('Program tidak ditemukan', {
                        extensions: { code: 'NOT_FOUND' }
                    });
                }

                await program.destroy();
                return true;
            } catch (error) {
                if (error instanceof GraphQLError) throw error;
                console.error('Error deleteProgram:', error);
                throw new GraphQLError('Gagal menghapus program latihan', {
                    extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
                });
            }
        },

        createRutinitas: async (_, { input }) => {
            try {
                if (!input.programId || input.programId <= 0) {
                    throw new GraphQLError('ID program tidak valid', {
                        extensions: { code: 'BAD_USER_INPUT' }
                    });
                }
                if (!input.hariKe || input.hariKe < 1) {
                    throw new GraphQLError('Hari harus minimal 1', {
                        extensions: { code: 'BAD_USER_INPUT' }
                    });
                }

                return await RutinitasLatihan.create(input);
            } catch (error) {
                if (error instanceof GraphQLError) throw error;
                console.error('Error createRutinitas:', error);
                throw new GraphQLError('Gagal membuat rutinitas', {
                    extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
                });
            }
        },

        updateRutinitas: async (_, { id, input }) => {
            try {
                if (!id || id <= 0) {
                    throw new GraphQLError('ID rutinitas tidak valid', {
                        extensions: { code: 'BAD_USER_INPUT' }
                    });
                }

                const rutinitas = await RutinitasLatihan.findByPk(id);
                if (!rutinitas) {
                    throw new GraphQLError('Rutinitas tidak ditemukan', {
                        extensions: { code: 'NOT_FOUND' }
                    });
                }

                await rutinitas.update(input);
                return rutinitas;
            } catch (error) {
                if (error instanceof GraphQLError) throw error;
                console.error('Error updateRutinitas:', error);
                throw new GraphQLError('Gagal update rutinitas', {
                    extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
                });
            }
        },

        deleteRutinitas: async (_, { id }) => {
            try {
                if (!id || id <= 0) {
                    throw new GraphQLError('ID rutinitas tidak valid', {
                        extensions: { code: 'BAD_USER_INPUT' }
                    });
                }

                const rutinitas = await RutinitasLatihan.findByPk(id);
                if (!rutinitas) {
                    throw new GraphQLError('Rutinitas tidak ditemukan', {
                        extensions: { code: 'NOT_FOUND' }
                    });
                }

                await rutinitas.destroy();
                return true;
            } catch (error) {
                if (error instanceof GraphQLError) throw error;
                console.error('Error deleteRutinitas:', error);
                throw new GraphQLError('Gagal menghapus rutinitas', {
                    extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
                });
            }
        },

        deleteLatihan: async (_, { id }) => {
            try {
                if (!id || id <= 0) {
                    throw new GraphQLError('ID latihan tidak valid', {
                        extensions: { code: 'BAD_USER_INPUT' }
                    });
                }

                const latihan = await Latihan.findByPk(id);
                if (!latihan) {
                    throw new GraphQLError('Latihan tidak ditemukan', {
                        extensions: { code: 'NOT_FOUND' }
                    });
                }

                await latihan.destroy();
            return true;
            } catch (error) {
                if (error instanceof GraphQLError) throw error;
                console.error('Error deleteLatihan:', error);
                throw new GraphQLError('Gagal menghapus latihan', {
                    extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
                });
            }
        },

        createLatihan: async (_, { input }) => {
            try {
                if (!input.rutinitasId || input.rutinitasId <= 0) {
                    throw new GraphQLError('ID rutinitas tidak valid', {
                        extensions: { code: 'BAD_USER_INPUT' }
                    });
                }
                if (!input.namaLatihan || input.namaLatihan.trim().length < 2) {
                    throw new GraphQLError('Nama latihan minimal 2 karakter', {
                        extensions: { code: 'BAD_USER_INPUT' }
                    });
                }

                return await Latihan.create(input);
            } catch (error) {
                if (error instanceof GraphQLError) throw error;
                console.error('Error createLatihan:', error);
                throw new GraphQLError('Gagal membuat latihan', {
                    extensions: { code: 'INTERNAL_SERVER_ERROR', error: error.message }
                });
            }
        }
    },

    ProgramLatihan: {
        __resolveReference: async (reference) => {
            return await ProgramLatihan.findByPk(reference.id);
        },
        rutinitas: async (parent) => {
            return await RutinitasLatihan.findAll({
                where: { programId: parent.id },
                include: [{
                    model: Latihan,
                    as: 'daftarLatihan'
                }]
            });
        }
    },

    RutinitasLatihan: {
        daftarLatihan: async (parent) => {
            return await Latihan.findAll({
                where: { rutinitasId: parent.id },
                order: [['urutan', 'ASC']]
            });
        }
    }
};

module.exports = resolvers;
