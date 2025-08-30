import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import DashboardHome from '../pages/DashboardHome';
import UsersManagement from '../pages/UsersManagement';
import StudentAdmissions from '../pages/StudentAdmissions';
import InstructorCreation from '../pages/InstructorCreation';
import CoursesManagement from '../pages/CoursesManagement';
import ContactMessages from '../pages/ContactMessages';
import Analytics from '../pages/Analytics';
import Settings from '../pages/Settings';
import AssignmentsPage from '../pages/AssignmentsPage';
import GradesPage from '../pages/GradesPage';
import SubmissionsPage from '../pages/SubmissionsPage';

const DashboardLayout = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');

  useEffect(() => {
    const handler = (e) => {
      if (typeof e.detail === 'string') setCurrentPage(e.detail);
    };
    window.addEventListener('dashboard-action', handler);
    return () => window.removeEventListener('dashboard-action', handler);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardHome />;
      case 'users':
        return <UsersManagement />;
      case 'admissions':
        return <StudentAdmissions />;
      case 'instructors':
        return <InstructorCreation />;
      case 'courses':
        return <CoursesManagement />;
      case 'contact':
        return <ContactMessages />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      case 'assignments':
        return <AssignmentsPage />;
      case 'grades':
        return <GradesPage />;
      case 'submissions':
        return <SubmissionsPage />;
      case 'students':
        return <UsersManagement studentView={true} />;
      case 'create-course':
        return <CoursesManagement createMode={true} />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
