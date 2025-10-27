import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import router from './routes/roomRoutes.js';


dotenv.config(); // Neccessary for using .env file

const app  = express();
// middleware
app.use(express.json());

app.use("/api/home", router);

connectDB().then(() => {
    app.listen(3000, () => {
        console.log("server started on port 3000");
    });
});
