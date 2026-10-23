

function errorHandler(err,req,res,next){
   console.log(err);
  let statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error : err.message
  });
}; 

export default errorHandler;
