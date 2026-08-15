Expense Tracker — Full Stack Web App

A full-stack personal expense tracking application built with Spring Boot, React, and MySQL, featuring secure multi-user authentication with JWT. Users can register, log in, and manage their own income/expense records with a live-updating summary dashboard.
Screenshots
<img width="1751" height="840" alt="Screenshot 2026-08-10 145034" src="https://github.com/user-attachments/assets/aff8da99-8ef7-47df-b897-530ac4ade464" />
<img width="1691" height="892" alt="Screenshot 2026-08-10 145300" src="https://github.com/user-attachments/assets/96f793a4-55a8-475c-985d-af3cdf871bef" />
Features
🔐 Secure Authentication — Register/Login with JWT-based auth and BCrypt password hashing
👥 Multi-user Support — Each user only sees and manages their own transactions (verified data isolation)
💵 Full CRUD — Create, view, and delete income/expense transactions
🏷️ Category Management — Transactions are linked to categories (e.g. Food, Salary)
📊 Live Summary Dashboard — Real-time totals for income, expenses, and balance
🎨 Clean, Responsive UI — Card-based layout with color-coded transaction types
🔄 Persistent Sessions — Stay logged in across page refreshes via token storage
Tech Stack

Backend

Java 21
Spring Boot 3 (Spring Web, Spring Data JPA, Spring Security)
JWT (jjwt) for stateless authentication
MySQL
Maven

Frontend

React (Vite)
Axios (with request interceptors for automatic token handling)
React Context API (global auth state)
Plain CSS (custom, no framework)

🏗️ Architecture
React (Vite, port 5173)
   │  Axios + JWT Bearer token
   ▼
Spring Boot REST API (port 8080)
   │  Spring Security + JWT filter
   ▼
MySQL Database

The backend follows a layered architecture: Controller → Service → Repository, with DTOs used to decouple API contracts from database entities.

🔑 Key Engineering Highlights

Implemented a custom JwtAuthFilter to validate tokens on every request and set Spring Security's authentication context accordingly.
Passwords are never stored in plain text — hashed using BCryptPasswordEncoder.
Transactions are scoped per-user at the service layer, preventing any user from accessing another user's data (validated via manual multi-user testing).
Axios interceptor automatically attaches the JWT to every outgoing request, so no component needs to manage auth headers manually.
Token and user session persist across page reloads using localStorage, avoiding unnecessary re-logins.

🚀 Getting Started
Prerequisites
Java 21
Node.js & npm
MySQL
Backend Setup
bash
cd expense-tracker
Create a MySQL database:
sql
   CREATE DATABASE expense_tracker;
Update src/main/resources/application.properties with your MySQL username/password.
Run the app:
bash
   ./mvnw spring-boot:run

Backend runs on http://localhost:8080

Frontend Setup
bash
cd frontend
npm install
npm run dev

Frontend runs on http://localhost:5173

📡 API Endpoints
Method	Endpoint	Description	Auth Required
POST	/api/auth/register	Register a new user	No
POST	/api/auth/login	Login and receive JWT token	No
GET	/api/transactions	Get all transactions for logged-in user	Yes
POST	/api/transactions	Create a new transaction	Yes
DELETE	/api/transactions/{id}	Delete a transaction	Yes
GET	/api/categories	Get all categories	Yes
POST	/api/categories	Create a new category	Yes

🔮 Future Improvements
Deploy backend (Railway/Render) and frontend (Vercel/Netlify) for a live public demo
Add recurring transactions and budget alerts
Add data visualization (monthly spend charts)
Add CSV/PDF export of transaction history
Add pagination for large transaction lists

👤 Author

Kavita Gangola GitHub: @kavitagangola
