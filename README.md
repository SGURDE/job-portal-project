## Job Portal - Complete Full-Stack Application

A complete job portal application similar to Naukri/LinkedIn built with React.js, Node.js, Express.js, and MongoDB.

## Features

### Authentication
- User registration and login
- Two user roles: **JOB_SEEKER** and **RECRUITER**
- JWT-based authentication
- Protected routes
- Token stored in localStorage

### Recruiter Dashboard
- Add new job postings (title, company, location, salary, description, skills)
- View all jobs posted by the recruiter
- Edit existing jobs
- Delete jobs
- View applicants for each job
- Update application status (Accept/Reject)

### Job Seeker Dashboard
- Browse all available jobs
- Search jobs by title or company
- Filter jobs by location and skills
- Apply for jobs (one application per job)
- View all applied jobs with status

### Backend API
- `/api/auth/register` - User registration
- `/api/auth/login` - User login
- `/api/auth/me` - Get current user
- `/api/jobs` - Get all jobs (with search/filter)
- `/api/jobs/:id` - Get single job
- `/api/jobs` (POST) - Create job (recruiter only)
- `/api/jobs/my/jobs` - Get recruiter's jobs
- `/api/jobs/:id` (PUT) - Update job (recruiter only)
- `/api/jobs/:id` (DELETE) - Delete job (recruiter only)
- `/api/jobs/:id/applicants` - Get applicants for a job (recruiter only)
- `/api/applications/apply/:jobId` - Apply for a job (job seeker only)
- `/api/applications/my` - Get my applications (job seeker only)
- `/api/applications/:applicationId/status` - Update application status (recruiter only)

## Tech Stack

### Frontend
- React.js 19
- React Router DOM
- Axios
- Context API (AuthContext)
- Tailwind CSS
- Responsive UI

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcrypt for password hashing
- dotenv for environment variables

## Project Structure

```
job-portal/
├── server/
│   ├── models/
│   │   ├── User.js
│   │   ├── Job.js
│   │   └── Application.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── jobController.js
│   │   └── applicationController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── jobRoutes.js
│   │   └── applicationRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── client/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   └── recruiter/
    │   │       ├── AddJobModal.jsx
    │   │       ├── EditJobModal.jsx
    │   │       └── ApplicantsModal.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── auth/
    │   │   │   ├── Login.jsx
    │   │   │   └── Register.jsx
    │   │   ├── recruiter/
    │   │   │   └── RecruiterDashboard.jsx
    │   │   └── jobseeker/
    │   │       ├── JobsDashboard.jsx
    │   │       └── MyApplications.jsx
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── services/
    │   │   ├── api.js
    │   │   ├── authApi.js
    │   │   ├── jobApi.js
    │   │   └── applicationApi.js
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd job-portal/server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `server` directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your MongoDB connection string:
```env
MONGO_URI=mongodb://localhost:27017/jobportal
# OR for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/jobportal

JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

5. Start the backend server:
```bash
npm start
# OR for development with auto-reload:
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd job-portal/client
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Database Models

### User Model
- `name` (String, required)
- `email` (String, required, unique)
- `password` (String, required, hashed with bcrypt)
- `role` (String, enum: "JOB_SEEKER" or "RECRUITER", required)
- `timestamps` (createdAt, updatedAt)

### Job Model
- `title` (String, required)
- `company` (String, required)
- `location` (String, required)
- `salary` (String, required)
- `description` (String, required)
- `skills` (Array of Strings)
- `recruiter` (ObjectId, reference to User, required)
- `timestamps` (createdAt, updatedAt)

### Application Model
- `job` (ObjectId, reference to Job, required)
- `applicant` (ObjectId, reference to User, required)
- `status` (String, enum: "PENDING", "ACCEPTED", "REJECTED", default: "PENDING")
- `timestamps` (createdAt, updatedAt)
- Unique index on (job, applicant) to prevent duplicate applications

## Sample API Testing Data

### Register a Recruiter
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Recruiter",
  "email": "recruiter@example.com",
  "password": "password123",
  "role": "RECRUITER"
}
```

### Register a Job Seeker
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Jane Seeker",
  "email": "seeker@example.com",
  "password": "password123",
  "role": "JOB_SEEKER"
}
```

### Login
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "recruiter@example.com",
  "password": "password123"
}
```

### Create a Job (Recruiter only)
```bash
POST http://localhost:5000/api/jobs
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "Senior Full Stack Developer",
  "company": "Tech Corp",
  "location": "San Francisco, CA",
  "salary": "$100,000 - $150,000",
  "description": "We are looking for an experienced full-stack developer...",
  "skills": "React, Node.js, MongoDB, Express"
}
```

### Apply for a Job (Job Seeker only)
```bash
POST http://localhost:5000/api/applications/apply/JOB_ID
Authorization: Bearer YOUR_JWT_TOKEN
```

## Error Handling

The application includes comprehensive error handling:
- Validation errors for forms
- Duplicate email detection
- Duplicate application prevention
- Invalid token handling
- Role-based access control
- 404 errors for missing resources
- 403 errors for unauthorized access

## Security Features

- Passwords are hashed using bcrypt (10 rounds)
- JWT tokens for authentication
- Protected routes with role-based access
- Input validation on both frontend and backend
- CORS configuration
- Environment variables for sensitive data

## Running the Application

1. **Start MongoDB** (if using local MongoDB):
```bash
mongod
```

2. **Start Backend Server**:
```bash
cd job-portal/server
npm start
```

3. **Start Frontend Server** (in a new terminal):
```bash
cd job-portal/client
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

## Development Notes

- The frontend automatically redirects to login if token is invalid
- Tokens are stored in localStorage
- All API calls include the JWT token in the Authorization header
- The application uses Tailwind CSS for styling
- Responsive design works on mobile and desktop

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running (for local installation)
- Check your MongoDB connection string in `.env`
- Verify network access for MongoDB Atlas

### Port Already in Use
- Change the PORT in `.env` file
- Or kill the process using the port

### CORS Errors
- Ensure backend CORS is configured for `http://localhost:3000`
- Check that both servers are running

### Token Errors
- Clear localStorage and login again
- Check JWT_SECRET in `.env` matches

## License

This project demonstrates a complete full-stack job portal application.









