import { useState, useEffect } from 'react';
import { useAuth } from '../context/useAuth';
import { studentAPI, instructorAPI } from '../utils/api';

const SubmissionsPage = () => {
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [gradingSubmission, setGradingSubmission] = useState(null);
  const [grade, setGrade] = useState('');
  const [feedback, setFeedback] = useState('');
  const [gradingLoading, setGradingLoading] = useState(false);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const api = user?.role === 'student' ? studentAPI : instructorAPI;
        const response = await api.getSubmissions();
        setSubmissions(response.data.submissions);
      } catch (err) {
        const errorMessage = err.response?.data?.message || 'Failed to load submissions';
        setError(errorMessage);
        console.error('Error fetching submissions:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchSubmissions();
    }
  }, [user]);

  const handleGradeSubmission = async (submissionId) => {
    if (!grade.trim()) {
      alert('Please enter a grade.');
      return;
    }
    
    setGradingLoading(true);
    try {
      await instructorAPI.gradeSubmission({
        submissionId,
        grade,
        feedback
      });
      
      // Refresh submissions
      const response = await instructorAPI.getSubmissions();
      setSubmissions(response.data.submissions);
      
      // Reset form
      setGradingSubmission(null);
      setGrade('');
      setFeedback('');
      
      alert('Submission graded successfully!');
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to grade submission';
      alert(errorMessage);
      console.error('Error grading submission:', err);
    } finally {
      setGradingLoading(false);
    }
  };

  const openGradingForm = (submission) => {
    setGradingSubmission(submission._id);
    setGrade(submission.grade || '');
    setFeedback(submission.feedback || '');
  };

  const cancelGrading = () => {
    setGradingSubmission(null);
    setGrade('');
    setFeedback('');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'graded':
        return 'text-green-600 bg-green-100';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'submitted':
        return 'text-blue-600 bg-blue-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">
          {user?.role === 'student' ? 'My Submissions' : 'Student Submissions'}
        </h1>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">
          {user?.role === 'student' ? 'My Submissions' : 'Student Submissions'}
        </h1>
        <div className="card">
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">
        {user?.role === 'student' ? 'My Submissions' : 'Student Submissions'}
      </h1>
      
      <div className="card">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {user?.role === 'instructor' && (
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Student
                  </th>
                )}
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Course
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assignment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Submitted Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Grade
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Feedback
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Submitted Files
                </th>
                {user?.role === 'instructor' && (
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {submissions.map((submission) => (
                <tr key={submission._id}>
                  {user?.role === 'instructor' && (
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {submission.student?.name || 'Unknown'}
                    </td>
                  )}
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {submission.course?.name || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {submission.assignment?.title || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(submission.submittedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(submission.status)}`}>
                      {submission.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {submission.grade || '-'}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                    {submission.feedback || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {submission.submittedFiles && submission.submittedFiles.length > 0 ? (
                      <div className="space-y-1">
                        {submission.submittedFiles.map((file, index) => (
                          <a
                            key={index}
                            href={`http://localhost:5001/uploads/${file.filename}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800 text-xs underline block"
                          >
                            📄 {file.originalName}
                          </a>
                        ))}
                      </div>
                    ) : (
                      'No files'
                    )}
                  </td>
                  {user?.role === 'instructor' && (
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {gradingSubmission === submission._id ? (
                        <div className="space-y-2">
                          <input
                            type="text"
                            placeholder="Grade"
                            value={grade}
                            onChange={(e) => setGrade(e.target.value)}
                            className="w-full px-2 py-1 border rounded text-sm"
                          />
                          <textarea
                            placeholder="Feedback"
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                            className="w-full px-2 py-1 border rounded text-sm"
                            rows="2"
                          />
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleGradeSubmission(submission._id)}
                              disabled={gradingLoading}
                              className="bg-green-600 text-white px-2 py-1 rounded text-xs hover:bg-green-700 disabled:bg-gray-400"
                            >
                              {gradingLoading ? 'Saving...' : 'Save'}
                            </button>
                            <button
                              onClick={cancelGrading}
                              className="bg-gray-300 text-gray-700 px-2 py-1 rounded text-xs hover:bg-gray-400"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => openGradingForm(submission)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          {submission.status === 'graded' ? 'Update Grade' : 'Grade'}
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {submissions.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No submissions found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubmissionsPage;
