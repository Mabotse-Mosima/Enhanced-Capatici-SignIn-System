// Main test runner
const { runAuthTests } = require('./auth.test');
const { runAttendanceTests } = require('./attendance.test');
const { runProfileTests } = require('./profile.test');
const { runAdminTests } = require('./admin.test');

// Run all tests
const runAllTests = async () => {
  console.log('🔍 STARTING BACKEND TESTS');
  console.log('========================\n');
  
  // Run tests in sequence
  await runAuthTests();
  await runAttendanceTests();
  await runProfileTests();
  await runAdminTests();
  
  console.log('\n========================');
  console.log('🔍 ALL TESTS COMPLETED');
};

// Run tests
runAllTests();
