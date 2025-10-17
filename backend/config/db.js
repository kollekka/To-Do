import mongoose from 'mongoose';

/**
 * Connects to the MongoDB database.
 * @async
 * @function connect
 * @returns {Promise<void>} A promise that resolves when the connection is established.
 */
const connect = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/Todo');
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err);
  }
};

export default connect;