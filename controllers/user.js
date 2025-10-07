const bcrypt = require('bcryptjs');

const jwt = require('jsonwebtoken');

const User = require('../models/user');



// Controller function to create a new user
const registerUser = async (req, res) => {
    const {email, password, firstname, lastname } = req.body;
    try {
        const existingUser = await User.findOne({
            email: email
        });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        if (password != password) {
            return res.status(400).json({ message: 'Passwords do not match' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

      const result =  await User.create({
            email,
            password: hashedPassword,
            name :`${firstname} ${lastname}`
        });

        const token = jwt.sign({ email: result.email, id: result._id }, 'test', { expiresIn: "1h" });
        
        res.status(201).json({message:"user registered successfully!", result, token });
  
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { registerUser };