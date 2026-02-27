import { createSlice } from '@reduxjs/toolkit';

const USERS_STORAGE_KEY = 'lms_all_users';

const mockUsers = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'student', status: 'active', joinedDate: '2024-01-15' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'student', status: 'active', joinedDate: '2024-01-18' },
  { id: 3, name: 'Sarah Johnson', email: 'sarah@example.com', role: 'instructor', status: 'active', joinedDate: '2024-01-10' },
  { id: 4, name: 'Michael Chen', email: 'michael@example.com', role: 'instructor', status: 'active', joinedDate: '2024-01-12' },
  { id: 5, name: 'Admin User', email: 'admin@example.com', role: 'admin', status: 'active', joinedDate: '2024-01-01' },
];

// Initialize users from localStorage or use mock data
const initializeUsers = () => {
  try {
    const stored = localStorage.getItem(USERS_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    // If no users in localStorage, initialize with mock users
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(mockUsers));
    return mockUsers;
  } catch (error) {
    console.error('Error loading users from localStorage:', error);
    return mockUsers;
  }
};

const saveUsersToStorage = (users) => {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users to localStorage:', error);
  }
};

const initialState = {
  users: initializeUsers(),
  isLoading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser: (state, action) => {
      const newUser = {
        ...action.payload,
        id: Math.max(...state.users.map(u => u.id), 0) + 1,
        status: 'active',
        joinedDate: new Date().toISOString(),
      };
      state.users.push(newUser);
      saveUsersToStorage(state.users);
    },
    
    updateUser: (state, action) => {
      const index = state.users.findIndex(u => u.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = { ...state.users[index], ...action.payload };
        saveUsersToStorage(state.users);
      }
    },
    
    deleteUser: (state, action) => {
      state.users = state.users.filter(u => u.id !== action.payload);
      saveUsersToStorage(state.users);
    },
    
    changeUserRole: (state, action) => {
      const { userId, newRole } = action.payload;
      const user = state.users.find(u => u.id === userId);
      if (user) {
        user.role = newRole;
        saveUsersToStorage(state.users);
      }
    },
    
    toggleUserStatus: (state, action) => {
      const user = state.users.find(u => u.id === action.payload);
      if (user) {
        user.status = user.status === 'active' ? 'suspended' : 'active';
        saveUsersToStorage(state.users);
      }
    },

    // New action to register a user (called during signup)
    registerUser: (state, action) => {
      // Check if user already exists
      const existingUser = state.users.find(u => u.email === action.payload.email);
      if (!existingUser) {
        const newUser = {
          id: Math.max(...state.users.map(u => u.id), 0) + 1,
          name: action.payload.fullName || action.payload.name,
          email: action.payload.email,
          role: action.payload.role,
          status: 'active',
          joinedDate: new Date().toISOString(),
        };
        state.users.push(newUser);
        saveUsersToStorage(state.users);
      }
    },
  },
});

export const selectAllUsers = (state) => state.users.users;

export const selectUsersByRole = (role) => (state) => {
  return state.users.users.filter(u => u.role === role);
};

export const selectUserStats = (state) => {
  const users = state.users.users;
  return {
    total: users.length,
    students: users.filter(u => u.role === 'student').length,
    instructors: users.filter(u => u.role === 'instructor').length,
    admins: users.filter(u => u.role === 'admin').length,
    active: users.filter(u => u.status === 'active').length,
    suspended: users.filter(u => u.status === 'suspended').length,
  };
};

export const {
  addUser,
  updateUser,
  deleteUser,
  changeUserRole,
  toggleUserStatus,
  registerUser,
} = userSlice.actions;

export default userSlice.reducer;
