import { createSlice } from '@reduxjs/toolkit';

const quizData = {
  1: {
    title: 'Introduction to React - Final Quiz',
    questions: [
      {
        id: 1,
        question: 'What is JSX?',
        options: [
          'A JavaScript library',
          'A syntax extension for JavaScript',
          'A CSS framework',
          'A database query language'
        ],
        correctAnswer: 1,
      },
      {
        id: 2,
        question: 'Which hook is used for side effects in React?',
        options: ['useState', 'useEffect', 'useContext', 'useReducer'],
        correctAnswer: 1,
      },
      {
        id: 3,
        question: 'What does the virtual DOM do?',
        options: [
          'Stores user data',
          'Improves rendering performance',
          'Manages routing',
          'Handles API calls'
        ],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: 'How do you pass data from parent to child component?',
        options: ['State', 'Props', 'Context', 'Redux'],
        correctAnswer: 1,
      },
      {
        id: 5,
        question: 'What is the purpose of useState hook?',
        options: [
          'To manage side effects',
          'To manage component state',
          'To create refs',
          'To optimize performance'
        ],
        correctAnswer: 1,
      },
    ],
  },
  2: {
    title: 'Advanced JavaScript Patterns - Final Quiz',
    questions: [
      {
        id: 1,
        question: 'What is a closure in JavaScript?',
        options: [
          'A function that returns another function',
          'A function with access to outer scope variables',
          'A method to close browser windows',
          'A way to end loops'
        ],
        correctAnswer: 1,
      },
      {
        id: 2,
        question: 'What does async/await do?',
        options: [
          'Creates asynchronous functions',
          'Handles promises more elegantly',
          'Improves performance',
          'Manages memory'
        ],
        correctAnswer: 1,
      },
      {
        id: 3,
        question: 'What is the Singleton pattern?',
        options: [
          'A pattern for creating multiple instances',
          'A pattern ensuring only one instance exists',
          'A pattern for inheritance',
          'A pattern for async operations'
        ],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: 'What is prototypal inheritance?',
        options: [
          'Class-based inheritance',
          'Object-based inheritance',
          'Function-based inheritance',
          'Module-based inheritance'
        ],
        correctAnswer: 1,
      },
      {
        id: 5,
        question: 'What is the event loop?',
        options: [
          'A loop for handling events',
          'Mechanism for handling async operations',
          'A way to iterate arrays',
          'A debugging tool'
        ],
        correctAnswer: 1,
      },
    ],
  },
};

// Initialize quizzes from localStorage or use default data
const initializeQuizzes = () => {
  const stored = localStorage.getItem('lms_quizzes');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (error) {
      console.error('Error parsing stored quizzes:', error);
      localStorage.setItem('lms_quizzes', JSON.stringify(quizData));
      return quizData;
    }
  }
  // Save default quiz data to localStorage
  localStorage.setItem('lms_quizzes', JSON.stringify(quizData));
  return quizData;
};

const initialState = {
  quizzes: initializeQuizzes(),
  results: JSON.parse(localStorage.getItem('lms_quiz_results')) || {},
  currentQuiz: null,
  currentAnswers: {},
};

const quizSlice = createSlice({
  name: 'quizzes',
  initialState,
  reducers: {
    startQuiz: (state, action) => {
      const courseId = action.payload;
      state.currentQuiz = courseId;
      state.currentAnswers = {};
    },
    
    answerQuestion: (state, action) => {
      const { questionId, answerIndex } = action.payload;
      state.currentAnswers[questionId] = answerIndex;
    },
    
    submitQuiz: (state, action) => {
      const { courseId, answers } = action.payload;
      const quiz = state.quizzes[courseId];
      
      if (!quiz) return;
      
      let correctCount = 0;
      quiz.questions.forEach((question) => {
        if (answers[question.id] === question.correctAnswer) {
          correctCount++;
        }
      });
      
      const score = Math.round((correctCount / quiz.questions.length) * 100);
      const passed = score >= 70;
      
      state.results[courseId] = {
        score,
        correctCount,
        totalQuestions: quiz.questions.length,
        passed,
        answers,
        completedAt: new Date().toISOString(),
      };
      
      localStorage.setItem('lms_quiz_results', JSON.stringify(state.results));
      state.currentQuiz = null;
      state.currentAnswers = {};
    },
    
    resetQuiz: (state, action) => {
      const courseId = action.payload;
      delete state.results[courseId];
      localStorage.setItem('lms_quiz_results', JSON.stringify(state.results));
      state.currentQuiz = null;
      state.currentAnswers = {};
    },
    
    createQuiz: (state, action) => {
      const { courseId, title, questions } = action.payload;
      state.quizzes[courseId] = {
        title,
        questions,
      };
      localStorage.setItem('lms_quizzes', JSON.stringify(state.quizzes));
    },
    
    updateQuiz: (state, action) => {
      const { courseId, title, questions } = action.payload;
      if (state.quizzes[courseId]) {
        state.quizzes[courseId] = {
          title,
          questions,
        };
        localStorage.setItem('lms_quizzes', JSON.stringify(state.quizzes));
      }
    },
    
    deleteQuiz: (state, action) => {
      const courseId = action.payload;
      delete state.quizzes[courseId];
      delete state.results[courseId];
      localStorage.setItem('lms_quizzes', JSON.stringify(state.quizzes));
      localStorage.setItem('lms_quiz_results', JSON.stringify(state.results));
    },
  },
});

export const selectQuiz = (courseId) => (state) => {
  return state.quizzes.quizzes[courseId] || null;
};

export const selectQuizResult = (courseId) => (state) => {
  return state.quizzes.results[courseId] || null;
};

export const selectHasPassedQuiz = (courseId) => (state) => {
  const result = state.quizzes.results[courseId];
  return result ? result.passed : false;
};

export const { 
  startQuiz, 
  answerQuestion, 
  submitQuiz, 
  resetQuiz,
  createQuiz,
  updateQuiz,
  deleteQuiz
} = quizSlice.actions;

export default quizSlice.reducer;
