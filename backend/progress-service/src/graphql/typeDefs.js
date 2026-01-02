const gql = require('graphql-tag');

const typeDefs = gql`
  type ProgresTubuh {
    id: Int!
    userId: Int!
    tanggal: String!
    beratBadan: Float
    tinggiBadan: Float
    bodyFat: Float
    muscleMass: Float
    bmi: Float
    lingkarDada: Float
    lingkarPinggang: Float
    lingkarPinggul: Float
    lingkarLengan: Float
    lingkarPaha: Float
    foto: String
    catatan: String
    createdAt: String
    updatedAt: String
  }

  type TargetProgres {
    id: Int!
    userId: Int!
    jenisTarget: String!
    nilaiTarget: Float!
    nilaiAwal: Float
    nilaiSaatIni: Float
    tanggalMulai: String!
    tanggalTarget: String!
    status: String!
    catatan: String
    createdAt: String
    updatedAt: String
  }

  type LogAktivitas {
    id: Int!
    userId: Int!
    tanggal: String!
    jenisAktivitas: String!
    namaAktivitas: String!
    durasi: Int
    kaloriTerbakar: Int
    intensitas: String
    catatan: String
    createdAt: String
    updatedAt: String
  }

  type StatistikProgres {
    totalEntri: Int
    beratTertinggi: Float
    beratTerendah: Float
    beratRataRata: Float
    perubahanBerat: Float
    bodyFatRataRata: Float
  }

  type Query {
    getProgresByUser(userId: Int!): [ProgresTubuh]
    getProgresById(id: Int!): ProgresTubuh
    getProgresInRange(userId: Int!, tanggalMulai: String!, tanggalSelesai: String!): [ProgresTubuh]
    getStatistikProgres(userId: Int!): StatistikProgres
    
    getTargetByUser(userId: Int!): [TargetProgres]
    getTargetAktif(userId: Int!): [TargetProgres]
    
    getLogAktivitasByUser(userId: Int!): [LogAktivitas]
    getLogInRange(userId: Int!, tanggalMulai: String!, tanggalSelesai: String!): [LogAktivitas]
  }

  type Mutation {
    createProgres(
      userId: Int!
      tanggal: String
      beratBadan: Float
      tinggiBadan: Float
      bodyFat: Float
      muscleMass: Float
      lingkarDada: Float
      lingkarPinggang: Float
      lingkarPinggul: Float
      lingkarLengan: Float
      lingkarPaha: Float
      foto: String
      catatan: String
    ): ProgresTubuh

    updateProgres(
      id: Int!
      beratBadan: Float
      tinggiBadan: Float
      bodyFat: Float
      muscleMass: Float
      lingkarDada: Float
      lingkarPinggang: Float
      lingkarPinggul: Float
      lingkarLengan: Float
      lingkarPaha: Float
      foto: String
      catatan: String
    ): ProgresTubuh

    deleteProgres(id: Int!): Boolean

    createTarget(
      userId: Int!
      jenisTarget: String!
      nilaiTarget: Float!
      nilaiAwal: Float
      tanggalTarget: String!
      catatan: String
    ): TargetProgres

    updateTargetStatus(
      id: Int!
      status: String!
      nilaiSaatIni: Float
    ): TargetProgres

    createLogAktivitas(
      userId: Int!
      tanggal: String
      jenisAktivitas: String!
      namaAktivitas: String!
      durasi: Int
      kaloriTerbakar: Int
      intensitas: String
      catatan: String
    ): LogAktivitas
  }
`;

module.exports = typeDefs;
