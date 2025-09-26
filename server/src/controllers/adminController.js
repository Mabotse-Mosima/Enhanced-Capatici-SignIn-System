// Admin controller
const supabase = require('../config/supabase');
const { getFormattedDate } = require('../utils/dateTime');
const QRCode = require('qrcode');
const path = require('path');
const fs = require('fs');

// Get all users (admin only)
const getUsers = async (req, res) => {
  try {
    // Get all users from database
    const { data: users, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Get users error:', error);
      return res.status(400).json({
        success: false,
        message: 'Error fetching users'
      });
    }
    
    return res.status(200).json({
      success: true,
      data: users
    });
  } catch (error) {
    console.error('Get users error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error fetching users'
    });
  }
};

// Get all attendance records (admin only)
const getAllAttendance = async (req, res) => {
  try {
    const { date, program } = req.query;
    
    // Build query
    let query = supabase
      .from('attendance_records')
      .select(`
        *,
        users:user_id (
          id,
          email,
          full_name,
          program
        )
      `);
    
    // Add filters if provided
    if (date) {
      query = query.eq('date', date);
    }
    
    if (program) {
      query = query.eq('users.program', program);
    }
    
    // Execute query
    const { data: records, error } = await query.order('date', { ascending: false });
    
    if (error) {
      console.error('Get all attendance error:', error);
      return res.status(400).json({
        success: false,
        message: 'Error fetching attendance records'
      });
    }
    
    return res.status(200).json({
      success: true,
      data: records
    });
  } catch (error) {
    console.error('Get all attendance error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error fetching attendance records'
    });
  }
};

// Get attendance statistics (admin only)
const getStats = async (req, res) => {
  try {
    const { date, program } = req.query;
    const today = date || getFormattedDate();
    
    // Get total users count
    let userQuery = supabase
      .from('users')
      .select('id', { count: 'exact' });
    
    if (program) {
      userQuery = userQuery.eq('program', program);
    }
    
    const { count: totalUsers, error: userError } = await userQuery;
    
    if (userError) {
      console.error('Get stats user count error:', userError);
      return res.status(400).json({
        success: false,
        message: 'Error fetching user statistics'
      });
    }
    
    // Get attendance counts for today
    let attendanceQuery = supabase
      .from('attendance_records')
      .select(`
        id,
        status,
        users:user_id (
          program
        )
      `)
      .eq('date', today);
    
    if (program) {
      attendanceQuery = attendanceQuery.eq('users.program', program);
    }
    
    const { data: attendanceRecords, error: attendanceError } = await attendanceQuery;
    
    if (attendanceError) {
      console.error('Get stats attendance error:', attendanceError);
      return res.status(400).json({
        success: false,
        message: 'Error fetching attendance statistics'
      });
    }
    
    // Calculate statistics
    const presentCount = attendanceRecords.filter(record => record.status === 'Present').length;
    const lateCount = attendanceRecords.filter(record => record.status === 'Late').length;
    const absentCount = totalUsers - (presentCount + lateCount);
    
    return res.status(200).json({
      success: true,
      data: {
        date: today,
        totalUsers,
        presentCount,
        lateCount,
        absentCount,
        presentPercentage: totalUsers > 0 ? (presentCount / totalUsers) * 100 : 0,
        latePercentage: totalUsers > 0 ? (lateCount / totalUsers) * 100 : 0,
        absentPercentage: totalUsers > 0 ? (absentCount / totalUsers) * 100 : 0
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error fetching attendance statistics'
    });
  }
};

// Generate QR code for attendance
const generateQR = async (req, res) => {
  try {
    const { program } = req.body;
    
    // Create QR code data
    const qrData = {
      type: 'attendance',
      date: getFormattedDate(),
      program: program || 'all',
      generated: new Date().toISOString(),
      admin: req.user.id
    };
    
    // Convert to JSON string
    const qrContent = JSON.stringify(qrData);
    
    // Create directory for QR codes if it doesn't exist
    const qrDir = path.join(__dirname, '../../public/qrcodes');
    if (!fs.existsSync(qrDir)) {
      fs.mkdirSync(qrDir, { recursive: true });
    }
    
    // Generate unique filename
    const filename = `qr_${Date.now()}.png`;
    const filePath = path.join(qrDir, filename);
    const publicPath = `/qrcodes/${filename}`;
    
    // Generate QR code
    await QRCode.toFile(filePath, qrContent, {
      errorCorrectionLevel: 'H',
      margin: 1,
      width: 300
    });
    
    return res.status(200).json({
      success: true,
      message: 'QR code generated successfully',
      data: {
        qrUrl: publicPath,
        qrData
      }
    });
  } catch (error) {
    console.error('Generate QR error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error generating QR code'
    });
  }
};

module.exports = {
  getUsers,
  getAllAttendance,
  getStats,
  generateQR
};
