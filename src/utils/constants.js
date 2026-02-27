export const APP_NAME = 'Learning Management System';
export const APP_VERSION = '1.0.0';

export const USER_ROLES = {
  STUDENT: 'student',
  INSTRUCTOR: 'instructor',
  ADMIN: 'admin',
};

export const COURSE_LEVELS = {
  BEGINNER: 'Beginner',
  INTERMEDIATE: 'Intermediate',
  ADVANCED: 'Advanced',
};

export const COURSE_CATEGORIES = [
  'Web Development',
  'Programming',
  'Data Science',
  'Design',
  'Mobile Development',
  'DevOps',
  'Security',
  'Business',
  'Marketing',
];

export const QUIZ_PASS_PERCENTAGE = 70;

export const STORAGE_KEYS = {
  AUTH_USER: 'lms_auth_user',
  ENROLLED_COURSES: 'lms_enrolled_courses',
  LESSON_PROGRESS: 'lms_lesson_progress',
  NOTES: 'lms_notes',
  QUIZ_RESULTS: 'lms_quiz_results',
  THEME: 'lms_theme',
};

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  
  STUDENT_DASHBOARD: '/student/dashboard',
  STUDENT_COURSES: '/student/courses',
  STUDENT_COURSE_DETAIL: '/student/courses/:courseId',
  STUDENT_LEARNING: '/student/learning/:courseId',
  STUDENT_NOTES: '/student/notes/:courseId/:lessonIndex',
  STUDENT_QUIZ: '/student/quiz/:courseId',
  STUDENT_CERTIFICATE: '/student/certificate/:courseId',
  
  INSTRUCTOR_DASHBOARD: '/instructor/dashboard',
  INSTRUCTOR_MANAGE_COURSES: '/instructor/manage-courses',
  INSTRUCTOR_CREATE_COURSE: '/instructor/create-course',
  INSTRUCTOR_STUDENT_PROGRESS: '/instructor/student-progress',
  
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_USERS: '/admin/users',
  ADMIN_COURSE_APPROVAL: '/admin/course-approval',
  ADMIN_REPORTS: '/admin/reports',
};

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 25, 50, 100],
};

export const DATE_FORMATS = {
  FULL: 'MMMM DD, YYYY',
  SHORT: 'MMM DD, YYYY',
  NUMERIC: 'MM/DD/YYYY',
  TIME: 'hh:mm A',
  DATETIME: 'MMMM DD, YYYY hh:mm A',
};

export const TOAST_DURATION = 3000;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    SIGNUP: '/api/auth/signup',
    LOGOUT: '/api/auth/logout',
    REFRESH: '/api/auth/refresh',
  },
  COURSES: {
    LIST: '/api/courses',
    DETAIL: '/api/courses/:id',
    CREATE: '/api/courses',
    UPDATE: '/api/courses/:id',
    DELETE: '/api/courses/:id',
    ENROLL: '/api/courses/:id/enroll',
  },
  USERS: {
    LIST: '/api/users',
    DETAIL: '/api/users/:id',
    UPDATE: '/api/users/:id',
    DELETE: '/api/users/:id',
  },
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
};

export const SUCCESS_MESSAGES = {
  LOGIN: 'Successfully logged in!',
  SIGNUP: 'Account created successfully!',
  COURSE_ENROLLED: 'Successfully enrolled in course!',
  COURSE_CREATED: 'Course created successfully!',
  PROGRESS_SAVED: 'Progress saved!',
  NOTE_SAVED: 'Note saved successfully!',
  QUIZ_SUBMITTED: 'Quiz submitted successfully!',
};
