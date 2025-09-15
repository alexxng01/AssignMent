import mongoose from 'mongoose';
import User from './server/models/User.js'; // Adjust path if needed

const MONGO_URI = 'mongodb://localhost:27017/school_Assignment'; // Use your DB name

async function listStudents() {
  await mongoose.connect(MONGO_URI);

  const students = await User.find({ role: 'student' });
  if (students.length === 0) {
    console.log('No student users found.');
  } else {
    students.forEach(student => {
      console.log(`Email: ${student.email}, Status: ${student.status}`);
    });
  }

  await mongoose.disconnect();
}

listStudents();
