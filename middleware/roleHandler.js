

function roleHandler(req,res,next){
  console.log("Role received:", req.user?.role);

   let role = req.user.role ;
  if(!role || role !== "admin"){
    return res.status(403).json({
      message : "Only Admin can access"
    });
  }
  next();
}  

export default roleHandler; 