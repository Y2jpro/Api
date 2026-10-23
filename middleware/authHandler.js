import jwt from "jsonwebtoken";





function authHandler(req,res,next){ 
   let token = req.headers.authorization;
if(!token || !token.startsWith("Bearer ")){
   return res.status(401).json({
      message : "token is not found"
    });
  } 
 let originalToken = token.split(" ")[1];
  try{
  const decoded = jwt.verify(
  originalToken,
  process.env.JWT_SECRET   
);  
  console.log(`Decoded data ${decoded}`);   
  req.user = decoded; 
  next(); 
    
  }catch(err){ 
    return res.status(401).json({
      message : "Token may expired or invalid"
    });
  }
  
}; 

export default authHandler;