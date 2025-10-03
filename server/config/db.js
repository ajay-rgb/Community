

import mongoose from 'mongoose'
import dotenv from 'dotenv'

//load env variables
dotenv.config();

const conectDb = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected 🧶");
    }
    catch(error){
        console.error("could not connect", error);
        process.exit(1);
    }
}

export default conectDb;