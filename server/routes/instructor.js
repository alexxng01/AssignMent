import express from 'express';
import User from '../models/User.js';
import Course from '../models/Course.js';
import Assignment from '../models/Assignment.js';
import Submission from '../models/Submission.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';
import multer from 'multer';

const router = express.Router();

// Configure multer for file uploads
const upload = multer({ dest: 'uploads/' });

// Apply authentication and instructor authorization to all routes
router.use(authenticateToken);
router.use(authorizeRoles('instructor'));

// Get dashboard statistics
router.get('/dashboard', async (req, res) => {
  try {
    const instructorCourses = await Course.find({ instructor: req.user._id });
    const totalStudents = await User.countDocuments({ 
      role: 'student',
      assignedCourses: { $in: instructorCourses.map(c => c._id) }
    });

    res.json({
      stats: {
        totalCourses: instructorCourses.length,
        totalStudents,
        totalSubmissions: 0,
        pendingGrades: 0
      },
      recentActivities: []
    });
  } catch (error) {
    console.error('Instructor dashboard error:', error);
    res.status(500).json({ message: 'Failed to fetch dashboard data' });
  }
});

// Get instructor's students
router.get('/students', async (req, res) => {
  try {
    const instructorCourses = await Course.find({ instructor: req.user._id });
    const courseIds = instructorCourses.map(c => c._id);
    
    const students = await User.find({ 
      role: 'student',
      assignedCourses: { $in: courseIds }
    }).populate('assignedCourses', 'name');

    res.json({ students });
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({ message: 'Failed to fetch students' });
  }
});

// Get instructor's courses
router.get('/courses', async (req, res) => {
  try {
    const courses = await Course.find({ instructor: req.user._id })
      .populate('enrolledStudents', 'name email');

    res.json({ courses });
  } catch (error) {
    console.error('Get courses error:', error);
    res.status(500).json({ message: 'Failed to fetch courses' });
  }
});

// Create new course
router.post('/course', async (req, res) => {
  try {
    const { name, description, duration, schedule, capacity } = req.body;

    if (!name || !description || !duration) {
      return res.status(400).json({ message: 'Name, description, and duration are required' });
    }

    const course = new Course({
      name,
      description,
      duration,
      schedule,
      capacity,
      instructor: req.user._id
    });

    await course.save();

    res.status(201).json({
      message: 'Course created successfully',
      course
    });
  } catch (error) {
    console.error('Create course error:', error);
    res.status(500).json({ message: 'Failed to create course' });
  }
});

// Create/Manage student
router.post('/student', async (req, res) => {
  try {
    const { name, email, password, admissionData } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const student = new User({
      name,
      email,
      password,
      role: 'student',
      admissionData,
      createdBy: req.user._id
    });

    await student.save();

    res.status(201).json({
      message: 'Student created successfully',
      student: student.toJSON()
    });
  } catch (error) {
    console.error('Create student error:', error);
    res.status(500).json({ message: 'Failed to create student' });
  }
});

// Assign course to student
router.post('/assign-course', async (req, res) => {
  try {
    const { studentId, courseId } = req.body;

    const student = await User.findById(studentId);
    const course = await Course.findById(courseId);

    if (!student || !course) {
      return res.status(404).json({ message: 'Student or course not found' });
    }

    // Check if instructor owns the course
    if (course.instructor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only assign your own courses' });
    }

    // Add course to student's assigned courses
    if (!student.assignedCourses.includes(courseId)) {
      student.assignedCourses.push(courseId);
      await student.save();
    }

    // Add student to course's enrolled students
    if (!course.enrolledStudents.includes(studentId)) {
      course.enrolledStudents.push(studentId);
      await course.save();
    }

    res.json({ message: 'Course assigned successfully' });
  } catch (error) {
    console.error('Assign course error:', error);
    res.status(500).json({ message: 'Failed to assign course' });
  }
});

// Create assignment
router.post('/assignment', upload.any(), async (req, res) => {
  try {
    const { title, description, courseId, dueDate } = req.body;
    const files = req.files;

    if (!title || !description || !courseId || !dueDate) {
      return res.status(400).json({ message: 'Title, description, course, and due date are required' });
    }

    // Verify the course belongs to the instructor
    const course = await Course.findOne({ _id: courseId, instructor: req.user._id });
    if (!course) {
      return res.status(404).json({ message: 'Course not found or access denied' });
    }

    // Process uploaded files
    const attachments = files.map(file => ({
      filename: file.filename,
      originalName: file.originalname,
      path: file.path,
      size: file.size
    }));

    const assignment = new Assignment({
      title,
      description,
      course: courseId,
      instructor: req.user._id,
      dueDate: new Date(dueDate),
      attachments
    });

    await assignment.save();

    res.status(201).json({
      message: 'Assignment created successfully',
      assignment
    });
  } catch (error) {
    console.error('Create assignment error:', error);
    res.status(500).json({ message: 'Failed to create assignment' });
  }
});

// Get instructor's assignments
router.get('/assignments', async (req, res) => {
  try {
    const assignments = await Assignment.find({ instructor: req.user._id })
      .populate('course', 'name')
      .sort({ createdAt: -1 });

    res.json({ assignments });
  } catch (error) {
    console.error('Get assignments error:', error);
    res.status(500).json({ message: 'Failed to fetch assignments' });
  }
});

// Get submissions for instructor's assignments
router.get('/submissions', async (req, res) => {
  try {
    // Find all assignments by this instructor
    const assignments = await Assignment.find({ instructor: req.user._id });
    const assignmentIds = assignments.map(a => a._id);

    // Get all submissions for those assignments
    const submissions = await Submission.find({ assignment: { $in: assignmentIds } })
      .populate('assignment', 'title dueDate')
      .populate('student', 'name email')
      .populate('course', 'name')
      .sort({ submittedAt: -1 });

    res.json({ submissions });
  } catch (error) {
    console.error('Get submissions error:', error);
    res.status(500).json({ message: 'Failed to fetch submissions' });
  }
});

// Grade a submission
router.post('/grade-submission', async (req, res) => {
  try {
    const { submissionId, grade, feedback } = req.body;

    if (!submissionId) {
      return res.status(400).json({ message: 'Submission ID is required' });
    }

    // Find the submission
    const submission = await Submission.findById(submissionId)
      .populate('assignment');

    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    // Check if the instructor owns the assignment
    if (submission.assignment.instructor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only grade submissions for your assignments' });
    }

    // Update the submission
    submission.grade = grade || null;
    submission.feedback = feedback || null;
    submission.status = 'graded';
    submission.gradedAt = new Date();
    submission.gradedBy = req.user._id;

    await submission.save();

    res.json({
      message: 'Submission graded successfully',
      submission
    });
  } catch (error) {
    console.error('Grade submission error:', error);
    res.status(500).json({ message: 'Failed to grade submission' });
  }
});

export default router;
