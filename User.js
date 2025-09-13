
    const mongoose = require('mongoose');

    const UserSchema = new mongoose.Schema({
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        coins: { type: Number, default: 50000 }, // initial coins for the user
        level: { type: Number, default: 1 }, // user's level
        lastLogin: { type: Date, default: Date.now }
    });

    module.exports = mongoose.model('User', UserSchema);
    