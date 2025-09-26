// CSV generation utilities
const createCsvContent = (data, fields) => {
  // Create header row
  let csvContent = fields.join(',') + '\n';
  
  // Add data rows
  data.forEach(item => {
    const row = fields.map(field => {
      // Handle fields that might contain commas by wrapping in quotes
      const value = item[field] || '';
      return typeof value === 'string' && value.includes(',') 
        ? `"${value}"` 
        : value;
    }).join(',');
    
    csvContent += row + '\n';
  });
  
  return csvContent;
};

const generateAttendanceCsv = (attendanceRecords) => {
  const fields = ['date', 'time', 'status', 'reason'];
  return createCsvContent(attendanceRecords, fields);
};

module.exports = {
  createCsvContent,
  generateAttendanceCsv
};
