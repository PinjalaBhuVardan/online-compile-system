const User = require("../models/user.model");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");


// REGISTER USER
const registerUser = async (req, res) => {

    try {

        const {
            name,
            email,
            phone,
            password,
            role
        } = req.body;


        // CHECK USER EXISTS
        const existingUser =
            await User.findOne({
                email
            });


        if (existingUser) {

            return res.status(400).json({

                message: "User already exists"

            });

        }


        // HASH PASSWORD
        const hashedPassword =
            await bcrypt.hash(password, 10);


        // CREATE USER
        const newUser = new User({

            name,

            email,

            phone,

            password: hashedPassword,

            role

        });


        // SAVE USER
        await newUser.save();


        res.status(201).json({

            message:
                "User Registered Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};



// LOGIN USER
const loginUser = async (req, res) => {

    try {

        const {
            email,
            password
        } = req.body;


        // FIND USER
        const user =
            await User.findOne({
                email
            });


        if (!user) {

            return res.status(400).json({

                message: "User not found"

            });

        }


        // CHECK PASSWORD
        const isMatch =
            await bcrypt.compare(

                password,

                user.password

            );


        if (!isMatch) {

            return res.status(400).json({

                message:
                    "Invalid credentials"

            });

        }


        // CREATE TOKEN
        const token = jwt.sign(

            {

                id: user._id,

                role: user.role

            },

            process.env.JWT_SECRET,

            {

                expiresIn: "7d"

            }

        );


        res.status(200).json({

            message: "Login Successful",

            token,

            user: {

                id: user._id,

                name: user.name,

                email: user.email,

                role: user.role

            }

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// EXPORT
module.exports = {

    registerUser,

    loginUser

};