# 🌏 Indian Traveling Site (MERN + Vite)

A full-stack **MERN (MongoDB, Express, React, Node.js)** application for exploring Indian travel destinations.  
Users can browse destinations, plan trips, and interact with a responsive UI built using **Vite + React** for frontend and **Node.js + Express + MongoDB** for backend.

---

## 📂 Project Structure


React_India_Traveling_Site/
│── indian-travel-site/ # Frontend (React + Vite)
│── travel-api/ # Backend (Node.js + Express + MongoDB)
│── README.md # Project guide


---

## ⚡ Prerequisites
Make sure you have installed:
- [Node.js](https://nodejs.org/) (>= 16.x recommended)  
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)  
- [MongoDB](https://www.mongodb.com/) (locally or Atlas cloud)  
- Git  

---

## 🚀 Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/<your-username>/indian-travel-site.git
cd indian-travel-site

2️⃣ Backend Setup (travel-api)
cd travel-api
npm install

Create .env file:

Inside travel-api/, create a file named .env and add:

MONGO_URI=your_mongo_connection_here
JWT_SECRET=your_secret_here
PORT=5000

Run Backend:
npm run dev


Server should start on http://localhost:5000

3️⃣ Frontend Setup (indian-travel-site)

Open a new terminal:

cd indian-travel-site
npm install

Create .env file:

Inside indian-travel-site/, create .env file with:

VITE_API_URL=http://localhost:5000

Run Frontend:
npm run dev


Frontend should run on http://localhost:5173

🛠️ Available Scripts
Backend (travel-api)

npm run dev → Start server with nodemon

npm start → Start server normally

Frontend (indian-travel-site)

npm run dev → Start React app (development mode)

npm run build → Build production-ready frontend

npm run preview → Preview production build

📸 Features

🌍 Explore Indian destinations

🗺️ Trip planning tools

🔑 User authentication with JWT

📱 Responsive design

⚡ Fast frontend with Vite

🔒 Security Notes

Do NOT upload your real .env file (use .env.example instead).

Repo already has .gitignore to ignore node_modules, .env, and build folders.

🤝 Contributing

Fork the repo

Create a feature branch (git checkout -b feature-xyz)

Commit changes (git commit -m "Added xyz feature")

Push to branch (git push origin feature-xyz)

Open a Pull Request

📜 License

This project is licensed under the MIT License – free to use and modify.


---

✅ Now when you push this to GitHub, people downloading your project will know **exactly how to install, configure, and run it**.  

Do you also want me to generate a **`.env.example`** file for both frontend and backend, so others can set it up without you exposing secrets?
