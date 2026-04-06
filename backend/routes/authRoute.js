import express from 'express';
import authController from '../controllers/authController.js'; //! Import the authController to use its methods for handling authentication-related routes.

const router = express.Router(); //! Create a new router instance, meaning we can define routes on this router and then export it to be used in our main server file to help in keeping our code organized and modular.

router.post('/admin_login', authController.admin_login);


export default router;