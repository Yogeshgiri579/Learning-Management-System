import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCourse, clearSelectedCourse } from '../../features/courses/courseSlice';
import {
  markLessonComplete,
  markLessonIncomplete,
  selectCourseProgress,
  selectIsLessonComplete,
} from '../../features/progress/progressSlice';
import ProgressBar from '../../features/progress/ProgressBar';

const VideoPlayerPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const course = useSelector((state) => state.courses.selectedCourse);
  const courseProgress = useSelector(selectCourseProgress(parseInt(courseId)));
  const isCurrentLessonComplete = useSelector(
    selectIsLessonComplete(parseInt(courseId), currentLessonIndex)
  );

  useEffect(() => {
    dispatch(selectCourse(parseInt(courseId)));

    return () => {
      dispatch(clearSelectedCourse());
    };
  }, [courseId, dispatch]);

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Course not found</h2>
          <p className="text-gray-600 mb-4">The course you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/student/courses')}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  const currentLesson = course.syllabus[currentLessonIndex];

  const handleLessonSelect = (index) => {
    setCurrentLessonIndex(index);
    setIsPlaying(false);
  };

  const handleToggleComplete = () => {
    if (isCurrentLessonComplete) {
      dispatch(markLessonIncomplete({ courseId: parseInt(courseId), lessonIndex: currentLessonIndex }));
    } else {
      dispatch(markLessonComplete({ courseId: parseInt(courseId), lessonIndex: currentLessonIndex }));
    }
  };

  const handleNextLesson = () => {
    if (currentLessonIndex < course.syllabus.length - 1) {
      if (!isCurrentLessonComplete) {
        dispatch(markLessonComplete({ courseId: parseInt(courseId), lessonIndex: currentLessonIndex }));
      }
      setCurrentLessonIndex(currentLessonIndex + 1);
      setIsPlaying(false);
    }
  };

  const handlePreviousLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1);
      setIsPlaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 transition-colors duration-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate(`/student/courses/${courseId}`)}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
          >
            <span className="text-xl">←</span>
            <span className="font-medium">Back to Course Details</span>
          </button>
          
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Lesson {currentLessonIndex + 1} of {course.syllabus.length}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-colors duration-200">
              <div className="relative bg-gray-900 aspect-video flex items-center justify-center">
                {!isPlaying ? (
                  <div className="text-center">
                    <button
                      onClick={() => setIsPlaying(true)}
                      className="w-20 h-20 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white text-3xl transition transform hover:scale-110 shadow-2xl"
                    >
                      ▶
                    </button>
                    <p className="text-white mt-4 text-lg font-medium">
                      Click to play lesson video
                    </p>
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-6xl mb-4">🎥</div>
                      <p className="text-xl font-semibold mb-2">Video Player</p>
                      <p className="text-gray-300 mb-6">
                        Lesson {currentLessonIndex + 1}: {currentLesson}
                      </p>
                      <button
                        onClick={() => setIsPlaying(false)}
                        className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition"
                      >
                        Pause
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      Lesson {currentLessonIndex + 1}: {currentLesson}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">{course.title}</p>
                  </div>
                  
                  <button
                    onClick={handleToggleComplete}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      isCurrentLessonComplete
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-900/50'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {isCurrentLessonComplete ? '✓ Completed' : 'Mark as Complete'}
                  </button>
                </div>

                <div className="mb-6">
                  <ProgressBar 
                    courseId={parseInt(courseId)} 
                    totalLessons={course.syllabus.length}
                    height="h-3"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handlePreviousLesson}
                    disabled={currentLessonIndex === 0}
                    className={`flex-1 py-3 rounded-lg font-semibold transition ${
                      currentLessonIndex === 0
                        ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                    }`}
                  >
                    ← Previous Lesson
                  </button>
                  
                  <button
                    onClick={handleNextLesson}
                    disabled={currentLessonIndex === course.syllabus.length - 1}
                    className={`flex-1 py-3 rounded-lg font-semibold transition ${
                      currentLessonIndex === course.syllabus.length - 1
                        ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                        : 'bg-blue-600 dark:bg-blue-600 text-white hover:bg-blue-700 dark:hover:bg-blue-500'
                    }`}
                  >
                    Next Lesson →
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">About this lesson</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                In this lesson, you'll learn about <strong>{currentLesson}</strong>. 
                This is part of the {course.title} course taught by {course.instructor}.
              </p>
              
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Course Information</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Instructor</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{course.instructor}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Level</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{course.level}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Duration</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{course.duration}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Total Lessons</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{course.syllabus.length}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden sticky top-6 transition-colors duration-200">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-700 text-white p-4">
                <h2 className="text-lg font-bold">Course Content</h2>
                <p className="text-sm text-blue-100 mt-1">
                  {courseProgress.length} of {course.syllabus.length} lessons completed
                </p>
              </div>
              
              <div className="max-h-[600px] overflow-y-auto">
                {course.syllabus.map((lesson, index) => {
                  const isComplete = courseProgress.includes(index);
                  const isCurrent = index === currentLessonIndex;
                  
                  return (
                    <button
                      key={index}
                      onClick={() => handleLessonSelect(index)}
                      className={`w-full text-left p-4 border-b border-gray-200 dark:border-gray-700 transition hover:bg-gray-50 dark:hover:bg-gray-700/50 ${
                        isCurrent ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-l-blue-600 dark:border-l-blue-400' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                          isComplete
                            ? 'bg-green-500 text-white'
                            : isCurrent
                            ? 'bg-blue-600 dark:bg-blue-500 text-white'
                            : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                        }`}>
                          {isComplete ? '✓' : index + 1}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium ${
                            isCurrent ? 'text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-gray-200'
                          }`}>
                            Lesson {index + 1}
                          </p>
                          <p className={`text-sm mt-1 ${
                            isCurrent ? 'text-gray-900 dark:text-white font-medium' : 'text-gray-600 dark:text-gray-400'
                          }`}>
                            {lesson}
                          </p>
                          {isComplete && !isCurrent && (
                            <p className="text-xs text-green-600 dark:text-green-400 mt-1 font-medium">
                              Completed
                            </p>
                          )}
                          {isCurrent && (
                            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1 font-medium">
                              Currently watching
                            </p>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayerPage;
