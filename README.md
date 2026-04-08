## Production-Ready JWT Authentication System

This project implements a full-stack JWT authentication system using React 18 (Frontend) and Node.js/Express (Backend).

## Features

• User Registration & Login: Secure password hashing with bcryptjs.
• JWT Authentication: Token-based authentication with jsonwebtoken.
• Protected Routes: Frontend route guards and backend middleware.
• Axios Interceptors: Automatic token attachment and handling of 401 (Unauthorized) responses.
• State Management: React Context API for global auth state.
• Error Handling: Clean error messages and validation.

## Project Structure

Plain Text
/
├── backend/
│   ├── controllers/      # Logic for auth (register, login)
│   ├── middleware/       # JWT verification middleware
│   ├── routes/           # API route definitions
│   ├── .env              # Environment variables
│   └── server.js         # Entry point
└── frontend/
    ├── src/
    │   ├── components/   # ProtectedRoute component
    │   ├── context/      # AuthContext for state
    │   ├── pages/        # Login and Dashboard pages
    │   ├── utils/        # Axios instance with interceptors
    │   └── App.jsx       # Routing logic
    └── ...

## Local Setup Instructions

A). Backend Setup

1. Navigate to the backend folder: cd backend
2. Install dependencies: npm install
3. Create a .env file (already provided in this project):
   PORT=5000
   JWT_SECRET=your_super_secret_jwt_key_12345
4. Start the server: npm start
   The server will run on http://localhost:5000.

B) . Frontend Setup

1. Navigate to the frontend folder: cd frontend
2. Install dependencies:npm install
3. Start the development server: npm run dev
   The app will run on http://localhost:5173.

## Deployment Steps

Backend (Render / Railway )

1. Push to GitHub: Create a repository and push the backend folder (or the whole project).

2. Render:

• Create a new "Web Service".
• Connect your GitHub repo.
• Set "Root Directory" to backend.
• Build Command: npm install.
• Start Command: node server.js.
• Environment Variables: Add JWT_SECRET and PORT.



3. Railway:

• Create a new project from GitHub repo.
• Railway will auto-detect the Node.js environment.
• Add variables in the "Variables" tab.



Frontend (Vercel)

1. Push to GitHub: Ensure your frontend folder is in the repo.

2. Vercel:

• Import your repository.
• Set "Root Directory" to frontend.
• Framework Preset: Vite.
• Build Command: npm run build.
• Output Directory: dist.

3. Update API URL:

• In frontend/src/utils/api.js, change baseURL to your deployed backend URL.
• You can use an environment variable like import.meta.env.VITE_API_URL.

## JWT Flow Explanation

1. Registration: User sends email/password -> Backend hashes password -> User saved to DB.
2. Login: User sends credentials -> Backend verifies -> Backend signs a JWT with user ID -> Token sent to Frontend.
3. Storage: Frontend receives token and stores it in localStorage.
4. Requests: Axios interceptor automatically adds Authorization: Bearer <token> to every request.
5. Verification: Backend middleware extracts token, verifies it with the secret, and attaches user data to req.user.
6. Protection: If token is missing or invalid, backend returns 401, and frontend interceptor redirects user to /login.

