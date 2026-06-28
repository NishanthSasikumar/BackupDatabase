import { spawn } from "child_process";
import { logger } from "../utils/logger.js";

const backupDB = () => {
  try {
    const backup = spawn("mongodump", [
      "--db",
      "sample",
      "--collection",
      "users",
      `--archive=./backups/backup-${Date.now()}.archive`,
      "--gzip"
    ]);
    backup.stdout.on("data", (data) => {
      logger.info(data.toString());
    });
    backup.stderr.on("data", (data) => {
      logger.info(data.toString());
    });
    backup.on("close", (code) => {
      logger.info("Child closed")
    });
  } catch (error) {
    logger.error(error);
  }
};
export { backupDB };
