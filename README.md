JobTrail — Job Application Tracker

A full-stack web application that helps users organize, track, and manage their job applications in one place.

Live Demo: https://jobtrail-api-r4ug.onrender.com/

GitHub Repository: https://github.com/Y2jpro/Api

---

Screenshots

Screenshots of the application:

<!-- Add your actual screenshots inside the screenshots/ folder -->Registration Page

"Registration Page" (screenshots/register.png)

Login Page

"Login Page" (screenshots/login.png)

Dashboard

"JobTrail Dashboard" (screenshots/dashboard.png)

Add Application

"Add Application" (screenshots/add-application.png)

Edit Application

"Edit Application" (screenshots/edit-application.png)

---

Overview

JobTrail is a full-stack job application tracking platform designed to make the job search process more organized.

Users can create an account, log in securely, and manage their job application records through a personalized dashboard.

The application uses Node.js and Express.js for the backend, PostgreSQL for persistent data storage, and HTML, CSS, and JavaScript for the frontend.

---

Features

- User registration and login.
- JWT-based authentication.
- Protected backend API routes.
- Personalized application dashboard.
- Create new job application records.
- View existing applications.
- Edit application details.
- Delete application records.
- Company dropdown populated through an API.
- PostgreSQL database integration.
- Rate limiting on authentication routes.

---

Tech Stack

Frontend

- HTML5
- CSS3
- JavaScript

Backend

- Node.js
- Express.js
- REST API architecture
- JSON Web Tokens (JWT)

Database

- PostgreSQL
- Neon PostgreSQL
- "pg" — Node.js PostgreSQL client

Deployment and Development Tools

- Git and GitHub
- Render
- Neon
- Postman
- Termux

---

Application Architecture

JobTrail follows a client-server architecture.

1. The user interacts with the frontend.
2. JavaScript sends HTTP requests to the Express.js backend.
3. Authentication middleware verifies protected requests.
4. Controllers handle incoming requests.
5. Services execute database operations.
6. PostgreSQL stores and retrieves application data.
7. The backend sends JSON responses to the frontend.

---

Database

The application uses PostgreSQL for persistent data storage.

The main application tables include:

- "users" — stores user account information.
- "companies" — stores company information.
- "applications" — stores job application records.
- "token_blacklist" — supports token revocation.

The database also contains additional tables used by other database modules in the project.

---

API Documentation

JobTrail provides REST API endpoints for user authentication, dashboard information, company data, and job application management.

Base URL

Production:

https://jobtrail-api-r4ug.onrender.com

Local:

http://localhost:3000

Authentication

Method| Endpoint| Description
POST| "/api/reg/register"| Register a new user
POST| "/api/auth/login"| Log in a user
POST| "/api/auth/logout"| Log out a user

Application Management

Protected endpoints require a valid JWT token in the Authorization header.

Authorization: Bearer YOUR_JWT_TOKEN

Method| Endpoint| Description
GET| "/api/applications"| Retrieve user applications
GET| "/api/applications/data"| Retrieve dashboard data
GET| "/api/applications/profile"| Retrieve user profile
POST| "/api/applications"| Create a new application
PUT| "/api/applications/:id"| Update an application
DELETE| "/api/applications/:id"| Delete an application

Company Information

Method| Endpoint| Description
GET| "/api/companies/list"| Retrieve companies for the application form

HTTP Status Codes

- "200 OK" — Request completed successfully.
- "201 Created" — Resource created successfully.
- "400 Bad Request" — Invalid request data.
- "401 Unauthorized" — Authentication required or invalid.
- "403 Forbidden" — Access denied.
- "404 Not Found" — Requested resource not found.
- "500 Internal Server Error" — Unexpected server error.

API Testing

API endpoints can be tested using Postman by sending HTTP requests with the required headers and request data.

---

Environment Variables

The application uses environment variables to manage configuration and sensitive information.

Configure the following variables in your environment:

DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret

For local PostgreSQL development, the application also supports:

DB_USER=your_database_user
DB_HOST=localhost
DATABASE=your_database_name
DB_PASS=your_database_password
DB_PORT=5432

Security: Never commit your actual ".env" file, database credentials, or JWT secret to GitHub.

---

Running Locally

1. Clone the repository

git clone https://github.com/Y2jpro/Api.git

2. Navigate into the project

cd Api

3. Install dependencies

npm install

4. Configure environment variables

Create a ".env" file in the project root and configure your database connection and JWT secret.

5. Start the application

npm start

The application runs on the configured port. By default, it uses port "3000" for local development.

---

Security Considerations

- JWT-based authentication.
- Authentication middleware for protected routes.
- Environment variables for sensitive configuration.
- PostgreSQL for database operations.
- Rate limiting on authentication routes.
- Backend authentication and authorization for protected resources.

---

Future Improvements

- Automated backend and frontend testing.
- Improved application analytics.
- More advanced search and filtering.
- Application status history.
- Email notifications and reminders.
- Improved monitoring and error reporting.

---

Learning Outcomes

Through building JobTrail, I gained practical experience with:

- Building REST APIs using Node.js and Express.js.
- Connecting a backend application to PostgreSQL.
- Implementing JWT authentication.
- Designing protected routes and middleware.
- Integrating frontend JavaScript with backend APIs.
- Performing CRUD operations.
- Debugging backend and database issues.
- Deploying a full-stack application using GitHub, Render, and Neon.

---

Built as a Full-Stack Development Project.