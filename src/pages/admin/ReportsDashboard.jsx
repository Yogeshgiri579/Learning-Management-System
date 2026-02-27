import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';

const ReportsDashboard = () => {
  const courses = useSelector((state) => state.courses.courseList);
  const users = useSelector((state) => state.users.users);
  const enrollments = useSelector((state) => state.enrollments.enrollments);
  const progressData = useSelector((state) => state.progress.lessonProgress);
  const quizResults = useSelector((state) => state.quizzes.results);

  // Calculate comprehensive statistics
  const stats = useMemo(() => {
    // User statistics
    const totalUsers = users.length;
    const activeUsers = users.filter(u => u.status === 'active').length;
    const students = users.filter(u => u.role === 'student').length;
    const instructors = users.filter(u => u.role === 'instructor').length;

    // Course statistics
    const totalCourses = courses.length;
    const approvedCourses = courses.filter(c => c.status === 'approved' || !c.status).length;
    const totalLessons = courses.reduce((sum, c) => sum + (c.lessons || 0), 0);

    // Enrollment statistics
    const totalEnrollments = enrollments.length;
    const uniqueStudentsEnrolled = new Set(enrollments.map(e => e.studentId)).size;

    // Revenue statistics
    const totalRevenue = enrollments.reduce((sum, enrollment) => {
      const course = courses.find(c => c.id === enrollment.courseId);
      return sum + (course?.price || 0);
    }, 0);

    // Progress statistics
    const completedCourses = Object.keys(progressData).filter(courseId => {
      const course = courses.find(c => c.id === parseInt(courseId));
      const completed = progressData[courseId] || [];
      return course && completed.length === course.syllabus?.length;
    }).length;

    // Quiz statistics
    const totalQuizzesTaken = Object.keys(quizResults).length;
    const passedQuizzes = Object.values(quizResults).filter(r => r.passed).length;
    const avgQuizScore = totalQuizzesTaken > 0
      ? Object.values(quizResults).reduce((sum, r) => sum + r.score, 0) / totalQuizzesTaken
      : 0;

    // Completion rate
    const completionRate = totalEnrollments > 0 
      ? (completedCourses / totalEnrollments) * 100 
      : 0;

    return {
      totalUsers,
      activeUsers,
      students,
      instructors,
      totalCourses,
      approvedCourses,
      totalLessons,
      totalEnrollments,
      uniqueStudentsEnrolled,
      totalRevenue,
      completedCourses,
      totalQuizzesTaken,
      passedQuizzes,
      avgQuizScore,
      completionRate,
    };
  }, [users, courses, enrollments, progressData, quizResults]);

  // Top performing courses
  const topCourses = useMemo(() => {
    return courses
      .map(course => ({
        ...course,
        enrollmentCount: enrollments.filter(e => e.courseId === course.id).length,
        revenue: enrollments.filter(e => e.courseId === course.id).length * (course.price || 0),
      }))
      .sort((a, b) => b.enrollmentCount - a.enrollmentCount)
      .slice(0, 5);
  }, [courses, enrollments]);

  // Top instructors
  const topInstructors = useMemo(() => {
    const instructorStats = {};
    
    courses.forEach(course => {
      if (!instructorStats[course.instructor]) {
        instructorStats[course.instructor] = {
          name: course.instructor,
          courseCount: 0,
          totalEnrollments: 0,
          totalRevenue: 0,
        };
      }
      
      instructorStats[course.instructor].courseCount++;
      const courseEnrollments = enrollments.filter(e => e.courseId === course.id).length;
      instructorStats[course.instructor].totalEnrollments += courseEnrollments;
      instructorStats[course.instructor].totalRevenue += courseEnrollments * (course.price || 0);
    });

    return Object.values(instructorStats)
      .sort((a, b) => b.totalEnrollments - a.totalEnrollments)
      .slice(0, 5);
  }, [courses, enrollments]);

  // Category performance
  const categoryPerformance = useMemo(() => {
    const categoryStats = {};
    
    courses.forEach(course => {
      if (!categoryStats[course.category]) {
        categoryStats[course.category] = {
          name: course.category,
          courseCount: 0,
          enrollments: 0,
          revenue: 0,
        };
      }
      
      categoryStats[course.category].courseCount++;
      const courseEnrollments = enrollments.filter(e => e.courseId === course.id).length;
      categoryStats[course.category].enrollments += courseEnrollments;
      categoryStats[course.category].revenue += courseEnrollments * (course.price || 0);
    });

    return Object.values(categoryStats)
      .sort((a, b) => b.enrollments - a.enrollments);
  }, [courses, enrollments]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Reports Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Comprehensive analytics and insights</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
            <div className="text-3xl mb-2">👥</div>
            <div className="text-3xl font-bold mb-1">{stats.totalUsers}</div>
            <div className="text-sm opacity-90">Total Users</div>
            <div className="text-xs mt-2 opacity-75">{stats.activeUsers} active</div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
            <div className="text-3xl mb-2">📚</div>
            <div className="text-3xl font-bold mb-1">{stats.totalCourses}</div>
            <div className="text-sm opacity-90">Total Courses</div>
            <div className="text-xs mt-2 opacity-75">{stats.approvedCourses} approved</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
            <div className="text-3xl mb-2">🎓</div>
            <div className="text-3xl font-bold mb-1">{stats.totalEnrollments}</div>
            <div className="text-sm opacity-90">Total Enrollments</div>
            <div className="text-xs mt-2 opacity-75">{stats.uniqueStudentsEnrolled} unique students</div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
            <div className="text-3xl mb-2">💰</div>
            <div className="text-3xl font-bold mb-1">${stats.totalRevenue.toLocaleString()}</div>
            <div className="text-sm opacity-90">Total Revenue</div>
            <div className="text-xs mt-2 opacity-75">From all enrollments</div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Completion Rate</h3>
              <span className="text-2xl">📊</span>
            </div>
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              {stats.completionRate.toFixed(1)}%
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {stats.completedCourses} of {stats.totalEnrollments} enrollments completed
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Quiz Performance</h3>
              <span className="text-2xl">📝</span>
            </div>
            <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">
              {stats.avgQuizScore.toFixed(1)}%
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {stats.passedQuizzes} of {stats.totalQuizzesTaken} quizzes passed
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Content Volume</h3>
              <span className="text-2xl">🎬</span>
            </div>
            <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
              {stats.totalLessons}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Total lessons across all courses
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top Courses */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Top Performing Courses</h3>
            <div className="space-y-4">
              {topCourses.map((course, index) => (
                <div key={course.id} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-400 dark:text-gray-500">#{index + 1}</div>
                  <img 
                    src={course.thumbnail} 
                    alt={course.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 dark:text-white">{course.title}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{course.instructor}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-blue-600 dark:text-blue-400">{course.enrollmentCount}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">enrollments</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Instructors */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Top Instructors</h3>
            <div className="space-y-4">
              {topInstructors.map((instructor, index) => (
                <div key={instructor.name} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-400 dark:text-gray-500">#{index + 1}</div>
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-lg">
                    {instructor.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 dark:text-white">{instructor.name}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{instructor.courseCount} courses</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-green-600 dark:text-green-400">{instructor.totalEnrollments}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">students</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Category Performance */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Category Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Category</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Courses</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Enrollments</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Revenue</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Avg per Course</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {categoryPerformance.map((category) => (
                  <tr key={category.name} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">{category.name}</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{category.courseCount}</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{category.enrollments}</td>
                    <td className="px-6 py-4 font-semibold text-green-600 dark:text-green-400">${category.revenue.toLocaleString()}</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                      {(category.enrollments / category.courseCount).toFixed(1)} enrollments
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsDashboard;
