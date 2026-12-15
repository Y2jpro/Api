const roleHandler = (req, res, next) => {
  const role = req.user?.role;

  if (role !== "admin") {
    return res.status(403).json({
      message: "Only admins can access this route"
    });
  }

  return next();
};

export default roleHandler;