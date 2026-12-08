const bcrypt = require("bcryptjs");
const User = require("../models/userModel");

exports.register = (req, res) => {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    User.findByEmail(email, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        if (results.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        bcrypt.hash(password, 10, (err, hashedPassword) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Password Hashing Failed"
                });
            }

            User.createUser(name, email, hashedPassword, (err) => {

                if (err) {
                    return res.status(500).json({
                        success: false,
                        message: "Registration Failed"
                    });
                }

                return res.status(201).json({
                    success: true,
                    message: "User Registered Successfully"
                });

            });

        });

    });

};

exports.login = (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {

        return res.status(400).json({
            success: false,
            message: "Email and Password are required"
        });

    }

    User.findByEmail(email, (err, results) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Database Error"
            });

        }

        if (results.length === 0) {

            return res.status(401).json({
                success: false,
                message: "Invalid Email or Password"
            });

        }

        const user = results[0];

        bcrypt.compare(password, user.password, (err, isMatch) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: "Password Comparison Failed"
                });

            }

            if (!isMatch) {

                return res.status(401).json({
                    success: false,
                    message: "Invalid Email or Password"
                });

            }

            return res.status(200).json({

                success: true,
                message: "Login Successful",

                user: {

                    id: user.id,
                    name: user.name,
                    email: user.email

                }

            });

        });

    });

};