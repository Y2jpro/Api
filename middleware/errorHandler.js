

export const errorHandler = (err,req,res,next)=>{
   console.log(err);
  let statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error : err.message
  });
}; 

export const routeErr = (req,res)=>{
   res.status(404).json({
     message : "You requested an invalid route. Please try again with a valid route"
   });
}