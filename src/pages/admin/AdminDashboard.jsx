import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const courses = useSelector((state) => state.courses.courseList);
  const users = useSelector((state) => state.users.users);
  const enrollments = useSelector((state) => state.enrollments.enrollments);
  const progressData = useSelector((state) => state.progress.lessonProgress);

  // Calculate key statistics
  const stats = useMemo(() => {
    const totalUsers = users.length;
    const activeUsers = users.filter(u => u.status === 'active').length;
    const students = users.filter(u => u.role === 'student').length;
    const instructors = users.filter(u => u.role === 'instructor').length;

    const totalCourses = courses.length;
    const pendingCourses = courses.filter(c => c.status === 'pending').length;
    
    const totalEnrollments = enrollments.length;
    const totalRevenue = enrollments.reduce((sum, enrollment) => {
      const course = courses.find(c => c.id === enrollment.courseId);
      return sum + (course?.price || 0);
    }, 0);

    // Recent activity (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const recentEnrollments = enrollments.filter(e => 
      new Date(e.enrolledDate) > sevenDaysAgo
    ).length;

    const recentUsers = users.filter(u => 
      new Date(u.joinedDate) > sevenDaysAgo
    ).length;

    return {
      totalUsers,
      activeUsers,
      students,
      instructors,
      totalCourses,
      pendingCourses,
      totalEnrollments,
      totalRevenue,
      recentEnrollments,
      recentUsers,
    };
  }, [users, courses, enrollments]);

  // Recent enrollments
  const recentEnrollments = useMemo(() => {
    return [...enrollments]
      .sort((a, b) => new Date(b.enrolledDate) - new Date(a.enrolledDate))
      .slice(0, 5)
      .map(enrollment => {
        const course = courses.find(c => c.id === enrollment.courseId);
        return {
          ...enrollment,
          courseTitle: course?.title || 'Unknown Course',
          courseThumbnail: course?.thumbnail,
        };
      });
  }, [enrollments, courses]);

  // Quick actions
  const quickActions = [
    { icon: '👥', label: 'Manage Users', path: '/admin/users', color: 'blue' },
    { icon: '📚', label: 'Manage Courses', path: '/admin/courses', color: 'green' },
    { icon: '📂', label: 'Categories', path: '/admin/categories', color: 'purple' },
    { icon: '📊', label: 'View Reports', path: '/admin/reports', color: 'orange' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Welcome back! Here's what's happening with your platform.</p>
        </div>

        {/* Key Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">👥</div>
              <div className="text-sm text-gray-500 bg-white bg-opacity-20 px-3 py-1 rounded-full">
                +{stats.recentUsers} this week
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{stats.totalUsers}</div>
            <div className="text-sm opacity-90">Total Users</div>
            <div className="mt-3 text-xs opacity-75">
              {stats.students} students • {stats.instructors} instructors
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">📚</div>
              {stats.pendingCourses > 0 && (
                <div className="text-sm text-gray-500 bg-white bg-opacity-20 px-3 py-1 rounded-full">
                  {stats.pendingCourses} pending
                </div>
              )}
            </div>
            <div className="text-3xl font-bold mb-1">{stats.totalCourses}</div>
            <div className="text-sm opacity-90">Total Courses</div>
            <div className="mt-3 text-xs opacity-75">
              Across all categories
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">🎓</div>
              <div className="text-sm text-gray-500 bg-white bg-opacity-20 px-3 py-1 rounded-full">
                +{stats.recentEnrollments} this week
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{stats.totalEnrollments}</div>
            <div className="text-sm opacity-90">Total Enrollments</div>
            <div className="mt-3 text-xs opacity-75">
              Active learning sessions
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">💰</div>
              <div className="text-sm text-gray-500 bg-white bg-opacity-20 px-3 py-1 rounded-full">
                Revenue
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">${stats.totalRevenue.toLocaleString()}</div>
            <div className="text-sm opacity-90">Total Revenue</div>
            <div className="mt-3 text-xs opacity-75">
              From all enrollments
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <button
                key={action.path}
                onClick={() => navigate(action.path)}
                className={`bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-lg transition text-left group`}
              >
                <div className="text-4xl mb-3">{action.icon}</div>
                <div className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-${action.color}-600 transition">
                  {action.label}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Enrollments */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Recent Enrollments</h3>
              <button 
                onClick={() => navigate('/admin/reports')}
                className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
              >
                View All →
              </button>
            </div>
            <div className="space-y-4">
              {recentEnrollments.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center py-8">No recent enrollments</p>
              ) : (
                recentEnrollments.map((enrollment, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <img 
                      src={enrollment.courseThumbnail} 
                      alt={enrollment.courseTitle}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-900 dark:text-white truncate">{enrollment.studentName}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300 truncate">{enrollment.courseTitle}</div>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(enrollment.enrolledDate).toLocaleDateString()}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* System Status */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">System Status</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium text-gray-900 dark:text-gray-100">Platform Status</span>
                </div>
                <span className="text-sm text-green-600 dark:text-green-400 font-semibold">Operational</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="font-medium text-gray-900 dark:text-gray-100">Active Users</span>
                </div>
                <span className="text-sm text-blue-600 dark:text-blue-400 font-semibold">{stats.activeUsers}</span>
              </div>

              {stats.pendingCourses > 0 && (
                <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="font-medium text-gray-900 dark:text-gray-100">Pending Approvals</span>
                  </div>
                  <button
                    onClick={() => navigate('/admin/courses')}
                    className="text-sm text-yellow-600 dark:text-yellow-400 font-semibold hover:text-yellow-700 dark:hover:text-yellow-300"
                  >
                    {stats.pendingCourses} courses →
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="font-medium text-gray-900 dark:text-gray-100">Data Storage</span>
                </div>
                <span className="text-sm text-purple-600 dark:text-purple-400 font-semibold">localStorage</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
