require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const bugRoutes = require('./routes/bugRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'DevTrack API is running' });
});

app.use('/api/bugs', bugRoutes);

app.use(notFound);
app.use(errorHandler);

const start = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`DevTrack backend running on port ${PORT}`);
  });
};

start();
