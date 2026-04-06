class authController {
    admin_login = async (req, res) => {
        console.log('Admin login request received:', req.body);
        res.status(200).json({ message: 'Admin login successful' });
    }
}


export default new authController();

//! This is a simple controller class for handling authentication-related logic. The admin_login method is defined to handle POST requests for admin login.