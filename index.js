import express from 'express';
import dotenv from 'dotenv';

dotenv.config();


const app = express();
const PORT = 5000;

app.use(express.json());



app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
export default app;

// This is the main entry point for the application.
// and defines a simple route that responds with "Hello World!".
