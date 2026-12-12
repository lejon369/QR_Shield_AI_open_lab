
import express from "express";

import {
  scanQR,
  getHistory
} from "../controllers/scanController.js";

const router = express.Router();

router.post("/scan", scanQR);
router.get("/history", getHistory);

export default router;
