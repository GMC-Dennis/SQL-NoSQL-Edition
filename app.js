require('dotenv').config();
const express = require('express');
const connectMongo = require('./config/mongo');
const nosqlRoutes = require('./routes/nosqlRoutes');
const sqlRoutes = require('./routes/sqlRoutes');

const app = express();
app.use(express.json());

app.use('/api/mongo', nosqlRoutes);
app.use('/api/mysql', sqlRoutes);

const PORT = process.env.PORT || 3000;

const start = async () => {
  await connectMongo();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

start();
