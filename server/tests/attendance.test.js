// Test script for attendance endpoints
const axios = require('axios');
const { testLogin, getAuthToken } = require('./auth.test');

const API_URL = 'http://localhost:3000/api';

// Helper function to log test results
const logTest = (testName, success, message) => {
  console.log(`\n${success ? '✅' : '❌'} ${testName}`);
  console.log(message);
};

// Test sign in
const testSignIn = async () => {
  try {
    const response = await axios.post(
      `${API_URL}/attendance/sign-in`,
      {},
      {
        headers: { Authorization: `Bearer ${getAuthToken()}` }
      }
    );
    logTest('Sign In', true, `Signed in successfully with status: ${response.data.data.status}`);
    return response.data;
  } catch (error) {
    logTest('Sign In', false, `Error: ${error.response?.data?.message || error.message}`);
    return null;
  }
};

// Test submit late reason
const testSubmitReason = async () => {
  try {
    const response = await axios.post(
      `${API_URL}/attendance/submit-reason`,
      { reason: 'Testing late reason submission' },
      {
        headers: { Authorization: `Bearer ${getAuthToken()}` }
      }
    );
    logTest('Submit Late Reason', true, 'Late reason submitted successfully');
    return response.data;
  } catch (error) {
    logTest('Submit Late Reason', false, `Error: ${error.response?.data?.message || error.message}`);
    return null;
  }
};

// Test get attendance history
const testGetHistory = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/attendance/history`,
      {
        headers: { Authorization: `Bearer ${getAuthToken()}` }
      }
    );
    logTest('Get Attendance History', true, `Retrieved ${response.data.data.length} attendance records`);
    return response.data;
  } catch (error) {
    logTest('Get Attendance History', false, `Error: ${error.response?.data?.message || error.message}`);
    return null;
  }
};

// Test download attendance history
const testDownloadHistory = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/attendance/download`,
      {
        headers: { Authorization: `Bearer ${getAuthToken()}` },
        responseType: 'blob'
      }
    );
    logTest('Download Attendance History', true, 'CSV file downloaded successfully');
    return response.data;
  } catch (error) {
    logTest('Download Attendance History', false, `Error: ${error.response?.data?.message || error.message}`);
    return null;
  }
};

// Run all attendance tests
const runAttendanceTests = async () => {
  console.log('🔍 RUNNING ATTENDANCE TESTS');
  
  // Login first
  await testLogin();
  
  // Run attendance tests
  if (getAuthToken()) {
    await testSignIn();
    await testSubmitReason();
    await testGetHistory();
    await testDownloadHistory();
  }
};

// Run tests if this file is executed directly
if (require.main === module) {
  runAttendanceTests();
}

module.exports = {
  runAttendanceTests
};
