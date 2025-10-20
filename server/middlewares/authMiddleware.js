const jwt = require("jsonwebtoken");

//for authenting the user before responding with the list of books
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
    // if (err) throw new Error("ghgjg");
    req.user = user;
    // console.log(user);
    next();
  });
}

//function for generating tokens
function generateAccessToken(user) {
  return jwt.sign(user, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "30d" });
}

module.exports = { authenticateToken, generateAccessToken };
