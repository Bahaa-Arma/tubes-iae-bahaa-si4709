# Gym & Lifestyle Planner

Aplikasi perencanaan gym dan lifestyle dengan arsitektur microservices menggunakan Node.js, GraphQL, REST API, React, PostgreSQL, Docker, dan Kubernetes.

## 📋 Daftar Isi

- [Arsitektur](#arsitektur)
- [Tech Stack](#tech-stack)
- [Struktur Project](#struktur-project)
- [Prerequisites](#prerequisites)
- [Instalasi](#instalasi)
- [Menjalankan Aplikasi](#menjalankan-aplikasi)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)

## 🏗️ Arsitektur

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

## 🛠️ Tech Stack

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
- **Containerization**: Docker
- **Orchestration**: Kubernetes
- **Database**: PostgreSQL

## 📁 Struktur Project

\`\`\`
gym-lifestyle-planner/
├── backend/
│   ├── user-service/
│   │   ├── src/
│   │   │   ├── config/
│   │   │   │   └── database.js
│   │   │   ├── controllers/
│   │   │   │   └── userController.js
│   │   │   ├── middleware/
│   │   │   │   └── auth.js
│   │   │   ├── models/
│   │   │   │   └── index.js
│   │   │   ├── routes/
│   │   │   │   └── userRoutes.js
│   │   │   └── server.js
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── .env.example
│   ├── workout-service/
│   │   ├── src/
│   │   │   ├── config/
│   │   │   ├── graphql/
│   │   │   │   ├── typeDefs.js
│   │   │   │   └── resolvers.js
│   │   │   ├── models/
│   │   │   └── server.js
│   │   ├── Dockerfile
│   │   └── package.json
│   ├── diet-service/
│   ├── schedule-service/
│   ├── progress-service/
│   └── subscription-service/
├── api-gateway/
│   ├── src/
│   │   └── server.js
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── layout/
│   │   ├── config/
│   │   │   ├── apiClient.js
│   │   │   └── apolloClient.js
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   ├── workout/
│   │   │   ├── diet/
│   │   │   ├── schedule/
│   │   │   ├── progress/
│   │   │   └── subscription/
│   │   ├── store/
│   │   │   └── authStore.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── vite.config.js
├── k8s/
│   ├── namespace.yaml
│   ├── postgres.yaml
│   ├── user-service.yaml
│   ├── workout-service.yaml
│   ├── diet-service.yaml
│   ├── schedule-service.yaml
│   ├── progress-service.yaml
│   ├── subscription-service.yaml
│   ├── api-gateway.yaml
│   ├── frontend.yaml
│   └── ingress.yaml
├── docker-compose.yml
├── init-databases.sql
└── README.md
\`\`\`

## 📋 Prerequisites

- Node.js 18+
- PostgreSQL 15+
- Docker & Docker Compose
- Kubernetes & kubectl (untuk deployment K8s)

## 🚀 Instalasi

### 1. Clone Repository

\`\`\`powershell
git clone <repository-url>
cd gym-lifestyle-planner
\`\`\`

### 2. Setup Environment Variables

Setiap service memiliki file \`.env.example\`. Copy dan rename menjadi \`.env\`:

\`\`\`powershell
# Backend Services
Copy-Item backend\\user-service\\.env.example backend\\user-service\\.env
Copy-Item backend\\workout-service\\.env.example backend\\workout-service\\.env
Copy-Item backend\\diet-service\\.env.example backend\\diet-service\\.env
Copy-Item backend\\schedule-service\\.env.example backend\\schedule-service\\.env
Copy-Item backend\\progress-service\\.env.example backend\\progress-service\\.env
Copy-Item backend\\subscription-service\\.env.example backend\\subscription-service\\.env

# API Gateway
Copy-Item api-gateway\\.env.example api-gateway\\.env

# Frontend
Copy-Item frontend\\.env.example frontend\\.env
\`\`\`

### 3. Install Dependencies (Development)

\`\`\`powershell
# Backend Services
cd backend\\user-service
npm install
cd ..\\..

cd backend\\workout-service
npm install
cd ..\\..

cd backend\\diet-service
npm install
cd ..\\..

cd backend\\schedule-service
npm install
cd ..\\..

cd backend\\progress-service
npm install
cd ..\\..

cd backend\\subscription-service
npm install
cd ..\\..

# API Gateway
cd api-gateway
npm install
cd ..

# Frontend
cd frontend
npm install
cd ..
\`\`\`

## 💻 Menjalankan Aplikasi

### Metode 1: Development (Lokal)

#### 1. Setup Database

\`\`\`powershell
# Jalankan PostgreSQL
# Buat databases:
# - user_service_db
# - workout_service_db
# - diet_service_db
# - schedule_service_db
# - progress_service_db
# - subscription_service_db
\`\`\`

#### 2. Jalankan Backend Services

\`\`\`powershell
# Terminal 1 - User Service
cd backend\\user-service
npm run dev

# Terminal 2 - Workout Service
cd backend\\workout-service
npm run dev

# Terminal 3 - Diet Service
cd backend\\diet-service
npm run dev

# Terminal 4 - Schedule Service
cd backend\\schedule-service
npm run dev

# Terminal 5 - Progress Service
cd backend\\progress-service
npm run dev

# Terminal 6 - Subscription Service
cd backend\\subscription-service
npm run dev
\`\`\`

#### 3. Jalankan API Gateway

\`\`\`powershell
# Terminal 7 - API Gateway
cd api-gateway
npm run dev
\`\`\`

#### 4. Jalankan Frontend

\`\`\`powershell
# Terminal 8 - Frontend
cd frontend
npm run dev
\`\`\`

#### 5. Akses Aplikasi

- Frontend: http://localhost:5173
- API Gateway (GraphQL): http://localhost:4000/graphql
- User Service: http://localhost:3001
- Schedule Service: http://localhost:3004
- Subscription Service: http://localhost:3006

### Metode 2: Docker Compose

#### 1. Build Images

\`\`\`powershell
docker-compose build
\`\`\`

#### 2. Run Services

\`\`\`powershell
docker-compose up -d
\`\`\`

#### 3. Check Logs

\`\`\`powershell
docker-compose logs -f
\`\`\`

#### 4. Stop Services

\`\`\`powershell
docker-compose down
\`\`\`

### Metode 3: Kubernetes

#### 1. Build Docker Images

\`\`\`powershell
# Build semua images
docker build -t user-service:latest ./backend/user-service
docker build -t workout-service:latest ./backend/workout-service
docker build -t diet-service:latest ./backend/diet-service
docker build -t schedule-service:latest ./backend/schedule-service
docker build -t progress-service:latest ./backend/progress-service
docker build -t subscription-service:latest ./backend/subscription-service
docker build -t api-gateway:latest ./api-gateway
docker build -t frontend:latest ./frontend
\`\`\`

#### 2. Apply Kubernetes Manifests

\`\`\`powershell
# Create namespace
kubectl apply -f k8s/namespace.yaml

# Deploy database
kubectl apply -f k8s/postgres.yaml

# Wait for postgres to be ready
kubectl wait --for=condition=ready pod -l app=postgres -n gym-planner --timeout=300s

# Deploy backend services
kubectl apply -f k8s/user-service.yaml
kubectl apply -f k8s/workout-service.yaml
kubectl apply -f k8s/diet-service.yaml
kubectl apply -f k8s/schedule-service.yaml
kubectl apply -f k8s/progress-service.yaml
kubectl apply -f k8s/subscription-service.yaml

# Deploy API Gateway
kubectl apply -f k8s/api-gateway.yaml

# Deploy Frontend
kubectl apply -f k8s/frontend.yaml

# Setup Ingress
kubectl apply -f k8s/ingress.yaml
\`\`\`

#### 3. Check Status

\`\`\`powershell
kubectl get pods -n gym-planner
kubectl get services -n gym-planner
kubectl get ingress -n gym-planner
\`\`\`

#### 4. Port Forward (Optional untuk testing)

\`\`\`powershell
kubectl port-forward svc/frontend 8080:80 -n gym-planner
\`\`\`

## 📚 API Documentation

### REST API Endpoints

#### User Service (Port 3001)
- \`POST /api/register\` - Registrasi user baru
- \`POST /api/login\` - Login user
- \`GET /api/profile\` - Get user profile (authenticated)
- \`PUT /api/profile\` - Update profile (authenticated)
- \`GET /api/users\` - Get all users (admin only)
- \`GET /api/users/:id\` - Get user by ID
- \`POST /api/trainer\` - Create trainer profile
- \`GET /api/trainers\` - Get all trainers

#### Schedule Service (Port 3004)
- \`POST /api/jadwal-latihan\` - Create workout schedule
- \`GET /api/jadwal-latihan/user/:userId\` - Get user workout schedules
- \`PUT /api/jadwal-latihan/:id\` - Update workout schedule
- \`DELETE /api/jadwal-latihan/:id\` - Delete workout schedule
- \`POST /api/jadwal-diet\` - Create diet schedule
- \`GET /api/jadwal-diet/user/:userId\` - Get user diet schedules
- \`POST /api/reminder\` - Create reminder
- \`GET /api/reminder/user/:userId\` - Get user reminders

#### Subscription Service (Port 3006)
- \`GET /api/paket\` - Get all membership packages
- \`GET /api/paket/:id\` - Get package by ID
- \`POST /api/paket\` - Create new package (admin)
- \`PUT /api/paket/:id\` - Update package (admin)
- \`POST /api/langganan\` - Create subscription
- \`GET /api/langganan/user/:userId\` - Get user subscriptions
- \`GET /api/langganan/aktif/:userId\` - Get active subscription
- \`POST /api/pembayaran\` - Create payment
- \`GET /api/pembayaran/user/:userId\` - Get user payments

### GraphQL API (Port 4000)

GraphQL API melalui Apollo Gateway menggabungkan 3 services:
- Workout Service
- Diet Service
- Progress Service

Akses GraphQL Playground di: http://localhost:4000/graphql

## 🔐 Authentication

Aplikasi menggunakan JWT (JSON Web Tokens) untuk authentication.

### Flow:
1. User register/login melalui User Service
2. Server mengembalikan JWT token
3. Token disimpan di localStorage
4. Setiap request menyertakan token di header: \`Authorization: Bearer <token>\`

## 🎨 Frontend Features

- ✅ Authentication (Login & Register)
- ✅ Dashboard dengan statistik
- ✅ Program Workout (list & detail)
- ✅ Program Diet (list & detail)
- ✅ Schedule Management
- ✅ Progress Tracking dengan charts
- ✅ Subscription Management
- ✅ User Profile

## 🐳 Docker Commands

\`\`\`powershell
# Build specific service
docker-compose build user-service

# Restart specific service
docker-compose restart user-service

# View logs for specific service
docker-compose logs -f user-service

# Execute command in container
docker-compose exec user-service sh

# Remove all containers and volumes
docker-compose down -v
\`\`\`

## ☸️ Kubernetes Commands

\`\`\`powershell
# Get all resources in namespace
kubectl get all -n gym-planner

# Describe pod
kubectl describe pod <pod-name> -n gym-planner

# View logs
kubectl logs <pod-name> -n gym-planner

# Execute command in pod
kubectl exec -it <pod-name> -n gym-planner -- sh

# Delete all resources
kubectl delete namespace gym-planner

# Scale deployment
kubectl scale deployment user-service --replicas=3 -n gym-planner
\`\`\`

## 🔧 Troubleshooting

### Database Connection Issues

\`\`\`powershell
# Check if PostgreSQL is running
docker-compose ps postgres

# Check database logs
docker-compose logs postgres

# Connect to database
docker-compose exec postgres psql -U postgres
\`\`\`

### Service Not Starting

\`\`\`powershell
# Check service logs
docker-compose logs <service-name>

# Rebuild service
docker-compose build --no-cache <service-name>
docker-compose up -d <service-name>
\`\`\`

## 📝 Naming Convention

- **Variabel umum**: Bahasa Indonesia (nama, email, deskripsi, dll)
- **Variabel teknis**: Bahasa Inggris (req, res, next, id, token, data, user)

## 🤝 Contributing

1. Fork repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

ISC

## 👥 Team

Project ini dibuat sebagai tugas IAE (Infrastructure as Code Engineering)

---

**Happy Coding! 🚀**
