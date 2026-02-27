import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCourse } from '../../features/courses/courseSlice';
import {
  selectQuiz,
  selectQuizResult,
  startQuiz,
  answerQuestion,
  submitQuiz,
  resetQuiz,
} from '../../features/quizzes/quizSlice';

const QuizPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const course = useSelector((state) => state.courses.selectedCourse);
  const quiz = useSelector(selectQuiz(parseInt(courseId)));
  const result = useSelector(selectQuizResult(parseInt(courseId)));
  
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    dispatch(selectCourse(parseInt(courseId)));
    if (result) {
      setShowResults(true);
    } else {
      dispatch(startQuiz(parseInt(courseId)));
    }
  }, [courseId, dispatch, result]);

  const handleAnswerSelect = (questionId, answerIndex) => {
    setAnswers({
      ...answers,
      [questionId]: answerIndex,
    });
    dispatch(answerQuestion({ questionId, answerIndex }));
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length < quiz.questions.length) {
      alert('Please answer all questions before submitting.');
      return;
    }
    
    dispatch(submitQuiz({ courseId: parseInt(courseId), answers }));
    setShowResults(true);
  };

  const handleRetake = () => {
    dispatch(resetQuiz(parseInt(courseId)));
    setAnswers({});
    setShowResults(false);
    dispatch(startQuiz(parseInt(courseId)));
  };

  if (!course || !quiz) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📝</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Quiz not available</h2>
          <p className="text-gray-600 mb-4">This course doesn't have a quiz yet.</p>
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

  if (showResults && result) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 transition-colors duration-200">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <button
              onClick={() => navigate(`/student/courses/${courseId}`)}
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
            >
              <span className="text-xl">←</span>
              <span className="font-medium">Back to Course</span>
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center transition-colors duration-200">
            <div className={`text-6xl mb-4 ${result.passed ? 'animate-bounce' : ''}`}>
              {result.passed ? '🎉' : '📚'}
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {result.passed ? 'Congratulations!' : 'Keep Learning!'}
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              You scored <span className="font-bold text-blue-600 dark:text-blue-400">{result.score}%</span>
            </p>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.score}%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Score</div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/30 rounded-lg p-4">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">{result.correctCount}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Correct</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <div className="text-2xl font-bold text-gray-600 dark:text-gray-300">{result.totalQuestions}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total</div>
              </div>
            </div>

            {result.passed ? (
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6 mb-6">
                <p className="text-green-800 dark:text-green-200 font-semibold mb-2">
                  ✓ You passed! You're eligible for a certificate.
                </p>
                <button
                  onClick={() => navigate(`/student/certificate/${courseId}`)}
                  className="px-6 py-3 bg-green-600 dark:bg-green-500 text-white rounded-lg font-semibold hover:bg-green-700 dark:hover:bg-green-600 transition"
                >
                  View Certificate
                </button>
              </div>
            ) : (
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6 mb-6">
                <p className="text-yellow-800 dark:text-yellow-200 font-semibold mb-2">
                  You need 70% or higher to pass and earn a certificate.
                </p>
                <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                  Review the course material and try again!
                </p>
              </div>
            )}

            <div className="flex gap-3 justify-center">
              <button
                onClick={handleRetake}
                className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition"
              >
                Retake Quiz
              </button>
              <button
                onClick={() => navigate(`/student/courses/${courseId}`)}
                className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                Back to Course
              </button>
            </div>
          </div>

          <div className="mt-6 bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Review Answers</h2>
            <div className="space-y-4">
              {quiz.questions.map((question, index) => {
                const userAnswer = result.answers[question.id];
                const isCorrect = userAnswer === question.correctAnswer;
                
                return (
                  <div
                    key={question.id}
                    className={`p-4 rounded-lg border-2 ${
                      isCorrect 
                        ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20' 
                        : 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`text-2xl ${isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                        {isCorrect ? '✓' : '✗'}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 dark:text-white mb-2">
                          {index + 1}. {question.question}
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          <span className="font-medium">Your answer:</span>{' '}
                          {question.options[userAnswer]}
                        </p>
                        {!isCorrect && (
                          <p className="text-sm text-green-700 dark:text-green-400 mt-1">
                            <span className="font-medium">Correct answer:</span>{' '}
                            {question.options[question.correctAnswer]}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 transition-colors duration-200">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate(`/student/courses/${courseId}`)}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
          >
            <span className="text-xl">←</span>
            <span className="font-medium">Back to Course</span>
          </button>
          
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {Object.keys(answers).length} of {quiz.questions.length} answered
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-6 transition-colors duration-200">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{quiz.title}</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{course.title}</p>
          
          <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="text-2xl">ℹ️</div>
              <div className="text-sm text-blue-800 dark:text-blue-200">
                <p className="font-semibold mb-1">Quiz Instructions:</p>
                <ul className="space-y-1">
                  <li>• Answer all {quiz.questions.length} questions</li>
                  <li>• You need 70% or higher to pass</li>
                  <li>• You can retake the quiz if needed</li>
                  <li>• Passing the quiz unlocks your certificate</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {quiz.questions.map((question, index) => (
            <div key={question.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                {index + 1}. {question.question}
              </h3>
              
              <div className="space-y-3">
                {question.options.map((option, optionIndex) => (
                  <label
                    key={optionIndex}
                    className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition ${
                      answers[question.id] === optionIndex
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 dark:border-blue-500'
                        : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      checked={answers[question.id] === optionIndex}
                      onChange={() => handleAnswerSelect(question.id, optionIndex)}
                      className="w-5 h-5 text-blue-600"
                    />
                    <span className="text-gray-800 dark:text-gray-200">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
          <div className="flex items-center justify-between">
            <div className="text-gray-600 dark:text-gray-400">
              {Object.keys(answers).length === quiz.questions.length ? (
                <span className="text-green-600 dark:text-green-400 font-semibold">✓ All questions answered</span>
              ) : (
                <span>Please answer all questions before submitting</span>
              )}
            </div>
            <button
              onClick={handleSubmit}
              disabled={Object.keys(answers).length < quiz.questions.length}
              className={`px-8 py-3 rounded-lg font-semibold transition ${
                Object.keys(answers).length < quiz.questions.length
                  ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 dark:bg-blue-500 text-white hover:bg-blue-700 dark:hover:bg-blue-600'
              }`}
            >
              Submit Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizPage;
