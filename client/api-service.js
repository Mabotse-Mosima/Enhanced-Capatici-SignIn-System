// Shared API service for frontend
// This file handles all HTTP requests to the backend

class ApiService {
  constructor() {
    // Base URL for API requests - adjust for production/development
    this.baseUrl = '/api';
  }

  // Helper method for fetch requests
  async fetchRequest(endpoint, options = {}) {
    try {
      // Get token from localStorage if available
      const token = localStorage.getItem('token');
      
      // Set default headers
      const headers = {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
        ...options.headers
      };
      
      // Prepare request options
      const requestOptions = {
        ...options,
        headers
      };
      
      // Make the request
      const response = await fetch(`${this.baseUrl}${endpoint}`, requestOptions);
      
      // Parse JSON response
      const data = await response.json();
      
      // Check if request was successful
      if (!response.ok) {
        throw new Error(data.message || 'An error occurred');
      }
      
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Authentication methods
  async login(email, password) {
    return this.fetchRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  }

  async register(email, password, fullName, program) {
    return this.fetchRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, fullName, program })
    });
  }

  async logout() {
    return this.fetchRequest('/auth/logout', {
      method: 'POST'
    });
  }

  async changePassword(currentPassword, newPassword) {
    return this.fetchRequest('/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword })
    });
  }

  // Profile methods
  async getProfile() {
    return this.fetchRequest('/profile');
  }

  async updateProfile(fullName, program) {
    return this.fetchRequest('/profile', {
      method: 'PUT',
      body: JSON.stringify({ fullName, program })
    });
  }

  async uploadProfileImage(formData) {
    // Note: Don't set Content-Type header for multipart/form-data
    return this.fetchRequest('/profile/image', {
      method: 'POST',
      headers: {},
      body: formData
    });
  }

  // Attendance methods
  async signIn() {
    return this.fetchRequest('/attendance/signin', {
      method: 'POST'
    });
  }

  async submitReason(reason) {
    return this.fetchRequest('/attendance/reason', {
      method: 'POST',
      body: JSON.stringify({ reason })
    });
  }

  async getAttendanceHistory() {
    return this.fetchRequest('/attendance/history');
  }

  // Admin methods
  async getUsers() {
    return this.fetchRequest('/admin/users');
  }

  async getAllAttendance(date, program) {
    let queryParams = '';
    if (date || program) {
      queryParams = '?';
      if (date) queryParams += `date=${date}`;
      if (date && program) queryParams += '&';
      if (program) queryParams += `program=${program}`;
    }
    return this.fetchRequest(`/admin/attendance${queryParams}`);
  }

  async getAttendanceStats(date, program) {
    let queryParams = '';
    if (date || program) {
      queryParams = '?';
      if (date) queryParams += `date=${date}`;
      if (date && program) queryParams += '&';
      if (program) queryParams += `program=${program}`;
    }
    return this.fetchRequest(`/admin/stats${queryParams}`);
  }

  async generateQR(program) {
    return this.fetchRequest('/admin/qr', {
      method: 'POST',
      body: JSON.stringify({ program })
    });
  }
}

// Create and export a singleton instance
const apiService = new ApiService();
