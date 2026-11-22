 import * as authService
  from "../service/authService.js"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"; 
import {passwordSchema} from "../validators/applicationValidator.js"
import crypto from "crypto"; 



export const logout = async (req,res)=>{ 
   
  console.log("3 USER:", req.user);


   let token = req.token; 
   const  expiresAt = new Date(req.user.exp * 1000);
  
   const result = crypto
  .createHash("sha256")
  .update(token)
  .digest("hex");
  
   try{
     await authService.AddToblackList(result,expiresAt); 
   }catch(err){
     return res.status(500).json({
  message: err.message
   });     
   }
  
  return res.status(200).json({
  message: "Logout successful"
})
};


  export const login = async (req,res)=>{
   let data = req.body;   
    console.log(data);
    console.log("LOGIN CONTROLLER HIT");
   try{
   let findValidEmail = await authService.login(data);  
     if(findValidEmail.rowCount){  
       let User_id = findValidEmail.rows 
        [0].user_id; 
      // console.log(`user id ${User_id}`);
       let hashPass = findValidEmail.rows[0].user_password;
       console.log(`hashpass ${hashPass}`)
        let isMatch = await bcrypt.compare(data.password,hashPass);
         // console.log(isMatch);
          if(!isMatch){
            return res.status(401).json({
              message : "password is incorrect !!"
            });
          } 

       
          let payLoad = {
            userId : User_id, 
            token_version : findValidEmail.rows[0].token_version,
            role : findValidEmail.rows[0].role
          }; 
      
       
const token = jwt.sign(
  payLoad,
  process.env.JWT_SECRET,
  { expiresIn: "1h" }
);
      return res.status(200).json({
  message: "Login successful",
  token
});
        }else{
           return res.status(401).json({
              message : "Email is not exist !"
            });
        }
   }catch(err){
    res.status(501).json({
      "message" : "failed to login",
      "err" : err.message
    });
   }
 };


  export const register = async (req,res,next)=>{ 
    console.log("REGISTER CONTROLLER HIT");
  let  Data = req.body;     
    let result = passwordSchema.safeParse(Data);

    if(!result.success){
     let err = new Error(result.error.issues[0].message);
      err.status = 400; 
       return next(err);
    }
     
    
    let hashedPassword = null; 

    try{
      let findValidEmail = await authService.login(Data);    
    
     if(findValidEmail.rowCount){   
       return res.status(200).json({
         message : "user is already registerd"
       });
     }
    }catch(err){
    return res.status(500).json({message : "failed to check user details"});
    }   
    
    try{
  hashedPassword = await bcrypt.hash(Data.password,10); 
    console.log(hashedPassword); 
    }catch(err){
     return res.status(500).json({message:"password is not get hashed!"});
    }  
    try{
  let user_id = await authService.getregister(Data,hashedPassword)  

 return res.status(200).json(
  { message : `${user_id.rows[0].user_id} get created sucessfully`,
  }
  );
}catch(err){
      return res.status(500).json({message : "register is failed"});
    }      
};
