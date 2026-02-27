import { createSlice } from '@reduxjs/toolkit';

// Initialize enrollments from localStorage
const initializeEnrollments = () => {
  const stored = localStorage.getItem('lms_enrollments');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (error) {
      console.error('Error parsing enrollments:', error);
      return [];
    }
  }
  return [];
};

const initialState = {
  enrollments: initializeEnrollments(), // Array of { studentId, studentName, studentEmail, courseId, enrolledDate }
};

const enrollmentSlice = createSlice({
  name: 'enrollments',
  initialState,
  reducers: {
    enrollStudent: (state, action) => {
      const { studentId, studentName, studentEmail, courseId } = action.payload;
      
      // Check if already enrolled
      const exists = state.enrollments.find(
        e => e.studentId === studentId && e.courseId === courseId
      );
      
      if (!exists) {
        state.enrollments.push({
          studentId,
          studentName,
          studentEmail,
          courseId,
          enrolledDate: new Date().toISOString(),
        });
        localStorage.setItem('lms_enrollments', JSON.stringify(state.enrollments));
      }
    },
    
    unenrollStudent: (state, action) => {
      const { studentId, courseId } = action.payload;
      state.enrollments = state.enrollments.filter(
        e => !(e.studentId === studentId && e.courseId === courseId)
      );
      localStorage.setItem('lms_enrollments', JSON.stringify(state.enrollments));
    },
    
    clearEnrollments: (state) => {
      state.enrollments = [];
      localStorage.setItem('lms_enrollments', JSON.stringify([]));
    },
  },
});

// Selectors
export const selectEnrollmentsByCourse = (courseId) => (state) => {
  return state.enrollments.enrollments.filter(e => e.courseId === courseId);
};

export const selectEnrollmentsByStudent = (studentId) => (state) => {
  return state.enrollments.enrollments.filter(e => e.studentId === studentId);
};

export const selectAllEnrollments = (state) => {
  return state.enrollments.enrollments;
};

export const { enrollStudent, unenrollStudent, clearEnrollments } = enrollmentSlice.actions;

export default enrollmentSlice.reducer;
