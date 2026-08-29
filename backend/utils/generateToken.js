import jwt from 'jsonwebtoken';

const generateToken = async (data) => {
    const token = await jwt.sign(data, process.env.SECRET_KEY, { expiresIn: '2d' });
    return token;
}

export default generateToken;

// This function generates a JSON Web Token (JWT) using the provided data and a secret key. The token is set to expire in 2 days.