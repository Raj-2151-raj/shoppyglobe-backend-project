import express from 'express';
import dotenv from 'dotenv';
import db from './config/db.js'; // connected to DB


dotenv.config();

const app = express();

app.use(express.json());


const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));