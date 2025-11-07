# Mock E-Com Cart

A full stack shopping cart application.

This app demonstrates **product listing**, **cart management**, and **mock checkout** using the MERN stack (MongoDB, Express, React, Node.js).

---

## Tech Stack

| Layer | Technology |
|--------|-------------|
| Frontend | React (Vite), JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (via Mongoose) |
| API Type | REST |

---

## Features

Product grid fetched from MongoDB  
Add/remove /update items in the cart  
Live total calculation  
Checkout modal with name & email form  
Generates mock receipt (total + timestamp)  
Fully responsive UI  
Clean, modular code structure  
Environment variable support (`.env`)

---

## Folder Structure
Mock-Ecom-Cart/
 ┣ backend/
 ┃ ┣ models/
 ┃ ┣ routes/
 ┃ ┣ server.js
 ┃ ┣ seed.js
 ┃ ┣ package.json
 ┣ frontend/
 ┃ ┣ src/
 ┃ ┣ components/
 ┃ ┣ package.json
 ┣ screenshots/
 ┣ .gitignore
 ┗ README.md
---

## Project Setup

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/Mock-Ecom-Cart.git
cd Mock-Ecom-Cart
```

### 2. Backend Setup

```bash
cd backend
npm install


Create a .env file inside /backend:
MONGO_URI=your_mongodb_atlas_connection_string
PORT=4000

Seed the database with sample products:
npm run seed

Start the backend server:
npm start
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Workflow
a. Run backend → npm start (port 4000)
b. Run frontend → npm run dev (port 5173)
c. Visit http://localhost:5173 in your browser
d. Add products → Manage cart → Checkout → View receipt

## Screenshots

| View | Screenshot |
|------|-------------|
| Home (Products Grid and Cart) | ![Home](https://github.com/Jeetz-007/E-Com-Cart/blob/main/screenshots/Cart.png?raw=true)|
| Checkout | ![Checkout](https://github.com/Jeetz-007/E-Com-Cart/blob/main/screenshots/Checkout%20Popup.png?raw=true) |
| Receipt | ![Receipt](https://github.com/Jeetz-007/E-Com-Cart/blob/main/screenshots/Recipet%20with%20Time%20Stamp.png?raw=true)  |


