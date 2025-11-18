
// logs_add.js
const fs = require("fs");
const path = require("path");

// Directory name "Logs" inside this folder
const logsDir = path.join(__dirname, "Logs");

const createLogs = () => {
  // If Logs directory does not exist, create it
  if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir);
    console.log("Logs directory created");
  } else {
    console.log("Logs directory already exists");
  }

  // Change current working directory to Logs
  process.chdir(logsDir);

  // Create 10 files: log0.txt ... log9.txt
  for (let i = 0; i < 10; i++) {
    const fileName = `log${i}.txt`;
    const content = `This is log file number ${i}\n`;

    fs.writeFileSync(fileName, content);
    console.log(`Created file: ${fileName}`);
  }
};

createLogs();