import mongoose from 'mongoose';
import User from './models/User.js';

async function update() {
  try {
    await mongoose.connect('mongodb://localhost:27017/school_Assignment');
    await User.updateOne({ email: 'alex@gmail.com' }, { password: '123456' });
    console.log('Password updated for alex@gmail.com');
  } catch (error) {
    console.error(error);
  } finally {
    mongoose.disconnect();
  }
}

update();
