import * as validation from "../validators/applicationValidator.js";
import * as applicationService from "../service/applicationService.js";


export const profile = (req, res) => {
  return res.status(200).json({
    userId: req.user.userId,
    role: req.user.role,
    message: "Profile data"
  });
};


//dashBoard for companies
export const getAllcompanies = async (req, res) => {

    try {

  const companies = await applicationService.getAllCompanies();
        return res.status(200).json({
            companies
        });

    } catch (err) {

        return res.status(500).json({
            message: "Error fetching companies",
            error: err.message
        });

    }
};


//dashboard data!! 
export const getDashboardData = async (req, res) => {

    try {
        const Count = await applicationService.getCount(req);

        const userEmail = await applicationService.getUserName(req);

        const applications = await applicationService.getUserApplications(req);

        res.status(200).json({
            Count,
            applications,
            userEmail
        });

    } catch (err) { 
         
        res.status(500).json({
            message: err.message
        });
    }
};





export const getUserApplications = async (req, res, next) => {
  try {
    const search = req.query.search;
    const status = req.query.status;

    let data;

    if (search) {
      data = await applicationService.searchApplicationsByCompany(search, req);
    } else if (status) {
      data = await applicationService.getApplicationsByStatus(status, req);
    } else {
      data = await applicationService.getUserApplications(req);
    }

    return res.status(200).json(data.rows);
  } catch (err) {
    return next(err);
  }
};

export const getAllApplications = async (req, res, next) => {
  try {
    const data = await applicationService.getAllApplications();
    return res.status(200).json(data.rows);
  } catch (err) {
    return next(err);
  }
};

export const createApplication = async (req, res, next) => {
  const body = req.body;
  const result = validation.applicationSchema.safeParse(body);

  if (!result.success) {
    const err = new Error(result.error.issues[0].message);
    err.statusCode = 400;
    return next(err);
  }

  try {
    const companyData = await applicationService.isCompanyExist(body.company_id);

    if (companyData.rowCount === 0) {
      const err = new Error("Company does not exist");
      err.statusCode = 404;
      return next(err);
    }

    const data = await applicationService.createApplication(body, req);

    return res.status(201).json({
      message: `Application ${data.rows[0].app_id} created successfully`,
      data: data.rows[0]
    });
  } catch (err) {
    return next(err);
  }
};

export const updateApplication = async (req, res, next) => {
  const body = req.body;
  const id = Number(req.params.id);
  const result = validation.applicationSchema.safeParse(body);

  if (!Number.isInteger(id) || id <= 0) {
    const err = new Error("Invalid application id");
    err.statusCode = 400;
    return next(err);
  }

  if (!result.success) {
    const err = new Error(result.error.issues[0].message);
    err.statusCode = 400;
    return next(err);
  }

  try {
    const applicationData = await applicationService.isApplicationExist(id, req);

    if (applicationData.rowCount === 0) {
      const err = new Error("Application not found");
      err.statusCode = 404;
      return next(err);
    }

    const companyData = await applicationService.isCompanyExist(body.company_id);

    if (companyData.rowCount === 0) {
      const err = new Error("Company does not exist");
      err.statusCode = 404;
      return next(err);
    }

    const data = await applicationService.updateApplication(body, id, req);

    return res.status(200).json({
      message: "Application updated successfully",
      data: data.rows[0]
    });
  } catch (err) {
    return next(err);
  }
};

export const deleteApplication = async (req, res, next) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    const err = new Error("Invalid application id");
    err.statusCode = 400;
    return next(err);
  }

  try {
    const data = await applicationService.deleteApplication(id, req);

    if (data.rowCount === 0) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    return res.status(200).json({
      message: `Application ${id} deleted successfully`
    });
  } catch (err) {
    return next(err);
  }
};