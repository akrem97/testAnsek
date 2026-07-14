import mongoose from 'mongoose';

const dbConnect = async (): Promise<void> => {
  try {
    await mongoose.connect(process.env.MONGODB_URL as string);
    console.log('Connected successfully');
  } catch (error) {
    console.error('Database error:', error);
  }
};

export default dbConnect;
