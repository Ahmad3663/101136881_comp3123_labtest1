
// logs_remove.js
const fs = require("fs");
const path = require("path");

const logsDir = path.join(__dirname, "Logs");

const removeLogs = () => {
  // Check if Logs directory exists
  if (!fs.existsSync(logsDir)) {
    console.log("Logs directory does not exist. Nothing to remove.");
    return;
  }

  // Read all files in Logs directory
  const files = fs.readdirSync(logsDir);

  // Output the file names and delete them
  files.forEach((file) => {
    const filePath = path.join(logsDir, file);
    console.log(`Deleting file: ${file}`);
    fs.unlinkSync(filePath);
  });

  // Remove the Logs directory itself
  fs.rmdirSync(logsDir);
  console.log("Logs directory removed");
};

removeLogs();