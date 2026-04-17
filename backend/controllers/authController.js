import Admin from "../models/adminModel.js";
import { responseReturn } from "../utils/response.js";

class authController {
    admin_login = async (req, res) => {
        const { email, password } = req.body;
        try {
            const admin = await Admin.findOne({ email }).select('+password');
            // console.log(admin);

            if (admin) {
                
            } else {
                responseReturn(res, 404, { Error: '❌ Email not found' });
            }

        } catch (error) {
            responseReturn(res, 500, { message: '❌ Server error during admin login', error: error.message });
        }
    }
}

export default new authController();

//! This is a simple controller class for handling authentication-related logic. The admin_login method is defined to handle POST requests for admin login.