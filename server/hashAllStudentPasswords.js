import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './models/User.js';
import authAPI from './api/authAPI'; // Adjust the import based on your project structure

dotenv.config();

const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/school_Assignment';

const hashAllStudentPasswords = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB');

    // Include password explicitly
    const students = await User.find({ role: 'student' }).select('+password');

    for (const student of students) {
      if (!student.password.startsWith('$2')) {
        student.password = await bcrypt.hash(student.password, 10);
        await student.save();
        console.log(`Hashed password for ${student.email}`);
      }
    }

    console.log('✅ All student passwords hashed successfully!');
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

// In AuthContext.jsx or your login handler
const login = async (credentials) => {
  dispatch({ type: 'LOGIN_START' });
  try {
    const response = await authAPI.login(credentials);
    localStorage.setItem('token', response.data.token);
    dispatch({
      type: 'LOGIN_SUCCESS',
      payload: { user: response.data.user, token: response.data.token }
    });
  } catch (error) {
    // Show clear error message for 401 Unauthorized
    if (error.response && error.response.status === 401) {
      dispatch({ type: 'LOGIN_FAILURE', payload: 'Invalid email or password, or account not active.' });
    } else {
      dispatch({ type: 'LOGIN_FAILURE', payload: error.response?.data?.message || error.message });
    }
  }
};

hashAllStudentPasswords();
