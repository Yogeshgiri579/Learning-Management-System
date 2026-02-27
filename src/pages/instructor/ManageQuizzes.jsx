import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import useInstructorCourses from '../../hooks/useInstructorCourses';

const ManageQuizzes = () => {
  const navigate = useNavigate();
  const { courses: instructorCourses } = useInstructorCourses();
  const quizzes = useSelector((state) => state.quizzes.quizzes);
  
  const [selectedCourse, setSelectedCourse] = useState('all');

  const filteredCourses = selectedCourse === 'all' 
    ? instructorCourses 
    : instructorCourses.filter(course => course.id === parseInt(selectedCourse));

  const handleCreateQuiz = (courseId) => {
    navigate(`/instructor/create-quiz/${courseId}`);
  };

  const handleEditQuiz = (courseId) => {
    navigate(`/instructor/edit-quiz/${courseId}`);
  };

  const handleViewQuiz = (courseId) => {
    navigate(`/student/quiz/${courseId}`);
  };

  return (
    <div className="p-8 min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Manage Quizzes</h2>
        <p className="text-gray-600 dark:text-gray-400">View quizzes for your courses</p>
      </div>

      {/* Filter */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6 transition-colors duration-200">
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Filter by Course
        </label>
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          className="w-full md:w-96 px-4 py-2 border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
        >
          <option value="all">All Courses</option>
          {instructorCourses.map(course => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </select>
      </div>

      {/* Courses List */}
      {filteredCourses.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-12 text-center transition-colors duration-200">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No courses found</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Create a course first to add quizzes</p>
          <button
            onClick={() => navigate('/instructor/create-course')}
            className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition"
          >
            Create Course
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const hasQuiz = quizzes[course.id];
            
            return (
              <div
                key={course.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-200"
              >
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x250?text=Course+Image';
                  }}
                />
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {course.title}
                  </h3>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-semibold">
                      {course.category}
                    </span>
                    {hasQuiz ? (
                      <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-xs font-semibold flex items-center gap-1">
                        ✓ Quiz Available
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 rounded-full text-xs font-semibold">
                        No Quiz
                      </span>
                    )}
                  </div>
                  
                  {hasQuiz && (
                    <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className="text-sm text-gray-600 dark:text-gray-300">
                        <div className="font-semibold mb-1">{quizzes[course.id].title}</div>
                        <div>{quizzes[course.id].questions.length} Questions</div>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex gap-2">
                    {hasQuiz ? (
                      <>
                        <button
                          onClick={() => handleEditQuiz(course.id)}
                          className="flex-1 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition text-sm"
                        >
                          Edit Quiz
                        </button>
                        <button
                          onClick={() => handleViewQuiz(course.id)}
                          className="px-4 py-2 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition text-sm"
                        >
                          Preview
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => handleCreateQuiz(course.id)}
                        className="flex-1 py-2 bg-green-600 dark:bg-green-500 text-white rounded-lg font-semibold hover:bg-green-700 dark:hover:bg-green-600 transition text-sm"
                      >
                        + Create Quiz
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Info Box */}
      <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6 transition-colors duration-200">
        <div className="flex items-start gap-3">
          <div className="text-2xl">💡</div>
          <div>
            <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">Quiz Information</h3>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
              <li>• Click "Create Quiz" to add a quiz to a course</li>
              <li>• Click "Edit Quiz" to modify existing quizzes</li>
              <li>• Click "Preview" to see how students will experience the quiz</li>
              <li>• Students must complete all lessons before taking the quiz</li>
              <li>• Students need 70% or higher to pass and get a certificate</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageQuizzes;
