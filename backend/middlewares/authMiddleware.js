import jwt from 'jsonwebtoken';

export const authMiddleware = (req, res, next) => {
    const { accessToken } = req.cookies; //! This line extracts the accessToken from the cookies sent with the request. Cookies are often used to store authentication tokens on the client side.

    if (!accessToken) {
        //! If there is no accessToken in the cookies, it means the user is not authenticated. In this case, the middleware responds with a 401 Unauthorized status and a JSON error message.
        return res.status(401).json({ error: 'Access Denied: No Token Provided. Please Login First' });
    }

    else {
        try {
            const decodedToken = jwt.verify(accessToken, process.env.SECRET_KEY); //! If the accessToken is present, the middleware attempts to verify it using the jwt.verify method. This checks if the token is valid and was signed with the correct secret key. If the token is valid, the decoded payload (which contains user information) is stored in req.user for use in subsequent middleware or route handlers. Finally, the next() function is called to pass control to the next middleware or route handler in the stack.

            req.role = decodedToken.role; //! This line extracts the user's role from the decoded token and assigns it to req.role,  useful for implementing role-based access control within this application, allowing you to restrict certain routes or actions based on the user's role.

            req.id = decodedToken.id; //! This line extracts the user's ID from the decoded token and assigns it to req.id, which can be used in subsequent middleware or route handlers to identify the authenticated user and perform actions specific to that user.

            // req.user = decodedToken;
            next();
        } catch (error) {
            return res.status(401).json({ error: 'Access Denied: Invalid Token. Please Login Again' }); //! If the token verification fails (e.g., if the token is invalid or expired), the middleware catches the error and responds with a 401 Unauthorized status and a JSON error message indicating that the token is invalid and prompting the user to log in again.
        }
    }
}