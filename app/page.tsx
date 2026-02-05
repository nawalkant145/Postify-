export default function Page() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0f172a', 
      color: '#e2e8f0', 
      padding: '2rem',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ 
          fontSize: '2.5rem', 
          fontWeight: 'bold', 
          marginBottom: '1rem',
          color: '#f8fafc'
        }}>
          Mini Social Post Application
        </h1>
        <p style={{ 
          fontSize: '1.125rem', 
          color: '#94a3b8', 
          marginBottom: '2rem' 
        }}>
          3W Full Stack Internship Assignment
        </p>

        <div style={{ 
          backgroundColor: '#1e293b', 
          borderRadius: '0.5rem', 
          padding: '1.5rem',
          marginBottom: '1.5rem',
          border: '1px solid #334155'
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#f8fafc' }}>
            Tech Stack
          </h2>
          <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', color: '#cbd5e1' }}>
            <li>Frontend: React.js with React Router</li>
            <li>Backend: Node.js + Express.js</li>
            <li>Database: MongoDB with Mongoose</li>
            <li>Authentication: JWT (JSON Web Tokens)</li>
            <li>Styling: Plain CSS (No Tailwind/Bootstrap)</li>
          </ul>
        </div>

        <div style={{ 
          backgroundColor: '#1e293b', 
          borderRadius: '0.5rem', 
          padding: '1.5rem',
          marginBottom: '1.5rem',
          border: '1px solid #334155'
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#f8fafc' }}>
            Features Implemented
          </h2>
          <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', color: '#cbd5e1' }}>
            <li>User Registration and Login with JWT authentication</li>
            <li>Create, Read, Update, Delete posts (CRUD)</li>
            <li>Like/Unlike posts functionality</li>
            <li>Add comments to posts</li>
            <li>Protected routes for authenticated users</li>
            <li>Responsive design with clean UI</li>
          </ul>
        </div>

        <div style={{ 
          backgroundColor: '#1e293b', 
          borderRadius: '0.5rem', 
          padding: '1.5rem',
          marginBottom: '1.5rem',
          border: '1px solid #334155'
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#f8fafc' }}>
            How to Run Locally
          </h2>
          <ol style={{ listStyle: 'decimal', paddingLeft: '1.5rem', color: '#cbd5e1' }}>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong>Download</strong> the ZIP file using the menu (three dots) in the top right
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong>Setup MongoDB Atlas:</strong> Create a free cluster at mongodb.com/atlas
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong>Backend Setup:</strong>
              <pre style={{ 
                backgroundColor: '#0f172a', 
                padding: '0.75rem', 
                borderRadius: '0.25rem',
                marginTop: '0.5rem',
                overflow: 'auto',
                fontSize: '0.875rem'
              }}>
{`cd backend
npm install
# Create .env file with:
# MONGODB_URI=your_mongodb_connection_string
# JWT_SECRET=your_secret_key
# PORT=5000
npm run dev`}
              </pre>
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong>Frontend Setup:</strong>
              <pre style={{ 
                backgroundColor: '#0f172a', 
                padding: '0.75rem', 
                borderRadius: '0.25rem',
                marginTop: '0.5rem',
                overflow: 'auto',
                fontSize: '0.875rem'
              }}>
{`cd frontend
npm install
npm start`}
              </pre>
            </li>
            <li>
              <strong>Access:</strong> Frontend at http://localhost:3000, API at http://localhost:5000
            </li>
          </ol>
        </div>

        <div style={{ 
          backgroundColor: '#1e293b', 
          borderRadius: '0.5rem', 
          padding: '1.5rem',
          border: '1px solid #334155'
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#f8fafc' }}>
            Project Structure
          </h2>
          <pre style={{ 
            backgroundColor: '#0f172a', 
            padding: '1rem', 
            borderRadius: '0.25rem',
            overflow: 'auto',
            fontSize: '0.875rem',
            color: '#cbd5e1'
          }}>
{`├── backend/
│   ├── models/          # User, Post schemas
│   ├── routes/          # Auth, Posts API routes
│   ├── middleware/      # JWT auth middleware
│   └── server.js        # Express server entry
│
├── frontend/
│   ├── src/
│   │   ├── components/  # Navbar, PostCard, PostForm, CommentSection
│   │   ├── context/     # AuthContext for global state
│   │   ├── pages/       # Home, Login, Register
│   │   ├── services/    # API utilities
│   │   └── styles/      # Plain CSS files
│   └── public/
│
└── README.md            # Full documentation`}
          </pre>
        </div>

        <p style={{ 
          marginTop: '2rem', 
          textAlign: 'center', 
          color: '#64748b',
          fontSize: '0.875rem'
        }}>
          This app cannot run in the v0 preview. Please download and run locally with Node.js and MongoDB.
        </p>
      </div>
    </div>
  )
}
