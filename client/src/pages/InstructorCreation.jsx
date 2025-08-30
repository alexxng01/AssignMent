import { useState } from 'react';
import { useAuth } from '../context/useAuth';
import { adminAPI } from '../utils/api';

const InstructorCreation = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    qualification: '',
    department: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.createInstructor(form);
      setMessage('Instructor account created successfully!');
      setForm({ name: '', email: '', password: '', qualification: '', department: '' });
    } catch {
      setMessage('Error creating instructor account');
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Create Instructor</h1>
      <div className="text-gray-700 mb-4">Logged in as: <span className="font-semibold text-blue-700">{user?.name || 'System Administrator'}</span></div>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter name" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter email" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <input type="password" name="password" value={form.password} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter password" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Qualification</label>
          <input type="text" name="qualification" value={form.qualification} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter qualification" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
          <input type="text" name="department" value={form.department} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter department" />
        </div>
        <button type="submit" className="w-full py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700">Create Instructor</button>
      </form>
      {message && <div className="text-green-600 font-medium mt-2">{message}</div>}
    </div>
  );
};

export default InstructorCreation;
