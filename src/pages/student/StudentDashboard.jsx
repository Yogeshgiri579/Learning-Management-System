import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectEnrolledCourses } from '../../features/courses/courseSlice';
import { selectCourseCompletionPercentage } from '../../features/progress/progressSlice';
import { selectHasPassedQuiz } from '../../features/quizzes/quizSlice';
import ProgressBar from '../../features/progress/ProgressBar';

const CourseCard = ({ course }) => {
  const navigate = useNavigate();
  const completionPercentage = useSelector(
    selectCourseCompletionPercentage(course.id, course.syllabus.length)
  );
  const hasPassed = useSelector(selectHasPassedQuiz(course.id));
  const isComplete = completionPercentage === 100;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group transition-colors duration-200">
      <div className="relative">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x250?text=Course+Image';
          }}
        />
        <div className="absolute top-3 right-3 flex gap-2">
          <span className="px-3 py-1 bg-green-500 text-white rounded-full text-xs font-semibold shadow-lg">
            ✓ Enrolled
          </span>
          {isComplete && (
            <span className="px-3 py-1 bg-yellow-500 text-white rounded-full text-xs font-semibold shadow-lg">
              ★ Complete
            </span>
          )}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded text-xs font-semibold">
            {course.category}
          </span>
          <span className={`px-2 py-1 rounded text-xs font-semibold ${
            course.level === 'Beginner' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' :
            course.level === 'Intermediate' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300' :
            'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
          }`}>
            {course.level}
          </span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {course.title}
        </h3>

        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
          <span className="flex items-center gap-1">
            👤 {course.instructor}
          </span>
        </div>

        <div className="mb-4">
          <ProgressBar 
            courseId={course.id} 
            totalLessons={course.syllabus.length}
            showPercentage={true}
            height="h-2"
          />
        </div>

        <div className="space-y-2">
          <div className="flex gap-2">
            <button
              onClick={() => navigate(`/student/learning/${course.id}`)}
              className="flex-1 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition text-sm"
            >
              {isComplete ? 'Review Course' : 'Continue Learning'}
            </button>
            <button
              onClick={() => navigate(`/student/courses/${course.id}`)}
              className="px-4 py-2 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition text-sm"
            >
              Details
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => navigate(`/student/notes/${course.id}/0`)}
              className="py-2 px-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 text-yellow-700 dark:text-yellow-400 rounded-lg font-semibold hover:bg-yellow-100 dark:hover:bg-yellow-900/30 transition text-xs flex items-center justify-center gap-1"
            >
              📝 Notes
            </button>
            {isComplete ? (
              <button
                onClick={() => navigate(`/student/quiz/${course.id}`)}
                className="py-2 px-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-700 text-purple-700 dark:text-purple-400 rounded-lg font-semibold hover:bg-purple-100 dark:hover:bg-purple-900/30 transition text-xs flex items-center justify-center gap-1"
              >
                📋 {hasPassed ? 'Retake Quiz' : 'Take Quiz'}
              </button>
            ) : (
              <div 
                className="py-2 px-3 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-400 dark:text-gray-500 rounded-lg text-xs flex items-center justify-center gap-1 cursor-not-allowed"
                title="Complete all lessons to unlock quiz"
              >
                🔒 Quiz Locked
              </div>
            )}
          </div>

          {isComplete && !hasPassed && (
            <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg">
              <p className="text-xs text-yellow-800 dark:text-yellow-300 font-semibold text-center">
                ⚠️ Complete the quiz to earn your certificate!
              </p>
            </div>
          )}

          {hasPassed && (
            <button
              onClick={() => navigate(`/student/certificate/${course.id}`)}
              className="w-full py-2 px-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition text-sm flex items-center justify-center gap-2"
            >
              🏆 View Certificate
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const StudentDashboard = () => {
  const navigate = useNavigate();
  const enrolledCourses = useSelector(selectEnrolledCourses);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Student Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Welcome back! Continue your learning journey.</p>
        </div>

        {enrolledCourses.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-12 text-center">
            <div className="text-6xl mb-4">📚</div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No Enrolled Courses</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              You haven't enrolled in any courses yet. Browse our course catalog to get started!
            </p>
            <button
              onClick={() => navigate('/student/courses')}
              className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition"
            >
              Browse Courses
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Courses</h2>
              <button
                onClick={() => navigate('/student/courses')}
                className="px-4 py-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold transition"
              >
                Browse More Courses →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrolledCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>

            <div className="mt-8 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-700 rounded-xl shadow-lg p-8 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Keep Learning!</h3>
                  <p className="text-blue-100">
                    You're enrolled in {enrolledCourses.length} course{enrolledCourses.length !== 1 ? 's' : ''}. 
                    Stay consistent and achieve your goals!
                  </p>
                </div>
                <div className="text-6xl">🎓</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
