const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

const dataFilePath = path.join(__dirname, "data.json");

function readData() {
  try {

    if (!fs.existsSync(dataFilePath)) {
      return [];
    }

    const fileData = fs.readFileSync(dataFilePath, "utf8");

    if (!fileData) {
      return [];
    }

    return JSON.parse(fileData);
  } catch (error) {
    console.error("Error reading data:", error);
    return [];
  }
}

function writeData(data) {
  fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
}

app.get("/", (req, res) => {
  res.send("KGL Procurement API is running");
});

app.get("/kgl/procurement", (req, res) => {
  const records = readData();
  res.status(200).json(records);
});

app.post("/kgl/procurement", (req, res) => {

  const { productName, tonnage, cost } = req.body || {};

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

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
