import pool from "../db.js";

export const isCompanyExist = async (companyId) => {
  const data = await pool.query(
    "select company_id from companies where company_id = $1",
    [companyId]
  );

  return data;
}; 


//dashboard 
export const getAllCompanies = async () => {

    const result = await pool.query(
        "SELECT company_id, company_name FROM companies ORDER BY company_name ASC"
    );

    return result.rows;
};




//dashboard
export const getCount = async (req) => { 
let userid = Number(req.user.userId);
  
    const data = await pool.query(
        "SELECT COUNT(*) FROM applications WHERE user_id = $1",
        [userid]
    ); 
  
return Number(data.rows[0].count);
  
};



export const isApplicationExist = async (id, req) => {
  const userId = Number(req.user.userId);

  const data = await pool.query(
    "select app_id from applications where app_id = $1 and user_id = $2",
    [id, userId]
  );

  return data;
};

//dashbpard
export const getUserApplications = async (req) => {

    const userId = Number(req.user.userId);

    const data = await pool.query(
        `SELECT applications.*, companies.company_name
         FROM applications
         INNER JOIN companies
         ON applications.company_id = companies.company_id
         WHERE applications.user_id = $1
         ORDER BY applications.applied_date DESC`,
        [userId]
    );

    return data.rows;
 // console.log(data.rows);
};



//dashboard
export const getUserName = async (req) => {

    let userid = Number(req.user.userId);

    const data = await pool.query(
        "SELECT user_email FROM users WHERE user_id = $1",
        [userid]
    );

    return data.rows[0]?.user_email;
 // console.log(data.rows[0]?.user_email);
};


export const getAllApplications = async () => {
  const data = await pool.query(
    `select applications.*, companies.company_name
     from applications
     inner join companies on applications.company_id = companies.company_id
     order by applications.applied_date desc`
  );

  return data;
};

export const searchApplicationsByCompany = async (search, req) => {
  const userId = Number(req.user.userId);

  const data = await pool.query(
    `select applications.*, companies.company_name
     from applications
     inner join companies on applications.company_id = companies.company_id
     where companies.company_name ilike $1 and applications.user_id = $2
     order by applications.applied_date desc`,
    [`%${search}%`, userId]
  );

  return data;
};

export const getApplicationsByStatus = async (status, req) => {
  const userId = Number(req.user.userId);

  const data = await pool.query(
    `select applications.*, companies.company_name
     from applications
     inner join companies on applications.company_id = companies.company_id
     where applications.status = $1 and applications.user_id = $2
     order by applications.applied_date desc`,
    [status, userId]
  );

  return data;
};

export const createApplication = async (body, req) => {
  const userId = Number(req.user.userId);

  const data = await pool.query(
    `insert into applications(role, status, applied_date, notes, company_id, user_id)
     values($1, $2, $3, $4, $5, $6)
     returning *`,
    [
      body.role,
      body.status,
      body.applied_date,
      body.notes,
      body.company_id,
      userId
    ]
  );

  return data;
};

export const updateApplication = async (body, id, req) => {
  const userId = Number(req.user.userId);

  const data = await pool.query(
    `update applications
     set role = $1, status = $2, applied_date = $3, notes = $4, company_id = $5
     where app_id = $6 and user_id = $7
     returning *`,
    [
      body.role,
      body.status,
      body.applied_date,
      body.notes,
      body.company_id,
      id,
      userId
    ]
  );

  return data;
};

export const deleteApplication = async (id, req) => {
  const userId = Number(req.user.userId);

  const data = await pool.query(
    "delete from applications where app_id = $1 and user_id = $2 returning app_id",
    [id, userId]
  );

  return data;
};