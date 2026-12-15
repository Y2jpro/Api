import express from "express";
import * as applicationController from "../controllers/applicationController.js";

const router = express.Router();
export const adminRouter = express.Router();

// Routes for the currently logged-in user
router.get("/", applicationController.getUserApplications);   


router.get("/list",applicationController.getAllcompanies);
  
  // data for dashboard; 

router.get("/data",applicationController.getDashboardData); 

router.get("/profile", applicationController.profile); 
//create application 
router.post("/", applicationController.createApplication);
//
router.put("/:id", applicationController.updateApplication);
router.delete("/:id", applicationController.deleteApplication);

// Admin-only route. app.js adds authHandler and roleHandler before this router.
adminRouter.get("/applications", applicationController.getAllApplications);

export default router;