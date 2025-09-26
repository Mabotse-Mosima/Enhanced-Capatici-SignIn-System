# Capatici Sign-In System Backend Testing

## Setup for Testing

1. Create a `.env` file in the backend directory with the following content:
```
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_anon_key
PORT=3000
NODE_ENV=development
JWT_SECRET=your_jwt_secret
SIGN_IN_CUTOFF_HOUR=9
SIGN_IN_CUTOFF_MINUTE=15
```

2. Install QRCode package which is used in the admin controller:
```
npm install qrcode
```

## Test Cases

### Authentication Tests
- [ ] User Registration
- [ ] User Login
- [ ] Password Change
- [ ] Logout

### Profile Management Tests
- [ ] Get User Profile
- [ ] Update Profile Information
- [ ] Upload Profile Image

### Attendance Management Tests
- [ ] Sign In for the Day
- [ ] Submit Late Reason
- [ ] Get Attendance History
- [ ] Download Attendance History as CSV

### Admin Functionality Tests
- [ ] Get All Users
- [ ] Get All Attendance Records
- [ ] Get Attendance Statistics
- [ ] Generate QR Code for Attendance

## Supabase Database Setup

Before testing, ensure the following tables are created in Supabase:

1. `users` table with fields:
   - id (UUID, primary key)
   - email (string)
   - full_name (string)
   - program (string)
   - role (string)
   - profile_image_url (string, nullable)
   - created_at (timestamp)
   - updated_at (timestamp)

2. `attendance_records` table with fields:
   - id (UUID, primary key)
   - user_id (UUID, foreign key to users.id)
   - date (date)
   - time (time)
   - status (string)
   - reason (string, nullable)
   - created_at (timestamp)
   - updated_at (timestamp)

## Testing Tools
- Postman or cURL for API testing
- Browser for testing file uploads and downloads
