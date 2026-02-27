import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsEnrolled } from '../../features/courses/courseSlice';

const CourseCard = ({ course }) => {
  const navigate = useNavigate();
  const isEnrolled = useSelector(selectIsEnrolled(course.id));

  const handleCardClick = () => {
    navigate(`/student/courses/${course.id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden group"
    >
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x250?text=Course+Image';
          }}
        />
        
        {isEnrolled && (
          <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            ✓ Enrolled
          </div>
        )}
        
        <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${
          course.level === 'Beginner' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' :
          course.level === 'Intermediate' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300' :
          'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
        }`}>
          {course.level}
        </div>
      </div>

      <div className="p-5">
        <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold mb-2 uppercase tracking-wide">
          {course.category}
        </div>

        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {course.title}
        </h3>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 flex items-center gap-1">
          <span className="text-gray-400 dark:text-gray-500">👤</span>
          {course.instructor}
        </p>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
          {course.description}
        </p>

        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-4">
          <div className="flex items-center gap-1">
            <span>📚</span>
            <span>{course.lessons} lessons</span>
          </div>
          <div className="flex items-center gap-1">
            <span>⏱️</span>
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <span>👥</span>
            <span>{course.students.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-1">
            <span className="text-yellow-400">⭐</span>
            <span className="font-semibold text-gray-900 dark:text-gray-100">{course.rating}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">({course.students})</span>
          </div>
          <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
            ${course.price}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
