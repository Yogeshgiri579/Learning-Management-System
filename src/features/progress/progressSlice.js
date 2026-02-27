import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  lessonProgress: JSON.parse(localStorage.getItem('lms_lesson_progress')) || {},
};

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    markLessonComplete: (state, action) => {
      const { courseId, lessonIndex } = action.payload;
      
      if (!state.lessonProgress[courseId]) {
        state.lessonProgress[courseId] = [];
      }
      
      if (!state.lessonProgress[courseId].includes(lessonIndex)) {
        state.lessonProgress[courseId].push(lessonIndex);
        localStorage.setItem('lms_lesson_progress', JSON.stringify(state.lessonProgress));
      }
    },
    
    markLessonIncomplete: (state, action) => {
      const { courseId, lessonIndex } = action.payload;
      
      if (state.lessonProgress[courseId]) {
        state.lessonProgress[courseId] = state.lessonProgress[courseId].filter(
          index => index !== lessonIndex
        );
        localStorage.setItem('lms_lesson_progress', JSON.stringify(state.lessonProgress));
      }
    },
    
    resetCourseProgress: (state, action) => {
      const courseId = action.payload;
      delete state.lessonProgress[courseId];
      localStorage.setItem('lms_lesson_progress', JSON.stringify(state.lessonProgress));
    },
    
    resetAllProgress: (state) => {
      state.lessonProgress = {};
      localStorage.setItem('lms_lesson_progress', JSON.stringify({}));
    },
  },
});

export const selectCourseProgress = (courseId) => (state) => {
  return state.progress.lessonProgress[courseId] || [];
};

export const selectIsLessonComplete = (courseId, lessonIndex) => (state) => {
  const courseProgress = state.progress.lessonProgress[courseId] || [];
  return courseProgress.includes(lessonIndex);
};

export const selectCourseCompletionPercentage = (courseId, totalLessons) => (state) => {
  const courseProgress = state.progress.lessonProgress[courseId] || [];
  if (totalLessons === 0) return 0;
  return Math.round((courseProgress.length / totalLessons) * 100);
};

export const {
  markLessonComplete,
  markLessonIncomplete,
  resetCourseProgress,
  resetAllProgress,
} = progressSlice.actions;

export default progressSlice.reducer;
