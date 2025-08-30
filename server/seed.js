import mongoose from 'mongoose';
import User from './models/User.js';
import Course from './models/Course.js';
import dotenv from 'dotenv';

dotenv.config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/school_Assignment';
    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Course.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const admin = new User({
      name: 'System Administrator',
      email: 'alex@gmail.com',
      password: '123456',
      role: 'admin'
    });
    await admin.save();
    console.log('Admin user created');

    // Create instructor users
    const instructor1 = new User({
      name: 'Dr. Sarah Johnson',
      email: 'sarah@gmail.com',
      password: '123456',
      role: 'instructor',
      createdBy: admin._id
    });
    await instructor1.save();

    const instructor2 = new User({
      name: 'Prof. Michael Brown',
      email: 'michael@gmail.com',
      password: '123456',
      role: 'instructor',
      createdBy: admin._id
    });
    await instructor2.save();
    console.log('Instructor users created');

    // Create student users
    const students = [
      {
        name: 'John Smith',
        email: 'student1@gmail.com',
        password: '123456',
        role: 'student',
        admissionData: {
          studentId: 'STU001',
          grade: '10th',
          parentContact: '+1234567890',
          address: '123 Main St, City, State',
          dateOfBirth: new Date('2008-05-15'),
          emergencyContact: '+1987654321'
        },
        createdBy: admin._id
      },
      {
        name: 'Rahul Mahato',
        email: 'emma@school.com',
        password: '123456',
        role: 'student',
        admissionData: {
          studentId: 'STU002',
          grade: '11th',
          parentContact: '+1234567891',
          address: '456 Oak Ave, City, State',
          dateOfBirth: new Date('2007-08-22'),
          emergencyContact: '+1987654322'
        },
        createdBy: admin._id
      },
      {
        name: 'Alex ',
        email: 'alex@school.com',
        password: 'student123',
        role: 'student',
        admissionData: {
          studentId: 'STU003',
          grade: '12th',
          parentContact: '+1234567892',
          address: '789 Pine St, City, State',
          dateOfBirth: new Date('2006-12-10'),
          emergencyContact: '+1987654323'
        },
        createdBy: admin._id
      }
    ];

    const createdStudents = await User.insertMany(students);
    console.log('Student users created');

    // Create courses
    const courses = [
      {
        name: 'Advanced Mathematics',
        description: 'Comprehensive course covering calculus, algebra, and geometry',
        instructor: instructor1._id,
        duration: '1 semester',
        schedule: {
          days: ['Monday', 'Wednesday', 'Friday'],
          time: '9:00 AM - 10:30 AM'
        },
        capacity: 30,
        enrolledStudents: [createdStudents[0]._id, createdStudents[1]._id]
      },
      {
        name: 'Physics Laboratory',
        description: 'Hands-on physics experiments and theoretical concepts',
        instructor: instructor2._id,
        duration: '1 semester',
        schedule: {
          days: ['Tuesday', 'Thursday'],
          time: '2:00 PM - 4:00 PM'
        },
        capacity: 25,
        enrolledStudents: [createdStudents[1]._id, createdStudents[2]._id]
      },
      {
        name: 'English Literature',
        description: 'Study of classic and contemporary literature',
        instructor: instructor1._id,
        duration: '1 semester',
        schedule: {
          days: ['Monday', 'Wednesday'],
          time: '11:00 AM - 12:30 PM'
        },
        capacity: 35,
        enrolledStudents: [createdStudents[0]._id, createdStudents[2]._id]
      }
    ];

    const createdCourses = await Course.insertMany(courses);
    console.log('Courses created');

    // Update students with assigned courses
    await User.findByIdAndUpdate(createdStudents[0]._id, {
      assignedCourses: [createdCourses[0]._id, createdCourses[2]._id]
    });
    await User.findByIdAndUpdate(createdStudents[1]._id, {
      assignedCourses: [createdCourses[0]._id, createdCourses[1]._id]
    });
    await User.findByIdAndUpdate(createdStudents[2]._id, {
      assignedCourses: [createdCourses[1]._id, createdCourses[2]._id]
    });

    console.log('✅ Seed data created successfully!');
    console.log('\n📧 Demo Login Credentials:');
    console.log('Admin: admin@school.com / admin123');
    console.log('Instructor: instructor@school.com / instructor123');
    console.log('Student: student@school.com / student123');
    console.log('\n🚀 You can now start the server and login with these credentials.');

  } catch (error) {
    console.error('❌ Error seeding data:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  }
};

seedData();
