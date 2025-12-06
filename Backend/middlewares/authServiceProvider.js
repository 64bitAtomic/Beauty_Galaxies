const jwt = require('jsonwebtoken');

const authServiceProvider = (req, res, next) => {
    const { token }  = req.headers;
    if (!token) {
        return res.status(401).json({ success: false, message: 'UnAuthorized Access' });
    }   
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_SERVICEPROVIDER);
        req.providerId = decoded.id;
        next();
    }  catch (err) {
        console.error('Token verification error:', err);
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }   
};

module.exports = authServiceProvider;