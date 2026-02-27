import React, { useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCourse } from '../../features/courses/courseSlice';
import { selectQuizResult, selectHasPassedQuiz } from '../../features/quizzes/quizSlice';

const CertificatePage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const certificateRef = useRef();

  const course = useSelector((state) => state.courses.selectedCourse);
  const hasPassed = useSelector(selectHasPassedQuiz(parseInt(courseId)));
  const result = useSelector(selectQuizResult(parseInt(courseId)));
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    dispatch(selectCourse(parseInt(courseId)));
  }, [courseId, dispatch]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    alert('Download functionality would integrate with a PDF generation library like jsPDF or html2canvas');
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center transition-colors duration-200">
        <div className="text-center">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Course not found</h2>
          <button
            onClick={() => navigate('/student/courses')}
            className="px-6 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  if (!hasPassed) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center transition-colors duration-200">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Certificate Locked</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            You need to pass the course quiz with 70% or higher to unlock your certificate.
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => navigate(`/student/quiz/${courseId}`)}
              className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition"
            >
              Take Quiz
            </button>
            <button
              onClick={() => navigate(`/student/courses/${courseId}`)}
              className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition"
            >
              Back to Course
            </button>
          </div>
        </div>
      </div>
    );
  }

  const completionDate = result?.completedAt ? new Date(result.completedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }) : new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-200">
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 print:hidden transition-colors duration-200">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate(`/student/courses/${courseId}`)}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
          >
            <span className="text-xl">←</span>
            <span className="font-medium">Back to Course</span>
          </button>
          
          <div className="flex gap-3">
            <button
              onClick={handleDownload}
              className="px-4 py-2 border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 rounded-lg font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/20 transition"
            >
              📥 Download PDF
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition"
            >
              🖨️ Print
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div 
          ref={certificateRef}
          className="bg-white rounded-2xl shadow-2xl p-16 border-8 border-double border-blue-600 print:border-blue-800"
          style={{ aspectRatio: '1.414/1' }}
        >
          {/* Certificate content remains unchanged as it should simulate paper */}
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🎓</div>
            <h1 className="text-5xl font-serif font-bold text-gray-900 mb-2">
              Certificate of Completion
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto"></div>
          </div>

          <div className="text-center mb-8">
            <p className="text-xl text-gray-600 mb-6">This is to certify that</p>
            <h2 className="text-4xl font-serif font-bold text-blue-600 mb-6">
              {user?.name || 'Student Name'}
            </h2>
            <p className="text-xl text-gray-600 mb-6">has successfully completed the course</p>
            <h3 className="text-3xl font-serif font-bold text-gray-900 mb-8">
              {course.title}
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-8 mb-8 text-center">
            <div>
              <p className="text-sm text-gray-500 mb-1">Instructor</p>
              <p className="font-semibold text-gray-900">{course.instructor}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Completion Date</p>
              <p className="font-semibold text-gray-900">{completionDate}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Final Score</p>
              <p className="font-semibold text-gray-900">{result?.score}%</p>
            </div>
          </div>

          <div className="border-t-2 border-gray-200 pt-8 mt-8">
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="border-t-2 border-gray-400 pt-2 mb-2 mx-auto w-48">
                  <p className="font-serif italic text-2xl text-gray-700">{course.instructor}</p>
                </div>
                <p className="text-sm text-gray-600">Course Instructor</p>
              </div>
              <div className="text-center">
                <div className="border-t-2 border-gray-400 pt-2 mb-2 mx-auto w-48">
                  <p className="font-serif italic text-2xl text-gray-700">LMS Director</p>
                </div>
                <p className="text-sm text-gray-600">Platform Director</p>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-gray-400">
              Certificate ID: LMS-{courseId}-{user?.id || '001'}-{new Date(result?.completedAt || Date.now()).getTime()}
            </p>
          </div>

          <div className="absolute top-8 left-8 opacity-10 print:opacity-5">
            <div className="text-9xl">🏆</div>
          </div>
          <div className="absolute bottom-8 right-8 opacity-10 print:opacity-5">
            <div className="text-9xl">⭐</div>
          </div>
        </div>

        <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 print:hidden transition-colors duration-200">
          <div className="flex items-start gap-4">
            <div className="text-3xl">🎉</div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">Congratulations on completing the course!</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                You've successfully completed <strong>{course.title}</strong> with a score of <strong>{result?.score}%</strong>.
                This certificate demonstrates your commitment to learning and professional development.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => navigate('/student/courses')}
                  className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition text-sm"
                >
                  Explore More Courses
                </button>
                <button
                  onClick={() => navigate('/student/dashboard')}
                  className="px-4 py-2 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition text-sm"
                >
                  Go to Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificatePage;
