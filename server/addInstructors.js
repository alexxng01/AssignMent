import mongoose from 'mongoose';
import User from './models/User.js';
import bcrypt from 'bcryptjs';

async function addInstructors() {
  try {
    await mongoose.connect('mongodb://localhost:27017/school_Assignment');

    const instructorPassword = await bcrypt.hash('123456', 10);

    const instructors = [
      {
        name: 'Dr. Sarah Johnson',
        email: 'sarah@gmail.com',
        password: instructorPassword,
        role: 'instructor'
      },
      {
        name: 'Prof. Michael Brown',
        email: 'michael@gmail.com',
        password: instructorPassword,
        role: 'instructor'
      }
    ];

    for (const instructorData of instructors) {
      await User.findOneAndUpdate(
        { email: instructorData.email },
        instructorData,
        { upsert: true, new: true }
      );
      console.log(`Instructor ${instructorData.email} added or updated`);
    }

    console.log('Instructors added successfully');
  } catch (error) {
    console.error('Error adding instructors:', error);
  } finally {
    mongoose.disconnect();
  }
}

addInstructors();
