// Authentication utility functions

export const AUTH_ROLES = {
  ADMIN: 'admin',
  FARMER: 'farmer',
  BUYER: 'buyer'
};

// Save auth data to localStorage
export const saveAuthData = (userData) => {
  localStorage.setItem('authUser', JSON.stringify(userData));
  localStorage.setItem('isAuthenticated', 'true');
};

// Get current auth data
export const getAuthData = () => {
  const authUser = localStorage.getItem('authUser');
  return authUser ? JSON.parse(authUser) : null;
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return localStorage.getItem('isAuthenticated') === 'true';
};

// Logout user
export const logout = () => {
  localStorage.removeItem('authUser');
  localStorage.removeItem('isAuthenticated');
  // Rotate verification code on logout
  const currentIndex = parseInt(localStorage.getItem('verificationCodeIndex') || '0', 10);
  const nextIndex = (currentIndex + 1) % 150;
  localStorage.setItem('verificationCodeIndex', nextIndex.toString());
};

// Get user role
export const getUserRole = () => {
  const authData = getAuthData();
  return authData?.role || null;
};

// Check if user has specific role
export const hasRole = (role) => {
  return getUserRole() === role;
};
