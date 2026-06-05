const fs = require('fs');
const path = require('path');

/**
 * Logging middleware - logs all requests to console and file
 */
exports.logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const logMessage = `${timestamp} - ${req.method} ${req.path}`;

  console.log(logMessage);

  // Optionally log to file
  const logsDir = path.join(__dirname, '../../logs');
  if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir);
  }

  const logFile = path.join(logsDir, 'app.log');
  fs.appendFileSync(logFile, logMessage + '\n');

  next();
};
