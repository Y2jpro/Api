import pool from "../db.js";

export const findUserByEmail = async (email) => {
  const data = await pool.query(
    "select * from users where user_email = $1",
    [email]
  );

  return data;
};

export const createUser = async (body, hashedPassword) => {
  const data = await pool.query(
    "insert into users(user_email, user_password) values($1, $2) returning user_id",
    [body.email, hashedPassword]
  );

  return data;
};

export const addToBlacklist = async (tokenHash, expiresAt) => {
  const data = await pool.query(
    "insert into token_blacklist(token_hash, expires_at) values($1, $2)",
    [tokenHash, expiresAt]
  );

  return data;
};

export const checkBlackList = async (tokenHash) => {
  const data = await pool.query(
    "select * from token_blacklist where token_hash = $1",
    [tokenHash]
  );

  return data;
};