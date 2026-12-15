import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import applicationRoute from "./routes/applicationRoutes.js";
import { registerRouter, authRouter } from "./routes/authRoutes.js";
import { adminRouter } from "./routes/applicationRoutes.js";
import * as errHandler from "./middleware/errorHandler.js";
import authHandler from "./middleware/authHandler.js";
import roleHandler from "./middleware/roleHandler.js";
import helmet from "helmet";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// helmet FIRST, so every response (even static files) gets security headers
app.use(helmet());

// Read JSON body and serve frontend files
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Public authentication routes
app.use("/api/reg", registerRouter);
app.use("/api/auth", authRouter);

// Logged-in user's application routes
app.use("/api/applications", authHandler, applicationRoute);

// handle 3 req count,application,user name 
app.use("/api/dashboard",authHandler, applicationRoute);

//get all companies 
app.use("/api/companies",authHandler,
     applicationRoute);



// Admin-only route for viewing all applications
app.use("/api/admin", authHandler, roleHandler, adminRouter);

// Handle invalid routes and application errors
app.use(errHandler.routeErr);
app.use(errHandler.errorHandler);

export default app;