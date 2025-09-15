import mongoose from 'mongoose';
import User from './models/User.js';
import bcrypt from 'bcryptjs';

async function addStudents() {
  try {
    await mongoose.connect('mongodb://localhost:27017/school_Assignment');

    const studentPassword = await bcrypt.hash('123456', 10);

    const students = [
      {
        name: 'John Smith',
        email: 'student1@gmail.com',
        password: studentPassword,
        role: 'student',
        admissionData: {
          studentId: 'STU001',
          grade: '10th',
          parentContact: '+1234567890',
          address: '123 Main St, City, State',
          dateOfBirth: new Date('2008-05-15'),
          emergencyContact: '+1987654321'
        }
      },
      {
        name: 'Rahul Mahato',
        email: 'emma@school.com',
        password: studentPassword,
        role: 'student',
        admissionData: {
          studentId: 'STU002',
          grade: '11th',
          parentContact: '+1234567891',
          address: '456 Oak Ave, City, State',
          dateOfBirth: new Date('2007-08-22'),
          emergencyContact: '+1987654322'
        }
      },
      {
        name: 'Alex ',
        email: 'alex@school.com',
        password: studentPassword,
        role: 'student',
        admissionData: {
          studentId: 'STU003',
          grade: '12th',
          parentContact: '+1234567892',
          address: '789 Pine St, City, State',
          dateOfBirth: new Date('2006-12-10'),
          emergencyContact: '+1987654323'
        }
      }
    ];

    for (const studentData of students) {
      await User.findOneAndUpdate(
        { email: studentData.email },
        studentData,
        { upsert: true, new: true }
      );
      console.log(`Student ${studentData.email} added or updated`);
    }

    console.log('Students added successfully');
  } catch (error) {
    console.error('Error adding students:', error);
  } finally {
    mongoose.disconnect();
  }
}

addStudents();
