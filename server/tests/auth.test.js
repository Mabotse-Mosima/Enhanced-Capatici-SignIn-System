// Test script for authentication endpoints
const axios = require('axios');

const API_URL = 'http://localhost:3000/api';
let authToken = '';

// Test user data
const testUser = {
  email: 'test@example.com',
  password: 'password123',
  fullName: 'Test User',
  program: 'AI Academy 2025'
};

// Test admin data
const adminUser = {
  email: 'admin@gmail.com',
  password: 'password'
};

// Helper function to log test results
const logTest = (testName, success, message) => {
  console.log(`\n${success ? '✅' : '❌'} ${testName}`);
  console.log(message);
};

// Test registration
const testRegistration = async () => {
  try {
    const response = await axios.post(`${API_URL}/auth/register`, testUser);
    logTest('User Registration', true, `User registered with ID: ${response.data.data.user.id}`);
    return response.data;
  } catch (error) {
    logTest('User Registration', false, `Error: ${error.response?.data?.message || error.message}`);
    return null;
  }
};

// Test login
const testLogin = async (user = testUser) => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, {
      email: user.email,
      password: user.password
    });
    authToken = response.data.data.token;
    logTest('User Login', true, `User logged in successfully. Token received.`);
    return response.data;
  } catch (error) {
    logTest('User Login', false, `Error: ${error.response?.data?.message || error.message}`);
    return null;
  }
};

// Test change password
const testChangePassword = async () => {
  try {
    const response = await axios.post(
      `${API_URL}/auth/change-password`,
      {
        currentPassword: testUser.password,
        newPassword: 'newPassword123'
      },
      {
        headers: { Authorization: `Bearer ${authToken}` }
      }
    );
    logTest('Change Password', true, 'Password changed successfully');
    
    // Update test user password for future tests
    testUser.password = 'newPassword123';
    return response.data;
  } catch (error) {
    logTest('Change Password', false, `Error: ${error.response?.data?.message || error.message}`);
    return null;
  }
};

// Test logout
const testLogout = async () => {
  try {
    const response = await axios.post(
      `${API_URL}/auth/logout`,
      {},
      {
        headers: { Authorization: `Bearer ${authToken}` }
      }
    );
    logTest('User Logout', true, 'User logged out successfully');
    return response.data;
  } catch (error) {
    logTest('User Logout', false, `Error: ${error.response?.data?.message || error.message}`);
    return null;
  }
};

// Run all auth tests
const runAuthTests = async () => {
  console.log('🔍 RUNNING AUTHENTICATION TESTS');
  
  // Register new user
  await testRegistration();
  
  // Login with new user
  await testLogin();
  
  // Change password
  if (authToken) {
    await testChangePassword();
    
    // Login with new password
    await testLogin();
  }
  
  // Logout
  if (authToken) {
    await testLogout();
  }
  
  console.log('\n🔍 TESTING ADMIN LOGIN');
  await testLogin(adminUser);
};

// Run tests if this file is executed directly
if (require.main === module) {
  runAuthTests();
}

module.exports = {
  runAuthTests,
  testLogin,
  getAuthToken: () => authToken
};
