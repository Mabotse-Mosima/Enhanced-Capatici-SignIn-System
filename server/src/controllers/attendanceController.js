// Attendance controller
const supabase = require('../config/supabase');
const { getFormattedDate, getFormattedTime, isLate } = require('../utils/dateTime');
const { generateAttendanceCsv } = require('../utils/csv');

// Sign in for the day
const signIn = async (req, res) => {
  try {
    const user = req.user;
    const date = getFormattedDate();
    const time = getFormattedTime();
    const late = isLate();
    const status = late ? 'Late' : 'Present';
    
    // Check if user already signed in today
    const { data: existingRecord, error: checkError } = await supabase
      .from('attendance_records')
      .select('*')
      .eq('user_id', user.id)
      .eq('date', date)
      .single();
    
    if (checkError && checkError.code !== 'PGRST116') {
      console.error('Attendance check error:', checkError);
      return res.status(400).json({
        success: false,
        message: 'Error checking attendance record'
      });
    }
    
    if (existingRecord) {
      return res.status(400).json({
        success: false,
        message: 'You have already signed in for today'
      });
    }
    
    // Create new attendance record
    const { data: newRecord, error: createError } = await supabase
      .from('attendance_records')
      .insert([
        {
          user_id: user.id,
          date,
          time,
          status,
          reason: late ? 'No reason submitted' : null
        }
      ])
      .select()
      .single();
    
    if (createError) {
      console.error('Attendance creation error:', createError);
      return res.status(400).json({
        success: false,
        message: 'Error creating attendance record'
      });
    }
    
    return res.status(201).json({
      success: true,
      message: `Signed in successfully as ${status}`,
      data: {
        id: newRecord.id,
        date,
        time,
        status,
        reason: newRecord.reason,
        isLate: late
      }
    });
  } catch (error) {
    console.error('Sign in error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error during sign in'
    });
  }
};

// Submit reason for being late
const submitReason = async (req, res) => {
  try {
    const { reason } = req.body;
    const user = req.user;
    const date = getFormattedDate();
    
    if (!reason) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a reason'
      });
    }
    
    // Update attendance record with reason
    const { data: updatedRecord, error: updateError } = await supabase
      .from('attendance_records')
      .update({ reason })
      .eq('user_id', user.id)
      .eq('date', date)
      .eq('status', 'Late')
      .select()
      .single();
    
    if (updateError) {
      console.error('Reason submission error:', updateError);
      return res.status(400).json({
        success: false,
        message: 'Error submitting reason'
      });
    }
    
    if (!updatedRecord) {
      return res.status(404).json({
        success: false,
        message: 'No late attendance record found for today'
      });
    }
    
    return res.status(200).json({
      success: true,
      message: 'Reason submitted successfully',
      data: {
        id: updatedRecord.id,
        date: updatedRecord.date,
        time: updatedRecord.time,
        status: updatedRecord.status,
        reason: updatedRecord.reason
      }
    });
  } catch (error) {
    console.error('Submit reason error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error submitting reason'
    });
  }
};

// Get user's attendance history
const getHistory = async (req, res) => {
  try {
    const user = req.user;
    
    // Get attendance records for user
    const { data: records, error } = await supabase
      .from('attendance_records')
      .select('*')
      .eq('user_id', user.id)
      .order('date', { ascending: false });
    
    if (error) {
      console.error('Attendance history error:', error);
      return res.status(400).json({
        success: false,
        message: 'Error fetching attendance history'
      });
    }
    
    return res.status(200).json({
      success: true,
      data: records
    });
  } catch (error) {
    console.error('Get history error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error fetching attendance history'
    });
  }
};

// Download attendance history as CSV
const downloadHistory = async (req, res) => {
  try {
    const user = req.user;
    
    // Get attendance records for user
    const { data: records, error } = await supabase
      .from('attendance_records')
      .select('*')
      .eq('user_id', user.id)
      .order('date', { ascending: false });
    
    if (error) {
      console.error('Attendance download error:', error);
      return res.status(400).json({
        success: false,
        message: 'Error fetching attendance records'
      });
    }
    
    // Generate CSV content
    const csvContent = generateAttendanceCsv(records);
    
    // Set response headers for file download
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=attendance_history.csv');
    
    // Send CSV content
    return res.status(200).send(csvContent);
  } catch (error) {
    console.error('Download history error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error downloading attendance history'
    });
  }
};

module.exports = {
  signIn,
  submitReason,
  getHistory,
  downloadHistory
};
