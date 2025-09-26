// Test script for profile endpoints
const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');
const path = require('path');
const { testLogin, getAuthToken } = require('./auth.test');

const API_URL = 'http://localhost:3000/api';

// Helper function to log test results
const logTest = (testName, success, message) => {
  console.log(`\n${success ? '✅' : '❌'} ${testName}`);
  console.log(message);
};

// Test get profile
const testGetProfile = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/profile`,
      {
        headers: { Authorization: `Bearer ${getAuthToken()}` }
      }
    );
    logTest('Get Profile', true, `Retrieved profile for: ${response.data.data.fullName}`);
    return response.data;
  } catch (error) {
    logTest('Get Profile', false, `Error: ${error.response?.data?.message || error.message}`);
    return null;
  }
};

// Test update profile
const testUpdateProfile = async () => {
  try {
    const response = await axios.put(
      `${API_URL}/profile`,
      {
        fullName: 'Updated Test User',
        program: 'Updated Program'
      },
      {
        headers: { Authorization: `Bearer ${getAuthToken()}` }
      }
    );
    logTest('Update Profile', true, 'Profile updated successfully');
    return response.data;
  } catch (error) {
    logTest('Update Profile', false, `Error: ${error.response?.data?.message || error.message}`);
    return null;
  }
};

// Test upload profile image
const testUploadProfileImage = async () => {
  try {
    // Create a test image file if it doesn't exist
    const testImagePath = path.join(__dirname, 'test_profile.png');
    if (!fs.existsSync(testImagePath)) {
      // This is a simple way to create a small test image
      // In a real test, you might want to use a real image file
      fs.writeFileSync(testImagePath, Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64'));
    }
    
    const formData = new FormData();
    formData.append('profileImage', fs.createReadStream(testImagePath));
    
    const response = await axios.post(
      `${API_URL}/profile/upload-image`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${getAuthToken()}`,
          ...formData.getHeaders()
        }
      }
    );
    logTest('Upload Profile Image', true, `Image uploaded successfully: ${response.data.data.profileImageUrl}`);
    return response.data;
  } catch (error) {
    logTest('Upload Profile Image', false, `Error: ${error.response?.data?.message || error.message}`);
    return null;
  }
};

// Run all profile tests
const runProfileTests = async () => {
  console.log('🔍 RUNNING PROFILE TESTS');
  
  // Login first
  await testLogin();
  
  // Run profile tests
  if (getAuthToken()) {
    await testGetProfile();
    await testUpdateProfile();
    await testUploadProfileImage();
  }
};

// Run tests if this file is executed directly
if (require.main === module) {
  runProfileTests();
}

module.exports = {
  runProfileTests
};
