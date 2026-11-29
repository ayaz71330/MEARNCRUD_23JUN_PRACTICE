const app=require('./app');
const {port}=require('./config/env');
const connectDB=require('./config/db');

connectDB().then(()=>{
    app.listen(port,()=>{
        console.log(`Auth service is running on port ${port}`);
    });
}).catch((error)=>{
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
});