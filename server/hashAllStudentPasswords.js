// server/hashAllStudentPasswords.js
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './models/User.js'; // Make sure models/User.js exists inside server/

dotenv.config();

const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/school_Assignment';

const hashAllStudentPasswords = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log('✅ Connected to MongoDB');

    // Fetch all students and include password explicitly
    const students = await User.find({ role: 'student' }).select('+password');

    for (const student of students) {
      if (!student.password.startsWith('$2')) { // If not already hashed
        student.password = await bcrypt.hash(student.password, 10);
        await student.save();
        console.log(`Hashed password for ${student.email}`);
      }
    }

    console.log('✅ All student passwords hashed successfully!');
  } catch (error) {
    console.error('Error hashing passwords:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

hashAllStudentPasswords();
