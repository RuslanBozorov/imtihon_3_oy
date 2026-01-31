import path from "path";
import winston from "winston";
const logDirectory = path.join(process.cwd(), "src", "log");

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp({
      format: "YYYY-MM-DD HH:mm:ss",
    }),
    winston.format.printf(
      (info) =>
        `${info.timestamp} ${info.level}: ${info.message} : ${info.stack}`,
    ),
  ),
  transports: [
    new winston.transports.File({
      filename: path.join(logDirectory, "logger.log"),
      level: "error",
    }),
  ],
});

export default logger;
