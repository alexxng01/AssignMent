import express from 'express';
import User from '../models/User.js';
import Course from '../models/Course.js';
import Contact from '../models/Contact.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

// Apply authentication and admin authorization to all routes
router.use(authenticateToken);
router.use(authorizeRoles('admin'));

// Get dashboard statistics
router.get('/dashboard', async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalInstructors = await User.countDocuments({ role: 'instructor' });
    const totalCourses = await Course.countDocuments();
    const pendingRequests = await Contact.countDocuments({ status: 'pending' });

    const recentActivities = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name role createdAt');

    const activities = recentActivities.map(user => ({
      id: user._id,
      action: `New ${user.role} registered: ${user.name}`,
      time: user.createdAt,
      type: 'success'
    }));

    res.json({
      stats: {
        totalStudents,
        totalInstructors,
        totalCourses,
        pendingRequests
      },
      recentActivities: activities
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ message: 'Failed to fetch dashboard data' });
  }
});

// Create instructor
router.post('/instructor', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    // Create new instructor
    const instructor = new User({
      name,
      email,
      password,
      role: 'instructor',
      createdBy: req.user._id
    });

    await instructor.save();

    res.status(201).json({
      message: 'Instructor created successfully',
      instructor: instructor.toJSON()
    });
  } catch (error) {
    console.error('Create instructor error:', error);
    res.status(500).json({ message: 'Failed to create instructor' });
  }
});

// Admit student (auto-create account)
router.post('/admit-student', async (req, res) => {
  try {
    const { 
      name, 
      email, 
      password, 
      studentId, 
      grade, 
      parentContact, 
      address, 
      dateOfBirth, 
      emergencyContact 
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Student with this email already exists' });
    }

    // Create new student
    const student = new User({
      name,
      email,
      password,
      role: 'student',
      admissionData: {
        studentId,
        grade,
        parentContact,
        address,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
        emergencyContact
      },
      createdBy: req.user._id
    });

    await student.save();

    res.status(201).json({
      message: 'Student admitted successfully',
      student: student.toJSON()
    });
  } catch (error) {
    console.error('Admit student error:', error);
    res.status(500).json({ message: 'Failed to admit student' });
  }
});

// Get all users
router.get('/users', async (req, res) => {
  try {
    const { role, status, page = 1, limit = 10 } = req.query;
    
    const filter = {};
    if (role && role !== 'all') filter.role = role;
    if (status && status !== 'all') filter.status = status;

    const users = await User.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('createdBy', 'name email');

    const total = await User.countDocuments(filter);

    res.json({
      users,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Failed to fetch users' });
  }
});

// Update user
router.put('/users/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const updates = req.body;

    // Don't allow updating certain fields
    delete updates.password;
    delete updates.role;
    delete updates._id;

    const user = await User.findByIdAndUpdate(
      userId,
      updates,
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      message: 'User updated successfully',
      user: user.toJSON()
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ message: 'Failed to update user' });
  }
});

// Delete user
router.delete('/users/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findByIdAndDelete(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ message: 'Failed to delete user' });
  }
});

export default router;
