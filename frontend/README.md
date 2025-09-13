# 📝 Note Taking App

A **full-stack note-taking application** built with **React (Vite)**, **Tailwind CSS**, **Node.js**, **Express**, and **MongoDB**.  
This app allows users to create, read, update, and delete notes with a simple and responsive UI.

---

## 🚀 Features
- ✏️ Create and manage personal notes  
- 📑 Edit or delete existing notes  
- 📱 Responsive UI with Tailwind CSS  
- ⚡ Fast frontend powered by React + Vite  
- 🌐 Backend with Express & MongoDB (Mongoose)  
- 🔒 Environment variables support with `dotenv`  

---

## 📂 Project Structure
note-taking-app/
│── backend/ # Node.js + Express API
│ ├── controllers/ # Business logic
│ ├── models/ # Mongoose schemas
│ ├── routes/ # API routes
│ ├── index.js # Entry point
│ └── package.json
│
│── frontend/ # React + Vite + Tailwind
│ ├── public/ # Static assets
│ ├── src/ # React components & pages
│ ├── index.html
│ └── package.json
│
│── README.md
│── .gitignore

yaml
Copy code

---

## 🛠️ Tech Stack
- **Frontend:** React, Vite, Tailwind CSS  
- **Backend:** Node.js, Express, Mongoose  
- **Database:** MongoDB  
- **Tools:** ESLint, Nodemon, dotenv  

---

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/S-i-m-a/note-taking-app.git
cd note-taking-app
2. Backend Setup
bash
Copy code
cd backend
npm install
Create a .env file inside the backend folder:

ini
Copy code
MONGO_URI=your_mongodb_connection_string
PORT=5000
Run the backend:

bash
Copy code
npm start
3. Frontend Setup
bash
Copy code
cd ../frontend
npm install
npm run dev
