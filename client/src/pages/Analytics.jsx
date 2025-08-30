import { useEffect, useState } from 'react';
import { adminAPI } from '../utils/api';

const Analytics = () => {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await adminAPI.getDashboardStats();
      setStats(res.data.stats || {});
    } catch {
      setStats({});
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold text-blue-700 mb-2">Total Students</h2>
          <p className="text-2xl font-bold">{stats.totalStudents ?? 0}</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold text-green-700 mb-2">Total Instructors</h2>
          <p className="text-2xl font-bold">{stats.totalInstructors ?? 0}</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold text-purple-700 mb-2">Total Courses</h2>
          <p className="text-2xl font-bold">{stats.totalCourses ?? 0}</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold text-yellow-700 mb-2">Pending Requests</h2>
          <p className="text-2xl font-bold">{stats.pendingRequests ?? 0}</p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
