const jwt = require("jsonwebtoken");

const SECRET_KEY = "hello_this_is_pratham";

function generateToken(email, role = 'user', verify = false) {
    const payload = {
        email: email,
        role: role,
        verify: verify
    };

    const token = jwt.sign(payload, SECRET_KEY, {
        expiresIn: "1h"
    });

    return token;
}

function verifyAccess(token) {
    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        return decoded;
    } catch (error) {
        return null;
    }
}

module.exports = { generateToken, verifyAccess };