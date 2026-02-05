# Mini Social Post Application

A full-stack social media application built with React.js, Node.js/Express, and MongoDB.

## Features

- **User Authentication**: Register and login with JWT-based authentication
- **Posts**: Create, read, update, and delete posts
- **Likes**: Like/unlike posts
- **Comments**: Add and delete comments on posts
- **Pagination**: Paginated posts feed

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose ODM)
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React.js
- React Router for navigation
- Axios for API calls
- Plain CSS (no frameworks)

## Project Structure

```
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Post.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── posts.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── PostForm.js
│   │   │   ├── PostCard.js
│   │   │   └── CommentSection.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   └── Register.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   ├── index.css
│   │   │   ├── App.css
│   │   │   ├── Navbar.css
│   │   │   ├── Auth.css
│   │   │   ├── Home.css
│   │   │   ├── PostForm.css
│   │   │   ├── PostCard.css
│   │   │   └── CommentSection.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account (free tier works)

### Step 1: Set up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas/database)
2. Create a free account or log in
3. Create a new cluster (free M0 tier)
4. Click "Connect" on your cluster
5. Choose "Connect your application"
6. Copy the connection string (it looks like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/`)
7. Replace `<password>` with your database user password
8. Add your database name at the end: `mongodb+srv://...mongodb.net/social-post-app`

### Step 2: Set up the Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file with your values:
# PORT=5000
# MONGODB_URI=your_mongodb_connection_string
# JWT_SECRET=your_secret_key_here

# Start the server
npm run dev
```

The backend will run on http://localhost:5000

### Step 3: Set up the Frontend

```bash
# Open a new terminal
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the React app
npm start
```

The frontend will run on http://localhost:3000

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user (protected) |

### Posts
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/posts` | Get all posts (with pagination) |
| GET | `/api/posts/:id` | Get single post |
| POST | `/api/posts` | Create post (protected) |
| PUT | `/api/posts/:id` | Update post (protected, owner only) |
| DELETE | `/api/posts/:id` | Delete post (protected, owner only) |
| POST | `/api/posts/:id/like` | Like/unlike post (protected) |
| POST | `/api/posts/:id/comments` | Add comment (protected) |
| DELETE | `/api/posts/:id/comments/:commentId` | Delete comment (protected, owner only) |

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/social-post-app
JWT_SECRET=your-super-secret-jwt-key
```

### Frontend (optional)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Testing the Application

1. Start both backend and frontend servers
2. Open http://localhost:3000 in your browser
3. Register a new account
4. Create a post
5. Like posts and add comments
6. Test editing and deleting your own posts/comments

## Deployment Notes

### Backend Deployment (e.g., Render, Railway, Heroku)
- Set environment variables in your hosting platform
- Ensure MONGODB_URI points to your Atlas cluster
- Set a strong JWT_SECRET

### Frontend Deployment (e.g., Vercel, Netlify)
- Set REACT_APP_API_URL to your deployed backend URL
- Build command: `npm run build`
- Output directory: `build`

## Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT-based authentication with 7-day expiration
- Protected routes requiring authentication
- Owner-only actions for edit/delete operations
- Input validation and sanitization

## License

MIT
