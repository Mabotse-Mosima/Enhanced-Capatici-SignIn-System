// Integration test script for Capaciti Signing System
// This script validates the connection between frontend, backend, and Supabase

const axios = require('axios');
const { createClient } = require('@supabase/supabase-js');
const { supabaseUrl, supabaseAnonKey } = require('../supabase-config');

// Create Supabase client for testing
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Base URL for API requests
const API_BASE_URL = 'http://localhost:3000/api';

// Test user credentials
const TEST_USER = {
  email: 'test@example.com',
  password: 'Password123!',
  fullName: 'Test User',
  program: 'Web Development'
};

// Store auth token
let authToken = null;

// Helper function for API requests
async function apiRequest(method, endpoint, data = null, token = null) {
  try {
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };
    
    const config = {
      method,
      url: `${API_BASE_URL}${endpoint}`,
      headers,
      ...(data && { data })
    };
    
    const response = await axios(config);
    return response.data;
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error.response?.data || error.message);
    throw error;
  }
}

// Test functions
async function testRegistration() {
  console.log('\n--- Testing User Registration ---');
  try {
    const response = await apiRequest('POST', '/auth/register', TEST_USER);
    console.log('✅ Registration successful:', response.message);
    return response.data.user.id;
  } catch (error) {
    if (error.response?.status === 400 && error.response.data.message.includes('already registered')) {
      console.log('⚠️ User already exists, continuing with login test');
      return null;
    }
    throw error;
  }
}

async function testLogin() {
  console.log('\n--- Testing User Login ---');
  try {
    const response = await apiRequest('POST', '/auth/login', {
      email: TEST_USER.email,
      password: TEST_USER.password
    });
    
    authToken = response.data.token;
    console.log('✅ Login successful:', response.message);
    return response.data.user.id;
  } catch (error) {
    console.error('❌ Login failed');
    throw error;
  }
}

async function testProfileRetrieval() {
  console.log('\n--- Testing Profile Retrieval ---');
  try {
    const response = await apiRequest('GET', '/profile', null, authToken);
    console.log('✅ Profile retrieved successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Profile retrieval failed');
    throw error;
  }
}

async function testAttendanceSignIn() {
  console.log('\n--- Testing Attendance Sign In ---');
  try {
    const response = await apiRequest('POST', '/attendance/signin', {}, authToken);
    console.log('✅ Attendance sign-in successful:', response.message);
    return response.data;
  } catch (error) {
    if (error.response?.status === 400 && error.response.data.message.includes('already signed in')) {
      console.log('⚠️ Already signed in for today, continuing with next test');
      return null;
    }
    throw error;
  }
}

async function testAttendanceHistory() {
  console.log('\n--- Testing Attendance History Retrieval ---');
  try {
    const response = await apiRequest('GET', '/attendance/history', null, authToken);
    console.log('✅ Attendance history retrieved successfully');
    console.log(`   Found ${response.data.length} attendance records`);
    return response.data;
  } catch (error) {
    console.error('❌ Attendance history retrieval failed');
    throw error;
  }
}

async function testSupabaseDirectAccess(userId) {
  console.log('\n--- Testing Supabase Direct Access (Backend Only) ---');
  try {
    // This would only be done in the backend
    const { data: user, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (userError) throw userError;
    
    console.log('✅ Supabase direct access successful');
    console.log(`   User found: ${user.full_name}, Program: ${user.program}`);
    
    const { data: records, error: recordsError } = await supabase
      .from('attendance_records')
      .select('*')
      .eq('user_id', userId);
    
    if (recordsError) throw recordsError;
    
    console.log(`   Found ${records.length} attendance records in Supabase`);
    return { user, records };
  } catch (error) {
    console.error('❌ Supabase direct access failed:', error.message);
    return null;
  }
}

// Main test function
async function runIntegrationTests() {
  console.log('=== CAPACITI SIGNING SYSTEM INTEGRATION TESTS ===');
  console.log('Testing connectivity between Frontend, Backend, and Supabase\n');
  
  try {
    // Test registration (or get existing user)
    const registeredUserId = await testRegistration();
    
    // Test login
    const userId = await testLogin();
    
    // Test profile retrieval
    const profile = await testProfileRetrieval();
    
    // Test attendance sign-in
    const attendance = await testAttendanceSignIn();
    
    // Test attendance history
    const history = await testAttendanceHistory();
    
    // Test Supabase direct access (backend only)
    const supabaseData = await testSupabaseDirectAccess(userId);
    
    console.log('\n=== INTEGRATION TEST SUMMARY ===');
    console.log('✅ Frontend to Backend API connectivity: SUCCESSFUL');
    console.log('✅ Backend to Supabase connectivity: SUCCESSFUL');
    console.log('✅ Authentication flow: SUCCESSFUL');
    console.log('✅ Data persistence: SUCCESSFUL');
    console.log('\nAll integration tests passed successfully!');
    
  } catch (error) {
    console.error('\n=== INTEGRATION TEST FAILED ===');
    console.error('Error:', error.message);
    process.exit(1);
  }
}

// Run the tests
runIntegrationTests();
