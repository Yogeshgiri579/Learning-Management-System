import React from 'react';
import { useSelector } from 'react-redux';
import { selectCourseCompletionPercentage } from '../../features/progress/progressSlice';

const ProgressBar = ({ courseId, totalLessons, showPercentage = true, height = 'h-2' }) => {
  const completionPercentage = useSelector(
    selectCourseCompletionPercentage(courseId, totalLessons)
  );

  return (
    <div className="w-full">
      {showPercentage && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Course Progress</span>
          <span className="text-sm font-semibold text-blue-600">
            {completionPercentage}% Complete
          </span>
        </div>
      )}
      
      <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${height}`}>
        <div
          className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${completionPercentage}%` }}
        >
          {completionPercentage > 0 && (
            <div className="h-full w-full bg-gradient-to-r from-transparent to-white/30 animate-pulse" />
          )}
        </div>
      </div>
      
      {showPercentage && (
        <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
          <span>
            {useSelector(state => {
              const progress = state.progress.lessonProgress[courseId] || [];
              return progress.length;
            })} of {totalLessons} lessons completed
          </span>
          {completionPercentage === 100 && (
            <span className="text-green-600 font-semibold flex items-center gap-1">
              <span>✓</span> Course Complete!
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default ProgressBar;
