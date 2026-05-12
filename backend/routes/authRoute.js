import express from 'express';
import authController from '../controllers/authController.js'; //! Import the authController to use its methods for handling authentication-related routes.
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router(); //! Create a new router instance, meaning we can define routes on this router and then export it to be used in our main server file to help in keeping our code organized and modular.

//!@ Admin authentication route
//!@ Generate token after successful login
router.post('/admin_login', authController.admin_login);


//!@ GET USER
//!@ Retrieve user information based on authenticated user's ID or role
router.get('/get-user', authMiddleware, authController.get_user);


export default router;