import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectFilteredCourses, setFilters, resetFilters } from '../../features/courses/courseSlice';
import CourseCard from '../../components/courses/CourseCard';

const CourseListPage = () => {
  const dispatch = useDispatch();
  const courses = useSelector(selectFilteredCourses);
  const filters = useSelector((state) => state.courses.filters);

  const [searchInput, setSearchInput] = useState('');

  
  const categories = ['all', ...new Set(courses.map(course => course.category))];
  const levels = ['all', 'Beginner', 'Intermediate', 'Advanced'];

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setFilters({ searchQuery: searchInput }));
  };

  const handleCategoryChange = (category) => {
    dispatch(setFilters({ category }));
  };

  const handleLevelChange = (level) => {
    dispatch(setFilters({ level }));
  };

  const handleResetFilters = () => {
    setSearchInput('');
    dispatch(resetFilters());
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-700 text-white py-12 px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Explore Courses</h1>
          <p className="text-blue-100 text-lg">
            Discover your next learning adventure from our collection of {courses.length} courses
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-8 transition-colors duration-200">
          
          <form onSubmit={handleSearch} className="mb-6">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search courses by title, instructor, or description..."
                  className="w-full px-4 py-3 pl-12 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-400 dark:placeholder-gray-300 transition-colors duration-200"
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300 text-xl">
                  🔍
                </span>
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition"
              >
                Search
              </button>
            </div>
          </form>
          
          <div className="flex flex-wrap gap-4 items-center">
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Filter by:</span>
            
            
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600 dark:text-gray-400">Category:</label>
              <select
                value={filters.category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors duration-200"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
            </div>

            
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600 dark:text-gray-400">Level:</label>
              <select
                value={filters.level}
                onChange={(e) => handleLevelChange(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors duration-200"
              >
                {levels.map(level => (
                  <option key={level} value={level}>
                    {level === 'all' ? 'All Levels' : level}
                  </option>
                ))}
              </select>
            </div>

            
            {(filters.category !== 'all' || filters.level !== 'all' || filters.searchQuery !== '') && (
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition font-medium"
              >
                ✕ Reset Filters
              </button>
            )}
          </div>

          
          {filters.searchQuery && (
            <div className="mt-4 flex items-center gap-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Searching for:</span>
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                "{filters.searchQuery}"
              </span>
            </div>
          )}
        </div>

        
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            Showing <span className="font-semibold text-gray-900 dark:text-white">{courses.length}</span> course{courses.length !== 1 ? 's' : ''}
          </p>
        </div>

        
        {courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No courses found</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Try adjusting your filters or search query
            </p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseListPage;

