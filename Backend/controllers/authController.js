const User = require("../models/userModel");
const { hashPassword, comparePassword } = require("../utils/password");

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

module.exports = {
    registerUser
};