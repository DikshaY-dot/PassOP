
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Password = require('./models/Password');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected");

        app.listen(port, () => {
            console.log(`Server running on port ${port}`);
        });
    })
    .catch((err) => {
        console.error("MongoDB connection failed:", err);
    });


// 1. POST - Save password
app.post('/passwords', async (req, res) => {
    try {
        const password = new Password(req.body);

        await password.save();

        res.status(201).json(password);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 2. GET - Fetch all passwords
app.get('/passwords', async (req, res) => {
    try {
        const passwords = await Password.find();

        res.status(200).json(passwords);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 3. PUT - Update password
app.put('/passwords/:id', async (req, res) => {
    try {
        const updatedPassword = await Password.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedPassword) {
            return res.status(404).json({
                message: "Password not found"
            });
        }

        res.status(200).json(updatedPassword);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 4. DELETE - Delete password
app.delete('/passwords/:id', async (req, res) => {
    try {
        const deletedPassword = await Password.findByIdAndDelete(
            req.params.id
        );

        if (!deletedPassword) {
            return res.status(404).json({
                message: "Password not found"
            });
        }

        res.status(200).json({
            message: "Password deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
