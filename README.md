# Capaciti Signing System

A full-stack attendance tracking system with Supabase integration for authentication and data storage.

## Project Structure

```
capaciti-signing-system/
├── client/               # Frontend files
│   ├── assets/           # Images, icons, etc.
│   ├── AdminDashboard.html
│   ├── Login-page.html
│   ├── candidate.html
│   ├── facial-capture.html
│   ├── api-service.js    # Frontend API service
│   ├── candidate.js      # Candidate dashboard logic
│   ├── login.js          # Login page logic
│   └── ...
├── server/               # Backend files
│   ├── src/              # Source code
│   │   ├── config/       # Configuration files
│   │   ├── controllers/  # Route controllers
│   │   ├── middleware/   # Express middleware
│   │   ├── routes/       # API routes
│   │   ├── utils/        # Utility functions
│   │   ├── app.js        # Express app setup
│   │   └── server.js     # Server entry point
│   ├── public/           # Static files
│   ├── tests/            # Test files
│   └── package.json      # Backend dependencies
├── supabase-schema.sql   # Supabase database schema
├── supabase-config.js    # Shared Supabase configuration
└── package.json          # Root package.json
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- Supabase account and project

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd capaciti-signing-system
   ```

2. Install dependencies:
   ```
   npm run install:all
   ```

3. Configure Supabase:
   - Create a new Supabase project at https://supabase.com
   - Execute the SQL in `supabase-schema.sql` in the Supabase SQL Editor
   - Copy your Supabase URL and anon key

4. Configure environment variables:
   - Create a `.env` file in the `server` directory based on `.env.example`:
   ```
   SUPABASE_URL=your_supabase_url
   SUPABASE_KEY=your_supabase_anon_key
   PORT=3000
   NODE_ENV=development
   JWT_SECRET=your_jwt_secret
   SIGN_IN_CUTOFF_HOUR=9
   SIGN_IN_CUTOFF_MINUTE=15
   ```

### Running the Application

1. Start the backend server:
   ```
   npm run dev:server
   ```

2. Start the frontend:
   ```
   npm run dev:client
   ```

3. Or run both concurrently:
   ```
   npm run dev
   ```

4. Access the application:
   - Frontend: http://localhost:8080
   - Backend API: http://localhost:3000

## Features

- User authentication (register, login, logout)
- Attendance tracking with time-based status (Present/Late)
- Profile management
- Attendance history and reporting
- Admin dashboard for monitoring attendance
- QR code generation for attendance

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/change-password` - Change password

### Profile

- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile
- `POST /api/profile/image` - Upload profile image

### Attendance

- `POST /api/attendance/signin` - Sign in for the day
- `POST /api/attendance/reason` - Submit reason for being late
- `GET /api/attendance/history` - Get attendance history
- `GET /api/attendance/download` - Download attendance history as CSV

### Admin

- `GET /api/admin/users` - Get all users
- `GET /api/admin/attendance` - Get all attendance records
- `GET /api/admin/stats` - Get attendance statistics
- `POST /api/admin/qr` - Generate QR code for attendance

## Database Schema

### Users Table

| Column           | Type      | Description                       |
|------------------|-----------|-----------------------------------|
| id               | UUID      | Primary key, references auth.users |
| email            | TEXT      | User email                        |
| full_name        | TEXT      | User's full name                  |
| program          | TEXT      | User's program/department         |
| role             | TEXT      | User role (candidate/admin)       |
| profile_image_url| TEXT      | URL to profile image              |
| created_at       | TIMESTAMP | Creation timestamp                |
| updated_at       | TIMESTAMP | Last update timestamp             |

### Attendance Records Table

| Column           | Type      | Description                       |
|------------------|-----------|-----------------------------------|
| id               | UUID      | Primary key                       |
| user_id          | UUID      | Foreign key to users.id           |
| date             | TEXT      | Date (YYYY-MM-DD)                 |
| time             | TEXT      | Time (HH:MM:SS)                   |
| status           | TEXT      | Status (Present/Late)             |
| reason           | TEXT      | Reason for being late (optional)  |
| created_at       | TIMESTAMP | Creation timestamp                |
| updated_at       | TIMESTAMP | Last update timestamp             |

## Deployment

### Backend Deployment

1. Prepare for production:
   ```
   cd server
   npm install --production
   ```

2. Set environment variables in your hosting platform:
   - `SUPABASE_URL`
   - `SUPABASE_KEY`
   - `PORT`
   - `NODE_ENV=production`
   - `JWT_SECRET`
   - `SIGN_IN_CUTOFF_HOUR`
   - `SIGN_IN_CUTOFF_MINUTE`

3. Start the server:
   ```
   npm start
   ```

### Frontend Deployment

1. Update API base URL in `client/api-service.js` to point to your deployed backend.

2. Deploy the client directory to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).

## Testing

Run integration tests:
```
cd server
npm test
```

## License

ISC
