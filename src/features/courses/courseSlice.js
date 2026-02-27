import { createSlice } from '@reduxjs/toolkit';
import coursesData from '../../data/courses.json';

// Initialize localStorage if it doesn't exist
const initializeLocalStorage = () => {
  if (!localStorage.getItem('lms_courses')) {
    localStorage.setItem('lms_courses', JSON.stringify(coursesData));
  }
  if (!localStorage.getItem('lms_enrolled_courses')) {
    localStorage.setItem('lms_enrolled_courses', JSON.stringify([]));
  }
};

initializeLocalStorage();

const initialState = {
  courseList: JSON.parse(localStorage.getItem('lms_courses')) || coursesData,
  enrolledCourses: JSON.parse(localStorage.getItem('lms_enrolled_courses')) || [],
  selectedCourse: null,
  filters: {
    category: 'all',
    level: 'all',
    searchQuery: '',
  },
  isLoading: false,
  error: null,
};

const courseSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    selectCourse: (state, action) => {
      const courseId = action.payload;
      state.selectedCourse = state.courseList.find(course => course.id === courseId) || null;
    },
    
    clearSelectedCourse: (state) => {
      state.selectedCourse = null;
    },
    
    enrollInCourse: (state, action) => {
      const courseId = action.payload;
      
      if (!state.enrolledCourses.includes(courseId)) {
        state.enrolledCourses.push(courseId);
        const course = state.courseList.find(c => c.id === courseId);
        if (course) {
          course.students = (course.students || 0) + 1;
        }
        localStorage.setItem('lms_enrolled_courses', JSON.stringify(state.enrolledCourses));
        localStorage.setItem('lms_courses', JSON.stringify(state.courseList));
      }
    },
    
    unenrollFromCourse: (state, action) => {
      const courseId = action.payload;
      state.enrolledCourses = state.enrolledCourses.filter(id => id !== courseId);
      const course = state.courseList.find(c => c.id === courseId);
      if (course && course.students > 0) {
        course.students = course.students - 1;
      }
      localStorage.setItem('lms_enrolled_courses', JSON.stringify(state.enrolledCourses));
      localStorage.setItem('lms_courses', JSON.stringify(state.courseList));
    },
    
    isEnrolled: (state, action) => {
      const courseId = action.payload;
      return state.enrolledCourses.includes(courseId);
    },
    
    createCourse: (state, action) => {
      console.log('Creating course with data:', action.payload);
      const newCourse = {
        ...action.payload,
        id: Math.max(...state.courseList.map(c => c.id), 0) + 1,
        students: 0,
        rating: 0,
        lessons: action.payload.syllabus?.length || 0,
        tags: [action.payload.category, action.payload.level],
      };
      console.log('New course object:', newCourse);
      state.courseList.push(newCourse);
      localStorage.setItem('lms_courses', JSON.stringify(state.courseList));
      console.log('Course added to state. Total courses:', state.courseList.length);
    },
    
    updateCourse: (state, action) => {
      const { id, ...updates } = action.payload;
      const courseIndex = state.courseList.findIndex(course => course.id === id);
      if (courseIndex !== -1) {
        state.courseList[courseIndex] = {
          ...state.courseList[courseIndex],
          ...updates,
          lessons: updates.syllabus?.length || state.courseList[courseIndex].lessons,
        };
        localStorage.setItem('lms_courses', JSON.stringify(state.courseList));
      }
    },
    
    deleteCourse: (state, action) => {
      const courseId = action.payload;
      state.courseList = state.courseList.filter(course => course.id !== courseId);
      state.enrolledCourses = state.enrolledCourses.filter(id => id !== courseId);
      localStorage.setItem('lms_courses', JSON.stringify(state.courseList));
      localStorage.setItem('lms_enrolled_courses', JSON.stringify(state.enrolledCourses));
    },
    
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    
    resetFilters: (state) => {
      state.filters = {
        category: 'all',
        level: 'all',
        searchQuery: '',
      };
    },
    
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const selectAllCourses = (state) => state.courses.courseList;

export const selectFilteredCourses = (state) => {
  const { courseList, filters } = state.courses;
  const currentUser = state.auth.user;
  
  return courseList.filter(course => {
    // Status filter: Students only see approved courses
    // Instructors and admins see all courses
    const statusMatch = !currentUser || currentUser.role === 'student' 
      ? (course.status === 'approved' || !course.status) // Show approved or courses without status (legacy)
      : true; // Instructors and admins see all
    
    const categoryMatch = filters.category === 'all' || course.category === filters.category;
    const levelMatch = filters.level === 'all' || course.level === filters.level;
    const searchMatch = filters.searchQuery === '' || 
      course.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(filters.searchQuery.toLowerCase());
    
    return statusMatch && categoryMatch && levelMatch && searchMatch;
  });
};

export const selectEnrolledCourses = (state) => {
  const { courseList } = state.courses;
  const currentUser = state.auth.user;
  const allEnrollments = state.enrollments.enrollments;
  
  if (!currentUser) return [];
  
  // Get enrollments for current user
  const userEnrollments = allEnrollments.filter(
    e => e.studentId === (currentUser.id || currentUser.email)
  );
  
  // Get course IDs
  const enrolledCourseIds = userEnrollments.map(e => e.courseId);
  
  // Return full course objects
  return courseList.filter(course => enrolledCourseIds.includes(course.id));
};

export const selectSelectedCourse = (state) => state.courses.selectedCourse;

export const selectIsEnrolled = (courseId) => (state) => {
  const currentUser = state.auth.user;
  const allEnrollments = state.enrollments.enrollments;
  
  if (!currentUser) return false;
  
  // Check if current user is enrolled in this course
  return allEnrollments.some(
    e => e.courseId === courseId && e.studentId === (currentUser.id || currentUser.email)
  );
};

export const {
  selectCourse,
  clearSelectedCourse,
  enrollInCourse,
  unenrollFromCourse,
  createCourse,
  updateCourse,
  deleteCourse,
  setFilters,
  resetFilters,
  setLoading,
  setError,
} = courseSlice.actions;

export default courseSlice.reducer;

