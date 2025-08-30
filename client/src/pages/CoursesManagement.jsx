import { useState, useEffect } from 'react';
import { instructorAPI, coursesAPI } from '../utils/api';

const CoursesManagement = ({ createMode = false }) => {
  const [courseName, setCourseName] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('');
  const [courses, setCourses] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({ name: '', description: '', duration: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await instructorAPI.getCourses();
      setCourses(res.data.courses || []);
    } catch {
      setCourses([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await instructorAPI.createCourse({ name: courseName, description, duration });
      setMessage('Course created successfully!');
      setCourseName('');
      setDescription('');
      setDuration('');
      fetchCourses();
    } catch {
      setMessage('Error creating course');
    }
  };

  const handleEdit = (course) => {
    setEditId(course._id);
    setEditData({ name: course.name, description: course.description, duration: course.duration });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await coursesAPI.updateCourse(editId, editData);
      setMessage('Course updated successfully!');
      setEditId(null);
      setEditData({ name: '', description: '', duration: '' });
      fetchCourses();
    } catch {
      setMessage('Error updating course');
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">
        {createMode ? 'Create Course' : 'Courses Management'}
      </h1>
      {createMode && (
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Course Name</label>
            <input
              type="text"
              value={courseName}
              onChange={(e) => setCourseName(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter course name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter description"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter duration"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700"
          >
            Create Course
          </button>
        </form>
      )}
      {message && <div className="text-green-600 font-medium mt-2">{message}</div>}
      {/* List and Edit Courses */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">All Courses</h2>
        {courses.length === 0 ? (
          <p className="text-gray-500">No courses found.</p>
        ) : (
          <ul className="space-y-2">
            {courses.map((course) => (
              <li
                key={course._id}
                className="bg-white p-4 rounded-lg shadow flex flex-col md:flex-row md:items-center md:justify-between"
              >
                {editId === course._id ? (
                  <form
                    className="flex flex-col md:flex-row md:items-center gap-2 w-full"
                    onSubmit={handleUpdate}
                  >
                    <input
                      type="text"
                      value={editData.name}
                      onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                      required
                      className="border rounded px-2 py-1"
                    />
                    <input
                      type="text"
                      value={editData.description}
                      onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                      required
                      className="border rounded px-2 py-1"
                    />
                    <input
                      type="text"
                      value={editData.duration}
                      onChange={(e) => setEditData({ ...editData, duration: e.target.value })}
                      required
                      className="border rounded px-2 py-1"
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
                ) : (
                  <div className="flex flex-col md:flex-row md:items-center gap-2 w-full">
                    <span className="font-medium text-gray-900">{course.name}</span>
                    <span className="text-gray-600">{course.description}</span>
                    <span className="text-gray-500">{course.duration}</span>
                    <button
                      className="ml-auto bg-blue-500 text-white px-3 py-1 rounded"
                      onClick={() => handleEdit(course)}
                    >
                      Edit
                    </button>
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

export default CoursesManagement;
