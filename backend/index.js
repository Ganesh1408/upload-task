/* eslint-disable no-undef */
const express = require("express");
const multer = require("multer");
const sqlite3 = require("sqlite3").verbose();
const { open } = require("sqlite");
const cors = require("cors");
const fs = require("fs");

const app = express();
const upload = multer({ dest: "uploads/" });
app.use(cors());

let db;

(async () => {
  db = await open({
    filename: "myfile.db",
    driver: sqlite3.Database
  });

  // Create table if not exists
  await db.run(`
    CREATE TABLE IF NOT EXISTS files (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT,
      filedata BLOB
    )
  `);

  // ✅ Start server only after DB is ready
  app.listen(5000, () => console.log("🚀 Server running on port 5000"));
})();

app.post("/upload", upload.array("myfiles"), async (req, res) => {

  if (!req.files || req.files.length === 0) {
    return res.status(400).send("No files uploaded");
  }

  try {
    for (const file of req.files) {
      console.log("Processing:", file.originalname);

      // ✅ Read file as binary
      const fileData = fs.readFileSync(file.path);

      // ✅ Insert binary data into DB
      await db.run(
        "INSERT INTO files (filename, filedata) VALUES (?, ?)",
        [file.originalname, fileData]
      );
    }

    console.log("Uploaded Files:", req.files);
    res.send("✅ Files uploaded and saved to DB as BLOB");
  } catch (err) {
    console.error("DB Error:", err.message);
    res.status(500).send("File upload failed");
  }
});
