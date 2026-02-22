import express from "express";
import { readSheet } from "../services/googleSheetsService.js";
import { SHEETS } from "../utils/sheetMap.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const spreadsheetId = process.env.SPREADSHEET_ID;

    if (!spreadsheetId) {
      throw new Error("SPREADSHEET_ID is not set");
    }

    const data = await readSheet(
      spreadsheetId,
      `${SHEETS.loan}!A1:G`
    );

    res.json({ data });
  } catch (error) {
    console.error("LOAN ERROR:", error.message);
    res.status(500).json({ error: error.message });
  }
});

export default router;