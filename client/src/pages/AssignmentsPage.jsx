import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/useAuth';
import { instructorAPI, studentAPI } from '../utils/api';

const AssignmentsPage = () => {
  const { user } = useAuth();
  const [assignmentTitle, setAssignmentTitle] = useState('');
  const [description, setDescription] = useState('');
  const [courseId, setCourseId] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [pdfFile, setPdfFile] = useState(null);
  const [courses, setCourses] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [submissionFile, setSubmissionFile] = useState(null);

  const fetchCourses = useCallback(async () => {
    try {
      const api = user?.role === 'student' ? studentAPI : instructorAPI;
      const response = await api.getCourses();
      setCourses(response.data.courses);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  }, [user?.role]);

  const fetchAssignments = useCallback(async () => {
    try {
      const api = user?.role === 'student' ? studentAPI : instructorAPI;
      const response = await api.getAssignments();
      setAssignments(response.data.assignments);
    } catch (error) {
      console.error('Error fetching assignments:', error);
      setAssignments([]);
    }
  }, [user?.role]);

  const fetchSubmissions = useCallback(async () => {
    if (user?.role === 'student') {
      try {
        const response = await studentAPI.getSubmissions();
        setSubmissions(response.data.submissions);
      } catch (error) {
        console.error('Error fetching submissions:', error);
      }
    }
  }, [user?.role]);

  useEffect(() => {
    if (user) {
      fetchCourses();
      fetchAssignments();
      if (user.role === 'student') {
        fetchSubmissions();
      }
    }
  }, [user, fetchCourses, fetchAssignments, fetchSubmissions]);

  const handleFileChange = (e) => {
    setPdfFile(e.target.files[0]);
  };

  const handleSubmissionFileChange = (e) => {
    setSubmissionFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!pdfFile || !courseId || !dueDate) {
      setMessage('Please fill all required fields and select a file.');
      return;
    }
    setLoading(true);
    try {
      const assignmentData = {
        title: assignmentTitle,
        description,
        courseId,
        dueDate,
        attachments: [pdfFile],
      };

      await instructorAPI.createAssignment(assignmentData);

      setMessage('Assignment created successfully!');
      setAssignmentTitle('');
      setDescription('');
      setCourseId('');
      setDueDate('');
      setPdfFile(null);
      fetchAssignments();

      // Clear message after 5 seconds
      setTimeout(() => setMessage(''), 5000);
    } catch (error) {
      console.error('Error creating assignment:', error);
      setMessage('Failed to upload assignment.');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (assignment) => {
    setEditId(assignment._id);
    setEditTitle(assignment.title);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    // TODO: Implement API call to update assignment
    setMessage('Assignment updated!');
    setEditId(null);
    setEditTitle('');
    fetchAssignments();
  };

  const handleSubmitAssignment = async (assignmentId) => {
    if (!submissionFile) {
      setMessage('Please select a file to submit.');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', submissionFile);
      formData.append('assignmentId', assignmentId);

      await studentAPI.submitAssignment(formData);

      setMessage('Assignment submitted successfully!');
      setSubmissionFile(null);
      fetchSubmissions();

      // Clear message after 5 seconds
      setTimeout(() => setMessage(''), 5000);
    } catch (error) {
      console.error('Error submitting assignment:', error);
      setMessage('Failed to submit assignment.');
    } finally {
      setLoading(false);
    }
  };

  const getSubmissionForAssignment = (assignmentId) => {
    return submissions.find((sub) => sub.assignment._id === assignmentId);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">
        {user?.role === 'student' ? 'My Assignments' : 'Create Assignment'}
      </h1>

      {user?.role === 'instructor' && (
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Assignment Title
            </label>
            <input
              type="text"
              value={assignmentTitle}
              onChange={(e) => setAssignmentTitle(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter assignment title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter assignment description"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Course
            </label>
            <select
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a course</option>
              {courses.map((course) => (
                <option key={course._id} value={course._id}>
                  {course.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Due Date
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Upload PDF
            </label>
            <input
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
              required
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700"
          >
            {loading ? 'Creating Assignment...' : 'Create Assignment'}
          </button>
        </form>
      )}

      {message && (
        <div className="text-green-600 font-medium mt-2">{message}</div>
      )}

      {/* List Assignments */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">
          {user?.role === 'student' ? 'My Assignments' : 'All Assignments'}
        </h2>
        {assignments.length === 0 ? (
          <p className="text-gray-500">No assignments found.</p>
        ) : (
          <div className="grid gap-4">
            {assignments.map((assignment) => (
              <div
                key={assignment._id}
                className="bg-white p-6 rounded-lg shadow-lg border"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {assignment.title}
                    </h3>
                    <p className="text-gray-600 mb-3">
                      {assignment.description}
                    </p>
                    <div className="text-sm text-gray-500 space-y-1">
                      <p>
                        <strong>Course:</strong> {assignment.course?.name || 'N/A'}
                      </p>
                      <p>
                        <strong>Due Date:</strong>{' '}
                        {new Date(assignment.dueDate).toLocaleDateString()}
                      </p>
                      {assignment.instructor && (
                        <p>
                          <strong>Instructor:</strong> {assignment.instructor.name}
                        </p>
                      )}
                    </div>
                  </div>
                  {user?.role === 'instructor' && (
                    <button
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 ml-4"
                      onClick={() => handleEdit(assignment)}
                    >
                      Edit
                    </button>
                  )}
                </div>

                {/* Assignment Attachments */}
                {assignment.attachments && assignment.attachments.length > 0 && (
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">
                      Assignment Files:
                    </h4>
                    <div className="space-y-1">
                      {assignment.attachments.map((file, index) => (
                        <a
                          key={index}
                          href={`http://localhost:5001/uploads/${file.filename}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 text-sm underline"
                        >
                          📄 {file.originalName}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Student Submission Section */}
                {user?.role === 'student' && (
                  <div className="border-t pt-4 mt-4">
                    {(() => {
                      const submission = getSubmissionForAssignment(assignment._id);
                      if (submission) {
                        return (
                          <div className="space-y-3">
                            <div className="text-green-600 font-medium">
                              ✅ Assignment Submitted on {new Date(submission.submittedAt).toLocaleDateString()}
                            </div>
                            
                            {/* Submitted Files */}
                            {submission.submittedFiles && submission.submittedFiles.length > 0 && (
                              <div className="mt-3">
                                <h4 className="text-sm font-medium text-gray-700 mb-2">
                                  Your Submitted Files:
                                </h4>
                                <div className="space-y-2">
                                  {submission.submittedFiles.map((file, index) => (
                                    <div key={index} className="flex items-center space-x-2 bg-gray-50 p-2 rounded">
                                      <span className="text-blue-600">📄</span>
                                      <a
                                        href={`http://localhost:5001/uploads/${file.filename}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:text-blue-800 text-sm underline flex-1"
                                      >
                                        {file.originalName}
                                      </a>
                                      <span className="text-xs text-gray-500">
                                        ({(file.size / 1024).toFixed(1)} KB)
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                            
                            {/* Grade and Feedback */}
                            {submission.status === 'graded' && (
                              <div className="mt-3 bg-blue-50 p-3 rounded-lg border-l-4 border-blue-400">
                                <h4 className="text-sm font-medium text-gray-700 mb-2">
                                  Grading Information:
                                </h4>
                                <div className="space-y-2">
                                  <div className="flex items-center space-x-2">
                                    <span className="text-sm font-medium text-gray-600">Grade:</span>
                                    <span className="text-lg font-bold text-blue-600">{submission.grade || 'Not graded'}</span>
                                  </div>
                                  {submission.feedback && (
                                    <div>
                                      <span className="text-sm font-medium text-gray-600">Feedback:</span>
                                      <p className="text-sm text-gray-700 mt-1 bg-white p-2 rounded border">{submission.feedback}</p>
                                    </div>
                                  )}
                                  {submission.gradedAt && (
                                    <p className="text-xs text-gray-500">
                                      Graded on {new Date(submission.gradedAt).toLocaleDateString()} at {new Date(submission.gradedAt).toLocaleTimeString()}
                                    </p>
                                  )}
                                </div>
                              </div>
                            )}
                            
                            {/* Status */}
                            <div className="mt-2 flex items-center space-x-2">
                              <span className="text-sm font-medium text-gray-600">Status:</span>
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                submission.status === 'graded' ? 'text-green-800 bg-green-100' :
                                submission.status === 'late' ? 'text-red-800 bg-red-100' :
                                'text-blue-800 bg-blue-100'
                              }`}>
                                {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                              </span>
                            </div>
                          </div>
                        );
                      } else {
                        return (
                          <div className="space-y-3">
                            <h4 className="text-sm font-medium text-gray-700">
                              Submit Assignment:
                            </h4>
                            <div className="flex items-center space-x-3">
                              <input
                                type="file"
                                accept="application/pdf"
                                onChange={handleSubmissionFileChange}
                                className="text-sm"
                              />
                              <button
                                onClick={() => handleSubmitAssignment(assignment._id)}
                                disabled={!submissionFile || loading}
                                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:bg-gray-400 text-sm"
                              >
                                {loading ? 'Submitting...' : 'Submit Assignment'}
                              </button>
                            </div>
                            <p className="text-xs text-gray-500">
                              Please upload your assignment as a PDF file.
                            </p>
                          </div>
                        );
                      }
                    })()}
                  </div>
                )}

                {/* Instructor Edit Form */}
                {editId === assignment._id && user?.role === 'instructor' && (
                  <form
                    className="flex items-center gap-2 mt-4 pt-4 border-t"
                    onSubmit={handleUpdate}
                  >
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      required
                      className="border rounded px-2 py-1 flex-1"
                      placeholder="New assignment title"
                    />
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      className="bg-gray-300 px-3 py-1 rounded"
                      onClick={() => setEditId(null)}
                    >
                      Cancel
                    </button>
                  </form>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AssignmentsPage;
