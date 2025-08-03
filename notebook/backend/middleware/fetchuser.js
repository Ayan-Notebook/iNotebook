var jwt = require('jsonwebtoken');
const JWT_SECRET = 'arpan121';

const fetchuser = (req, res, next) => {
    // Get the token from the 'auth-token' header
    const token = req.header('auth-token');
    if (!token) {
        return res.status(401).send({ error: 'Please authenticate using a valid token' });
    }

    try {
        // Verify the token
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded.user;  // Use 'decoded' instead of 'data'
        next();
    } catch (error) {
        return res.status(401).send({ error: 'Please authenticate using a valid token' });
    }
};

module.exports = fetchuser;
