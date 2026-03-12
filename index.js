const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
const PORT = 3000;
app.use(express.json());
const key = "hello_this_is_pratham";

const users = {
    pratham: "abc123",
    rahul: "rahul123",
    ankit: "ankit123"
};

app.post('/login', (request, response) => {

    const { username, password } = request.body;

    if (users[username] && users[username] === password) {

        const store = {
            username: username
        };

        const token = jwt.sign(store, key, { expiresIn: "1h" });

        response.json({
            message: "token generated",
            token: token
        });

    } else {

        response.status(401).json({
            message: "token is not generated",
            valid: "Invalid credentials"
        });

    }

});

app.get('/check', (request, response) => {

    const token = request.headers.authorization;

    if (!token) {

        return response.status(402).json({
            message: "Token is required"
        });

    }

    try {

        const decoded = jwt.verify(token, key);
 console.log({
    name: decoded.username,
    password:decoded.password
});
        response.json({
            message: "Token is valid",
            user: decoded
        });

    } catch (error) {

        response.status(403).json({
            message: "Token is Invalid"
        });

    }

});

app.listen(PORT, () => {
    console.log("Server is Running...");
});