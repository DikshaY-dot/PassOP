# 🔐 PassOP – Password Manager

PassOP is a full-stack password manager built using **React, Tailwind CSS, Node.js, Express.js, and MongoDB**. It allows users to securely manage their website credentials through a simple and responsive interface.

## ✨ Features

- **Add Passwords:** Save website URLs, usernames, and passwords.
- **View Passwords:** Display saved credentials in an organized table.
- **Edit Passwords:** Update existing credentials.
- **Delete Passwords:** Remove saved credentials.
- **Copy to Clipboard:** Quickly copy website URLs, usernames, and passwords.
- **Show/Hide Password:** Toggle password visibility.
- **Persistent Storage:** Store credentials in MongoDB.
- **Responsive UI:** Clean interface built with Tailwind CSS.

## 🛠️ Tech Stack

**Frontend**

- React.js
- Tailwind CSS
- Vite

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose

## 📁 Project Structure

```text
PassOP/
├── backend/
│   ├── models/
│   │   └── Password.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── public/
│   └── icon/
│
├── src/
│   ├── components/
│   │   ├── Manager.jsx
│   │   └── Navbar.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/PassOP.git
cd PassOP
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `backend` directory:

```env
MONGO_URI=mongodb://127.0.0.1:27017/passop
```

Make sure MongoDB is running locally.

### 5. Start the backend

From the `backend` directory:

```bash
node --watch server.js
```

### 6. Start the frontend

Open another terminal, navigate to the project root, and run:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔗 API Endpoints

| Method | Endpoint         | Description         |
| ------ | ---------------- | ------------------- |
| GET    | `/passwords`     | Fetch all passwords |
| POST   | `/passwords`     | Save a new password |
| PUT    | `/passwords/:id` | Update a password   |
| DELETE | `/passwords/:id` | Delete a password   |

## 🔒 Security Note

This project is built for learning and demonstration purposes. Passwords should not be stored as plain text in a production password manager. Proper encryption, authentication, and secure access controls are required before using it with real credentials.

## 🚀 Future Improvements

- Password encryption and decryption.
- User authentication and authorization.
- Password strength checker.
- Search and filter functionality.
- Deployment with a cloud database.

---

⭐ If you find this project interesting, consider giving it a star!
