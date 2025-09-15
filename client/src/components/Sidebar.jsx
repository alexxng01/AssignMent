import { useAuth } from '../context/useAuth';
import {
  HomeIcon,
  UsersIcon,
  BookOpenIcon,
  ChatBubbleLeftIcon,
  Cog6ToothIcon,
  ArrowLeftOnRectangleIcon,
  AcademicCapIcon,
  DocumentTextIcon,
  ChartBarIcon,
  UserPlusIcon,
  FolderPlusIcon,
  InboxIcon
} from '@heroicons/react/24/outline';

const Sidebar = ({ currentPage, onPageChange }) => {
  const { user, logout } = useAuth();

  const getMenuItems = () => {
    const commonItems = [
      { id: 'dashboard', label: 'Dashboard', icon: HomeIcon },
      { id: 'contact', label: 'Contact Messages', icon: ChatBubbleLeftIcon },
    ];

    switch (user?.role) {
      case 'admin':
        return [
          ...commonItems,
          { id: 'users', label: 'Manage Users', icon: UsersIcon },
          { id: 'admissions', label: 'Student Admissions', icon: UserPlusIcon },
          { id: 'instructors', label: 'Create Instructor', icon: AcademicCapIcon },
          { id: 'analytics', label: 'Analytics', icon: ChartBarIcon },
          { id: 'settings', label: 'Settings', icon: Cog6ToothIcon },
        ];
      case 'instructor':
        return [
          ...commonItems,
          { id: 'students', label: 'My Students', icon: UsersIcon },
          { id: 'courses', label: 'My Courses', icon: BookOpenIcon },
          { id: 'assignments', label: 'Assignments', icon: DocumentTextIcon },
          { id: 'create-course', label: 'Create Course', icon: FolderPlusIcon },
          { id: 'submissions', label: 'Submissions', icon: InboxIcon },
          { id: 'settings', label: 'Settings', icon: Cog6ToothIcon },
        ];
      case 'student':
        return [
          ...commonItems,
          { id: 'courses', label: 'My Courses', icon: BookOpenIcon },
          { id: 'assignments', label: 'Assignments', icon: DocumentTextIcon },
          { id: 'grades', label: 'My Grades', icon: ChartBarIcon },
          { id: 'submissions', label: 'Submit Work', icon: InboxIcon },
          { id: 'settings', label: 'Settings', icon: Cog6ToothIcon },
        ];
      default:
        return commonItems;
    }
  };

  const menuItems = getMenuItems();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="bg-white h-screen w-64 shadow-lg flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <AcademicCapIcon className="h-8 w-8 text-blue-600" />
          <div>
            <h1 className="text-xl font-bold text-gray-900">EduManage</h1>
            <p className="text-sm text-gray-500 capitalize">{user?.role}</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          {user?.profileImageUrl ? (
            <img
              src={user.profileImageUrl}
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover border-2 border-blue-400"
            />
          ) : (
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-medium">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {user?.name}
            </p>
            <p className="text-sm text-gray-500 truncate">
              {user?.email}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onPageChange(item.id)}
            className={`flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all duration-200 cursor-pointer w-full ${
              currentPage === item.id ? 'bg-blue-100 text-blue-600 font-medium' : ''
            }`}
          >
            <item.icon className="h-5 w-5 mr-3" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={handleLogout}
          className="flex items-center px-4 py-3 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg transition-all duration-200 cursor-pointer w-full"
        >
          <ArrowLeftOnRectangleIcon className="h-5 w-5 mr-3" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
