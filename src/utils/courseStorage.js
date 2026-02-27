/**
 * Utility functions for managing courses in localStorage
 * These provide direct access to localStorage without going through Redux
 */

const COURSES_KEY = 'lms_courses';
const ENROLLED_COURSES_KEY = 'lms_enrolled_courses';

/**
 * Get all courses from localStorage
 * @returns {Array} Array of all courses
 */
export const getAllCoursesFromStorage = () => {
  try {
    const courses = localStorage.getItem(COURSES_KEY);
    return courses ? JSON.parse(courses) : [];
  } catch (error) {
    console.error('Error reading courses from localStorage:', error);
    return [];
  }
};

/**
 * Get courses for a specific instructor
 * @param {string} instructorName - Name of the instructor
 * @returns {Array} Array of instructor's courses
 */
export const getInstructorCoursesFromStorage = (instructorName) => {
  try {
    const allCourses = getAllCoursesFromStorage();
    return allCourses.filter(course => course.instructor === instructorName);
  } catch (error) {
    console.error('Error filtering instructor courses:', error);
    return [];
  }
};

/**
 * Get a single course by ID
 * @param {number} courseId - ID of the course
 * @returns {Object|null} Course object or null if not found
 */
export const getCourseById = (courseId) => {
  try {
    const allCourses = getAllCoursesFromStorage();
    return allCourses.find(course => course.id === courseId) || null;
  } catch (error) {
    console.error('Error getting course by ID:', error);
    return null;
  }
};

/**
 * Save courses to localStorage
 * @param {Array} courses - Array of courses to save
 * @returns {boolean} Success status
 */
export const saveCoursesToStorage = (courses) => {
  try {
    localStorage.setItem(COURSES_KEY, JSON.stringify(courses));
    return true;
  } catch (error) {
    console.error('Error saving courses to localStorage:', error);
    return false;
  }
};

/**
 * Add a new course to localStorage
 * @param {Object} courseData - Course data to add
 * @returns {Object|null} The created course with ID or null on error
 */
export const addCourseToStorage = (courseData) => {
  try {
    const allCourses = getAllCoursesFromStorage();
    const newId = Math.max(...allCourses.map(c => c.id), 0) + 1;
    
    const newCourse = {
      ...courseData,
      id: newId,
      students: 0,
      rating: 0,
      lessons: courseData.syllabus?.length || 0,
      tags: [courseData.category, courseData.level],
    };
    
    allCourses.push(newCourse);
    saveCoursesToStorage(allCourses);
    
    return newCourse;
  } catch (error) {
    console.error('Error adding course to localStorage:', error);
    return null;
  }
};

/**
 * Update an existing course in localStorage
 * @param {number} courseId - ID of the course to update
 * @param {Object} updates - Object containing fields to update
 * @returns {boolean} Success status
 */
export const updateCourseInStorage = (courseId, updates) => {
  try {
    const allCourses = getAllCoursesFromStorage();
    const courseIndex = allCourses.findIndex(course => course.id === courseId);
    
    if (courseIndex === -1) {
      console.error('Course not found');
      return false;
    }
    
    allCourses[courseIndex] = {
      ...allCourses[courseIndex],
      ...updates,
      lessons: updates.syllabus?.length || allCourses[courseIndex].lessons,
    };
    
    return saveCoursesToStorage(allCourses);
  } catch (error) {
    console.error('Error updating course in localStorage:', error);
    return false;
  }
};

/**
 * Delete a course from localStorage
 * @param {number} courseId - ID of the course to delete
 * @returns {boolean} Success status
 */
export const deleteCourseFromStorage = (courseId) => {
  try {
    const allCourses = getAllCoursesFromStorage();
    const filteredCourses = allCourses.filter(course => course.id !== courseId);
    
    // Also remove from enrolled courses
    const enrolledCourses = getEnrolledCoursesFromStorage();
    const filteredEnrolled = enrolledCourses.filter(id => id !== courseId);
    localStorage.setItem(ENROLLED_COURSES_KEY, JSON.stringify(filteredEnrolled));
    
    return saveCoursesToStorage(filteredCourses);
  } catch (error) {
    console.error('Error deleting course from localStorage:', error);
    return false;
  }
};

/**
 * Search courses by query
 * @param {string} query - Search query
 * @param {string} instructorName - Optional instructor name to filter
 * @returns {Array} Array of matching courses
 */
export const searchCourses = (query, instructorName = null) => {
  try {
    let courses = getAllCoursesFromStorage();
    
    if (instructorName) {
      courses = courses.filter(course => course.instructor === instructorName);
    }
    
    if (!query) return courses;
    
    const lowerQuery = query.toLowerCase();
    return courses.filter(course =>
      course.title.toLowerCase().includes(lowerQuery) ||
      course.description.toLowerCase().includes(lowerQuery) ||
      course.category.toLowerCase().includes(lowerQuery) ||
      course.instructor.toLowerCase().includes(lowerQuery)
    );
  } catch (error) {
    console.error('Error searching courses:', error);
    return [];
  }
};

/**
 * Filter courses by category
 * @param {string} category - Category to filter by
 * @param {string} instructorName - Optional instructor name to filter
 * @returns {Array} Array of filtered courses
 */
