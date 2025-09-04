# 🍔 BiteLO - Full-Stack Food Ordering Application

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)

**BiteLO** is a sleek and powerful full-stack web application designed for a seamless online food ordering experience. It provides a delightful user interface for customers and a robust dashboard for administrators to manage restaurant operations with ease.

> **🚀 Live Demo:** [Check out the live application!](https://your-live-demo-link.com)

![BiteLO Application Screenshot](https://placehold.co/800x400/1a1a1a/ffffff?text=BiteLO+App+Preview)

---

## ✨ Features

* **🔐 Secure User Authentication:** Register and log in securely with JWT-based authentication.
* **🍱 Interactive & Dynamic Menu:** Browse food items by category, view detailed descriptions, and effortlessly add items to your cart.
* **🛒 Persistent Shopping Cart:** Your selected items are saved, so you can pick up right where you left off.
* **💳 Seamless Checkout Process:** A smooth and intuitive checkout experience with a clear order summary.
* **👤 User Profiles:** View and manage your profile information and track your order history.
* **👑 Admin Dashboard:** A comprehensive control panel for administrators to manage users, orders, and food items.
* **📱 Fully Responsive Design:** Enjoy a flawless experience on any device, from desktops to smartphones.

---

## 🛠️ Tech Stack

The application is built with a modern and powerful technology stack:

| Category | Technology |
| :--- | :--- |
| **Frontend** | React, Redux, React Router, Axios, Bootstrap |
| **Backend** | Node.js, Express, Mongoose |
| **Database** | MongoDB |
| **Deployment**| Docker, Nginx |

---

## 🚀 Getting Started

You can get the project up and running on your local machine using two different methods. The recommended approach is using Docker.

### Prerequisites

Make sure you have the following installed on your machine:
* [Node.js](https://nodejs.org/) (v14 or higher)
* [Docker](https://www.docker.com/)
* [Docker Compose](https://docs.docker.com/compose/)

### 🐳 Dockerized Setup (Recommended)

1.  **Clone the Repository:**
    ```bash
    git clone [https://github.com/your-username/BiteLO.git](https://github.com/your-username/BiteLO.git)
    cd BiteLO
    ```

2.  **Build and Run with Docker Compose:**
    ```bash
    docker-compose up --build
    ```

3.  **Access the Application:**
    * **Frontend:** `http://localhost:3000`
    * **Backend:** `http://localhost:5000`

### 💻 Local Development Setup

1.  **Start the Backend Server:**
    ```bash
    cd BiteLO-backend
    npm install
    npm start
    ```

2.  **Start the Frontend Application:**
    ```bash
    cd BiteLO
    npm install
    npm start
    ```

---

## 📂 Project Structure

The project is organized with a clear and scalable structure to separate concerns.

```
BiteLO/
├── docker_BiteLO/
├── BiteLO-backend/         # Backend (Node.js/Express)
│   ├── models/
│   ├── routes/
│   └── ...
├── BiteLO/                 # Frontend (React)
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── redux/
│       └── ...
├── homepage/
├── nginx/
├── public/
├── routes/
├── .env                    # Environment variables
├── docker-compose.yml      # Docker configuration
├── package.json
└── server.js
```

---

## ⚙️ Available Scripts

This project includes several scripts to streamline the development process.

### Root Directory
* `npm start`: Starts both the backend and frontend servers concurrently.
* `npm run server`: Starts only the backend server using `nodemon`.
* `npm run client`: Starts only the frontend development server.

### Backend (`BiteLO-backend`)
* `npm start`: Starts the backend server.

### Frontend (`BiteLO`)
* `npm start`: Starts the React development server.
* `npm build`: Creates a production-ready build of the app.

---

## 🔌 API Endpoints

The frontend communicates with the backend via a RESTful API. Here are the primary endpoints:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user. |
| `POST` | `/api/auth/login` | Authenticate and log in a user. |
| `GET` | `/api/foods` | Fetch all food items. |
| `GET` | `/api/foods/:id` | Get details of a single food item.|
| `POST` | `/api/orders` | Create a new order. |
| `GET` | `/api/orders` | Get all orders for the logged-in user. |

> For a complete overview, please refer to the route definitions in `BiteLO-backend/routes/`.

---

## 🛡️ Security Features

Security is a top priority for BiteLO. The following measures are in place:

* **Authentication:** JWT (JSON Web Tokens) are used to secure API endpoints.
* **Authorization:** Middleware protects routes and distinguishes between regular users and administrators.
* **Password Hashing:** Passwords are securely hashed using `bcryptjs` before being stored.
* **Environment Variables:** Sensitive keys and credentials are kept out of the codebase in `.env` files.

---

## 🙌 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<p align="center">
  Developed with ❤️ by Your Name/Organization
</p>
