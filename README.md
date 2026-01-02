#  Gym & Lifestyle Planner

Aplikasi perencanaan gym dan lifestyle dengan arsitektur microservices menggunakan Node.js, GraphQL, REST API, React, PostgreSQL, dan Docker.

##  Daftar Isi

- [Arsitektur](#-arsitektur)
- [Tech Stack](#-tech-stack)
- [Struktur Project](#-struktur-project)
- [Prerequisites](#-prerequisites)
- [Instalasi](#-instalasi)
- [Menjalankan Aplikasi](#-menjalankan-aplikasi)
- [API Documentation](#-api-documentation)
- [Frontend Features](#-frontend-features)
- [Authentication](#authentication)
- [Docker Commands](#-docker-commands)
- [Troubleshooting](#-troubleshooting)

##  Arsitektur

Aplikasi ini menggunakan arsitektur microservices dengan komponen berikut:

### Backend Services
1. **user-service** (REST API) - Port 3001
   - Manajemen user dan trainer
   - Authentication & Authorization (JWT)
   - Profile management

2. **workout-service** (GraphQL) - Port 3002
   - Program latihan gym
   - Rutinitas olahraga
   - Daftar latihan

3. **diet-service** (GraphQL) - Port 3003
   - Program diet & nutrisi
   - Meal planning
   - Tracking kalori dan makro nutrisi

4. **schedule-service** (REST API) - Port 3004
   - Jadwal latihan & diet
   - Calendar management
   - Reminder notifications

5. **progress-service** (GraphQL) - Port 3005
   - Tracking progres tubuh
   - Berat badan, body fat, BMI
   - Statistik & grafik progres

6. **subscription-service** (REST API) - Port 3006
   - Paket membership
   - Langganan user
   - Payment management

### API Gateway
- **Apollo Gateway** - Port 4000
  - Federation untuk GraphQL services
  - Unified GraphQL endpoint

### Frontend
- **React + Vite** - Port 5173
  - Modern UI/UX dengan Tailwind CSS
  - Dashboard interaktif
  - Integration dengan REST & GraphQL API

##  Tech Stack

### Backend
- **Runtime**: Node.js 18
- **Framework**: Express.js
- **GraphQL**: Apollo Server & Apollo Gateway
- **Database**: PostgreSQL 15
- **ORM**: Sequelize
- **Authentication**: JWT (JSON Web Tokens)

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **GraphQL Client**: Apollo Client
- **HTTP Client**: Axios
- **Charts**: Recharts
- **Icons**: Heroicons

### DevOps
- **Containerization**: Docker & Docker Compose
- **Database**: PostgreSQL 15

##  Struktur Project

```
gym-lifestyle-planner/
 backend/
    user-service/
    workout-service/
    diet-service/
    schedule-service/
    progress-service/
    subscription-service/
 api-gateway/
 frontend/
 docker-compose.yml
 init-databases.sql
 README.md
```

##  Prerequisites

- Node.js 18+
- Docker & Docker Compose

##  Instalasi

### 1. Clone Repository

```powershell
git clone https://github.com/MysticHex/IAE-BAHAA.git
cd tubes-iae-bahaa
```

### 2. Setup Environment Variables

Gunakan file `.env` yang sudah disediakan di setiap service. Untuk production, sesuaikan konfigurasi di `docker-compose.yml`.

##  Menjalankan Aplikasi

### Menggunakan Docker Compose (Recommended)

#### 1. Build Images

```powershell
docker-compose build
```

#### 2. Run Services

```powershell
docker-compose up -d
```

#### 3. Check Logs

```powershell
docker-compose logs -f
```

#### 4. Akses Aplikasi

- **Frontend**: http://localhost:5173
- **API Gateway (GraphQL Playground)**: http://localhost:4000/graphql
- **User Service**: http://localhost:3001
- **Schedule Service**: http://localhost:3004
- **Subscription Service**: http://localhost:3006

#### 5. Stop Services

```powershell
docker-compose down
```

##  API Documentation

### REST API Endpoints

#### User Service (Port 3001)
- `POST /api/register` - Registrasi user baru
- `POST /api/login` - Login user
- `GET /api/profile` - Get user profile (authenticated)
- `PUT /api/profile` - Update profile (authenticated)
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID
- `POST /api/trainer` - Create trainer profile
- `GET /api/trainers` - Get all trainers

#### Schedule Service (Port 3004)
- `POST /api/jadwal-latihan` - Create workout schedule
- `GET /api/jadwal-latihan/user/:userId` - Get user workout schedules
- `PUT /api/jadwal-latihan/:id` - Update workout schedule
- `DELETE /api/jadwal-latihan/:id` - Delete workout schedule
- `POST /api/jadwal-diet` - Create diet schedule
- `GET /api/jadwal-diet/user/:userId` - Get user diet schedules
- `POST /api/reminder` - Create reminder
- `GET /api/reminder/user/:userId` - Get user reminders

#### Subscription Service (Port 3006)
- `GET /api/paket` - Get all membership packages
- `GET /api/paket/:id` - Get package by ID
- `POST /api/paket` - Create new package (admin)
- `PUT /api/paket/:id` - Update package (admin)
- `POST /api/langganan` - Create subscription
- `GET /api/langganan/user/:userId` - Get user subscriptions
- `GET /api/langganan/aktif/:userId` - Get active subscription
- `POST /api/pembayaran` - Create payment
- `GET /api/pembayaran/user/:userId` - Get user payments

### GraphQL API (Port 4000)

GraphQL API melalui Apollo Gateway menggabungkan 3 services:
- Workout Service
- Diet Service
- Progress Service

Akses **GraphQL Playground** di: http://localhost:4000/graphql

#### Contoh Query

**Get All Workout Programs:**
```graphql
query {
  getAllPrograms {
    id
    namaProgram
    deskripsi
    level
    durasi
  }
}
```

**Get User Progress:**
```graphql
query {
  getProgresByUser(userId: 1) {
    id
    tanggal
    beratBadan
    bodyFat
  }
}
```

**Get All Diet Programs:**
```graphql
query {
  getAllDietPrograms {
    id
    namaProgram
    deskripsi
    targetKalori
    protein
    karbohidrat
    lemak
  }
}
```

##  Frontend Features

-  **Authentication** - Login & Register
-  **Dashboard** - Statistik dan overview
-  **Program Workout** - List dan detail program latihan
-  **Program Diet** - List dan detail program diet
-  **Schedule Management** - Jadwal workout dan diet
-  **Progress Tracking** - Charts dan grafik progres
-  **Subscription Management** - Membership packages
-  **User Profile** - Edit profile dan settings

## Authentication

Aplikasi menggunakan JWT (JSON Web Tokens):
1. User register/login melalui User Service
2. Token disimpan di localStorage
3. Request authenticated dengan header: `Authorization: Bearer <token>`

##  Docker Commands

### Service Management

```powershell
# Build specific service
docker-compose build user-service

# Rebuild without cache
docker-compose build --no-cache user-service

# Restart specific service
docker-compose restart user-service

# Stop specific service
docker-compose stop user-service
```

### Logs & Debugging

```powershell
# View logs for specific service
docker-compose logs -f user-service

# View last 100 lines
docker-compose logs --tail 100 user-service

# Execute command in container
docker-compose exec user-service sh

# View all running containers
docker-compose ps
```

### Cleanup

```powershell
# Stop and remove containers
docker-compose down

# Remove containers and volumes
docker-compose down -v

# Remove unused images
docker image prune -a
```

##  Troubleshooting

### Database Connection Issues

```powershell
# Check if PostgreSQL is running
docker-compose ps postgres

# Check database logs
docker-compose logs postgres

# Connect to database
docker-compose exec postgres psql -U postgres

# List all databases
docker-compose exec postgres psql -U postgres -c "\l"
```

### Service Not Starting

```powershell
# Check service logs
docker-compose logs <service-name>

# Rebuild service
docker-compose build --no-cache <service-name>
docker-compose up -d <service-name>

# Check service health
docker-compose ps
```

### Port Already in Use

```powershell
# Find process using port (e.g., 3001)
netstat -ano | findstr :3001

# Kill process by PID
taskkill /PID <PID> /F
```

### Frontend Not Loading

```powershell
# Rebuild frontend with fresh dependencies
docker-compose build --no-cache frontend
docker-compose up -d frontend

# Check environment variables
docker-compose exec frontend env | grep VITE_
```

### GraphQL Gateway Issues

```powershell
# Wait for services to be ready
docker-compose logs -f api-gateway

# Restart gateway after services are up
docker-compose restart api-gateway
```

##  Team

Project ini dibuat sebagai tugas **Infrastructure as Code Engineering (IAE)**.

---

**Happy Coding! **
