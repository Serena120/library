//for deciding who can access certain routes
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    // console.log(req.user.role);
    if (!allowedRoles.includes(req.user.role)) {
      console.log(req.user.role);
      return res
        .status(401)
        .json({ message: "Access Denied, You are unauthorized kiddo" });
    }
    next();
  };
};

module.exports = authorizeRoles;
