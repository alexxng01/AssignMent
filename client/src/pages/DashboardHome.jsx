import { useState, useEffect } from 'react';
import { useAuth } from '../context/useAuth';
import {
  UsersIcon,
  BookOpenIcon,
  AcademicCapIcon,
  ChartBarIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';
import { adminAPI, instructorAPI, studentAPI } from '../utils/api';

const DashboardHome = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [recentActivities, setRecentActivities] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      let response;
      switch (user?.role) {
        case 'admin':
          response = await adminAPI.getDashboardStats();
          break;
        case 'instructor':
          response = await instructorAPI.getDashboardStats();
          break;
        case 'student':
          response = await studentAPI.getDashboard();
          break;
        default:
          return;
      }
      setStats(response.data.stats || {});
      setRecentActivities(response.data.recentActivities || []);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      // Set default stats for demo
      setStats({
        totalStudents: 150,
        totalInstructors: 12,
        totalCourses: 25,
        pendingRequests: 5,
        enrolledCourses: 4,
        completedAssignments: 8,
        upcomingDeadlines: 3,
        totalSubmissions: 45
      });
      setRecentActivities([
        { id: 1, action: 'New student enrolled', time: '2 hours ago', type: 'success' },
        { id: 2, action: 'Assignment submitted', time: '4 hours ago', type: 'info' },
        { id: 3, action: 'New course created', time: '1 day ago', type: 'success' },
        { id: 4, action: 'Pending approval', time: '2 days ago', type: 'warning' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getStatsCards = () => {
    switch (user?.role) {
      case 'admin':
        return [
          {
            title: 'Total Students',
            value: stats.totalStudents || 0,
            icon: UsersIcon,
            color: 'bg-blue-500',
            change: '+12 this month'
          },
          {
            title: 'Total Instructors',
            value: stats.totalInstructors || 0,
            icon: AcademicCapIcon,
            color: 'bg-green-500',
            change: '+2 this month'
          },
          {
            title: 'Total Courses',
            value: stats.totalCourses || 0,
            icon: BookOpenIcon,
            color: 'bg-purple-500',
            change: '+5 this month'
          },
          {
            title: 'Pending Requests',
            value: stats.pendingRequests || 0,
            icon: ExclamationTriangleIcon,
            color: 'bg-yellow-500',
            change: 'Needs attention'
          }
        ];
      case 'instructor':
        return [
          {
            title: 'My Students',
            value: stats.totalStudents || 0,
            icon: UsersIcon,
            color: 'bg-blue-500',
            change: 'Active learners'
          },
          {
            title: 'My Courses',
            value: stats.totalCourses || 0,
            icon: BookOpenIcon,
            color: 'bg-green-500',
            change: 'Currently teaching'
          },
          {
            title: 'Submissions',
            value: stats.totalSubmissions || 0,
            icon: DocumentTextIcon,
            color: 'bg-purple-500',
            change: 'To review'
          },
          {
            title: 'Pending Grades',
            value: stats.pendingGrades || 0,
            icon: ClockIcon,
            color: 'bg-yellow-500',
            change: 'Awaiting review'
          }
        ];
      case 'student':
        return [
          {
            title: 'Enrolled Courses',
            value: stats.enrolledCourses || 0,
            icon: BookOpenIcon,
            color: 'bg-blue-500',
            change: 'Active enrollment'
          },
          {
            title: 'Completed Assignments',
            value: stats.completedAssignments || 0,
            icon: CheckCircleIcon,
            color: 'bg-green-500',
            change: 'Well done!'
          },
          {
            title: 'Upcoming Deadlines',
            value: stats.upcomingDeadlines || 0,
            icon: ClockIcon,
            color: 'bg-yellow-500',
            change: 'Don\'t miss them'
          },
          {
            title: 'Average Grade',
            value: stats.averageGrade || 'A-',
            icon: ChartBarIcon,
            color: 'bg-purple-500',
            change: 'Keep it up!'
          }
        ];
      default:
        return [];
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const statsCards = getStatsCards();

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">
          {getGreeting()}, {user?.name}! 👋
        </h1>
        <p className="text-blue-100 text-lg">
          Welcome to your {user?.role} dashboard. Here's what's happening today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl hover:scale-105"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 ${card.color} rounded-lg`}>
                <card.icon className="h-6 w-6 text-white" />
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                <p className="text-sm text-gray-600">{card.title}</p>
              </div>
            </div>
            <p className="text-sm text-gray-500">{card.change}</p>
          </div>
        ))}
      </div>

      {/* Recent Activities and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
          <div className="space-y-4">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === 'success' ? 'bg-green-500' :
                    activity.type === 'warning' ? 'bg-yellow-500' :
                    'bg-blue-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-sm">No recent activities</p>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            {user?.role === 'admin' && (
              <>
                <button
                  className="w-full text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                  onClick={() => window.dispatchEvent(new CustomEvent('dashboard-action', { detail: 'admissions' }))}
                >
                  <span className="font-medium text-blue-900">Add New Student</span>
                  <p className="text-sm text-blue-600">Register a new student</p>
                </button>
                <button
                  className="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                  onClick={() => window.dispatchEvent(new CustomEvent('dashboard-action', { detail: 'instructors' }))}
                >
                  <span className="font-medium text-green-900">Create Instructor</span>
                  <p className="text-sm text-green-600">Add a new instructor</p>
                </button>
              </>
            )}
            {user?.role === 'instructor' && (
              <>
                <button
                  className="w-full text-left p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
                  onClick={() => window.dispatchEvent(new CustomEvent('dashboard-action', { detail: 'assignments' }))}
                >
                  <span className="font-medium text-purple-900">Create Assignment</span>
                  <p className="text-sm text-purple-600">Add new assignment</p>
                </button>
                <button
                  className="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                  onClick={() => window.dispatchEvent(new CustomEvent('dashboard-action', { detail: 'submissions' }))}
                >
                  <span className="font-medium text-green-900">Grade Submissions</span>
                  <p className="text-sm text-green-600">Review student work</p>
                </button>
              </>
            )}
            {user?.role === 'student' && (
              <>
                <button
                  className="w-full text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                  onClick={() => window.dispatchEvent(new CustomEvent('dashboard-action', { detail: 'assignments' }))}
                >
                  <span className="font-medium text-blue-900">View Assignments</span>
                  <p className="text-sm text-blue-600">Check current assignments</p>
                </button>
                <button
                  className="w-full text-left p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
                  onClick={() => window.dispatchEvent(new CustomEvent('dashboard-action', { detail: 'submissions' }))}
                >
                  <span className="font-medium text-purple-900">Submit Work</span>
                  <p className="text-sm text-purple-600">Upload your assignments</p>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
