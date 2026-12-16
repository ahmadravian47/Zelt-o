const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1]; // Get token from Authorization header

    if (!token) {
        return res.status(401).json({ error: "Unauthorized, no token" });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({ error: "Forbidden, invalid token" });
        }
        req.user = decoded; // Attach decoded user data to request
        next();
    });
};

module.exports = verifyToken;