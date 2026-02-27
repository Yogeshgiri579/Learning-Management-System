import { createSlice } from '@reduxjs/toolkit';
import { saveUser, getUser, clearUser } from '../../services/authService';

const initialState = {
  user: getUser(),
  isAuthenticated: !!getUser(),
  role: getUser()?.role || null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.role = action.payload.role;
      saveUser(action.payload);
    },
    
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.role = null;
      clearUser();
    },
    
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      saveUser(state.user);
    },
  },
});

export const { login, logout, updateUser } = authSlice.actions;
export default authSlice.reducer;

