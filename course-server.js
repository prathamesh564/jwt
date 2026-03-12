const express = require('express');
const students = require('./students');
const sendVerificationEmail = require('./mailer');
const { generateToken, verifyAccess } = require('./logic');

const app = express();
app.use(express.json());
const authenticate = (request, response, next) => {
    const token = request.headers.authorization;

    if (!token) {
        return response.status(401).send("Authorization is missing");
    }

    try {
  
        const user_metadata = verifyAccess(token);

      
        if (!user_metadata || !user_metadata.email) {
            return response.status(401).send("Invalid or expired token");
        }

        const student = students.find((stu) => stu.email === user_metadata.email);

        if (!student) {
            return response.status(404).send("User not found in system");
        }

        if (!student.access) {
            return response.status(403).send("Access denied. Please verify your email first.");
        }
        if (request.originalUrl === "/admin/dashboard") {
            if (user_metadata.role === "admin") {
                return next();
            } else {
                return response.status(403).send("User with insufficient permission (Admin only)");
            }
        }

        request.user = user_metadata;
        next();

    } catch (error) {
        console.error("Auth Middleware Error:", error.message);
        response.status(401).send("Authorization failed");
    }
};

app.post('/register', (req, res) => {
    const { name, email, password, confirm_password } = req.body;

    if (password !== confirm_password) {
        return res.status(400).json({ message: "Passwords do not match" });
    }

    const token = generateToken(email, 'user', true);

    students.push({
        name,
        email,
        password,
        token,
        verified: false,
        access: false
    });

    sendVerificationEmail(email, token);

    res.json({ 
        message: "Registration successful. Check your email for verification.",
        token: token 
    });
});

app.get('/verify', (request, response) => {
    try {
        const token = request.query.token;
        
        if (!token) {
            return response.status(400).json({ message: "Token is missing from URL" });
        }

        const user = verifyAccess(token);

        if (!user || !user.email) {
            return response.status(401).json({ message: "Invalid or expired verification token" });
        }

        const student = students.find((stu) => stu.email === user.email);

        if (!student) {
            return response.status(404).json({ message: "No student found with this email" });
        }

        student.access = true;
        student.verified = true;

        response.json({ message: "Email verified successfully. You can now access the dashboard." });
    } catch (error) {
        console.error("Verification Error:", error.message);
        response.status(500).json({ error: "Internal server error during verification" });
    }
});

app.post("/dashboard", authenticate, (request, response) => {
    response.json({ 
        message: "Student Dashboard Access",
        students: students 
    });
});

app.post("/admin/dashboard", authenticate, (request, response) => {
    response.json({ 
        message: "Admin Dashboard Access",
        students: students 
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});