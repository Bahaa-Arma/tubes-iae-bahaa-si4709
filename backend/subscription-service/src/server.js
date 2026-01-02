const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { connectDB } = require('./config/database');
const subscriptionRoutes = require('./routes/subscriptionRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', subscriptionRoutes);

app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'subscription-service',
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 3006;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Subscription Service berjalan di port ${PORT}`);
  });
};

startServer();
