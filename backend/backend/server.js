
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: [
    "https://masterman658.github.io",
    "https://fxtradersglobal.com",
    "https://www.fxtradersglobal.com"
  ]
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "FX Traders Global Backend is running"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    project: "FX Traders Global"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
 
