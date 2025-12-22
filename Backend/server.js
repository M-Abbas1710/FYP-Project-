import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

import dbConnection from './config/dbConnection.js'
dbConnection();
import userRoutes from './Routes/UserRoutes/userRoutes.js'
 
const server = express();

server.use(express.json());
server.use(express.urlencoded({extended:true}));

server.use('/api',userRoutes);

const Port = process.env.Port || 3000;
server.listen(Port,()=>{
    console.log(`Server is Running at Port ${Port}`);
    
})