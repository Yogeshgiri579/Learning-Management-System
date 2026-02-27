import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import useInstructorCourses from '../../hooks/useInstructorCourses';
import { selectAllEnrollments } from '../../features/enrollments/enrollmentSlice';

const InstructorStudents = () => {
  const navigate = useNavigate();
  const { courses: instructorCourses } = useInstructorCourses();
  const allEnrollments = useSelector(selectAllEnrollments);
  const progress = useSelector((state) => state.progress.lessonProgress);
  const quizResults = useSelector((state) => state.quizzes.results);
  
  const [selectedCourse, setSelectedCourse] = useState('all');

  // Get enrollments for instructor's courses
  const instructorEnrollments = useMemo(() => {
    const instructorCourseIds = instructorCourses.map(c => c.id);
    return allEnrollments.filter(enrollment => 
      instructorCourseIds.includes(enrollment.courseId)
    );
  }, [allEnrollments, instructorCourses]);

  // Filter by selected course
  const filteredEnrollments = useMemo(() => {
    if (selectedCourse === 'all') {
      return instructorEnrollments;
    }
    return instructorEnrollments.filter(e => e.courseId === parseInt(selectedCourse));
  }, [instructorEnrollments, selectedCourse]);

  // Get course details for an enrollment
  const getCourseDetails = (courseId) => {
    return instructorCourses.find(c => c.id === courseId);
  };

  // Calculate progress for a student in a course
  const getStudentProgress = (courseId) => {
    const course = getCourseDetails(courseId);
    if (!course || !course.syllabus) return 0;
    
    const courseProgress = progress[courseId] || [];
    const totalLessons = course.syllabus.length;
    
    if (totalLessons === 0) return 0;
    return Math.round((courseProgress.length / totalLessons) * 100);
  };

  // Get quiz result for a student in a course
  const getQuizResult = (courseId) => {
    return quizResults[courseId] || null;
  };

  // Get status for a student
  const getStatus = (courseId) => {
    const progressPercent = getStudentProgress(courseId);
    const quizResult = getQuizResult(courseId);
    
    if (quizResult && quizResult.passed) return 'Completed';
    if (progressPercent === 100) return 'Quiz Pending';
    if (progressPercent > 50) return 'In Progress';
    return 'Started';
  };

  return (
    <div className="p-8 min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Enrolled Students</h2>
        <p className="text-gray-600 dark:text-gray-400">View and track your students' progress</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-3xl">👥</div>
            <div className="text-sm font-semibold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 px-3 py-1 rounded-full">
              Total
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
            {instructorEnrollments.length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Enrollments</div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-3xl">✅</div>
            <div className="text-sm font-semibold text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-3 py-1 rounded-full">
              Completed
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
            {instructorEnrollments.filter(e => getStatus(e.courseId) === 'Completed').length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Completed Courses</div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-3xl">📚</div>
            <div className="text-sm font-semibold text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 px-3 py-1 rounded-full">
              Active
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
            {instructorEnrollments.filter(e => {
              const status = getStatus(e.courseId);
              return status === 'In Progress' || status === 'Started';
            }).length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Active Students</div>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 mb-6 transition-colors duration-200">
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Filter by Course
        </label>
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          className="w-full md:w-96 px-4 py-2 border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
        >
          <option value="all">All Courses ({instructorEnrollments.length} enrollments)</option>
          {instructorCourses.map(course => {
            const courseEnrollments = instructorEnrollments.filter(e => e.courseId === course.id);
            return (
              <option key={course.id} value={course.id}>
                {course.title} ({courseEnrollments.length} students)
              </option>
            );
          })}
        </select>
      </div>

      {/* Students Table */}
      {filteredEnrollments.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-12 text-center transition-colors duration-200">
          <div className="text-6xl mb-4">👥</div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No students enrolled yet</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {selectedCourse === 'all' 
              ? 'Students will appear here once they enroll in your courses'
              : 'No students enrolled in this course yet'}
          </p>
          {selectedCourse !== 'all' && (
            <button
              onClick={() => setSelectedCourse('all')}
              className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition"
            >
              View All Courses
            </button>
          )}
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transition-colors duration-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700 border-b-2 border-gray-200 dark:border-gray-600">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Student</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Course</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Progress</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Quiz</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Enrolled</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {filteredEnrollments.map((enrollment, idx) => {
                  const course = getCourseDetails(enrollment.courseId);
                  const progressPercent = getStudentProgress(enrollment.courseId);
                  const quizResult = getQuizResult(enrollment.courseId);
                  const status = getStatus(enrollment.courseId);
                  const enrolledDate = new Date(enrollment.enrolledDate).toLocaleDateString();
                  
                  return (
                    <tr key={`${enrollment.studentId}-${enrollment.courseId}-${idx}`} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
                            {enrollment.studentName.charAt(0).toUpperCase()}
                          </div>
                          <div className="font-semibold text-gray-900 dark:text-white">{enrollment.studentName}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{enrollment.studentEmail}</td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{course?.title || 'Unknown Course'}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2 max-w-xs">
                            <div
                              className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${progressPercent}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold text-gray-900 dark:text-white min-w-[3rem]">
                            {progressPercent}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {quizResult ? (
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            quizResult.passed 
                              ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                              : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                          }`}>
                            {quizResult.score}%
                          </span>
                        ) : (
                          <span className="text-sm text-gray-400">Not taken</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          status === 'Completed' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                          status === 'Quiz Pending' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' :
                          status === 'In Progress' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' :
                          'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                        }`}>
                          {status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {enrolledDate}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Info Box */}
      <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6 transition-colors duration-200">
        <div className="flex items-start gap-3">
          <div className="text-2xl">💡</div>
          <div>
            <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">Real-time Progress Tracking</h3>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
              <li>• Progress updates automatically as students complete lessons</li>
              <li>• Quiz scores appear after students complete the quiz</li>
              <li>• Students need 70% or higher to pass and get a certificate</li>
              <li>• Filter by course to see specific course enrollments</li>
              <li>• All data is stored in localStorage and updates in real-time</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorStudents;
