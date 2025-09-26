// create-initial-users.js
require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

// Get Supabase credentials from environment variables
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials. Please check your .env file.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function createUsers() {
  console.log('Creating initial users...');
  
  // Create admin user
  console.log('Creating admin user...');
  const { data: adminData, error: adminError } = await supabase.auth.signUp({
    email: 'admin@capaacity.org.za',
    password: 'Password',
    options: {
      data: {
        full_name: 'Admin User',
        program: 'Administration',
        role: 'admin'
      }
    }
  });
  
  if (adminError) {
    console.error('Error creating admin user:', adminError.message);
  } else {
    console.log('Admin user created successfully:', adminData.user.id);
  }
  
  // Create candidate user
  console.log('Creating candidate user...');
  const { data: candidateData, error: candidateError } = await supabase.auth.signUp({
    email: 'mabotse@capaciti.org.za',
    password: 'Password',
    options: {
      data: {
        full_name: 'Mabotse Candidate',
        program: 'Web Development',
        role: 'candidate'
      }
    }
  });
  
  if (candidateError) {
    console.error('Error creating candidate user:', candidateError.message);
  } else {
    console.log('Candidate user created successfully:', candidateData.user.id);
  }
  
  console.log('User creation process completed.');
  process.exit(0);
}

createUsers();
