import mongoose from 'mongoose';
import User from '../models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const makeAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Update user to admin
    const result = await User.findOneAndUpdate(
      { email: 'vinaybhadouria2000@gmail.com' },
      { role: 'admin' },
      { new: true }
    );

    if (result) {
      console.log('✅ User updated to admin:', result);
    } else {
      console.log('❌ User not found');
    }

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

makeAdmin();