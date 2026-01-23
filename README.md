# tizzel-blog 

Learn the fundamentals of Node/ExpressJS, by building a full-stack **blog application**  with the **MERN stack** (MongoDB, Express.js, Node.js) and **EJS** templating engine.  
Users can read, create, edit, and delete blog posts, leave comments, and manage their accounts with secure authentication.

![Blog Homepage Screenshot](./screenshots/home.png)  
*(Add real screenshots in a `/screenshots` folder)*

## ✨ Features

- **User Authentication & Authorization**  
  Register, login, logout (JWT + cookies / sessions)
- **CRUD Blog Posts**  
  Create, read, update, delete posts (with rich text support)
- **Rich Text Editor** (optional integration — TinyMCE / Quill / Summernote)
- **Comment System**  
  Users can comment on posts (authenticated users only)
- **Responsive Design**  
  Mobile-friendly layout using modern CSS (Tailwind / Bootstrap / plain CSS)
- **Server-side Rendering with EJS**  
  Fast initial load, SEO-friendly
- **Input Validation & Sanitization**
- **Flash Messages** for success/error feedback
- **Pagination** on homepage
- **Search** functionality (basic title/content search)
- **Admin / User roles** (optional — edit/delete own posts only)

## 🛠️ Tech Stack

| Layer       | Technology             | Purpose                              |
|-------------|------------------------|--------------------------------------|
| Frontend    | EJS + CSS/JS           | Server-rendered views                |
| Backend     | Node.js + Express.js   | API & server logic                   |
| Database    | MongoDB (Mongoose)     | NoSQL document storage               |
| Auth        | JWT / express-session  | Secure authentication                |
| Templating  | EJS                    | Embedded JavaScript templates        |
| Other       | dotenv, bcryptjs, etc. | Environment, password hashing, etc.  |

## 📁 Project Structure

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 18
- MongoDB (local or MongoDB Atlas)

### Installation

1. Clone the repository

  ```bash
  git clone https://github.com/udohlawrence/tizzel-blog.git
  cd tizzel-blog

2. Install Dependencies

  ```bash
  npm install