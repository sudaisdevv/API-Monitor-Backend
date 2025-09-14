import express from "express";
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './Config/DB.js'
import monitorRoutes from "./Routes/MonitorRoutes.js"

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB()

app.use("/api/monitors", monitorRoutes)


const PORT = process.env.PORT || 3000
app.listen(PORT, ()=> console.log(`Server on ${PORT}`)) 