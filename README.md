
# Task Management System

A full-stack task management application built using the MERN stack, designed to help users organize projects, manage tasks, track progress, and make informed decisions through an integrated AI assistant.

The application combines project management functionality with context-aware AI assistance and a responsive glassmorphism interface.

## Features

### User Authentication
- Secure user registration and login.
- JWT-based authentication and protected routes.
- Password hashing using bcrypt.
- User-specific data access.

### Project Management
- Create, view, update, and delete projects.
- Organize tasks within individual projects.
- Automatically remove associated tasks when a project is deleted.

### Task Management
- Create, update, and delete tasks.
- Assign task priorities, statuses, and due dates.
- Filter tasks by project, status, and priority.
- Track pending, in-progress, completed, and overdue tasks.

### Dashboard
- Overview of projects and tasks.
- Task status distribution.
- Completion rate visualization.
- Progress and overdue task monitoring.

### AI Assistant
- Context-aware assistance based on existing projects and tasks.
- Task prioritization and personalized work planning.
- Project progress summaries and overdue task analysis.
- Real-time response streaming using Server-Sent Events (SSE).
- Persistent conversation and message storage.
- Automatic restoration of the latest conversation.
- Response cancellation, rate limiting, token budgeting, and concurrency control.

### User Interface
- Responsive glassmorphism design.
- Light and dark themes.
- Custom application branding and icons.
- Interactive charts and reusable UI components.

## Technology Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS, shadcn/ui |
| Data Visualization | Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| AI Integration | Groq SDK, GPT-OSS 120B |
| API Communication | REST APIs, Axios, Fetch API, SSE |
| Version Control | Git, GitHub |



## Application Screenshots

### Authentication

| Login | Registration |
|-------|--------------|
| ![Login](docs/screenshots/01-login.png) | ![Registration](docs/screenshots/02-register.png) |

### Dashboard

![Dashboard](docs/screenshots/03-dashboard.png)

### Project Management

![Project Management](docs/screenshots/04-projects.png)

### Task Management

![Task Management](docs/screenshots/05-tasks.png)

### AI Assistant

![AI Assistant](docs/screenshots/06-ai-assistant.png)


## Application Architecture

The application follows a layered architecture with separate frontend and backend implementations.

- The React frontend manages the user interface and application state.
- The Express backend handles authentication, business logic, and API requests.
- MongoDB stores users, projects, tasks, conversations, and messages.
- The AI service retrieves user-specific application data and conversation history to generate contextual responses through Groq.

## Project Structure

```text
task-management-system/
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── services/
│   │   └── types/
│   ├── .env.example
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account
- Groq API key

### 1. Clone the Repository

```bash
git clone https://github.com/areeba-qamar/task-management-system.git
cd task-management-system
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file using `server/.env.example` as a reference.

Configure the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d

GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b

AI_USER_RPM=5
AI_USER_RPD=50
AI_GLOBAL_RPM=25
AI_GLOBAL_RPD=900
AI_GLOBAL_TPM=7000
AI_GLOBAL_TPD=180000
AI_MAX_INPUT_TOKENS=3000
AI_MAX_OUTPUT_TOKENS=1500
```

Start the backend development server:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 3. Frontend Setup

Open a separate terminal from the project root:

```bash
cd client
npm install
```

Create a `.env` file using `client/.env.example` as a reference.

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open `http://localhost:5173` or the URL displayed in the terminal.

## API Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Retrieve authenticated user |
| GET, POST | `/api/projects` | Retrieve or create projects |
| GET, PUT, DELETE | `/api/projects/:id` | Manage an individual project |
| GET, POST | `/api/tasks` | Retrieve or create tasks |
| GET, PUT, DELETE | `/api/tasks/:id` | Manage an individual task |
| GET | `/api/dashboard/stats` | Retrieve dashboard statistics |
| POST | `/api/ai/chat/stream` | Stream AI responses |
| GET, POST | `/api/conversations` | Retrieve or create conversations |
| GET | `/api/conversations/:id/messages` | Retrieve conversation messages |
| DELETE | `/api/conversations/:id` | Delete a conversation |

Protected endpoints require a valid JWT in the Authorization header.

## Security and Reliability

- Password hashing and JWT authentication.
- Protected API endpoints and resource ownership validation.
- Environment-based configuration for sensitive credentials.
- Input validation and error handling.
- AI request rate limiting and token budget management.
- User-specific AI context retrieval and conversation isolation.

## Development Workflow

The project was developed incrementally using feature branches, meaningful commits, pull requests, and functional testing throughout the development lifecycle.

## Future Enhancements

- Conversation history browsing and management interface.
- User profile and account management.
- Collaborative project management.
- Automated testing and expanded test coverage.
- Production security hardening and performance optimization.
- Cloud deployment.

## Author

**Areeba Qamar**

Designed and developed as a full-stack internship project.

[GitHub Profile](https://github.com/areeba-qamar)
