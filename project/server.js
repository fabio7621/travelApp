require('dotenv').config();
const express = require('express');
const path = require('path');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(express.json());
app.use('/mock-data', express.static(path.join(__dirname, 'data')));

app.get('/', (req, res) => {
  res.send('Travel Footprint API is running');
});

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
