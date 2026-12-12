
import Scan from "../models/Scan.js";
import { assessRisk } from "../services/riskEngine.js";
import { analyzeWithGemini } from "../services/geminiService.js";

export const scanQR = async (req, res) => {
  try {
    const { content } = req.body;

    if (
      typeof content !== "string" ||
      !content.trim() ||
      content.length > 2048
    ) {
      return res.status(400).json({
        message: "Invalid QR content"
      });
    }

    const value = content.trim();

    let assessment;
    let aiExplanation = "AI analysis is unavailable.";

    try {
      const url = new URL(value);

      if (!["http:", "https:"].includes(url.protocol)) {
        throw new Error("Unsupported protocol");
      }

      assessment = assessRisk(value);

      try {
        aiExplanation = await analyzeWithGemini(
          value,
          assessment
        );
      } catch (error) {
        console.error("Gemini Error:", error.message);
      }

    } catch {
      assessment = {
        score: 0,
        level: "UNKNOWN",
        indicators: ["QR content is not a supported HTTP/HTTPS URL"]
      };
    }

    const scan = await Scan.create({
      content: value,
      type: assessment.level === "UNKNOWN" ? "TEXT" : "URL",
      riskScore: assessment.score,
      riskLevel: assessment.level,
      indicators: assessment.indicators,
      aiExplanation
    });

    return res.status(200).json({
      success: true,
      scan
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "QR analysis failed"
    });
  }
};

export const getHistory = async (req, res) => {
  try {
    const scans = await Scan.find()
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(scans);
  } catch {
    res.status(500).json({
      message: "Could not retrieve history"
    });
  }
};
