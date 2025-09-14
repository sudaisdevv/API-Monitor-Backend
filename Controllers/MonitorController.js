import axios from 'axios';
import Monitor from '../Models/MonitorModel.js';


// ➤ Add new API to monitor
export const addMonitor = async (req , res)=>{
    try {
        const { url } = req.body;

        if(!url){
            return res.status(400).json( {message: "URL is required"});

        }
        const monitor = new Monitor({ url});
        await monitor.save();

        res.status(201).json(monitor)
    } catch (error) {
        res.status(500).json({ message: error.message})
    }
}

// ➤ Get all monitored APIs

export const getMonitors = async (req,res)=>{
    try {
        const monitors = await Monitor.find().sort({ createAt:-1});
        res.status(200).json(monitors);
    } catch (error) {
        res.status(500).json({ message: error.message})
    }
}

//Run Health Check on a specific API

export const checkMonitor = async (req, res) => {
  try {
    const monitor = await Monitor.findById(req.params.id);
    if (!monitor) {
      return res.status(404).json({ message: "Not Found" });
    }

    const start = Date.now();
    let status = "Down";
    let responseTime = 0;

    try {
      const response = await axios.get(monitor.url, { timeout: 5000 });
      responseTime = Date.now() - start;

      // ✅ Fix: count 2xx and 3xx as "Up"
      if (response.status >= 200 && response.status < 400) {
        status = "Up";
      } else {
        status = `Error ${response.status}`;
      }
    } catch (error) {
      responseTime = Date.now() - start;

      // Optional: log exact error for debugging
      console.log("Monitor error:", error.code || error.message);
    }

    // Update monitor record
    monitor.lastStatus = status;
    monitor.responseTime = responseTime;
    monitor.history.push({ status, responseTime });

    await monitor.save();

    res.json(monitor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
