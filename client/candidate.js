// Frontend candidate.js with API Integration
// State management
const state = {
  hasSignedIn: false,
  isLate: false,
  showHistory: false,
  showReasonForm: false,
  attendanceHistory: [],
  userProfile: {
    fullName: 'Loading...',
    email: 'Loading...',
    program: 'Loading...',
    profileImage: null
  }
};

// DOM Elements
const elements = {
  currentTime: document.getElementById('current-time'),
  currentDate: document.getElementById('current-date'),
  signInBtn: document.getElementById('sign-in-btn'),
  attendanceStatus: document.getElementById('attendance-status'),
  lateReasonForm: document.getElementById('late-reason-form'),
  submitReasonBtn: document.getElementById('submit-reason-btn'),
  reasonInput: document.getElementById('reason-input'),
  viewHistoryBtn: document.getElementById('view-history-btn'),
  attendanceHistory: document.getElementById('attendance-history'),
  historyTable: document.getElementById('history-table'),
  historyTableBody: document.getElementById('history-table-body'),
  downloadBtn: document.getElementById('download-btn'),
  profileName: document.getElementById('profile-name'),
  profileEmail: document.getElementById('profile-email'),
  profileProgram: document.getElementById('profile-program'),
  profileImage: document.getElementById('profile-image'),
  profileUpload: document.getElementById('profile-upload'),
  passwordForm: document.getElementById('password-form'),
  dashboardMenu: document.getElementById('dashboard-menu'),
  profileMenu: document.getElementById('profile-menu'),
  signoutMenu: document.getElementById('signout-menu'),
  dashboardView: document.getElementById('dashboard-view'),
  profileView: document.getElementById('profile-view'),
  menuToggle: document.getElementById('menu-toggle'),
  sidebar: document.getElementById('sidebar'),
  sidebarOverlay: document.getElementById('sidebar-overlay')
};

// Helper Functions
function formatTime(date) {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });
}

function formatDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function showToast(title, message, type = 'info') {
  // Create toast element
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <div class="toast-header">
      <strong>${title}</strong>
      <button type="button" class="toast-close">&times;</button>
    </div>
    <div class="toast-body">${message}</div>
  `;
  
  // Add to document
  document.body.appendChild(toast);
  
  // Show toast
  setTimeout(() => {
    toast.classList.add('show');
  }, 100);
  
  // Add close button functionality
  const closeBtn = toast.querySelector('.toast-close');
  closeBtn.addEventListener('click', () => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  });
  
  // Auto-close after 5 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 5000);
}

// UI Update Functions
function updateCurrentTime() {
  const now = new Date();
  elements.currentTime.textContent = formatTime(now);
  elements.currentDate.textContent = formatDate(now);
  
  // Check if it's late (after 9:15 AM)
  state.isLate = now.getHours() > 9 || (now.getHours() === 9 && now.getMinutes() >= 15);
}

function updateAttendanceStatus() {
  if (state.hasSignedIn) {
    elements.attendanceStatus.textContent = state.isLate ? 'Signed In (Late)' : 'Signed In';
    elements.attendanceStatus.className = state.isLate ? 'status late' : 'status present';
    elements.signInBtn.disabled = true;
    elements.signInBtn.classList.add('disabled');
    
    // Show reason form if late
    if (state.isLate && !state.showReasonForm) {
      elements.lateReasonForm.classList.remove('hidden');
      state.showReasonForm = true;
    }
  } else {
    elements.attendanceStatus.textContent = 'Not Signed In';
    elements.attendanceStatus.className = 'status absent';
    elements.signInBtn.disabled = false;
    elements.signInBtn.classList.remove('disabled');
  }
}

function updateHistoryTable() {
  // Clear existing rows
  elements.historyTableBody.innerHTML = '';
  
  // Add history rows
  state.attendanceHistory.forEach(record => {
    const row = document.createElement('tr');
    
    const dateCell = document.createElement('td');
    dateCell.textContent = record.date;
    row.appendChild(dateCell);
    
    const timeCell = document.createElement('td');
    timeCell.textContent = record.time;
    row.appendChild(timeCell);
    
    const statusCell = document.createElement('td');
    statusCell.textContent = record.status;
    statusCell.className = record.status.toLowerCase();
    row.appendChild(statusCell);
    
    const reasonCell = document.createElement('td');
    reasonCell.textContent = record.reason || 'N/A';
    row.appendChild(reasonCell);
    
    elements.historyTableBody.appendChild(row);
  });
}

function updateProfileDisplay() {
  elements.profileName.textContent = state.userProfile.fullName;
  elements.profileEmail.textContent = state.userProfile.email;
  elements.profileProgram.textContent = state.userProfile.program;
  
  if (state.userProfile.profileImage) {
    elements.profileImage.src = state.userProfile.profileImage;
  }
}

function switchView(view) {
  if (view === 'dashboard') {
    elements.dashboardView.classList.remove('hidden');
    elements.profileView.classList.add('hidden');
    elements.dashboardMenu.classList.add('active');
    elements.profileMenu.classList.remove('active');
  } else if (view === 'profile') {
    elements.dashboardView.classList.add('hidden');
    elements.profileView.classList.remove('hidden');
    elements.dashboardMenu.classList.remove('active');
    elements.profileMenu.classList.add('active');
  }
  
  // Close sidebar on mobile
  if (window.innerWidth <= 768) {
    toggleSidebar(false);
  }
}

function toggleSidebar(show) {
  if (show) {
    elements.sidebar.classList.add('open');
    elements.sidebarOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  } else {
    elements.sidebar.classList.remove('open');
    elements.sidebarOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// Event Handlers
async function handleSignIn() {
  try {
    // Call API to sign in
    const response = await apiService.signIn();
    
    // Update state
    state.hasSignedIn = true;
    state.isLate = response.data.isLate;
    
    // Update UI
    updateAttendanceStatus();
    
    // Show success message
    showToast('Signed In', `You have successfully signed in as ${response.data.status}`, 'success');
    
    // If late, show reason form
    if (state.isLate) {
      elements.lateReasonForm.classList.remove('hidden');
      state.showReasonForm = true;
    }
  } catch (error) {
    showToast('Sign In Failed', error.message || 'An error occurred while signing in', 'error');
  }
}

async function submitReason() {
  const reason = elements.reasonInput.value.trim();
  
  if (!reason) {
    showToast('Missing Reason', 'Please provide a reason for being late', 'error');
    return;
  }
  
  try {
    // Call API to submit reason
    await apiService.submitReason(reason);
    
    // Hide form and update UI
    elements.lateReasonForm.classList.add('hidden');
    state.showReasonForm = false;
    
    // Show success message
    showToast('Reason Submitted', 'Your reason for being late has been submitted', 'success');
  } catch (error) {
    showToast('Submission Failed', error.message || 'An error occurred while submitting your reason', 'error');
  }
}

async function toggleHistory() {
  if (state.showHistory) {
    // Hide history
    elements.attendanceHistory.classList.add('hidden');
    elements.viewHistoryBtn.textContent = 'View History';
    elements.viewHistoryBtn.classList.add('secondary-button');
    elements.viewHistoryBtn.classList.remove('primary-button');
    state.showHistory = false;
  } else {
    try {
      // Show loading state
      elements.viewHistoryBtn.textContent = 'Loading...';
      elements.viewHistoryBtn.disabled = true;
      
      // Fetch attendance history
      const response = await apiService.getAttendanceHistory();
      
      // Update state
      state.attendanceHistory = response.data;
      
      // Update UI
      updateHistoryTable();
      elements.attendanceHistory.classList.remove('hidden');
      elements.viewHistoryBtn.textContent = 'Hide History';
      elements.viewHistoryBtn.classList.remove('secondary-button');
      elements.viewHistoryBtn.classList.add('primary-button');
      state.showHistory = true;
      
      // Reset button state
      elements.viewHistoryBtn.disabled = false;
    } catch (error) {
      showToast('History Error', error.message || 'An error occurred while fetching attendance history', 'error');
      elements.viewHistoryBtn.textContent = 'View History';
      elements.viewHistoryBtn.disabled = false;
    }
  }
}

async function downloadHistory() {
  try {
    // Show loading state
    elements.downloadBtn.textContent = 'Downloading...';
    elements.downloadBtn.disabled = true;
    
    // Create a download link
    const a = document.createElement('a');
    a.href = `${apiService.baseUrl}/attendance/download`;
    a.download = 'attendance_history.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    // Reset button state
    setTimeout(() => {
      elements.downloadBtn.textContent = 'Download CSV';
      elements.downloadBtn.disabled = false;
    }, 1000);
    
    showToast('Download Started', 'Your attendance history is being downloaded', 'success');
  } catch (error) {
    showToast('Download Failed', error.message || 'An error occurred while downloading attendance history', 'error');
    elements.downloadBtn.textContent = 'Download CSV';
    elements.downloadBtn.disabled = false;
  }
}

async function handleProfileImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  // Validate file type
  if (!file.type.match('image.*')) {
    showToast('Invalid File', 'Please upload an image file', 'error');
    return;
  }
  
  // Validate file size (max 5MB)
  if (file.size > 5 * 1024 * 1024) {
    showToast('File Too Large', 'Please upload an image smaller than 5MB', 'error');
    return;
  }
  
  try {
    // Create FormData
    const formData = new FormData();
    formData.append('profileImage', file);
    
    // Upload image
    const response = await apiService.uploadProfileImage(formData);
    
    // Update state with new image URL
    state.userProfile.profileImage = response.data.profileImageUrl;
    
    // Update UI
    updateProfileDisplay();
    showToast('Profile Picture Updated', 'Your profile picture has been successfully updated', 'success');
  } catch (error) {
    showToast('Upload Failed', error.message || 'An error occurred while uploading your profile picture', 'error');
  }
}

async function handlePasswordChange(event) {
  event.preventDefault();
  
  const currentPassword = document.getElementById('current-password').value;
  const newPassword = document.getElementById('new-password').value;
  const confirmPassword = document.getElementById('confirm-password').value;
  
  // Validation
  if (!currentPassword || !newPassword || !confirmPassword) {
    showToast('Missing Fields', 'Please fill in all password fields', 'error');
    return;
  }
  
  if (newPassword !== confirmPassword) {
    showToast('Passwords Don\'t Match', 'New password and confirmation password must match', 'error');
    return;
  }
  
  if (newPassword.length < 8) {
    showToast('Password Too Short', 'New password must be at least 8 characters', 'error');
    return;
  }
  
  try {
    // Call API to change password
    await apiService.changePassword(currentPassword, newPassword);
    
    // Show success message
    showToast('Password Updated', 'Your password has been successfully changed', 'success');
    
    // Reset form
    elements.passwordForm.reset();
  } catch (error) {
    showToast('Password Change Failed', error.message || 'An error occurred while changing your password', 'error');
  }
}

async function handleSignOut() {
  try {
    // Call API to logout
    await apiService.logout();
    
    // Clear stored data
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Show toast message
    showToast('Signed Out', 'You have been signed out successfully', 'info');
    
    // Redirect to login page
    setTimeout(() => {
      window.location.href = '/Login-page.html';
    }, 1500);
  } catch (error) {
    // Even if API fails, force logout on client side
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    showToast('Signed Out', 'You have been signed out successfully', 'info');
    
    setTimeout(() => {
      window.location.href = '/Login-page.html';
    }, 1500);
  }
}

// Initialize Application
async function initializeApp() {
  try {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (!token) {
      // Redirect to login if no token
      window.location.href = '/Login-page.html';
      return;
    }
    
    // Fetch user profile
    const profileResponse = await apiService.getProfile();
    
    // Update state with user data
    state.userProfile = {
      fullName: profileResponse.data.fullName,
      email: profileResponse.data.email,
      program: profileResponse.data.program,
      profileImage: profileResponse.data.profileImageUrl
    };
    
    // Set up event listeners
    elements.signInBtn.addEventListener('click', handleSignIn);
    elements.submitReasonBtn.addEventListener('click', submitReason);
    elements.viewHistoryBtn.addEventListener('click', toggleHistory);
    elements.downloadBtn.addEventListener('click', downloadHistory);
    elements.profileUpload.addEventListener('change', handleProfileImageUpload);
    elements.passwordForm.addEventListener('submit', handlePasswordChange);
    
    // Navigation event listeners
    elements.dashboardMenu.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('dashboard');
    });
    
    elements.profileMenu.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('profile');
    });
    
    elements.signoutMenu.addEventListener('click', (e) => {
      e.preventDefault();
      handleSignOut();
    });
    
    // Mobile menu toggle
    elements.menuToggle.addEventListener('click', () => {
      toggleSidebar(true);
    });
    
    elements.sidebarOverlay.addEventListener('click', () => {
      toggleSidebar(false);
    });
    
    // Initialize UI
    updateCurrentTime();
    updateProfileDisplay();
    
    // Update time every second
    setInterval(updateCurrentTime, 1000);
    
    // Show attendance reminder after 10 seconds
    setTimeout(() => {
      const now = new Date();
      if (!state.hasSignedIn && (now.getHours() >= 9 && now.getMinutes() >= 10)) {
        showToast('Attendance Reminder', '⏰ You haven\'t signed in yet. Please sign in.', 'warning');
      }
    }, 10000);
    
    // Handle responsive behavior
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        // Reset sidebar on desktop
        elements.sidebar.classList.remove('open');
        elements.sidebarOverlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
    
    // Accessibility improvements
    document.addEventListener('keydown', (e) => {
      // Close sidebar with Escape key
      if (e.key === 'Escape' && elements.sidebar.classList.contains('open')) {
        toggleSidebar(false);
      }
    });
  } catch (error) {
    showToast('Initialization Error', error.message || 'An error occurred while initializing the application', 'error');
  }
}

// Initialize the application when DOM is fully loaded
document.addEventListener('DOMContentLoaded', initializeApp);
