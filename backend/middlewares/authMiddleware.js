const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
    // Check for token in Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Unauthorized, no token" });
    }

    const token = authHeader.substring(7); // Remove "Bearer " prefix

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({ error: "Forbidden, invalid token" });
        }
        req.user = decoded; // Attach decoded user data to request
        next();
    });
};

module.exports = verifyToken;