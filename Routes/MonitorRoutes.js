import express from 'express';
import { addMonitor, getMonitors, checkMonitor } from "../Controllers/MonitorController.js"


const router = express.Router();

router.post("/" , addMonitor);
router.get("/" , getMonitors)
router.get("/check/:id" , checkMonitor)

export default router