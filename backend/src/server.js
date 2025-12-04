import express from 'express';
import cors from 'cors';
import db from './config/db.js';
import authRoutes from './routes/authRoutes.js';

const app = express();

db.getConnection()
    .then(() => console.log('MySQL Connected'))
    .catch(err => console.log('MySQL Error: ', err));

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);

app.listen(5000, () => console.log('Server running on port 5000'));
