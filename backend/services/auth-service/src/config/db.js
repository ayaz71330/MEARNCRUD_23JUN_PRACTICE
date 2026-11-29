const mongoose=require('mongoose');
const {mongoUri}=require('./env');

const connectDB=async()=>{
    try{
        const conn=await mongoose.connect(mongoUri);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return conn.connection.db;
        }catch(error){
        console.error(`MongoDB connection error: ${error.message}`);
        process.exit(1);
    }finally{
        mongoose.connection.close();
    }
}

module.exports=connectDB;
