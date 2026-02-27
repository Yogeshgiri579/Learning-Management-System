import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import useInstructorCourses from '../hooks/useInstructorCourses';
import NotificationBell from '../components/common/NotificationBell';
import ThemeToggle from '../components/common/ThemeToggle';

const InstructorLayout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);
  const { stats } = useInstructorCourses();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  // Define tabs with their routes
  const tabs = [
    { 
      id: 'my-courses', 
      label: 'My Courses', 
      icon: '📚',
      path: '/instructor/dashboard'
    },
    { 
      id: 'students', 
      label: 'Students', 
      icon: '👥',
      path: '/instructor/students'
    },
    { 
      id: 'create-course', 
      label: 'Create Course', 
      icon: '➕',
      path: '/instructor/create-course'
    },
    { 
      id: 'manage-quizzes', 
      label: 'Manage Quizzes', 
      icon: '📋',
      path: '/instructor/manage-quizzes'
    },
  ];

  // Determine active tab based on current path
  const getActiveTab = () => {
    const path = location.pathname;
    if (path.includes('/students')) return 'students';
    if (path.includes('/create-course') || path.includes('/edit-course')) return 'create-course';
    if (path.includes('/manage-quizzes') || path.includes('/quiz')) return 'manage-quizzes';
    return 'my-courses';
  };

  const activeTab = getActiveTab();

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 shadow-lg flex flex-col transition-colors duration-200">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400">SkillSpark</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">Instructor Panel</p>
        </div>

        {/* Stats Summary */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600 dark:text-gray-400">Courses</span>
              <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{stats.totalCourses}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600 dark:text-gray-400">Students</span>
              <span className="text-sm font-bold text-green-600 dark:text-green-400">{stats.totalStudents}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600 dark:text-gray-400">Revenue</span>
              <span className="text-sm font-bold text-purple-600 dark:text-purple-400">${stats.totalRevenue.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <nav className="p-6 flex-1 overflow-auto">
          <div className="text-xs text-gray-500 dark:text-gray-400 font-semibold mb-4">QUICK ACTIONS</div>
          <div className="space-y-2">
            <button
              onClick={() => navigate('/instructor/manage-courses')}
              className="w-full text-left px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700 transition text-sm"
            >
              📝 Manage Courses
            </button>
            <button
              onClick={() => navigate('/instructor/student-progress')}
              className="w-full text-left px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700 transition text-sm"
            >
               Student Progress
            </button>
          </div>
        </nav>

        {/* User Profile */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-300 font-bold">
              {user?.fullName?.charAt(0).toUpperCase() || user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {user?.fullName || user?.name || 'User'}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user?.email || ''}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 rounded-lg transition font-medium"
          >
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation Bar */}
        <nav className="bg-white dark:bg-gray-800 shadow-sm h-16 flex items-center px-8 justify-between border-b border-gray-200 dark:border-gray-700 transition-colors duration-200">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Instructor Dashboard</h1>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <NotificationBell />
            <button className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
            </button>
          </div>
        </nav>

        {/* Tabs Navigation */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-200">
          <div className="px-8">
            <div className="flex space-x-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => navigate(tab.path)}
                  className={`px-6 py-4 text-sm font-semibold transition relative ${
                    activeTab === tab.id
                      ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default InstructorLayout;
