// In the register function of authController.js, replace the admin check with:
// Check if this is the first user or if the requester is an admin
const { data: existingUsers, error: countError } = await supabase
  .from('users')
  .select('id', { count: 'exact', head: true });

const isFirstUser = !countError && existingUsers.length === 0;

if (!isFirstUser && (!user || user.user_metadata.role !== 'admin')) {
  return res.status(403).json({
    success: false,
    message: 'Only administrators can register new users'
  });
}

// Then continue with the rest of the registration logic...


// Updated Authentication controller with admin-only registration
const supabase = require('../config/supabase');
const { getFormattedDate, getFormattedTime } = require('../utils/dateTime');

// Register a new user (admin only)
const register = async (req, res) => {
  try {
    // Check if the requester is an admin
    const user = req.user;
    if (!user || user.user_metadata.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Only administrators can register new users'
      });
    }

    const { email, password, fullName, program, role } = req.body;
    
    // Validate input
    if (!email || !password || !fullName || !program) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: email, password, fullName, program'
      });
    }
    
    // Register user with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          program,
          role: role || 'candidate' // Default role for new users
        }
      }
    });
    
    if (authError) {
      return res.status(400).json({
        success: false,
        message: authError.message
      });
    }
    
    // Return success response
    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: {
          id: authData.user.id,
          email: authData.user.email,
          fullName,
          program,
          role: role || 'candidate'
        }
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error during registration'
    });
  }
};

// Login user
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }
    
    // Authenticate with Supabase
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    
    if (error) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
    
    // Return user data and token
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: data.user.id,
          email: data.user.email,
          fullName: data.user.user_metadata.full_name,
          program: data.user.user_metadata.program,
          role: data.user.user_metadata.role
        },
        token: data.session.access_token
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
};

// Logout user
const logout = async (req, res) => {
  try {
    const { error } = await supabase.auth.signOut();
    
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
    
    return res.status(200).json({
      success: true,
      message: 'Logged out successfully'
    });
  } catch (error) {
    console.error('Logout error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error during logout'
    });
  }
};

// Change password
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = req.user;
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Please provide current and new password'
      });
    }
    
    // First verify the current password
    const { error: verifyError } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: currentPassword
    });
    
    if (verifyError) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect'
      });
    }
    
    // Update the password
    const { error: updateError } = await supabase.auth.updateUser({
      password: newPassword
    });
    
    if (updateError) {
      return res.status(400).json({
        success: false,
        message: updateError.message
      });
    }
    
    return res.status(200).json({
      success: true,
      message: 'Password updated successfully'
    });
  } catch (error) {
    console.error('Change password error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error during password change'
    });
  }
};

module.exports = {
  register,
  login,
  logout,
  changePassword
};
