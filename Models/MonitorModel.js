import mongoose, { mongo } from 'mongoose';

const monitorSchema = new mongoose.Schema(
     {
    url: { 
      type: String, 
      required: true 
    },

    lastStatus: { 
      type: String, 
      default: "Unknown"   // Up / Down / Error
    },

    responseTime: { 
      type: Number, 
      default: 0   // Last measured response time in ms
    },

    history: [
      {
        status: String,          // "Up" / "Down"
        responseTime: Number,    // response time in ms
        checkedAt: { 
          type: Date, 
          default: Date.now 
        }
      }
    ]
  },
  { timestamps: true}
);

export default mongoose.model('Monitor', monitorSchema);