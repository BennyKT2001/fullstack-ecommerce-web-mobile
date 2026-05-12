import Admin from "../models/adminModel.js";
import generateToken from "../utils/generateToken.js";
import { responseReturn } from "../utils/response.js";
import bcrypt from "bcrypt";

class authController {
    admin_login = async (req, res) => {
        const { email, password } = req.body;
        try {
            const admin = await Admin.findOne({ email }).select('+password');
            // console.log(admin);

            if (admin) {
                const isPasswordMatch = await bcrypt.compare(password, admin.password);
                    // console.log(isPasswordMatch);
                    if (isPasswordMatch) {
                        const token = await generateToken({
                            id: admin.id,
                            role: admin.role
                        })
                        res.cookie('accessToken', token, {
                            httpOnly: true,
                            secure: process.env.NODE_ENV === 'production', //! This ensures that the cookie is only sent over HTTPS in production, enhancing security.
                            sameSite: 'strict', //! This helps prevent CSRF attacks by ensuring the cookie is only sent in requests originating from the same site.
                            expires: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000) //! This sets the cookie to expire in 2 days, which is a common duration for authentication tokens. After this period, the user will need to log in again to obtain a new token.
                        });
                        responseReturn(res, 200, { message: ' Admin login successful ✅', token });
                        
                    } else {
                        responseReturn(res, 401, { error: ' Invalid password ❌' });
                    }
            } else {
                responseReturn(res, 404, { error: '❌ Email not found ❌' });
            }

        } catch (error) {
            responseReturn(res, 500, { message: '❌ Server error during admin login ❌', error: error.message });
        }
    }

    get_user = async (req, res) => {
        //! retrieve user info based on authenticated user's ID or role.
        const { id, role} = req;
        try {
            if (role === 'admin') {
                const user = await Admin.findById(id).select('-password')
                responseReturn(res, 200, { message: 'User retrieved successfully', userInfo: user });
            } else {
                responseReturn(res, 401, { error: 'Unauthorized access' });
                console.log('Unauthorized access attempt to get user info');
            }
        } catch (error) {
            responseReturn(res, 500, { message: 'Server error during user retrieval', error: error.message });
            console.error('Server error during user retrieval', error);
        }
    }
}

export default new authController();

//! This is a simple controller class for handling authentication-related logic. The admin_login method is defined to handle POST requests for admin login.