const axios = require('axios');

const USER_API = process.env.USER_API || 'http://localhost:3001/api';
const WORKOUT_API = process.env.WORKOUT_API || 'http://localhost:4000/graphql';

async function seedData() {
  try {
    console.log('🌱 Mulai seeding data...\n');

    // 1. Register User
    console.log('1️⃣ Creating user...');
    let user, token;
    
    try {
      const registerRes = await axios.post(`${USER_API}/register`, {
        nama: 'John Doe',
        email: 'john@example.com',
        password: 'password123'
      });
      
      user = registerRes.data.data.user;
      token = registerRes.data.data.token;
      console.log(`✅ User created: ${user.nama} (ID: ${user.id})\n`);
    } catch (error) {
      if (error.response?.data?.errors?.email) {
        console.log('⚠️ User already exists, logging in instead...');
        const loginRes = await axios.post(`${USER_API}/login`, {
          email: 'john@example.com',
          password: 'password123'
        });
        user = loginRes.data.data.user;
        token = loginRes.data.data.token;
        console.log(`✅ Logged in: ${user.nama} (ID: ${user.id})\n`);
      } else {
        throw error;
      }
    }

    // 2. Create Workout Program
    console.log('2️⃣ Creating workout program...');
    const createProgramMutation = `
      mutation CreateProgram($input: ProgramLatihanInput!) {
        createProgram(input: $input) {
          id
          namaProgram
          userId
        }
      }
    `;

    const programRes = await axios.post(WORKOUT_API, {
      query: createProgramMutation,
      variables: {
        input: {
          userId: user.id,
          namaProgram: 'Program Pemula 4 Minggu',
          deskripsi: 'Program latihan untuk pemula dengan fokus pada strength training dasar',
          tingkatKesulitan: 'pemula',
          targetOtot: ['Dada', 'Punggung', 'Kaki', 'Lengan'],
          durasi: 28
        }
      }
    }, {
      headers: { 'Content-Type': 'application/json' }
    });

    if (programRes.data.errors) {
      throw new Error(JSON.stringify(programRes.data.errors));
    }

    const programId = programRes.data.data.createProgram.id;
    console.log(`✅ Workout program created (ID: ${programId})\n`);

    // 3. Create Rutinitas (Day 1)
    console.log('3️⃣ Creating workout routines...');
    const createRutinitasMutation = `
      mutation CreateRutinitas($input: RutinitasLatihanInput!) {
        createRutinitas(input: $input) {
          id
          namaRutinitas
        }
      }
    `;

    const rutinitas1 = await axios.post(WORKOUT_API, {
      query: createRutinitasMutation,
      variables: {
        input: {
          programId: programId,
          hariKe: 1,
          namaRutinitas: 'Upper Body - Push',
          catatan: 'Fokus pada gerakan push untuk dada dan triceps'
        }
      }
    });

    if (rutinitas1.data.errors) {
      throw new Error(JSON.stringify(rutinitas1.data.errors));
    }

    const rutinitasId = rutinitas1.data.data.createRutinitas.id;
    console.log(`✅ Routine created: ${rutinitas1.data.data.createRutinitas.namaRutinitas}\n`);

    // 4. Create Exercises
    console.log('4️⃣ Creating exercises...');
    const createLatihanMutation = `
      mutation CreateLatihan($input: LatihanInput!) {
        createLatihan(input: $input) {
          id
          namaLatihan
        }
      }
    `;

    const exercises = [
      { namaLatihan: 'Push Up', jenisLatihan: 'strength', targetOtot: 'Dada', sets: 3, reps: 12, urutan: 1 },
      { namaLatihan: 'Dumbbell Bench Press', jenisLatihan: 'strength', targetOtot: 'Dada', sets: 3, reps: 10, urutan: 2 },
      { namaLatihan: 'Tricep Dips', jenisLatihan: 'strength', targetOtot: 'Triceps', sets: 3, reps: 12, urutan: 3 }
    ];

    for (const ex of exercises) {
      await axios.post(WORKOUT_API, {
        query: createLatihanMutation,
        variables: {
          input: {
            rutinitasId: rutinitasId,
            ...ex
          }
        }
      });
      console.log(`✅ Exercise added: ${ex.namaLatihan}`);
    }

    // 5. Create Multiple Diet Programs
    console.log('\n5️⃣ Creating diet programs...');
    const createDietMutation = `
      mutation CreateDietProgram(
        $nama: String!
        $deskripsi: String
        $tujuan: String!
        $targetKalori: Int
        $targetProtein: Int
        $targetKarbohidrat: Int
        $targetLemak: Int
        $durasi: Int
      ) {
        createDietProgram(
          nama: $nama
          deskripsi: $deskripsi
          tujuan: $tujuan
          targetKalori: $targetKalori
          targetProtein: $targetProtein
          targetKarbohidrat: $targetKarbohidrat
          targetLemak: $targetLemak
          durasi: $durasi
        ) {
          id
          nama
        }
      }
    `;

    const dietPrograms = [
      {
        nama: 'Diet Cutting - 1500 Kalori',
        deskripsi: 'Program diet untuk cutting dengan defisit kalori, cocok untuk menurunkan berat badan',
        tujuan: 'Penurunan Berat',
        targetKalori: 1500,
        targetProtein: 120,
        targetKarbohidrat: 150,
        targetLemak: 50,
        durasi: 8
      },
      {
        nama: 'Diet Maintenance - 2000 Kalori',
        deskripsi: 'Diet seimbang untuk maintenance dengan kalori 2000/hari',
        tujuan: 'Maintenance',
        targetKalori: 2000,
        targetProtein: 150,
        targetKarbohidrat: 200,
        targetLemak: 70,
        durasi: 4
      },
      {
        nama: 'Diet Bulking - 2500 Kalori',
        deskripsi: 'Program diet untuk bulking dengan surplus kalori, cocok untuk menambah massa otot',
        tujuan: 'Penambahan Massa',
        targetKalori: 2500,
        targetProtein: 180,
        targetKarbohidrat: 300,
        targetLemak: 80,
        durasi: 12
      },
      {
        nama: 'Diet Keto - 1800 Kalori',
        deskripsi: 'Program diet ketogenik rendah karbohidrat tinggi lemak',
        tujuan: 'Penurunan Berat',
        targetKalori: 1800,
        targetProtein: 110,
        targetKarbohidrat: 50,
        targetLemak: 140,
        durasi: 8
      }
    ];

    let dietProgramId;
    for (const diet of dietPrograms) {
      const dietRes = await axios.post(WORKOUT_API, {
        query: createDietMutation,
        variables: diet
      });

      if (dietRes.data.errors) {
        throw new Error(JSON.stringify(dietRes.data.errors));
      }

      console.log(`✅ Diet program created: ${dietRes.data.data.createDietProgram.nama}`);
      
      // Save first diet program for assignment
      if (!dietProgramId) {
        dietProgramId = dietRes.data.data.createDietProgram.id;
      }
    }
    console.log('');

    // 5b. Assign Diet to User
    console.log('5️⃣b Creating user diet assignment...');
    const assignDietMutation = `
      mutation AssignDiet($userId: Int!, $programDietId: Int!) {
        assignDietToUser(userId: $userId, programDietId: $programDietId) {
          id
          userId
          programDietId
          status
        }
      }
    `;

    const assignDietRes = await axios.post(WORKOUT_API, {
      query: assignDietMutation,
      variables: {
        userId: user.id,
        programDietId: dietProgramId
      }
    });

    if (assignDietRes.data.errors) {
      console.log('⚠️ Could not assign diet (may not be implemented):', assignDietRes.data.errors[0].message);
    } else {
      console.log(`✅ Diet assigned to user\n`);
    }

    // 6. Create Progress Entry
    console.log('6️⃣ Creating progress entry...');
    const createProgresMutation = `
      mutation CreateProgres(
        $userId: Int!
        $tanggal: String
        $beratBadan: Float
        $tinggiBadan: Float
        $bodyFat: Float
        $lingkarPinggang: Float
      ) {
        createProgres(
          userId: $userId
          tanggal: $tanggal
          beratBadan: $beratBadan
          tinggiBadan: $tinggiBadan
          bodyFat: $bodyFat
          lingkarPinggang: $lingkarPinggang
        ) {
          id
          beratBadan
          bmi
        }
      }
    `;

    const progresRes = await axios.post(WORKOUT_API, {
      query: createProgresMutation,
      variables: {
        userId: user.id,
        tanggal: new Date().toISOString().split('T')[0],
        beratBadan: 75.5,
        tinggiBadan: 175,
        bodyFat: 18.5,
        lingkarPinggang: 85
      }
    });

    console.log(`✅ Progress entry created (BMI: ${progresRes.data.data.createProgres.bmi?.toFixed(2)})\n`);

    console.log('🎉 Seeding completed successfully!');
    console.log(`\n📋 Login credentials:`);
    console.log(`   Email: john@example.com`);
    console.log(`   Password: password123`);
    console.log(`   User ID: ${user.id}\n`);

  } catch (error) {
    console.error('❌ Seeding failed:', error.response?.data || error.message);
    if (error.response?.data?.errors) {
      console.error('GraphQL Errors:', JSON.stringify(error.response.data.errors, null, 2));
    }
  }
}

seedData();
