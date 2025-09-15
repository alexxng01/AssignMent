import mongoose from 'mongoose';
import User from './models/User.js';
import Course from './models/Course.js';
import Assignment from './models/Assignment.js';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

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
    await Assignment.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const admin = new User({
      name: 'System Administrator',
      email: 'admin@school.com',
      password: await bcrypt.hash('123456', 10),
      role: 'admin'
    });
    await admin.save();
    console.log('Admin user created');

    // Create instructor users
    const instructorPassword = await bcrypt.hash('123456', 10);
    const instructor1 = new User({
      name: 'Dr. Sarah Johnson',
      email: 'sarah@gmail.com',
      password: instructorPassword,
      role: 'instructor',
      createdBy: admin._id
    });
    await instructor1.save();

    const instructor2 = new User({
      name: 'Prof. Michael Brown',
      email: 'michael@gmail.com',
      password: instructorPassword,
      role: 'instructor',
      createdBy: admin._id
    });
    await instructor2.save();
    console.log('Instructor users created');

    // Create student users
    const studentPassword1 = await bcrypt.hash('123456', 10);
    const studentPassword2 = await bcrypt.hash('123456', 10);
    const studentPassword3 = await bcrypt.hash('123456', 10);  // Changed to '123456' for alex@school.com
    const students = [
      {
        name: 'John Smith',
        email: 'student1@gmail.com',
        password: studentPassword1,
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
        password: studentPassword2,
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
        password: studentPassword3,  // Now '123456'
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

    // Create sample assignments
    const assignments = [
      {
        title: 'Calculus Homework 1',
        description: 'Complete exercises 1-10 from chapter 3. Show all work and provide detailed solutions.',
        course: createdCourses[0]._id, // Advanced Mathematics
        instructor: instructor1._id,
        dueDate: new Date('2024-02-15'),
        attachments: []
      },
      {
        title: 'Physics Lab Report',
        description: 'Write a complete lab report for the pendulum experiment. Include hypothesis, procedure, data analysis, and conclusion.',
        course: createdCourses[1]._id, // Physics Laboratory
        instructor: instructor2._id,
        dueDate: new Date('2024-02-20'),
        attachments: []
      },
      {
        title: 'Literature Analysis Essay',
        description: 'Write a 1000-word essay analyzing the themes in "To Kill a Mockingbird". Include textual evidence and citations.',
        course: createdCourses[2]._id, // English Literature
        instructor: instructor1._id,
        dueDate: new Date('2024-02-25'),
        attachments: []
      },
      {
        title: 'Algebra Problem Set',
        description: 'Solve all problems in the algebra worksheet. Focus on quadratic equations and inequalities.',
        course: createdCourses[0]._id, // Advanced Mathematics
        instructor: instructor1._id,
        dueDate: new Date('2024-03-01'),
        attachments: []
      }
    ];

    await Assignment.insertMany(assignments);
    console.log('Sample assignments created');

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
