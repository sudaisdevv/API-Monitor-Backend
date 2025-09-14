import mongoose  from "mongoose";

const connectDB = async()=>{
    const conn = await mongoose.connect(process.env.DB)
    console.log("DB Done")
}

export default connectDB;