import dotenv from "dotenv";
dotenv.config();

console.log("SPREADSHEET_ID =", process.env.SPREADSHEET_ID);

import express from "express";
import cors from "cors";
import helmet from "helmet";

import sheetsRoutes from "./routes/sheets.js";
import loanRoutes from "./routes/loan.js";
import otherDeductionsRoutes from "./routes/otherDeductions.js";


const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.use("/api/sheets", sheetsRoutes);
app.use("/api/loan", loanRoutes);
app.use("/api/other-deductions", otherDeductionsRoutes);


app.get("/", (req, res) => {
  res.send("Super Leadrite Payroll API running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});