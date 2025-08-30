import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './server/models/User.js'; // Adjust path if needed

const MONGO_URI = 'mongodb://localhost:27017/YOUR_DB_NAME'; // Replace with your DB name

const students = [
  { email: 'emma@school.com', password: '123456' },
  { email: 'alex@school.com', password: 'student123' }
];

async function resetPasswords() {
  await mongoose.connect(MONGO_URI);

  for (const student of students) {
    const hashedPassword = await bcrypt.hash(student.password, 10);
    const result = await User.findOneAndUpdate(
      { email: student.email, role: 'student' },
      { password: hashedPassword, status: 'active' },
      { new: true }
    );
    if (result) {
      console.log('Password reset successful for:', result.email);
    } else {
      console.log('Student not found:', student.email);
    }
  }

  await mongoose.disconnect();
}

resetPasswords();
