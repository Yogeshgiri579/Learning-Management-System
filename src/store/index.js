import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import courseReducer from '../features/courses/courseSlice';
import progressReducer from '../features/progress/progressSlice';
import notesReducer from '../features/notes/notesSlice';
import quizzesReducer from '../features/quizzes/quizSlice';
import usersReducer from '../features/users/userSlice';
import enrollmentsReducer from '../features/enrollments/enrollmentSlice';

import notificationReducer from '../features/notifications/notificationSlice';
import notificationMiddleware from './middleware/notificationMiddleware';

const store = configureStore({
  reducer: {
    auth: authReducer,
    courses: courseReducer,
    progress: progressReducer,
    notes: notesReducer,
    quizzes: quizzesReducer,
    users: usersReducer,
    enrollments: enrollmentsReducer,
    notifications: notificationReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(notificationMiddleware),
  devTools: process.env.NODE_ENV !== 'production',
});

export default store;


