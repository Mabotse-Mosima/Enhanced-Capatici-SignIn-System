require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcrypt');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function createTestUsers() {
  // Create admin user
  const adminId = uuidv4();
  const adminPassword = await bcrypt.hash('Password', 10);
  
  const { error: adminError } = await supabase
    .from('users')
    .insert({
      id: adminId,
      email: 'admin@capaacity.org.za',
      full_name: 'Admin User',
      program: 'Administration',
      role: 'admin'
    });
  
  if (adminError) {
    console.error('Error creating admin:', adminError.message);
  } else {
    console.log('Admin created successfully');
  }
  
  // Create candidate user
  const candidateId = uuidv4();
  const candidatePassword = await bcrypt.hash('Password', 10);
  
  const { error: candidateError } = await supabase
    .from('users')
    .insert({
      id: candidateId,
      email: 'mabotse@capaciti.org.za',
      full_name: 'Mabotse Candidate',
      program: 'Web Development',
      role: 'candidate'
    });
  
  if (candidateError) {
    console.error('Error creating candidate:', candidateError.message);
  } else {
    console.log('Candidate created successfully');
  }
  
  // Also create a passwords table for simplified auth
  const { error: tableError } = await supabase.rpc('create_table_if_not_exists', {
    table_name: 'passwords',
    definition: `
      id UUID PRIMARY KEY REFERENCES users(id),
      password_hash TEXT NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    `
  });
  
  if (tableError) {
    console.error('Error creating passwords table:', tableError.message);
  } else {
    // Insert password records
    const { error: pwError1 } = await supabase
      .from('passwords')
      .insert({
        id: adminId,
        password_hash: adminPassword
      });
    
    const { error: pwError2 } = await supabase
      .from('passwords')
      .insert({
        id: candidateId,
        password_hash: candidatePassword
      });
    
    if (pwError1 || pwError2) {
      console.error('Error inserting passwords');
    } else {
      console.log('Passwords stored successfully');
    }
  }
}

createTestUsers();
