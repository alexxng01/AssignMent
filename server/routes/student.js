import express from 'express';
import Course from '../models/Course.js';
import Assignment from '../models/Assignment.js';
import Submission from '../models/Submission.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';
import multer from 'multer';

const router = express.Router();

// Configure multer for file uploads
const upload = multer({ dest: 'uploads/' }); // Save files to uploads directory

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
router.post('/submit-assignment', upload.any(), async (req, res) => {
  try {
    const { assignmentId } = req.body;
    const student = req.user;
    const files = req.files;

    if (!assignmentId) {
      return res.status(400).json({ message: 'Assignment ID is required' });
    }

    // Find the assignment to get course info
    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    // Check if student is enrolled in the course
    if (!student.assignedCourses.includes(assignment.course.toString())) {
      return res.status(403).json({ message: 'You are not enrolled in this course' });
    }

    // Check if student already submitted this assignment
    const existingSubmission = await Submission.findOne({
      assignment: assignmentId,
      student: student._id
    });

    if (existingSubmission) {
      return res.status(400).json({ message: 'You have already submitted this assignment' });
    }

    // Prepare submission files data
    const submittedFiles = files.map(file => ({
      filename: file.filename,
      originalName: file.originalname,
      path: file.path,
      size: file.size
    }));

    // Create new submission
    const submission = new Submission({
      assignment: assignmentId,
      student: student._id,
      course: assignment.course,
      submittedFiles: submittedFiles
    });

    await submission.save();

    res.json({
      message: 'Assignment submitted successfully',
      submissionId: submission._id,
      filesUploaded: files.length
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

// Get student submissions
router.get('/submissions', async (req, res) => {
  try {
    console.log('Fetching submissions for student:', req.user._id);
    
    // Simple query without populate first
    const submissions = await Submission.find({ student: req.user._id })
      .sort({ submittedAt: -1 });

    console.log('Found submissions:', submissions.length);
    
    // Return submissions without populate for now
    res.json({ submissions });
  } catch (error) {
    console.error('Get submissions error:', error);
    res.status(500).json({ message: 'Failed to fetch submissions' });
  }
});

// Get student's assignments
router.get('/assignments', async (req, res) => {
  try {
    const student = req.user;
    
    // Get assignments for courses the student is enrolled in
    const assignments = await Assignment.find({
      course: { $in: student.assignedCourses }
    }).populate('course', 'name code')
      .populate('instructor', 'name email')
      .sort({ createdAt: -1 });

    res.json({ assignments });
  } catch (error) {
    console.error('Get assignments error:', error);
    res.status(500).json({ message: 'Failed to fetch assignments' });
  }
});

export default router;
