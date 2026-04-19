# 🚀 EventHub + Coding Platform

A full-stack platform combining **event management** and a **competitive coding system** — inspired by platforms like LeetCode and modern event portals.

---

## 📌 Overview

This project is a **multi-section web platform** that includes:

* 🎮 Esports Events
* 🏅 Sports Events
* 💻 Competitive Coding Platform
* 🎉 Festival Events

It integrates **interactive UI**, **database design**, and a **coding problem system**.

---

## 🛠 Tech Stack

### Frontend

* React.js
* TailwindCSS
* React Router
* Monaco Editor (`@monaco-editor/react`)

### Backend (In Progress)

* Node.js (Express) OR FastAPI

### Database

* MySQL

---

## ✨ Features

### 🎮 Esports Section

* 3D rotating game slider
* Drag interaction with inertia
* Clickable game cards
* Event details panel
* Create Event modal

---

### 💻 Coding Platform

* Coding dashboard
* Problem list
* Code editor (Monaco)
* Multi-language support:

  * Python
  * C++
  * C
  * Java
* Run button (mock execution)
* Output panel

---

## 📊 Current Project Status

### ✅ Completed

* Frontend UI for Esports section
* Coding platform UI (dashboard + editor)
* Database design (ER diagram → SQL)
* MySQL schema with:

  * Tables
  * Relationships (Foreign Keys)
  * Constraints

---

### 🚧 In Progress

* Backend API development
* Connecting frontend with database

---

### 🔜 Upcoming

* Code execution engine (Docker sandbox)
* Submission evaluation system
* Leaderboard & ranking system
* User authentication system

---

## 🧱 Database Design

### 📊 Tables

* `users`
* `problem`
* `submission`
* `language`
* `test_case`
* `tag`
* `user_progress`
* `problem_tag`

---

### 🔗 Relationships

* User → Submission (1:N)
* Problem → Submission (1:N)
* Language → Submission (1:N)
* Problem → Test Case (1:N)
* User ↔ Problem (via `user_progress`)
* Problem ↔ Tag (via `problem_tag`)

---

### 🧠 Key Concepts Used

* Primary Keys
* Foreign Keys
* Composite UNIQUE constraints
* Indexing
* Normalization
* Many-to-Many relationships

---

## 🗂 Project Structure

```
event-hub/
│
├── frontend/
│   ├── components/
│   ├── pages/
│   ├── coding/
│   └── esports/
│
├── backend/        (in progress)
│
├── database/
│   └── schema.sql
│
├── docs/
│   └── er-diagram.png
│
└── README.md
```

---

## ⚙️ Database Highlights

### Example: `submission` Table

```sql
CREATE TABLE submission (
  submission_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  problem_id INT,
  language_id INT,
  code TEXT,
  status TINYINT,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id) REFERENCES users(user_id),
  FOREIGN KEY (problem_id) REFERENCES problem(problem_id),
  FOREIGN KEY (language_id) REFERENCES language(language_id)
);
```

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/event-hub.git
cd event-hub
```

---

### 2️⃣ Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

### 3️⃣ Database Setup

* Install MySQL
* Create database:

```sql
CREATE DATABASE CodingSection;
USE CodingSection;
```

* Run your SQL schema file

---

## 🔮 Future Improvements

* 🔧 Backend API (Node.js / FastAPI)
* 🐳 Code execution using Docker sandbox
* 🏆 Leaderboard system
* 📊 User analytics
* 🔍 Problem filtering (tags, difficulty)
* 🧪 Real-time test case evaluation

---

## 🎯 Learning Outcomes

This project demonstrates:

* Full-stack architecture design
* Database modeling (ER → SQL)
* Relational constraints & normalization
* Frontend component structuring
* Building a coding platform system

---

## 🤝 Contribution

Feel free to fork and contribute!

---

## 📄 License

This project is open-source and available under the **MIT License**.

---

## 👨‍💻 Author

**Angad Singh**

---

⭐ If you like this project, consider giving it a star!
