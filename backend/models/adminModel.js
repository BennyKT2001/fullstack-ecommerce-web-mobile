import mongoose from "mongoose";
import bcrypt from "bcrypt";

const adminSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    role: {
        type: String,
        default: 'admin'
    },
}, {
    timestamps: true
});


const Admin = mongoose.model('Admin', adminSchema, 'admins');

export default Admin;

//! This Mongoose schema defines the structure of the Admin collection in MongoDB. It includes fields for name, email, password, image, and role, along with timestamps for when each document is created and updated.