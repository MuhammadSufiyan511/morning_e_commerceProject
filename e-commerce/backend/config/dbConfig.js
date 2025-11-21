import mongoose from 'mongoose'

/// mongoDB connection
const connection = async()=>{
    try {
    await mongoose.connect(process.env.CONN_STRING);
    console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.log("Failed to connect to DB", error);
        
    }
}

export default connection;