import { useState } from 'react';
import { adminAPI } from '../utils/api';

const StudentAdmissions = () => {
  const [form, setForm] = useState({
    studentId: '',
    name: '',
    email: '',
    batchYear: '',
    parentName: '',
    parentContact: '',
    grade: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.admitStudent(form);
      setMessage('Student account created successfully!');
      setForm({ studentId: '', name: '', email: '', batchYear: '', parentName: '', parentContact: '', grade: '' });
    } catch {
      setMessage('Error creating student account');
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Student Admissions</h1>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Student ID</label>
          <input type="text" name="studentId" value={form.studentId} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter student ID" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter name" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter email" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Batch Year</label>
          <input type="number" name="batchYear" value={form.batchYear} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter batch year" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Parent Name</label>
          <input type="text" name="parentName" value={form.parentName} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter parent name" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Parent Contact</label>
          <input type="text" name="parentContact" value={form.parentContact} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter parent contact" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
          <input type="text" name="grade" value={form.grade} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter grade" />
        </div>
        <button type="submit" className="w-full py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700">Create Student Account</button>
      </form>
      {message && <div className="text-green-600 font-medium mt-2">{message}</div>}
    </div>
  );
};

export default StudentAdmissions;
