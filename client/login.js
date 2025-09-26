// Enhanced Login Page JavaScript with strict role-based dashboard redirection
document.addEventListener('DOMContentLoaded', () => {
  // Get form elements
  const loginForm = document.getElementById('loginForm');
  const mobileLoginForm = document.getElementById('mobileLoginForm');
  const mobileSubmitButton = document.getElementById('mobileSubmitButton');
  const mobileSpinner = document.getElementById('mobileSpinner');
  const mobileButtonText = document.getElementById('mobileButtonText');
  
  // Check if user is already logged in and redirect based on role
  const checkExistingSession = () => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        redirectBasedOnRole(user);
        return true;
      } catch (e) {
        console.error('Error parsing stored user data:', e);
        // Clear invalid data
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    return false;
  };
  
  // Redirect based on user role
  const redirectBasedOnRole = (user) => {
    if (!user || !user.role) {
      // If role is missing, force logout for security
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = "Login-page.html";
      return;
    }
    
    // Strict role-based redirection
    if (user.role === 'admin') {
      window.location.href = "AdminDashboard.html";
    } else if (user.role === 'candidate') {
      // For candidates, check if they need to go through facial capture first
      const hasCapturedFace = localStorage.getItem('faceCaptured');
      if (hasCapturedFace) {
        window.location.href = "candidate.html";
      } else {
        window.location.href = "facial-capture.html";
      }
    } else {
      // Unknown role - force logout for security
      console.error('Unknown user role:', user.role);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = "Login-page.html";
    }
  };
  
  // Check for existing session on page load
  if (checkExistingSession()) {
    return; // Stop execution if already redirected
  }
  
  // Handle desktop login form submission
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      
      if (!email || !password) {
        createToast({
          title: "Error",
          description: "Please enter both email and password",
          variant: "destructive"
        });
        return;
      }
      
      try {
        // Show loading state
        const submitButton = loginForm.querySelector('button[type="submit"]');
        const buttonText = submitButton.querySelector('.button-text');
        const spinner = submitButton.querySelector('.spinner');
        
        submitButton.disabled = true;
        spinner.style.display = 'inline-block';
        buttonText.textContent = 'Logging in...';
        
        // Call API service for login
        const response = await apiService.login(email, password);
        
        // Store token in localStorage
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        createToast({
          title: "Login Success",
          description: response.data.user.role === 'admin' 
            ? "Welcome Admin! Redirecting to dashboard..." 
            : "Welcome! Redirecting to face capture..."
        });
        
        // Redirect based on user role
        setTimeout(() => {
          redirectBasedOnRole(response.data.user);
        }, 1500);
        
      } catch (error) {
        createToast({
          title: "Login Failed",
          description: error.message || "Invalid credentials",
          variant: "destructive"
        });
        
        // Reset loading state
        const submitButton = loginForm.querySelector('button[type="submit"]');
        const buttonText = submitButton.querySelector('.button-text');
        const spinner = submitButton.querySelector('.spinner');
        
        submitButton.disabled = false;
        spinner.style.display = 'none';
        buttonText.textContent = 'Login';
      }
    });
  }
  
  // Handle mobile login form submission
  if (mobileLoginForm) {
    mobileLoginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const email = document.getElementById('mobileEmail').value;
      const password = document.getElementById('mobilePassword').value;
      
      if (!email || !password) {
        createToast({
          title: "Error",
          description: "Please enter both email and password",
          variant: "destructive"
        });
        return;
      }
      
      try {
        // Show loading state
        mobileSubmitButton.disabled = true;
        mobileSpinner.style.display = 'inline-block';
        mobileButtonText.textContent = 'Logging in...';
        
        // Call API service for login
        const response = await apiService.login(email, password);
        
        // Store token in localStorage
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        createToast({
          title: "Login Success",
          description: response.data.user.role === 'admin' 
            ? "Welcome Admin! Redirecting to dashboard..." 
            : "Welcome! Redirecting to face capture..."
        });
        
        // Redirect based on user role
        setTimeout(() => {
          redirectBasedOnRole(response.data.user);
        }, 1500);
        
      } catch (error) {
        createToast({
          title: "Login Failed",
          description: error.message || "Invalid credentials",
          variant: "destructive"
        });
        
        // Reset loading state
        mobileSubmitButton.disabled = false;
        mobileSpinner.style.display = 'none';
        mobileButtonText.textContent = 'Login';
      }
    });
  }
});
