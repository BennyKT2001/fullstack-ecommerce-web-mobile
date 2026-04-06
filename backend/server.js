import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import authRoute from './routes/authRoute.js';

const PORT = process.env.PORT || 7001;

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/api', authRoute); //! This will prefix all routes in authRoute with /api, so the admin login route will be /api/admin_login


app.get('/', (req, res) => {
    res.send('✅ Server is running successfully!');
});


app.listen(PORT, () => {
    console.log(`✅Server is running on http://localhost:${PORT}`);
});