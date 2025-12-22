import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
const dbConnection =async()=>{
    try {
        await mongoose.connect(process.env.DB_URL)
         console.log('Database Connected Successfully ');
         
    } catch (error) {
        res.send({message:error.message})
    }
}

export default dbConnection;