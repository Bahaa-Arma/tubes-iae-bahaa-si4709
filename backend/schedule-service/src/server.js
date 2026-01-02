const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { connectDB } = require('./config/database');
const scheduleRoutes = require('./routes/scheduleRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', scheduleRoutes);

app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'schedule-service',
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 3004;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Schedule Service berjalan di port ${PORT}`);
  });
};

startServer();
