const jwt = require('jsonwebtoken');

const authUser = (req, res, next) => {
    const { token }  = req.headers;
    if (!token) {
        return res.status(401).json({ success: false, message: 'UnAuthorized Access' });
    }   
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log("Token verified for userId:", decoded);
        req.userId = decoded.userId;
        next();
    }  catch (err) {
        console.error('Token verification error:', err);
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }   
};

module.exports = authUser;