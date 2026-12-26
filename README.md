# MERN To-Do List Application (Task 2)

A full-stack To-Do List web application built with **MongoDB, Express.js, React, and Node.js (MERN)** as part of the **Maincrafts Technology MERN Stack Internship – Task 2**.

This project demonstrates end-to-end communication between a React frontend and an Express/MongoDB backend using RESTful APIs to create and retrieve persistent tasks.

---

## Features

- Add new tasks via a clean React interface with input validation.
- View all saved tasks fetched dynamically from MongoDB.
- RESTful backend API powered by Express and Mongoose.
- Automatic timestamps (`createdAt`, `updatedAt`) for stored tasks.
- Environment-based configuration using `.env` (excluded from Git for security).

---

## Tech Stack

- **Frontend:** React 18, Axios, CSS3
- **Backend:** Node.js, Express.js, CORS, dotenv
- **Database:** MongoDB (Atlas or local MongoDB instance) with Mongoose

---

## Project Structure

```text
mern-todo-complete/
├── backend/
│   ├── .env.example        # Sample environment variables
│   ├── package.json
│   └── server.js           # Express server, MongoDB connection & API routes
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js          # Main React To-Do component
│   │   ├── index.css       # Styling
│   │   └── index.js
│   └── package.json
├── .gitignore
└── README.md
