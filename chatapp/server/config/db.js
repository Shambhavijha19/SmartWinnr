const mongoose = require('mongoose');

// Support an in-memory MongoDB for local development when MONGO_URI is not provided.
// Uses mongodb-memory-server to spin up a temporary MongoDB instance.
const connectDB = async () => {
  try {
    if (process.env.MONGO_URI && process.env.MONGO_URI.length > 0) {
      const conn = await mongoose.connect(process.env.MONGO_URI);

      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return conn;
    }

    // Fallback: start an in-memory MongoDB server
    console.log('MONGO_URI not set. Starting in-memory MongoDB for local development...');
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();

    const conn = await mongoose.connect(uri);

    console.log('In-memory MongoDB started.');
    // Keep reference so it doesn't get garbage-collected (useful for long-running dev session)
    connectDB._mongod = mongod;
    return conn;
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
