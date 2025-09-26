// create-users.js
require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

// Get Supabase credentials from environment variables
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

console.log('Supabase URL:', supabaseUrl ? 'Found' : 'Missing');
console.log('Supabase Key:', supabaseKey ? 'Found' : 'Missing');

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials. Please check your .env file.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function createUsers() {
  console.log('Creating initial users...');
  
  try {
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
      console.error('Full error:', JSON.stringify(adminError, null, 2));
    } else {
      console.log('Admin user created successfully:', adminData.user.id);
      
      // Update user role in the database directly as a backup
      const { error: updateError } = await supabase
        .from('users')
        .upsert({
          id: adminData.user.id,
          email: 'admin@capaacity.org.za',
          full_name: 'Admin User',
          program: 'Administration',
          role: 'admin',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        });
        
      if (updateError) {
        console.error('Error updating admin in users table:', updateError.message);
      } else {
        console.log('Admin user added to users table');
      }
    }
  } catch (e) {
    console.error('Unexpected error creating admin:', e);
  }
  
  try {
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
      console.error('Full error:', JSON.stringify(candidateError, null, 2));
    } else {
      console.log('Candidate user created successfully:', candidateData.user.id);
      
      // Update user role in the database directly as a backup
      const { error: updateError } = await supabase
        .from('users')
        .upsert({
          id: candidateData.user.id,
          email: 'mabotse@capaciti.org.za',
          full_name: 'Mabotse Candidate',
          program: 'Web Development',
          role: 'candidate',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        });
        
      if (updateError) {
        console.error('Error updating candidate in users table:', updateError.message);
      } else {
        console.log('Candidate user added to users table');
      }
    }
  } catch (e) {
    console.error('Unexpected error creating candidate:', e);
  }
  
  console.log('User creation process completed.');
}

createUsers();
