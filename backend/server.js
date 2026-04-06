import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const PORT = process.env.PORT || 7001;

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('✅Server is running successfully!');
});


app.listen(PORT, () => {
    console.log(`✅Server is running on http://localhost:${PORT}`);
});