// Supabase client configuration
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

// Import from the shared config file
const supabaseConfig = require('../../../supabase-config.js');

const supabaseUrl = process.env.SUPABASE_URL || supabaseConfig.supabaseUrl;
const supabaseKey = process.env.SUPABASE_KEY || supabaseConfig.supabaseAnonKey;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials. Please check your .env file.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);
module.exports = supabase;
