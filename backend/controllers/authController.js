class authController {
    admin_login = async (req, res) => {
        try {
            const { email, password } = req.body;
        } catch (error) {
            res.status(500).json({ message: 'Internal server error' });
        }
    }
}


export default new authController();

//! This is a simple controller class for handling authentication-related logic. The admin_login method is defined to handle POST requests for admin login.