const gql = require('graphql-tag');

const typeDefs = gql`
  type ProgramLatihan @key(fields: "id") {
    id: ID!
    userId: ID!
    trainerId: ID
    namaProgram: String!
    deskripsi: String
    tingkatKesulitan: TingkatKesulitan!
    targetOtot: [String!]!
    durasi: Int!
    aktif: Boolean!
    rutinitas: [RutinitasLatihan!]!
    createdAt: String!
    updatedAt: String!
  }

  type RutinitasLatihan {
    id: ID!
    programId: ID!
    hariKe: Int!
    namaRutinitas: String!
    catatan: String
    daftarLatihan: [Latihan!]!
    createdAt: String!
    updatedAt: String!
  }

  type Latihan {
    id: ID!
    rutinitasId: ID!
    namaLatihan: String!
    jenisLatihan: JenisLatihan!
    targetOtot: String
    set: Int
    repetisi: Int
    durasi: Int
    beban: Float
    istirahat: Int
    instruksi: String
    videoUrl: String
    urutan: Int!
    createdAt: String!
    updatedAt: String!
  }

  enum TingkatKesulitan {
    pemula
    menengah
    lanjutan
  }

  enum JenisLatihan {
    strength
    cardio
    flexibility
    balance
  }

  input ProgramLatihanInput {
    userId: ID!
    trainerId: ID
    namaProgram: String!
    deskripsi: String
    tingkatKesulitan: TingkatKesulitan!
    targetOtot: [String!]!
    durasi: Int!
  }

  input RutinitasLatihanInput {
    programId: ID!
    hariKe: Int!
    namaRutinitas: String!
    catatan: String
  }

  input LatihanInput {
    rutinitasId: ID!
    namaLatihan: String!
    jenisLatihan: JenisLatihan!
    targetOtot: String
    set: Int
    repetisi: Int
    durasi: Int
    beban: Float
    istirahat: Int
    instruksi: String
    videoUrl: String
    urutan: Int
  }

  type Query {
    getAllPrograms: [ProgramLatihan!]!
    getProgramById(id: ID!): ProgramLatihan
    getProgramsByUser(userId: ID!): [ProgramLatihan!]!
    getRutinitasByProgram(programId: ID!): [RutinitasLatihan!]!
    getLatihanByRutinitas(rutinitasId: ID!): [Latihan!]!
  }

  type Mutation {
    createProgram(input: ProgramLatihanInput!): ProgramLatihan!
    updateProgram(id: ID!, input: ProgramLatihanInput!): ProgramLatihan!
    deleteProgram(id: ID!): Boolean!
    
    createRutinitas(input: RutinitasLatihanInput!): RutinitasLatihan!
    updateRutinitas(id: ID!, input: RutinitasLatihanInput!): RutinitasLatihan!
    deleteRutinitas(id: ID!): Boolean!
    
    createLatihan(input: LatihanInput!): Latihan!
    updateLatihan(id: ID!, input: LatihanInput!): Latihan!
    deleteLatihan(id: ID!): Boolean!
  }
`;

module.exports = typeDefs;