const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
    try {

        let token;

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {

            token = req.headers.authorization.split(" ")[1];

            console.log("Authorization Header:", req.headers.authorization);
            console.log("Extracted Token:", token);

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            console.log("Decoded:", decoded);

            req.user = await User.findById(decoded.id).select("-password");

            return next();
        }

        return res.status(401).json({
            message: "Not authorized. No token provided."
        });

    } catch (err) {

        console.log("VERIFY ERROR:", err);

        return res.status(401).json({
            message: "Token is invalid."
        });

    }
};

const authorize = (...roles) => {
    return (req, res, next) => {

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access denied."
            });
        }

        next();
    };
};
module.exports = {
    protect,
    authorize,
};