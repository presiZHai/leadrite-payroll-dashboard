import { google } from "googleapis";
import fs from "fs";
import path from "path";

// Resolve credentials path for both local and Docker
const credentialsPath = process.env.GOOGLE_APPLICATION_CREDENTIALS
  ? process.env.GOOGLE_APPLICATION_CREDENTIALS
  : path.resolve("./service-account.json");

if (!fs.existsSync(credentialsPath)) {
  throw new Error(
    `Google credentials file not found at ${credentialsPath}`
  );
}

// Create auth client
const auth = new google.auth.GoogleAuth({
  credentials: JSON.parse(
    fs.readFileSync(credentialsPath, "utf8")
  ),
  scopes: ["https://www.googleapis.com/auth/spreadsheets"]
});

// Create Sheets client
const sheets = google.sheets({ version: "v4", auth });

// --------------------
// EXPORTED FUNCTIONS
// --------------------

export async function readSheet(spreadsheetId, range) {
  if (!spreadsheetId) {
    throw new Error("SPREADSHEET_ID is not set");
  }

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range
  });

  return response.data.values || [];
}

export async function updateSheet(spreadsheetId, range, values) {
  if (!spreadsheetId) {
    throw new Error("SPREADSHEET_ID is not set");
  }

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range,
    valueInputOption: "USER_ENTERED",
    requestBody: { values }
  });
}