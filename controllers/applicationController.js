import pool from "../db.js"
import * as applicationService 
  from "../service/applicationService.js"
import * as validation from "../validators/applicationValidator.js";

export const profile = (req,res)=>{ 
   try{  
     console.log(req.user);
      return res.status(200).json({
        userId : req.user.userId,
        message : "profile data"
      });
   }catch(err){
     return res.status(401).json({
       message : "user is not exist"
     });
   }
} 

export const  getAllData = async (req,res) => { 
   try{
  let Data = await applicationService.getAllUsersData();

  if(Data.rows.length == 0){
    res.status(200).json({
      message : "No Data recorded !"
    });
  }  
  res.status(200).json(Data.rows);     
   }catch(err){
     res.status(500).json({
      message : "Failed to retrive all user data!",
      err : err.message
    });
   }
}



 


export const getAllUserData = async (req,res,next)=>{   
  let status = req.query.status; 
   let search = req.query.search;    
   //console.log(search);
  try{                
  if(search){   
let data = await applicationService.getSearchUser(search); 
    
return res.status(200).json(data.rows);
} 
  }catch(err){ 
   err = new Error("search Db erorr");
   err.statusCode = 500;
  return next(err);
    /*
   return res.status(500).json({
    message:"search Db error"
   }); 
    */
  }
try{
    if(status){
let data = await applicationService.getStausUsers(status);
      
  return res.status(200).json(data.rows);
      }  
}catch(err){ 
    err = new Error("status db error!");
  err.statusCode = 500;
  return next(err);
  /*
  return res.status(500).json({
    message : "status Db error"
  });
  */
}    



try{
 let applicationData = await applicationService.getAllUsers(req);          //console.log(`Hello ${applicationData.rows[0]}`);

  if (applicationData.rows.length === 0) {
   res.status(200).json({ 
     message : "No applications Data found"
   });
}
    
   return res.status(200).json(applicationData.rows);  
  
}catch(err){
   err = new Error("Db error for retrive data!");
  err.statusCode = 500;
  return next(err);
}
};


export const createUser = async (req,res,next)=>{ 
    let body = req.body;
let company_id = body.company_id; 
let IsCompanyExist = null;
 const result = validation.applicationSchema.safeParse(body,company_id);
  console.log(result); 

if(!result.success){
   let err = new Error("Data is not invalid");
  err.statusCode = 404;
  return next(err);
 }

try{ 
   IsCompanyExist = await applicationService.IscompanyExist(company_id); 
  }catch(err){
      err = new Error("db error on IscompanyExist!");
  err.statusCode = 500;
  return next(err);
}  

if(IsCompanyExist.rowCount == 0){   
  let err = new Error("company id is not exist!");
  err.statusCode = 500;
  return next(err);
  /*
  return res.json({
      message : "company id is not exist!"
  }); 
  */
}
  try{
let data = await applicationService.createUser(body,company_id,req);
      
return res.status(201).json({
  message : `application id ${data.rows[0].app_id} sucessfully created !`
});
}catch(err){ 
   err = new Error("Db error in post method!");
  err.statusCode = 500;
  return next(err);
  }
} // end of function 

export const updateUser = async (req,res,next)=>{
  let body = req.body;
  let company_id = body.company_id;  
  let id = Number(req.params.id);
  let data = null; 

  
 const result = validation.applicationSchema.safeParse(body,company_id);   
  
try{
 let isUserExist = await applicationService.IsUserExist(id);
  
  if(isUserExist.rowCount == 0){ 
    
    let err = new Error("application is not exist(updateUser)");  
     err.statusCode = 404;
     return next(err);
    
    /*
    return res.json({
      message : "application id is not exist (updateUser)"
  }); 
  */
  
  }  
}catch(err){
   err = new Error("check error at user existence !");
  err.statusCode = 500;
  return next(err);
}
  
try{
  let  IsCompanyExist = await applicationService.IscompanyExist(company_id);  

  if(IsCompanyExist.rowCount == 0){
     let err = new Error("company id is not exist (updateUser)");
  err.statusCode = 500;
  return next(err);
    /*
    return res.json({
      message : "company id is not exist (updateUser)"
  });
  */
  }
}catch(err){
 err = new Error("Error while checking companyExist!");
  err.statusCode = 500;
  return next(err);
}
  if(result.success){
  try{  
 data = await applicationService.updateUsersData(body,company_id,id,req);

if(data.rowCount == 0){ 
     let err = new Error(`${id} is not found`);
      err.statusCode = 404;
     return next(err);

  /*
        return res.status(404).json({
            message: `${id} is not found`
        }); 
  */      
      }
     if(data.rowCount == 1){
       return res.status(201).json({
          message :"Data is updated",
         data : data.rows[0]
       });
     }   
  }catch(err){
  err = new Error("error at put!");
  err.statusCode = 500;
  return next(err);
     }  // if block
    }else{ 
    let err = new Error("input is invalid!");
    err.statusCode = 404;
    return next(err);
    /*
     return res.status(404).json({
            message:"input field is not valid"
        });
        */
    }
  }// end of block update user

export const deleteUser = async (req,res,next)=>{
  let id = Number(req.params.id); 
 // console.log(id);
  let data = null; 

  try{
  data = await applicationService.DeleteUser(id,req); 
    console.log("hello bri");
   //console.log(data.row[0]);
    if(data.rowCount == 1){  
      let err = new Error(`${id} deleted sucessfully!!`);
      err.statusCode = 200;
      return next(err);  
      /*
     return res.status(200).json({
       message : `${id} deleted sucessfully!!`
     })
      */
     }
  }catch(err){
   err = new Error("status db error at delete!");
  err.statusCode = 500;
  return next(err);
  }
  if(data.rowCount == 0){ 
  return res.status(404).json({
    "message" : `${id} not found`
  }); 
  
 }
};