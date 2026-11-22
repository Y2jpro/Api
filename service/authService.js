import pool from "../db.js"; 


export const AddToblackList = 
  async (data,exp)=>{
  await pool.query("insert into token_blacklist (token_hash,expires_at) values($1,$2)",[data,exp]);
}

export const checkBlackList = async (hashedToken)=>{  
  
  let data = await pool.query("select * from token_blacklist where token_hash = $1",[hashedToken]);

  return data;
}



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
