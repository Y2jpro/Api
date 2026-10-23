import pool from "../db.js"; 


export const getregister = async (body,hashpassword)=> {

  let userId = await pool.query("insert into users(user_email,user_password) values($1,$2) returning user_id",[body.email,hashpassword]); 

  return userId;
}; 

export const login = async (data)=>{
  try{
  let result = await pool.query("select * from users where user_email = $1",[data.email]); 
 
  return result;
  }catch(err){
    throw err;
    }
  }
