# Outpro.India - Corporate Digital Presence Platform

An elite, high-performance corporate website designed to establish a powerful digital identity for Outpro.India. This platform is built specifically to serve as a sales-optimized channel that builds credibility, visualizes portfolios, and captures leads through a premium user interface.

## 🚀 Tech Stack

**Frontend (Client)**
* **Framework:** React.js + Vite
* **Routing:** React Router DOM
* **Styling:** Modular Custom CSS (with dynamic CSS properties)
* **Icons:** React Icons

**Backend (Server)**
* **Framework:** Node.js + Express.js
* **Database:** MongoDB Toolkit & Mongoose ODM
* **Security:** Helmet, CORS, Express-Validator
* **Logging:** Morgan

---

## 📂 Project Structure
This repository operates as a monorepo containing two deeply decoupled environments:

* `/client`: The React.js Frontend source code.
* `/server`: The Express.js Backend API source code.

---

## 💻 Local Development Setup

To test and run this project locally, you will need **Node.js** and **MongoDB** installed on your machine.

### 1. Database & Backend Configuration
1. Open a terminal and navigate to the server folder: `cd server`
2. Install dependencies: `npm install`
3. Ensure your local MongoDB instance is running, or create a `.env` file in the `server/` directory and configure your remote database:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/outpro-india
   CORS_ORIGIN=http://localhost:5173
   ```
4. Start the backend development server: `npm run dev`
 *(The server should start on port 5000).*

### 2. Frontend Configuration
1. Open a new terminal and navigate to the client folder: `cd client`
2. Install dependencies: `npm install`
3. Start the Vite development server: `npm run dev`
 *(The UI will compile and open at `http://localhost:5173`).*

---

## 📚 Deliverable Handover Documentation
For further extension or long-term management of the application, please refer to the core documentation included in the root directory:

*   **[Technical Documentation](./TECHNICAL_DOCUMENTATION.md):** Complete architecture diagrams, schema mappings, and routing behavior endpoints.
*   **[User Manual](./USER_MANUAL.md):** Instruction manuals on how to alter JSX state values, edit text components, and interact with the database endpoints.
*   **[Maintenance Plan](./MAINTENANCE_PLAN.md):** Strategies regarding security iterations, bug patching workflows, and database backups.

---

## 🌐 Deployment Ready
The application is pre-configured for automated deployment on modern PaaS platforms:
- **Client Deployment:** Configured out-of-the-box for **Vercel** or **Netlify**.
- **Server Deployment:** Compatible with zero-downtime platforms like **Render**, **Heroku**, or **AWS Node environments**.

— *Developed for Outpro.India.*
