// Date/time utility functions
const getFormattedDate = () => {
  const now = new Date();
  return now.toISOString().split('T')[0]; // YYYY-MM-DD
};

const getFormattedTime = () => {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const isLate = () => {
  const now = new Date();
  const cutoffHour = parseInt(process.env.SIGN_IN_CUTOFF_HOUR || 9);
  const cutoffMinute = parseInt(process.env.SIGN_IN_CUTOFF_MINUTE || 15);
  
  return now.getHours() > cutoffHour || 
         (now.getHours() === cutoffHour && now.getMinutes() >= cutoffMinute);
};

module.exports = {
  getFormattedDate,
  getFormattedTime,
  isLate
};
