// Profile controller
const supabase = require('../config/supabase');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Get current user profile
const getProfile = async (req, res) => {
  try {
    const user = req.user;
    
    // Get additional profile data from database if needed
    const { data: profileData, error: profileError } = await supabase
      .from('users')
      .select('profile_image_url')
      .eq('id', user.id)
      .single();
    
    if (profileError && profileError.code !== 'PGRST116') {
      console.error('Profile fetch error:', profileError);
      return res.status(400).json({
        success: false,
        message: 'Error fetching profile data'
      });
    }
    
    // Return user profile data
    return res.status(200).json({
      success: true,
      data: {
        id: user.id,
        email: user.email,
        fullName: user.user_metadata.full_name,
        program: user.user_metadata.program,
        role: user.user_metadata.role,
        profileImageUrl: profileData?.profile_image_url || null
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error fetching profile'
    });
  }
};

// Update user profile
const updateProfile = async (req, res) => {
  try {
    const { fullName, program } = req.body;
    const user = req.user;
    
    // Validate input
    if (!fullName) {
      return res.status(400).json({
        success: false,
        message: 'Full name is required'
      });
    }
    
    // Update user metadata in Supabase Auth
    const { error: updateError } = await supabase.auth.updateUser({
      data: {
        full_name: fullName,
        program: program || user.user_metadata.program
      }
    });
    
    if (updateError) {
      return res.status(400).json({
        success: false,
        message: updateError.message
      });
    }
    
    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        fullName,
        program: program || user.user_metadata.program
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error updating profile'
    });
  }
};

// Configure storage for profile images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../../public/uploads');
    // Create directory if it doesn't exist
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Create unique filename with user ID and timestamp
    const userId = req.user.id;
    const timestamp = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `profile_${userId}_${timestamp}${ext}`);
  }
});

// File filter for image uploads
const fileFilter = (req, file, cb) => {
  // Accept only image files
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed'), false);
  }
};

// Configure multer upload
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
}).single('profileImage');

// Upload profile image
const uploadProfileImage = async (req, res) => {
  try {
    // Handle file upload
    upload(req, res, async (err) => {
      if (err) {
        return res.status(400).json({
          success: false,
          message: err.message
        });
      }
      
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'No file uploaded'
        });
      }
      
      const user = req.user;
      const filePath = `/uploads/${path.basename(req.file.path)}`;
      
      // Update profile image URL in database
      const { error: updateError } = await supabase
        .from('users')
        .update({ profile_image_url: filePath })
        .eq('id', user.id);
      
      if (updateError) {
        console.error('Profile image update error:', updateError);
        return res.status(400).json({
          success: false,
          message: 'Error updating profile image'
        });
      }
      
      return res.status(200).json({
        success: true,
        message: 'Profile image uploaded successfully',
        data: {
          profileImageUrl: filePath
        }
      });
    });
  } catch (error) {
    console.error('Upload profile image error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error uploading profile image'
    });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  uploadProfileImage
};
