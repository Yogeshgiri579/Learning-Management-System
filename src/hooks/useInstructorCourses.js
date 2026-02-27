import { useMemo } from 'react';
import { useSelector } from 'react-redux';

/**
 * Custom hook to fetch and filter instructor's courses from localStorage via Redux
 * @returns {Object} Object containing instructor courses and related data
 */
const useInstructorCourses = () => {
  const user = useSelector((state) => state.auth.user);
  const allCourses = useSelector((state) => state.courses.courseList);
  
  // Get instructor name (fullName or name)
  const instructorName = user?.fullName || user?.name || '';
  
  // Filter courses by instructor name
  const instructorCourses = useMemo(() => {
    if (!instructorName) return [];
    
    return allCourses.filter(course => 
      course.instructor === instructorName
    );
  }, [allCourses, instructorName]);
  
  // Calculate statistics
  const stats = useMemo(() => ({
    totalCourses: instructorCourses.length,
    totalStudents: instructorCourses.reduce((sum, course) => sum + (course.students || 0), 0),
    totalRevenue: instructorCourses.reduce((sum, course) => sum + ((course.price || 0) * (course.students || 0)), 0),
    averageRating: instructorCourses.length > 0 
      ? instructorCourses.reduce((sum, course) => sum + (course.rating || 0), 0) / instructorCourses.length 
      : 0,
  }), [instructorCourses]);
  
  // Get courses by category
  const getCoursesByCategory = (category) => {
    return instructorCourses.filter(course => course.category === category);
  };
  
  // Get courses by level
  const getCoursesByLevel = (level) => {
    return instructorCourses.filter(course => course.level === level);
  };
  
  // Search courses
  const searchCourses = (query) => {
    if (!query) return instructorCourses;
    
    const lowerQuery = query.toLowerCase();
    return instructorCourses.filter(course => 
      course.title.toLowerCase().includes(lowerQuery) ||
      course.description.toLowerCase().includes(lowerQuery) ||
      course.category.toLowerCase().includes(lowerQuery)
    );
  };
  
  // Get unique categories
  const categories = useMemo(() => {
    return [...new Set(instructorCourses.map(course => course.category))];
  }, [instructorCourses]);
  
  // Get unique levels
  const levels = useMemo(() => {
    return [...new Set(instructorCourses.map(course => course.level))];
  }, [instructorCourses]);
  
  return {
    courses: instructorCourses,
    stats,
    instructorName,
    categories,
    levels,
    getCoursesByCategory,
    getCoursesByLevel,
    searchCourses,
    hasCourses: instructorCourses.length > 0,
  };
};

export default useInstructorCourses;
