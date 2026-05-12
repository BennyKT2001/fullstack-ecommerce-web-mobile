import jwt from 'jsonwebtoken';

const generateToken = async (data) => {
    const token = await jwt.sign(data, process.env.SECRET_KEY, { expiresIn: '2d' });
    return token;
}

export default generateToken;