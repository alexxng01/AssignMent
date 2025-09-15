import mongoose from 'mongoose';
import User from './models/User.js';
import bcrypt from 'bcryptjs';

async function addAdmin() {
  try {
    await mongoose.connect('mongodb://localhost:27017/school_Assignment');

    const adminPassword = await bcrypt.hash('123456', 10);

    const admin = {
      name: 'System Administrator',
      email: 'admin@school.com',
      password: adminPassword,
      role: 'admin'
    };

    await User.findOneAndUpdate(
      { email: admin.email },
      admin,
      { upsert: true, new: true }
    );

    console.log('Admin added or updated');
  } catch (error) {
    console.error('Error adding admin:', error);
  } finally {
    mongoose.disconnect();
  }
}

addAdmin();
