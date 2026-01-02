const gql = require('graphql-tag');

const typeDefs = gql`
  type ProgramDiet {
    id: Int!
    nama: String!
    deskripsi: String
    tujuan: String
    targetKalori: Int
    targetProtein: Int
    targetKarbohidrat: Int
    targetLemak: Int
    durasi: Int
    trainerId: Int
    mealPlans: [MealPlan]
    createdAt: String
    updatedAt: String
  }

  type MealPlan {
    id: Int!
    programDietId: Int!
    hari: Int!
    namaMealPlan: String!
    totalKalori: Int
    makanan: [Makanan]
    createdAt: String
    updatedAt: String
  }

  type Makanan {
    id: Int!
    mealPlanId: Int!
    waktuMakan: String!
    namaMakanan: String!
    porsi: String
    kalori: Int
    protein: Float
    karbohidrat: Float
    lemak: Float
    serat: Float
    catatan: String
    urutan: Int
    createdAt: String
    updatedAt: String
  }

  type UserDiet {
    id: Int!
    userId: Int!
    programDietId: Int!
    tanggalMulai: String!
    tanggalSelesai: String
    status: String!
    program: ProgramDiet
    createdAt: String
    updatedAt: String
  }

  type Query {
    getAllDietPrograms: [ProgramDiet]
    getDietProgramById(id: Int!): ProgramDiet
    getDietProgramsByTujuan(tujuan: String!): [ProgramDiet]
    getUserDiets(userId: Int!): [UserDiet]
    getMealPlansByProgramId(programDietId: Int!): [MealPlan]
  }

  type Mutation {
    createDietProgram(
      nama: String!
      deskripsi: String
      tujuan: String
      targetKalori: Int
      targetProtein: Int
      targetKarbohidrat: Int
      targetLemak: Int
      durasi: Int
      trainerId: Int
    ): ProgramDiet

    updateDietProgram(
      id: Int!
      nama: String
      deskripsi: String
      tujuan: String
      targetKalori: Int
      targetProtein: Int
      targetKarbohidrat: Int
      targetLemak: Int
      durasi: Int
    ): ProgramDiet

    deleteDietProgram(id: Int!): Boolean

    createMealPlan(
      programDietId: Int!
      hari: Int!
      namaMealPlan: String!
      totalKalori: Int
    ): MealPlan

    createMakanan(
      mealPlanId: Int!
      waktuMakan: String!
      namaMakanan: String!
      porsi: String
      kalori: Int
      protein: Float
      karbohidrat: Float
      lemak: Float
      serat: Float
      catatan: String
      urutan: Int
    ): Makanan

    assignDietToUser(
      userId: Int!
      programDietId: Int!
    ): UserDiet

    updateUserDietStatus(
      id: Int!
      status: String!
    ): UserDiet
  }
`;

module.exports = typeDefs;
