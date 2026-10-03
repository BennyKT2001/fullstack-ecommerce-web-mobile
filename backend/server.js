import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import authRoute from './routes/authRoute.js';
import connectDB from './utils/db.js';

connectDB();

const app = express();
app.use(cors({
    origin: 'http://localhost:5173', //! This allows requests from the frontend running on this specific origin, which is important for development when the frontend and backend are running on different ports.
    credentials : true, //! This allows cookies and other credentials to be sent in cross-origin requests, which is often necessary for authentication purposes.
}));

const PORT = process.env.PORT || 7001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/api', authRoute); //! This will prefix all routes in authRoute with /api, so the admin login route will be /api/admin_login


app.get('/', (req, res) => {
    res.send('✅ Server is running successfully!');
});


app.listen(PORT, () => {
    console.log(`✅ Server is running on http://localhost:${PORT}`);
});