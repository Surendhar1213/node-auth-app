const jwt = require("jsonwebtoken");
require("dotenv").config();

function authMiddleware(req, res, next) {
  const token = req.headers["authorization"];

  if (!token) return res.status(403).json({ msg: "No token provided" });

  jwt.verify(token.split(" ")[1], process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ msg: "Unauthorized" });

    req.user = decoded;
    next();
  });
}

function roleMiddleware(role) {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ msg: "Forbidden: Insufficient role" });
    }
    next();
  };
}

module.exports = { authMiddleware, roleMiddleware };
