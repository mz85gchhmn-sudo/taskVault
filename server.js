// task vault api
// no frontend test using tool like postman 

import 'dotenv/config';
import express from "express";
import connectDb from './config/db.js';
import userRoutes from './routes/user.routes.js';

const app = express();

app.use(express.json());
app.use('/api/users',userRoutes);

const PORT = process.env.PORT ||5000;

connectDb().then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server running on port ${PORT}`);
    });
})
.catch((err)=>{
    console.log('Failed to connect to db:' ,err.message);
})