export const filterCoursesByCategory = (category, instructorName = null) => {
  try {
    let courses = getAllCoursesFromStorage();
    
    if (instructorName) {
      courses = courses.filter(course => course.instructor === instructorName);
    }
    
    return courses.filter(course => course.category === category);
  } catch (error) {
    console.error('Error filtering courses by category:', error);
    return [];
  }
};

/**
 * Filter courses by level
 * @param {string} level - Level to filter by
 * @param {string} instructorName - Optional instructor name to filter
 * @returns {Array} Array of filtered courses
 */
export const filterCoursesByLevel = (level, instructorName = null) => {
  try {
    let courses = getAllCoursesFromStorage();
    
    if (instructorName) {
      courses = courses.filter(course => course.instructor === instructorName);
    }
    
    return courses.filter(course => course.level === level);
  } catch (error) {
    console.error('Error filtering courses by level:', error);
    return [];
  }
};

/**
 * Get enrolled courses from localStorage
 * @returns {Array} Array of enrolled course IDs
 */
export const getEnrolledCoursesFromStorage = () => {
  try {
    const enrolled = localStorage.getItem(ENROLLED_COURSES_KEY);
    return enrolled ? JSON.parse(enrolled) : [];
  } catch (error) {
    console.error('Error reading enrolled courses from localStorage:', error);
    return [];
  }
};

/**
 * Calculate statistics for instructor's courses
 * @param {string} instructorName - Name of the instructor
 * @returns {Object} Statistics object
 */
export const calculateInstructorStats = (instructorName) => {
  try {
    const courses = getInstructorCoursesFromStorage(instructorName);
    
    return {
      totalCourses: courses.length,
      totalStudents: courses.reduce((sum, course) => sum + (course.students || 0), 0),
      totalRevenue: courses.reduce((sum, course) => sum + ((course.price || 0) * (course.students || 0)), 0),
      averageRating: courses.length > 0 
        ? courses.reduce((sum, course) => sum + (course.rating || 0), 0) / courses.length 
        : 0,
      coursesByCategory: courses.reduce((acc, course) => {
        acc[course.category] = (acc[course.category] || 0) + 1;
        return acc;
      }, {}),
      coursesByLevel: courses.reduce((acc, course) => {
        acc[course.level] = (acc[course.level] || 0) + 1;
        return acc;
      }, {}),
    };
  } catch (error) {
    console.error('Error calculating instructor stats:', error);
    return {
      totalCourses: 0,
      totalStudents: 0,
      totalRevenue: 0,
      averageRating: 0,
      coursesByCategory: {},
      coursesByLevel: {},
    };
  }
};

/**
 * Get unique categories from all courses
 * @param {string} instructorName - Optional instructor name to filter
 * @returns {Array} Array of unique categories
 */
export const getUniqueCategories = (instructorName = null) => {
  try {
    const courses = instructorName 
      ? getInstructorCoursesFromStorage(instructorName)
      : getAllCoursesFromStorage();
    
    return [...new Set(courses.map(course => course.category))];
  } catch (error) {
    console.error('Error getting unique categories:', error);
    return [];
  }
};

/**
 * Get unique levels from all courses
 * @param {string} instructorName - Optional instructor name to filter
 * @returns {Array} Array of unique levels
 */
export const getUniqueLevels = (instructorName = null) => {
  try {
    const courses = instructorName 
      ? getInstructorCoursesFromStorage(instructorName)
      : getAllCoursesFromStorage();
    
    return [...new Set(courses.map(course => course.level))];
  } catch (error) {
    console.error('Error getting unique levels:', error);
    return [];
  }
};

/**
 * Clear all courses from localStorage (use with caution!)
 * @returns {boolean} Success status
 */
export const clearAllCourses = () => {
  try {
    localStorage.removeItem(COURSES_KEY);
    localStorage.removeItem(ENROLLED_COURSES_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing courses from localStorage:', error);
    return false;
  }
};

/**
 * Export all courses as JSON
 * @returns {string} JSON string of all courses
 */
export const exportCoursesAsJSON = () => {
  try {
    const courses = getAllCoursesFromStorage();
    return JSON.stringify(courses, null, 2);
  } catch (error) {
    console.error('Error exporting courses:', error);
    return '[]';
  }
};

/**
 * Import courses from JSON
 * @param {string} jsonString - JSON string of courses
 * @param {boolean} merge - Whether to merge with existing courses or replace
 * @returns {boolean} Success status
 */
export const importCoursesFromJSON = (jsonString, merge = false) => {
  try {
    const importedCourses = JSON.parse(jsonString);
    
    if (!Array.isArray(importedCourses)) {
      console.error('Invalid courses data');
      return false;
    }
    
    if (merge) {
      const existingCourses = getAllCoursesFromStorage();
      const mergedCourses = [...existingCourses, ...importedCourses];
      return saveCoursesToStorage(mergedCourses);
    } else {
      return saveCoursesToStorage(importedCourses);
    }
  } catch (error) {
    console.error('Error importing courses:', error);
    return false;
  }
};
