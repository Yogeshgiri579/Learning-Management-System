import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import useInstructorCourses from '../../hooks/useInstructorCourses';
import { selectEnrollmentsByCourse } from '../../features/enrollments/enrollmentSlice';

const StudentProgress = () => {
  const navigate = useNavigate();
  const { courses: instructorCourses } = useInstructorCourses();
  const progressData = useSelector((state) => state.progress.lessonProgress);
  const quizResults = useSelector((state) => state.quizzes.results);
  
  const [selectedCourse, setSelectedCourse] = useState(instructorCourses[0]?.id || null);

  // Get enrolled students for the selected course
  const enrolledStudents = useSelector((state) => 
    selectedCourse ? selectEnrollmentsByCourse(selectedCourse)(state) : []
  );

  // Calculate real progress based on completed lessons
  const getStudentProgress = (courseId) => {
    const course = instructorCourses.find(c => c.id === courseId);
    if (!course || !course.syllabus || course.syllabus.length === 0) return 0;
    
    // Get the completed lessons for this course from progressData
    const completedLessons = progressData[courseId] || [];
    
    // Calculate percentage
    const percentage = Math.round((completedLessons.length / course.syllabus.length) * 100);
    return percentage;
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

  const selectedCourseData = instructorCourses.find(c => c.id === selectedCourse);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => navigate('/instructor/dashboard')}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition mb-4"
          >
            <span className="text-xl">←</span>
            <span className="font-medium">Back to Dashboard</span>
          </button>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Student Progress</h1>
          <p className="text-gray-600 dark:text-gray-400">Track how your students are performing</p>
        </div>

        {instructorCourses.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-12 text-center transition-colors duration-200">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No courses yet</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Create a course to start tracking student progress</p>
            <button
              onClick={() => navigate('/instructor/create-course')}
              className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition"
            >
              Create Course
            </button>
          </div>
        ) : (
          <>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6 transition-colors duration-200">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Select Course
              </label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(parseInt(e.target.value))}
                className="w-full md:w-96 px-4 py-2 border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
              >
                {instructorCourses.map(course => (
                  <option key={course.id} value={course.id}>
                    {course.title}
                  </option>
                ))}
              </select>
            </div>

            {selectedCourseData && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
                    <div className="text-2xl mb-2">👥</div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                      {enrolledStudents.length}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Enrolled Students</div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
                    <div className="text-2xl mb-2">✅</div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                      {enrolledStudents.filter(e => getStatus(e.courseId) === 'Completed').length}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
                    <div className="text-2xl mb-2">📊</div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                      {enrolledStudents.length > 0 
                        ? Math.round(enrolledStudents.reduce((sum, e) => sum + getStudentProgress(e.courseId), 0) / enrolledStudents.length)
                        : 0}%
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Avg Progress</div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
                    <div className="text-2xl mb-2">📚</div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                      {selectedCourseData.syllabus.length}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Total Lessons</div>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transition-colors duration-200">
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Student List</h2>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Student</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Email</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Enrolled Date</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Progress</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Quiz</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {enrolledStudents.length === 0 ? (
                          <tr>
                            <td colSpan="6" className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                              <div className="text-4xl mb-2">📭</div>
                              <p className="font-medium">No students enrolled yet</p>
                              <p className="text-sm mt-1">Students will appear here once they enroll in this course</p>
                            </td>
                          </tr>
                        ) : (
                          enrolledStudents.map((enrollment, idx) => {
                            const progress = getStudentProgress(enrollment.courseId);
                            const quizResult = getQuizResult(enrollment.courseId);
                            const status = getStatus(enrollment.courseId);
                            const enrolledDate = new Date(enrollment.enrolledDate).toLocaleDateString();
                            
                            return (
                              <tr key={`${enrollment.studentId}-${enrollment.courseId}-${idx}`} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                                <td className="px-6 py-4">
                                  <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-300 font-semibold">
                                      {enrollment.studentName.charAt(0)}
                                    </div>
                                    <div className="font-semibold text-gray-900 dark:text-white">{enrollment.studentName}</div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{enrollment.studentEmail}</td>
                                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                                  {enrolledDate}
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex items-center gap-3">
                                    <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2 max-w-xs">
                                      <div
                                        className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all duration-500"
                                        style={{ width: `${progress}%` }}
                                      />
                                    </div>
                                    <span className="text-sm font-semibold text-gray-900 dark:text-white min-w-[3rem]">
                                      {progress}%
                                    </span>
                                  </div>
                                </td>
                                <td className="px-6 py-4">
                                  {quizResult ? (
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                      quizResult.passed 
                                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' 
                                        : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
                                    }`}>
                                      {quizResult.score}%
                                    </span>
                                  ) : (
                                    <span className="text-sm text-gray-400">Not taken</span>
                                  )}
                                </td>
                                <td className="px-6 py-4">
                                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    status === 'Completed' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' :
                                    status === 'Quiz Pending' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300' :
                                    status === 'In Progress' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' :
                                    'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                                  }`}>
                                    {status}
                                  </span>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default StudentProgress;
