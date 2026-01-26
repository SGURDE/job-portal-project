# Quick Setup Guide

## Step-by-Step Setup

### 1. Backend Setup

```bash
# Navigate to server directory
cd job-portal/server

# Install dependencies
npm install

# Create .env file (copy the content below)
# Create a file named .env in the server directory with:
MONGO_URI=mongodb://localhost:27017/jobportal
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development

# Start the server
npm start
# OR for development with auto-reload:
npm run dev
```

### 2. Frontend Setup

```bash
# Navigate to client directory (in a new terminal)
cd job-portal/client

# Install dependencies
npm install

# Start the frontend
npm start
```

### 3. MongoDB Setup

**Option A: Local MongoDB**
- Install MongoDB locally
- Start MongoDB service: `mongod`
- Use connection string: `mongodb://localhost:27017/jobportal`

**Option B: MongoDB Atlas (Cloud)**
- Create a free account at https://www.mongodb.com/cloud/atlas
- Create a cluster
- Get your connection string
- Update MONGO_URI in .env file

### 4. Test the Application

1. Open http://localhost:3000 in your browser
2. Register as a Recruiter
3. Register as a Job Seeker (use a different email)
4. Login and test the features

## Sample Test Accounts

### Recruiter Account
- Email: recruiter@test.com
- Password: password123
- Role: RECRUITER

### Job Seeker Account
- Email: seeker@test.com
- Password: password123
- Role: JOB_SEEKER

## Common Issues

### Port 5000 already in use
- Change PORT in .env file to another port (e.g., 5001)
- Update frontend API baseURL in `client/src/services/api.js` if needed

### MongoDB connection failed
- Check if MongoDB is running
- Verify connection string in .env
- For Atlas: Check IP whitelist and credentials

### CORS errors
- Ensure backend is running on port 5000
- Check CORS configuration in server.js

### Module not found errors
- Run `npm install` in both server and client directories
- Delete node_modules and package-lock.json, then reinstall

## API Endpoints Summary

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user (protected)

### Jobs
- GET `/api/jobs` - Get all jobs (with search/filter)
- GET `/api/jobs/:id` - Get single job
- POST `/api/jobs` - Create job (recruiter only)
- GET `/api/jobs/my/jobs` - Get my jobs (recruiter only)
- PUT `/api/jobs/:id` - Update job (recruiter only)
- DELETE `/api/jobs/:id` - Delete job (recruiter only)
- GET `/api/jobs/:id/applicants` - Get applicants (recruiter only)

### Applications
- POST `/api/applications/apply/:jobId` - Apply for job (job seeker only)
- GET `/api/applications/my` - Get my applications (job seeker only)
- PUT `/api/applications/:applicationId/status` - Update status (recruiter only)

## Next Steps

1. Create your first recruiter account
2. Post a job
3. Create a job seeker account
4. Apply for the job
5. View applicants as recruiter
6. Update application status

Enjoy building with the Job Portal! 🚀









