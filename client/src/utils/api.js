import axios from "axios";

// Set base URL for API
const API_BASE_URL = "/api";

// Create Axios instance
const api = axios.create({ baseURL: API_BASE_URL });

// Add a request interceptor to include token from localStorage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    // Don't attach token for login or register
    if (
      token &&
      !config.url.includes("/auth/login") &&
      !config.url.includes("/auth/register")
    ) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ------------------- AUTH -------------------
export const authAPI = {
  login: (credentials) => {
    console.log('Sending login request with:', { email: credentials.email, passwordLength: credentials.password.length });
    return api.post("/auth/login", credentials);
  },
  verify: () => api.get("/auth/verify"),
};

// ------------------- ADMIN -------------------
export const adminAPI = {
  createInstructor: (instructorData) =>
    api.post("/admin/instructor", instructorData),
  admitStudent: (studentData) => api.post("/admin/admit-student", studentData),
  getAllUsers: () => api.get("/admin/users"),
  deleteUser: (userId) => api.delete(`/admin/users/${userId}`),
  getDashboardStats: () => api.get("/admin/dashboard"),
  uploadStudentFile: (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post("/admin/upload-students", formData);
  },
};

// ------------------- INSTRUCTOR -------------------
export const instructorAPI = {
  createStudent: (studentData) => api.post("/instructor/student", studentData),
  assignCourse: (assignmentData) =>
    api.post("/instructor/assign-course", assignmentData),
  getStudents: () => api.get("/instructor/students"),
  getCourses: () => api.get("/instructor/courses"),
  getDashboardStats: () => api.get("/instructor/dashboard"),
  createCourse: (courseData) => api.post("/instructor/course", courseData),
  createAssignment: (assignmentData) => {
    const formData = new FormData();
    Object.keys(assignmentData).forEach((key) => {
      if (key === 'attachments') {
        assignmentData.attachments.forEach(file => formData.append('attachments', file));
      } else {
        formData.append(key, assignmentData[key]);
      }
    });
    return api.post("/instructor/assignment", formData);
  },
  getAssignments: () => api.get("/instructor/assignments"),
  getSubmissions: () => api.get("/instructor/submissions"),
  gradeSubmission: (gradeData) => api.post("/instructor/grade-submission", gradeData),
};

// ------------------- STUDENT -------------------
export const studentAPI = {
  getDashboard: () => api.get("/student/dashboard"),
  getCourses: () => api.get("/student/courses"),
  getAssignments: () => api.get("/student/assignments"),
  submitAssignment: (submissionData) => {
    const formData = new FormData();
    Object.keys(submissionData).forEach((key) => {
      formData.append(key, submissionData[key]);
    });
    return api.post("/student/submit-assignment", formData);
  },
  getGrades: () => api.get("/student/grades"),
  getSubmissions: () => api.get("/student/submissions"),
};

// ------------------- CONTACT -------------------
export const contactAPI = {
  sendMessage: (messageData) => api.post("/contact/send", messageData),
  getMessages: () => api.get("/contact/messages"),
  updateMessageStatus: (messageId, status) =>
    api.patch(`/contact/messages/${messageId}`, { status }),
  replyToMessage: (messageId, reply) =>
    api.post(`/contact/messages/${messageId}/reply`, { reply }),
};

// ------------------- COURSES -------------------
export const coursesAPI = {
  getAllCourses: () => api.get("/courses"),
  getCourse: (courseId) => api.get(`/courses/${courseId}`),
  createCourse: (courseData) => api.post("/courses", courseData),
  updateCourse: (courseId, courseData) =>
    api.put(`/courses/${courseId}`, courseData),
  deleteCourse: (courseId) => api.delete(`/courses/${courseId}`),
};

// ------------------- USER -------------------
export const userAPI = {
  updateProfile: (profileData) => {
    const formData = new FormData();
    Object.keys(profileData).forEach((key) => {
      formData.append(key, profileData[key]);
    });
    return api.put("/user/profile", formData);
  },
};

export { api };

export default {
  authAPI,
  adminAPI,
  instructorAPI,
  studentAPI,
  contactAPI,
  coursesAPI,
  userAPI,
};
