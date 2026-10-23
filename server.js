import express from "express";
import pool from "./db.js"; 
import jwt from "jsonwebtoken";
import applicationRoute from "./routes/applicationRoutes.js" 
import authRoute from "./routes/authRoutes.js";
import ErrHandler from "./middleware/errorHandler.js"; 
import authHandler from "./middleware/authHandler.js";
import roleHandler from "./middleware/roleHandler.js";

const app = express();
const PORT = 3000;
app.use(express.json());
app.use(logger);


//get all user data  
function  logger(req,res,next){
 console.log(req.method, req.url);
  next();
}


app.use("/api",authRoute);
app.use("/api",authRoute);


app.use("/api/applications",authHandler,roleHandler,applicationRoute);
///

app.use("/api",authHandler,applicationRoute);
//get user data on id 
app.use("/api/applications/:id",applicationRoute);

app.use("/api/applications",
         applicationRoute);


app.use("/api/applications",
        applicationRoute);

app.use("/api/applications",
  applicationRoute); 

app.use("/api/applications/:id",
           applicationRoute);

app.use(ErrHandler);

app.listen(PORT,()=>{
  console.log(`server running on ${PORT}`)
});