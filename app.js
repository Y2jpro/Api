import express from "express";
import pool from "./db.js"; 
import jwt from "jsonwebtoken";
import applicationRoute from "./routes/applicationRoutes.js" 
import authRoute from "./routes/authRoutes.js";
import * as errHandler from "./middleware/errorHandler.js"; 
import authHandler from "./middleware/authHandler.js";
import roleHandler from "./middleware/roleHandler.js"; 
import authLimiter from "./middleware/rateLimitter.js"; 
import helmet from "helmet";


const app = express();
const PORT = 3000; 
app.use(express.json());
//app.use(logger);

app.use(helmet());

app.use("/api/reg",authRoute);
app.use("/api/auth",authLimiter,authRoute);
app.use("/api/auth",authHandler,authRoute);

// role for get all user data
app.use("/api/admin",authHandler,roleHandler,applicationRoute);

app.use("/api/applications",authHandler,applicationRoute);
///

app.use("/api",authHandler,applicationRoute);
//get user data on id 
app.use("/api/applications/:id",authHandler,applicationRoute);

app.use("/api/applications",authHandler,
         applicationRoute);


app.use("/api/applications",authHandler,
        applicationRoute);

app.use("/api/applications",authHandler,  applicationRoute); 

app.use("/api/applications/:id",authHandler,applicationRoute);

app.use(errHandler.routeErr);
app.use(errHandler.errorHandler);


export default app;