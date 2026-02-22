import express from "express";
import { readSheet } from "../services/googleSheetsService.js";
import { SHEETS } from "../utils/sheetMap.js";

const router = express.Router();

router.get("/:branch", async (req, res) => {
  try {
    const spreadsheetId = process.env.SPREADSHEET_ID;

    if (!spreadsheetId) {
      throw new Error("SPREADSHEET_ID is not set");
    }

    const sheetName = SHEETS[req.params.branch];
    if (!sheetName) {
      return res.status(400).json({ error: "Invalid branch" });
    }

    const data = await readSheet(
      spreadsheetId,
      `${sheetName}!A1:H`
    );

    res.json({ data });
  } catch (error) {
    console.error("SHEET ERROR:", error.message);
    res.status(500).json({ error: error.message });
  }
});

export default router;