import React, { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';

const CategoryManagement = () => {
  const courses = useSelector((state) => state.courses.courseList);
  const enrollments = useSelector((state) => state.enrollments.enrollments);
  
  const [searchQuery, setSearchQuery] = useState('');

  // Calculate category statistics
  const categoryStats = useMemo(() => {
    const stats = {};
    
    courses.forEach(course => {
      if (!stats[course.category]) {
        stats[course.category] = {
          name: course.category,
          courseCount: 0,
          totalEnrollments: 0,
          totalRevenue: 0,
          avgRating: 0,
          totalRatings: 0,
        };
      }
      
      stats[course.category].courseCount++;
      stats[course.category].totalRatings += course.rating || 0;
      
      // Count enrollments for this course
      const courseEnrollments = enrollments.filter(e => e.courseId === course.id).length;
      stats[course.category].totalEnrollments += courseEnrollments;
      stats[course.category].totalRevenue += (course.price || 0) * courseEnrollments;
    });

    // Calculate average ratings
    Object.keys(stats).forEach(category => {
      if (stats[category].courseCount > 0) {
        stats[category].avgRating = (stats[category].totalRatings / stats[category].courseCount).toFixed(1);
      }
    });

    return Object.values(stats);
  }, [courses, enrollments]);

  // Filter categories
  const filteredCategories = categoryStats.filter(cat =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Overall statistics
  const overallStats = {
    totalCategories: categoryStats.length,
    totalCourses: courses.length,
    totalEnrollments: enrollments.length,
    totalRevenue: categoryStats.reduce((sum, cat) => sum + cat.totalRevenue, 0),
  };

  // Get level distribution for a category
  const getLevelDistribution = (categoryName) => {
    const categoryCourses = courses.filter(c => c.category === categoryName);
    const levels = {
      Beginner: 0,
      Intermediate: 0,
      Advanced: 0,
    };
    
    categoryCourses.forEach(course => {
      if (levels.hasOwnProperty(course.level)) {
        levels[course.level]++;
      }
    });
    
    return levels;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Category Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Analyze and manage course categories</p>
        </div>

        {/* Overall Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
            <div className="text-2xl mb-2">📂</div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{overallStats.totalCategories}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Categories</div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
            <div className="text-2xl mb-2">📚</div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{overallStats.totalCourses}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Courses</div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
            <div className="text-2xl mb-2">👥</div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{overallStats.totalEnrollments}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Enrollments</div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-200">
            <div className="text-2xl mb-2">💰</div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">${overallStats.totalRevenue.toLocaleString()}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Revenue</div>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6 transition-colors duration-200">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Search Categories
          </label>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by category name..."
            className="w-full px-4 py-2 border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
          />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.length === 0 ? (
            <div className="col-span-full bg-white dark:bg-gray-800 rounded-xl shadow-md p-12 text-center transition-colors duration-200">
              <div className="text-4xl mb-2">📭</div>
              <p className="font-medium text-gray-900 dark:text-white">No categories found</p>
            </div>
          ) : (
            filteredCategories.map((category) => {
              const levelDist = getLevelDistribution(category.name);
              
              return (
                <div key={category.name} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{category.name}</h3>
                    <span className="text-2xl">
                      {category.name === 'Programming' ? '💻' :
                       category.name === 'Design' ? '🎨' :
                       category.name === 'Business' ? '💼' :
                       category.name === 'Marketing' ? '📈' :
                       category.name === 'Data Science' ? '📊' :
                       '📚'}
                    </span>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Courses</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{category.courseCount}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Enrollments</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{category.totalEnrollments}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Revenue</span>
                      <span className="font-semibold text-gray-900 dark:text-white">${category.totalRevenue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Avg Rating</span>
                      <span className="font-semibold text-gray-900 dark:text-white">⭐ {category.avgRating}</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Level Distribution</div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Beginner</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-green-500 h-2 rounded-full"
                              style={{ width: `${(levelDist.Beginner / category.courseCount || 0) * 100}%` }}
                            />
                          </div>
                          <span className="font-medium text-gray-900 dark:text-white w-8">{levelDist.Beginner}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Intermediate</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-yellow-500 h-2 rounded-full"
                              style={{ width: `${(levelDist.Intermediate / category.courseCount || 0) * 100}%` }}
                            />
                          </div>
                          <span className="font-medium text-gray-900 dark:text-white w-8">{levelDist.Intermediate}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Advanced</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-red-500 h-2 rounded-full"
                              style={{ width: `${(levelDist.Advanced / category.courseCount || 0) * 100}%` }}
                            />
                          </div>
                          <span className="font-medium text-gray-900 dark:text-white w-8">{levelDist.Advanced}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryManagement;
