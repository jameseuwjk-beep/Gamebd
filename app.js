
    const express = require('express');
    const mongoose = require('mongoose');
    const User = require('./models/User'); // MongoDB User Schema
    const bcrypt = require('bcrypt');
    const app = express();
    const PORT = process.env.PORT || 3000;

    app.use(express.json());

    // MongoDB connection
    mongoose.connect('mongodb://localhost:27017/newtenpatti', { useNewUrlParser: true, useUnifiedTopology: true })
      .then(() => console.log('MongoDB Connected'))
      .catch(err => console.log('MongoDB Connection Error: ', err));

    // Routes
    app.post('/login', async (req, res) => {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (user && await bcrypt.compare(password, user.password)) {
            res.json({ success: true, message: 'Login Successful' });
        } else {
            res.json({ success: false, message: 'Invalid credentials' });
        }
    });

    // Start Server
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
    