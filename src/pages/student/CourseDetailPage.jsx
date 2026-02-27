import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectCourse,
  clearSelectedCourse,
  enrollInCourse,
  unenrollFromCourse,
  selectIsEnrolled,
} from '../../features/courses/courseSlice';
import { enrollStudent, unenrollStudent } from '../../features/enrollments/enrollmentSlice';

const CourseDetailPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const course = useSelector((state) => state.courses.selectedCourse);
  const isEnrolled = useSelector(selectIsEnrolled(parseInt(courseId)));
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    dispatch(selectCourse(parseInt(courseId)));

    return () => {
      dispatch(clearSelectedCourse());
    };
  }, [courseId, dispatch]);

  const handleEnroll = () => {
    dispatch(enrollInCourse(parseInt(courseId)));
    // Also create enrollment record
    if (user) {
      dispatch(enrollStudent({
        studentId: user.id || user.email,
        studentName: user.fullName || user.name || 'Student',
        studentEmail: user.email,
        courseId: parseInt(courseId),
      }));
    }
  };

  const handleUnenroll = () => {
    if (window.confirm('Are you sure you want to unenroll from this course?')) {
      dispatch(unenrollFromCourse(parseInt(courseId)));
      // Also remove enrollment record
      if (user) {
        dispatch(unenrollStudent({
          studentId: user.id || user.email,
          courseId: parseInt(courseId),
        }));
      }
    }
  };

  const handleBack = () => {
    navigate('/student/courses');
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Course not found</h2>
          <p className="text-gray-600 mb-4">The course you're looking for doesn't exist.</p>
          <button
            onClick={handleBack}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-8 py-4 transition-colors duration-200">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
        >
          <span className="text-xl">←</span>
          <span className="font-medium">Back to Courses</span>
        </button>
      </div>

      
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-800 dark:to-indigo-800 text-white">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            <div className="lg:col-span-2">
              
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
                  {course.category}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  course.level === 'Beginner' ? 'bg-green-500' :
                  course.level === 'Intermediate' ? 'bg-yellow-500' :
                  'bg-red-500'
                }`}>
                  {course.level}
                </span>
                {isEnrolled && (
                  <span className="px-3 py-1 bg-green-500 rounded-full text-sm font-semibold">
                    ✓ Enrolled
                  </span>
                )}
              </div>

              
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>

              
              <p className="text-blue-100 text-lg mb-6">{course.description}</p>

              
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-2xl">
                  👤
                </div>
                <div>
                  <p className="text-sm text-blue-200">Instructor</p>
                  <p className="font-semibold text-lg">{course.instructor}</p>
                </div>
              </div>

              
              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-xl">⭐</span>
                  <span className="font-semibold">{course.rating}</span>
                  <span className="text-blue-200">({course.students.toLocaleString()} students)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xl">📚</span>
                  <span>{course.lessons} lessons</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xl">⏱️</span>
                  <span>{course.duration}</span>
                </div>
              </div>
            </div>

            
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 text-gray-900 dark:text-white transition-colors duration-200">
                
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x250?text=Course+Image';
                  }}
                />

                
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                    ${course.price}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">One-time payment</p>
                </div>

                
                {isEnrolled ? (
                  <div>
                    <button
                      onClick={() => navigate(`/student/learning/${course.id}`)}
                      className="w-full py-3 bg-green-600 dark:bg-green-500 text-white rounded-lg font-semibold hover:bg-green-700 dark:hover:bg-green-600 transition mb-3"
                    >
                      Continue Learning
                    </button>
                    <button
                      onClick={handleUnenroll}
                      className="w-full py-3 border-2 border-red-600 dark:border-red-500 text-red-600 dark:text-red-500 rounded-lg font-semibold hover:bg-red-50 dark:hover:bg-red-900/20 transition"
                    >
                      Unenroll
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleEnroll}
                    className="w-full py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition"
                  >
                    Enroll Now
                  </button>
                )}

                
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <p className="font-semibold mb-3">This course includes:</p>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>{course.lessons} video lessons</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Lifetime access</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Certificate of completion</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Mobile and desktop access</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">What you'll learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {course.whatYouWillLearn.map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Course Syllabus</h2>
              <div className="space-y-2">
                {course.syllabus.map((topic, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg transition"
                  >
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center font-semibold text-sm">
                      {index + 1}
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Requirements</h2>
              <ul className="space-y-2">
                {course.requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                    <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          
          <div className="lg:col-span-1">
            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6 transition-colors duration-200">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {course.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Share this course</h3>
              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition">
                  📘 Facebook
                </button>
                <button className="flex-1 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition">
                  🐦 Twitter
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
