const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL,
        pass: process.env.PASS
    }
});

function sendVerificationEmail(email, token) {

    const verificationLink = `http://localhost:3000/verify?token=${token}`;

    const mailOptions = {
        from: process.env.EMAIL,
        to: "shenoyprathameshv@gmail.com",
        subject: "Email Verification",
        text: `Click the link to verify your account: ${verificationLink}`
    };

    transporter.sendMail(mailOptions, (error, info) => {

        if (error) {
            console.log("Error:", error);
        }
        else {
            console.log("Email sent:", info.response);
        }

    });

}

module.exports = sendVerificationEmail;