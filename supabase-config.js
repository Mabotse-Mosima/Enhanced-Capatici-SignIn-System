// Shared Supabase configuration for both frontend and backend

/**
 * Database Schema Overview:
 * 
 * 1. Users Table (extends Supabase Auth)
 *    - id: UUID (Primary Key, references auth.users)
 *    - email: TEXT
 *    - full_name: TEXT
 *    - program: TEXT
 *    - role: TEXT (default: 'candidate')
 *    - profile_image_url: TEXT (optional)
 *    - created_at: TIMESTAMP
 *    - updated_at: TIMESTAMP
 * 
 * 2. Attendance Records Table
 *    - id: UUID (Primary Key)
 *    - user_id: UUID (Foreign Key to users.id)
 *    - date: TEXT (YYYY-MM-DD format)
 *    - time: TEXT (HH:MM:SS format)
 *    - status: TEXT ('Present' or 'Late')
 *    - reason: TEXT (optional, for late arrivals)
 *    - created_at: TIMESTAMP
 *    - updated_at: TIMESTAMP
 */

// Configuration values
const supabaseUrl = process.env.SUPABASE_URL || 'your_supabase_url';
const supabaseAnonKey = process.env.SUPABASE_KEY || 'your_supabase_anon_key';

// Export for CommonJS (Node.js)
module.exports = {
  supabaseUrl,
  supabaseAnonKey
};
