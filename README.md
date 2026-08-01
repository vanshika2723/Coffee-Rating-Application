# ☕ Coffee Rating Application

A full-stack Coffee Rating Application where users can explore different coffee items and vote for their favorite coffee.

Each vote is stored in MongoDB and the vote count is updated in real time on the frontend.

## 🚀 Features

* ☕ Display multiple coffee items
* ⭐ Vote for your favorite coffee
* 📊 Store votes in MongoDB
* 🔄 Update vote count without refreshing the page
* 🏆 Automatic coffee ranking
* 📈 Total vote statistics
* 📱 Responsive design
* ⚡ REST API using Express.js
* 🔗 React frontend connected with Node.js backend

## 🛠️ Technologies Used

### Frontend

* React.js
* Vite
* Axios
* CSS

### Backend

* Node.js
* Express.js
* REST API

### Database

* MongoDB
* Mongoose

### Tools

* Git
* GitHub
* VS Code

## 📂 Project Structure

```text
Coffee-Rating-Application
│
├── client
│   ├── src
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── .env
│   └── package.json
│
├── server
│   ├── models
│   │   └── Coffee.js
│   ├── routes
│   │   └── coffeeRoutes.js
│   ├── server.js
│   ├── seed.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🔌 API Endpoints

### Get all coffees

```text
GET /api/coffees
```

Returns all coffee items along with their vote counts.

### Vote for a coffee

```text
POST /api/coffees/:id/vote
```

Increases the selected coffee's vote count by 1.

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create:

```text
server/.env
```

Add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 4. Start backend

```bash
npm run dev
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

Create:

```text
client/.env
```

Add:

```env
VITE_API_URL=http://localhost:5000/api
```

### 6. Start frontend

```bash
npm run dev
```

## 🎯 How It Works

```text
User
  ↓
Clicks Vote
  ↓
React Frontend
  ↓
POST /api/coffees/:id/vote
  ↓
Express Backend
  ↓
MongoDB
  ↓
votes + 1
  ↓
Updated Coffee Data
  ↓
React UI
```

## 📌 Project Objective

The purpose of this project is to understand:

* Database updates
* Backend API development
* REST API integration
* MongoDB operations
* React state management
* Axios API requests
* Dynamic ranking
* Full-stack application development

## 👩‍💻 Developer

**Vanshika Khandelwal**

 MERN Stack Developer
