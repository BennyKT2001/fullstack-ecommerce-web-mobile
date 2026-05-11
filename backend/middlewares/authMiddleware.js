import jwt from 'jsonwebtoken';

export const authMiddleware = (req, res, next) => {
    const { accessToken } = req.cookies; //! This line extracts the accessToken from the cookies sent with the request. Cookies are often used to store authentication tokens on the client side.

    if (!accessToken) {
        //! If there is no accessToken in the cookies, it means the user is not authenticated. In this case, the middleware responds with a 401 Unauthorized status and a JSON error message.
        return res.status(401).json({ error: 'Access Denied: No Token Provided. Please Login First' });
    }
}