import mongoose from "mongoose";

const connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.DB_NAME);
        console.log("✅ MongoDB Connected");
        
    } catch (error) {
        console.log("❌ MongoDB connection error:", error);
        process.exit(1); // Exit process with failure
    }
}

export default connectDB;