import express from 'express';
import Course from '../models/Course.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

// Apply authentication and student authorization to all routes
router.use(authenticateToken);
router.use(authorizeRoles('student'));

// Get student dashboard
router.get('/dashboard', async (req, res) => {
  try {
    const student = req.user;
    const enrolledCourses = await Course.find({ 
      _id: { $in: student.assignedCourses } 
    }).populate('instructor', 'name email');

    res.json({
      stats: {
        enrolledCourses: enrolledCourses.length,
        completedAssignments: 0,
        upcomingDeadlines: 0,
        averageGrade: 'A-'
      },
      recentActivities: [
        { id: 1, action: 'Assignment submitted', time: '2 hours ago', type: 'success' },
        { id: 2, action: 'New course material uploaded', time: '1 day ago', type: 'info' }
      ]
    });
  } catch (error) {
    console.error('Student dashboard error:', error);
    res.status(500).json({ message: 'Failed to fetch dashboard data' });
  }
});

// Get student's courses
router.get('/courses', async (req, res) => {
  try {
    const courses = await Course.find({ 
      _id: { $in: req.user.assignedCourses } 
    }).populate('instructor', 'name email');

    res.json({ courses });
  } catch (error) {
    console.error('Get courses error:', error);
    res.status(500).json({ message: 'Failed to fetch courses' });
  }
});

// Submit assignment
router.post('/submit-assignment', async (req, res) => {
  try {
    const { courseId, assignmentId, submission } = req.body;

    // In a real application, you would save the submission to a Submission model
    // For now, we'll just return a success message
    
    res.json({ 
      message: 'Assignment submitted successfully',
      submissionId: Date.now() // Mock submission ID
    });
  } catch (error) {
    console.error('Submit assignment error:', error);
    res.status(500).json({ message: 'Failed to submit assignment' });
  }
});

// Get student grades
router.get('/grades', async (req, res) => {
  try {
    // Mock grades data
    const grades = [
      { course: 'Mathematics', assignment: 'Algebra Test', grade: 'A', date: '2024-01-15' },
      { course: 'Science', assignment: 'Physics Lab', grade: 'B+', date: '2024-01-10' },
      { course: 'English', assignment: 'Essay Writing', grade: 'A-', date: '2024-01-05' }
    ];

    res.json({ grades });
  } catch (error) {
    console.error('Get grades error:', error);
    res.status(500).json({ message: 'Failed to fetch grades' });
  }
});

export default router;
