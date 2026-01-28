const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

/**
 * Middleware
 * This allows Express to read JSON bodies
 */
app.use(express.json());

/**
 * Path to data.json
 */
const dataFilePath = path.join(__dirname, "data.json");

/**
 * Read data from data.json safely
 */
function readData() {
  try {
    // If file does not exist, return empty array
    if (!fs.existsSync(dataFilePath)) {
      return [];
    }

    const fileData = fs.readFileSync(dataFilePath, "utf8");

    // If file is empty, return empty array
    if (!fileData) {
      return [];
    }

    return JSON.parse(fileData);
  } catch (error) {
    console.error("Error reading data:", error);
    return [];
  }
}

/**
 * Write data to data.json
 */
function writeData(data) {
  fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
}

/**
 * Test route (optional but useful)
 */
app.get("/", (req, res) => {
  res.send("KGL Procurement API is running");
});

/**
 * GET /kgl/procurement
 * Fetch all procurement records
 */
app.get("/kgl/procurement", (req, res) => {
  const records = readData();
  res.status(200).json(records);
});

/**
 * POST /kgl/procurement
 * Create a new procurement record
 */
app.post("/kgl/procurement", (req, res) => {
  // Defensive destructuring
  const { productName, tonnage, cost } = req.body || {};

  // Validate request body
  if (!productName || !tonnage || !cost) {
    return res.status(400).json({
      message: "productName, tonnage and cost are required",
    });
  }

  const records = readData();

  const newRecord = {
    id: Date.now(),
    productName,
    tonnage,
    cost,
  };

  records.push(newRecord);
  writeData(records);

  res.status(201).json({
    message: "Procurement record created successfully",
    record: newRecord,
  });
});

/**
 * Start the server
 */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
