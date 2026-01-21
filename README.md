# MongoDB CRUD Application

A full-stack web application demonstrating MongoDB database operations with a React frontend and Node.js/Express backend. A practical example of building RESTful APIs with MongoDB.

## Problem Statement

Understanding full-stack development with MongoDB requires hands-on experience. This application serves as a comprehensive example of CRUD operations, API design, and frontend-backend integration using modern technologies.

## Features

- Complete CRUD operations (Create, Read, Update, Delete)
- RESTful API design
- MongoDB database integration
- Real-time data synchronization
- Form validation
- Error handling and user feedback
- Responsive TypeScript frontend
- Clean, modular code architecture

## Tech Stack

### Frontend

| Technology | Purpose |
|------------|---------|
| React 19 | Frontend framework |
| TypeScript | Type-safe development |
| Vite | Build tool and dev server |
| Tailwind CSS 4 | Utility-first styling |
| Radix UI | Accessible UI primitives |
| Axios | HTTP client |

### Backend

| Technology | Purpose |
|------------|---------|
| Node.js | Runtime environment |
| Express.js | Web framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB ODM |
| CORS | Cross-origin resource sharing |
| dotenv | Environment configuration |

## Folder Structure

```
mongo-DB/
├── backend/
│   ├── node_modules/
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── lib/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
└── README.md
```

## Setup and Installation

### Prerequisites

- Node.js 18 or higher
- MongoDB (local or Atlas)
- npm or yarn package manager

### Backend Setup

```bash
# Navigate to backend directory
cd mongo-DB/backend

# Install dependencies
npm install

# Create .env file
echo "MONGODB_URI=mongodb://localhost:27017/your_database" > .env

# Start the server
node server.js
```

The API will be available at `http://localhost:5000`

### Frontend Setup

```bash
# Navigate to frontend directory
cd mongo-DB/frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## Environment Variables

### Backend (.env)

```env
MONGODB_URI=mongodb://localhost:27017/your_database
PORT=5000
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/items | Get all items |
| GET | /api/items/:id | Get single item |
| POST | /api/items | Create new item |
| PUT | /api/items/:id | Update item |
| DELETE | /api/items/:id | Delete item |

## Screenshots

_Screenshots will be added here_

## Future Enhancements

- User authentication with JWT
- Pagination and filtering
- Search functionality
- File upload support
- API rate limiting
- Unit and integration tests

## Author

**Vinoth**

- GitHub: [@Vinoth-46](https://github.com/Vinoth-46)
- LinkedIn: [Vinoth](https://www.linkedin.com/in/vinoth465/)

---

_Built with React, Node.js, Express, and MongoDB_
