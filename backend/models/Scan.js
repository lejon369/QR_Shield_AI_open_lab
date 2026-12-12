
import mongoose from "mongoose";

const scanSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ["URL", "TEXT"],
      required: true
    },
    riskScore: {
      type: Number,
      min: 0,
      max: 100
    },
    riskLevel: {
      type: String,
      enum: ["SAFE", "SUSPICIOUS", "MALICIOUS", "UNKNOWN"]
    },
    indicators: [String],
    aiExplanation: String
  },
  { timestamps: true }
);

export default mongoose.model("Scan", scanSchema);
