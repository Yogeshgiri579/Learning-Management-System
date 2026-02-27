import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notes: JSON.parse(localStorage.getItem('lms_notes')) || {},
};

const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    saveNote: (state, action) => {
      const { courseId, lessonIndex, content } = action.payload;
      
      if (!state.notes[courseId]) {
        state.notes[courseId] = {};
      }
      
      state.notes[courseId][lessonIndex] = {
        content,
        lastUpdated: new Date().toISOString(),
      };
      
      localStorage.setItem('lms_notes', JSON.stringify(state.notes));
    },
    
    deleteNote: (state, action) => {
      const { courseId, lessonIndex } = action.payload;
      
      if (state.notes[courseId]) {
        delete state.notes[courseId][lessonIndex];
        localStorage.setItem('lms_notes', JSON.stringify(state.notes));
      }
    },
    
    clearCourseNotes: (state, action) => {
      const courseId = action.payload;
      delete state.notes[courseId];
      localStorage.setItem('lms_notes', JSON.stringify(state.notes));
    },
  },
});

export const selectLessonNote = (courseId, lessonIndex) => (state) => {
  return state.notes.notes[courseId]?.[lessonIndex] || null;
};

export const selectCourseNotes = (courseId) => (state) => {
  return state.notes.notes[courseId] || {};
};

export const { saveNote, deleteNote, clearCourseNotes } = notesSlice.actions;

export default notesSlice.reducer;
