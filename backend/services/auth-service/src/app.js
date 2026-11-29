const express=require('express');
const connectDB=require('./config/db');
const {port}=require('./config/env');
const authRoutes=require('./routes/auth.routes');
const app=express();

app.use(express.json());
app.use('/api/auth', authRoutes);

    app.listen(port,async()=>{
    await connectDB();
    console.log(`Auth service is running on port ${port}`);
});