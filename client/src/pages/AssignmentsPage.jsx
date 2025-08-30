import { useState, useEffect } from 'react';
import { instructorAPI } from '../utils/api';

const AssignmentsPage = () => {
  const [assignmentTitle, setAssignmentTitle] = useState('');
  const [pdfFile, setPdfFile] = useState(null);
  const [assignments, setAssignments] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      // TODO: Replace with actual API call to fetch assignments from MongoDB
      setAssignments([]);
    } catch {
      setAssignments([]);
    }
  };

  const handleFileChange = (e) => {
    setPdfFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!pdfFile) {
      setMessage('Please select a PDF file.');
      return;
    }
    try {
      const formData = new FormData();
      formData.append('title', assignmentTitle);
      formData.append('pdf', pdfFile);

      // Example API call using instructorAPI (adjust endpoint as needed)
      await instructorAPI.post('/assignments', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setMessage('Assignment created and PDF uploaded!');
      setAssignmentTitle('');
      setPdfFile(null);
      fetchAssignments();
    } catch {
      setMessage('Failed to upload assignment.');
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

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Create Assignment</h1>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Assignment Title</label>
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
          <label className="block text-sm font-medium text-gray-700 mb-1">Upload PDF</label>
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
          Create Assignment
        </button>
      </form>
      {message && <div className="text-green-600 font-medium mt-2">{message}</div>}
      {/* List and Edit Assignments */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">All Assignments</h2>
        {assignments.length === 0 ? (
          <p className="text-gray-500">No assignments found.</p>
        ) : (
          <ul className="space-y-2">
            {assignments.map(assignment => (
              <li key={assignment._id} className="bg-white p-4 rounded-lg shadow flex flex-col md:flex-row md:items-center md:justify-between">
                {editId === assignment._id ? (
                  <form className="flex flex-col md:flex-row md:items-center gap-2 w-full" onSubmit={handleUpdate}>
                    <input type="text" value={editTitle} onChange={e => setEditTitle(e.target.value)} required className="border rounded px-2 py-1" />
                    <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded">Save</button>
                    <button type="button" className="bg-gray-300 px-3 py-1 rounded" onClick={() => setEditId(null)}>Cancel</button>
                  </form>
                ) : (
                  <div className="flex flex-col md:flex-row md:items-center gap-2 w-full">
                    <span className="font-medium text-gray-900">{assignment.title}</span>
                    <span className="text-gray-600">PDF Uploaded</span>
                    <button className="ml-auto bg-blue-500 text-white px-3 py-1 rounded" onClick={() => handleEdit(assignment)}>Edit</button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default AssignmentsPage;
