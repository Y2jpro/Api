
import jwt from "jsonwebtoken";
import * as authService
  from "../service/authService.js";
import crypto from "crypto"; 


async function authHandler (req,res,next){  

  //console.log("1. auth start");
   let token = req.headers.authorization;
if(!token || !token.startsWith("Bearer ")){
   return res.status(401).json({
      message : "token is not found"
    });
  } 
 let originalToken = token.split(" ")[1];   
  try{

   const result = crypto
  .createHash("sha256")
  .update(originalToken)
  .digest("hex");

   console.log("result hashes pass",result); 
    
   let resuktOfBalckList = await authService.checkBlackList(result); 

if (resuktOfBalckList.rowCount > 0) {
  return res.status(401).json({
    message: "Token has been revoked. Please login again."
  });
}
  }catch(err){ 
    return res.status(401).json({
      message : "Error at checking the blackList !",
      err : err.message
    });
  }

  
  try{
  const decoded = jwt.verify(
  originalToken,
  process.env.JWT_SECRET   
);  
  //console.log(`Decoded data ${decoded}`);   
  req.user = decoded;  
  req.token = originalToken; 
  console.log("2. req.user set");
  next(); 
    
  }catch(err){ 
    return res.status(401).json({
      message : "please login/register  or Token may expired or invalid"
    });
  }
  
}; 

export default authHandler;
