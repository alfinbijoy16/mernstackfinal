# 📝 Alfin Bijoy Task Manager - MERN Stack Application

A full-stack Task Manager (To-Do List) application built with MongoDB, Express.js, React.js, and Node.js (MERN Stack). This application allows users to perform CRUD operations (Create, Read, Update, Delete) on tasks.

## 🚀 Features

- ✅ Create new tasks with title and description
- 📋 View all tasks in a beautiful, organized list
- ✏️ Edit existing tasks
- 🗑️ Delete tasks with confirmation dialog
- ✔️ Toggle task status (Pending/Completed)
- 🔍 Search tasks by title or description
- 🎯 Filter tasks by status (All, Pending, Completed)
- 📊 Display task statistics (Total, Completed, Pending counts)
- 🎨 Modern Material-UI design with responsive layout
- ⚡ Real-time updates without page reload
- 🛡️ Proper validation and error handling

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

### Frontend
- **React.js** - UI library
- **Material-UI** - Component library
- **Axios** - HTTP client
- **CSS3** - Styling

## 📁 Project Structure

```
task-manager-alfinbijoy/
├── alfinbijoybackend/
│   ├── models/
│   │   └── AlfinBijoyTask.js          # Task schema/model
│   ├── routes/
│   │   └── alfinbijoytasks.js         # API routes
│   ├── alfinbijoyapp.js               # Main server file
│   ├── .env                           # Environment variables
│   └── package.json                   # Backend dependencies
├── alfinbijoyfrontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AlfinBijoyTaskForm.js  # Task form component
│   │   │   ├── AlfinBijoyTaskList.js  # Task list component
│   │   │   └── AlfinBijoyTaskItem.js  # Individual task component
│   │   ├── AlfinBijoyApp.js           # Main app component
│   │   ├── AlfinBijoyApp.css          # Styles
│   │   └── index.js                   # Entry point
│   └── package.json                   # Frontend dependencies
└── README.md                          # Project documentation
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd task-manager-alfinbijoy
```

### 2. Backend Setup
```bash
# Navigate to backend folder
cd alfinbijoybackend

# Install dependencies
npm install

# Create .env file with the following content:
# MONGODB_URI=mongodb://localhost:27017/task_manager
# PORT=5000

# Start MongoDB (if running locally)
# Windows: MongoDB starts automatically
# Mac/Linux: sudo systemctl start mongod

# Start backend server
npm run dev
```

Backend will run on: **http://localhost:5000**

### 3. Frontend Setup
Open a new terminal:

```bash
# Navigate to frontend folder
cd alfinbijoyfrontend

# Install dependencies
npm install

# Start React development server
npm start
```

Frontend will run on: **http://localhost:3000**

## 📡 API Endpoints

### Base URL: `http://localhost:5000/api/tasks`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/` | Get all tasks | - |
| POST | `/` | Create new task | `{ title, description?, status? }` |
| PUT | `/:id` | Update task by ID | `{ title?, description?, status? }` |
| DELETE | `/:id` | Delete task by ID | - |

### API Response Format

**Success Response:**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Sample Task",
    "description": "Task description",
    "status": "Pending",
    "createdAt": "2025-10-28T10:30:00.000Z"
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error information"
}
```

## 🎯 Usage Guide

### Creating a Task
1. Enter task title in the "Task Title" field (required)
2. Optionally add a description
3. Select status (Pending/Completed)
4. Click "Add Task" button

### Editing a Task
1. Click "Edit" button on any task
2. Form will populate with task data
3. Modify fields as needed
4. Click "Update Task" button

### Deleting a Task
1. Click "Delete" button on any task
2. Confirm deletion in the dialog box
3. Task will be removed from the list

### Filtering and Searching
- Use the **status dropdown** to filter by All/Pending/Completed
- Use the **search bar** to find tasks by title or description
- Filters work together for refined results

### Toggle Task Status
- Click the checkbox icon next to task title
- Status instantly toggles between Pending and Completed

## 📊 Database Schema

### Task Model
```javascript
{
  title: {
    type: String,
    required: true,
    maxlength: 200
  },
  description: {
    type: String,
    maxlength: 1000
  },
  status: {
    type: String,
    enum: ['Pending', 'Completed'],
    default: 'Pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}
```

## 🎨 Features Showcase

### ✅ Implemented Requirements
- [x] Full CRUD operations
- [x] MongoDB database integration
- [x] Express.js REST API
- [x] React.js frontend with hooks
- [x] Material-UI styling
- [x] Real-time updates (no page reload)
- [x] Proper folder structure
- [x] Input validation and error handling
- [x] No console errors/warnings

### 🌟 Bonus Features
- [x] Search functionality
- [x] Filter by task status
- [x] Task count statistics
- [x] Delete confirmation dialog
- [x] Responsive design
- [x] Loading indicators
- [x] Success/error notifications
- [x] Edit functionality
- [x] Date formatting
- [x] Empty state handling

## 🐛 Troubleshooting

### Backend won't start
- Ensure MongoDB is running
- Check if port 5000 is available
- Verify `.env` file exists with correct values

### Frontend won't connect to backend
- Confirm backend is running on port 5000
- Check CORS configuration in `alfinbijoyapp.js`
- Verify API_BASE_URL in `AlfinBijoyApp.js`

### Database connection error
- Ensure MongoDB service is running
- Check MongoDB URI in `.env` file
- Verify database name is `task_manager`

## 📸 Screenshots

### Main Dashboard
![Task Manager Dashboard](./screenshots/dashboard.png)

### Create/Edit Task
![Task Form](./screenshots/task-form.png)

### Task List with Filters
![Task List](./screenshots/task-list.png)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Alfin Bijoy**

- GitHub: [@alfinbijoy](https://github.com/alfinbijoy)
- Email: your.email@example.com

## 🙏 Acknowledgments

- Material-UI for the component library
- MongoDB for the database solution
- React.js community for excellent documentation
- Express.js for the robust backend framework

---

**Created with ❤️ using MERN Stack | © 2025 Alfin Bijoy**
<img width="1366" height="3072" alt="UI 4-imageonline co-merged" src="https://github.com/user-attachments/assets/211a27d8-36d5-436c-baf2-ef47341664c0" />
<img width="1366" height="3072" alt="TASK 5(3)-imageonline co-merged" src="https://github.com/user-attachments/assets/6eefd5ae-6115-4615-9c3e-6bb15e5f179d" />
<img width="1366" height="1536" alt="Backend Setup 2-imageonline co-merged" src="https://github.com/user-attachments/assets/8451cc9d-a019-493b-be57-813b4c58a3a2" />
<img width="1366" height="1536" alt="Backend Setup-imageonline co-merged" src="https://github.com/user-attachments/assets/ee9bfa19-9fa1-48ed-bd9e-ede96fab4e86" />
[1.pdf](https://github.com/user-attachments/files/23181131/1.pdf)
