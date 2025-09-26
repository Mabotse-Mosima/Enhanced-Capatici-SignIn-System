// Test script for admin endpoints
const axios = require('axios');
const { testLogin, getAuthToken } = require('./auth.test');

const API_URL = 'http://localhost:3000/api';

// Helper function to log test results
const logTest = (testName, success, message) => {
  console.log(`\n${success ? '✅' : '❌'} ${testName}`);
  console.log(message);
};

// Test get all users
const testGetUsers = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/admin/users`,
      {
        headers: { Authorization: `Bearer ${getAuthToken()}` }
      }
    );
    logTest('Get All Users', true, `Retrieved ${response.data.data.length} users`);
    return response.data;
  } catch (error) {
    logTest('Get All Users', false, `Error: ${error.response?.data?.message || error.message}`);
    return null;
  }
};

// Test get all attendance records
const testGetAllAttendance = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/admin/attendance`,
      {
        headers: { Authorization: `Bearer ${getAuthToken()}` }
      }
    );
    logTest('Get All Attendance Records', true, `Retrieved ${response.data.data.length} attendance records`);
    return response.data;
  } catch (error) {
    logTest('Get All Attendance Records', false, `Error: ${error.response?.data?.message || error.message}`);
    return null;
  }
};

// Test get attendance statistics
const testGetStats = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/admin/stats`,
      {
        headers: { Authorization: `Bearer ${getAuthToken()}` }
      }
    );
    logTest('Get Attendance Statistics', true, `Retrieved stats for date: ${response.data.data.date}`);
    return response.data;
  } catch (error) {
    logTest('Get Attendance Statistics', false, `Error: ${error.response?.data?.message || error.message}`);
    return null;
  }
};

// Test generate QR code
const testGenerateQR = async () => {
  try {
    const response = await axios.post(
      `${API_URL}/admin/generate-qr`,
      { program: 'AI Academy 2025' },
      {
        headers: { Authorization: `Bearer ${getAuthToken()}` }
      }
    );
    logTest('Generate QR Code', true, `QR code generated: ${response.data.data.qrUrl}`);
    return response.data;
  } catch (error) {
    logTest('Generate QR Code', false, `Error: ${error.response?.data?.message || error.message}`);
    return null;
  }
};

// Run all admin tests
const runAdminTests = async () => {
  console.log('🔍 RUNNING ADMIN TESTS');
  
  // Login as admin
  const adminUser = {
    email: 'admin@gmail.com',
    password: 'password'
  };
  
  await testLogin(adminUser);
  
  // Run admin tests
  if (getAuthToken()) {
    await testGetUsers();
    await testGetAllAttendance();
    await testGetStats();
    await testGenerateQR();
  }
};

// Run tests if this file is executed directly
if (require.main === module) {
  runAdminTests();
}

module.exports = {
  runAdminTests
};
