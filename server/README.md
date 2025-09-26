# Capatici Sign-In System Backend

This is the backend implementation for the Capatici Sign-In System, a digital attendance tracking application. The backend is built with Node.js and Express, using Supabase as the database.

## Features

- User authentication (login, registration, password change)
- Attendance tracking (sign-in, late reason submission)
- Profile management (view/update profile, upload profile image)
- Admin dashboard (view all users, attendance statistics, generate QR codes)
- Attendance history and reporting

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Supabase account

### Installation

1. Clone this repository
2. Navigate to the backend directory
3. Install dependencies:
   ```
   npm install
   ```
4. Create a `.env` file in the root directory with the following variables:
   ```
   SUPABASE_URL=your_supabase_url
   SUPABASE_KEY=your_supabase_anon_key
   PORT=3000
   NODE_ENV=development
   JWT_SECRET=your_jwt_secret
   SIGN_IN_CUTOFF_HOUR=9
   SIGN_IN_CUTOFF_MINUTE=15
   ```

### Supabase Setup

Before running the application, you need to set up the following tables in your Supabase project:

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

### Running the Application

Start the development server:
```
npm run dev
```

For production:
```
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/change-password` - Change password (protected)

### User Profile
- `GET /api/profile` - Get current user profile (protected)
- `PUT /api/profile` - Update user profile (protected)
- `POST /api/profile/upload-image` - Upload profile image (protected)

### Attendance
- `POST /api/attendance/sign-in` - Sign in for the day (protected)
- `POST /api/attendance/submit-reason` - Submit reason for being late (protected)
- `GET /api/attendance/history` - Get user's attendance history (protected)
- `GET /api/attendance/download` - Download attendance history as CSV (protected)

### Admin
- `GET /api/admin/users` - Get all users (admin only)
- `GET /api/admin/attendance` - Get all attendance records (admin only)
- `GET /api/admin/stats` - Get attendance statistics (admin only)
- `POST /api/admin/generate-qr` - Generate QR code for attendance (admin only)

## Integration with Frontend

To integrate this backend with the existing frontend:

1. Update the frontend API calls to point to these endpoints
2. Replace hardcoded authentication with the login/register endpoints
3. Update the attendance sign-in functionality to use the sign-in endpoint
4. Modify profile management to use the profile endpoints
5. Update the admin dashboard to use the admin endpoints

## Testing

Refer to the `testing_plan.md` file for detailed testing instructions.
