import express from "express";
import { readSheet, updateSheet } from "../services/googleSheetsService.js";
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
      `${SHEETS.otherDeductions}!A1:H`
    );

    res.json({ data });
  } catch (error) {
    console.error("OTHER DEDUCTIONS ERROR:", error.message);
    res.status(500).json({ error: error.message });
  }
});

/*
  Future use:
  POST endpoint for adding deductions
*/
router.post("/", async (req, res) => {
  try {
    res.status(501).json({ error: "Not implemented yet" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;