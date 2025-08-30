import { createSlice } from '@reduxjs/toolkit'
import { v4 as uuidv4 } from 'uuid'

// Simple hash function for passwords (not for production use)
const hashPassword = (password) => {
  // In a real app, use a proper hashing library like bcrypt
  // This is just a simple hash for demonstration
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return hash.toString(16);
};

// Initial state
const initialState = {
  users: [
    // Default admin user
    {
      id: '1',
      username: 'admin',
      email: 'admin@taskflow.com',
      password: hashPassword('admin123'), // In a real app, never store plaintext passwords
      role: 'admin',
      createdAt: new Date().toISOString()
    }
  ],
  currentUser: {
    id: '1',
    username: 'admin',
    email: 'admin@taskflow.com',
    role: 'admin'
  },
  isAuthenticated: true,
  authError: null,
  isAdmin: true
};

// Auth slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Register a new user
    registerUser: (state, action) => {
      const { username, email, password } = action.payload;
      
      // Check if username or email already exists
      const userExists = state.users.some(
        user => user.username === username || user.email === email
      );
      
      if (userExists) {
        state.authError = 'Username or email already exists';
        return;
      }
      
      // Create new user
      const newUser = {
        id: uuidv4(),
        username,
        email,
        password: hashPassword(password),
        role: 'user', // Default role
        createdAt: new Date().toISOString()
      };
      
      state.users.push(newUser);
      state.authError = null;
    },
    
    // Login user
    loginUser: (state, action) => {
      const { username, password } = action.payload;
      
      // Find user by username
      const user = state.users.find(user => user.username === username);
      
      if (!user || user.password !== hashPassword(password)) {
        state.authError = 'Invalid username or password';
        state.isAuthenticated = false;
        state.currentUser = null;
        state.isAdmin = false;
        return;
      }
      
      // Set current user and authentication status
      state.currentUser = {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role
      };
      state.isAuthenticated = true;
      state.isAdmin = user.role === 'admin';
      state.authError = null;
    },
    
    // Logout user
    logoutUser: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
      state.isAdmin = false;
      state.authError = null;
    },
    
    // Clear authentication error
    clearAuthError: (state) => {
      state.authError = null;
    }
  }
});

// Export actions
export const {
  registerUser,
  loginUser,
  logoutUser,
  clearAuthError
} = authSlice.actions;

// Selectors
export const selectCurrentUser = (state) => state.auth?.currentUser || null;
export const selectIsAuthenticated = (state) => state.auth?.isAuthenticated || false;
export const selectAuthError = (state) => state.auth?.authError || null;
export const selectIsAdmin = (state) => state.auth?.isAdmin || false;
export const selectAllUsers = (state) => state.auth?.users || [];

export default authSlice.reducer;