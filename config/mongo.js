const mongoose = require('mongoose');

const connectMongo = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/product_db');
  console.log('MongoDB connected');
};

module.exports = connectMongo;
