const User = require("../models/userModel");
const { hashPassword, comparePassword } = require("../utils/password");
const { generateToken } = require("../utils/jwt");
// ======================
// Register User
// ======================
const registerUser = async (req, res) => {
    console.log(req.body);

    try {

        const { full_name, email, password } = req.body;

        // Check if all fields are provided
        if (!full_name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Check if user already exists
        User.findUserByEmail(email, async (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.length > 0) {
                return res.status(400).json({
                    success: false,
                    message: "Email already exists"
                });
            }

            // Hash Password
            const hashedPassword = await hashPassword(password);

            const user = {
                full_name,
                email,
                password: hashedPassword,
                role: "User"
            };

            // Save User
            User.createUser(user, (err) => {

                if (err) {
                    return res.status(500).json(err);
                }

                res.status(201).json({
                    success: true,
                    message: "User Registered Successfully"
                });

            });

        });

    } catch (error) {

        res.status(500).json(error);

    }

};


// ======================
// Login User
// ======================
const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // Find user by email
        User.findUserByEmail(email, async (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Database error"
                });
            }

            // User not found
            if (result.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password"
                });
            }

            const user = result[0];

            // Compare password
            const passwordMatch = await comparePassword(
                password,
                user.password
            );

            if (!passwordMatch) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password"
                });
            }

            // Login successful
            // Generate JWT token
            const token = generateToken(user);

            // Login successful
            res.status(200).json({
                success: true,
                message: "Login successful",
                token: token,
                user: {
                    id: user.id,
                    full_name: user.full_name,
                    email: user.email,
                    role: user.role
                }
            });

        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Server error"
        });

    }

};
module.exports = {
    registerUser,
    loginUser
};