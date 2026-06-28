const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  let token = req.headers.authorization;

  // ✅ Case 1: from Authorization header (Bearer token)
  if (token && token.startsWith("Bearer ")) {
    token = token.split(" ")[1];
  }

  // ✅ Case 2: from request body (your current Postman setup)
  if (!token && req.body && req.body.token) {
    token = req.body.token;
  }

  // ❌ No token found anywhere
  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};