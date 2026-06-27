import { spawn } from "child_process";
import { logger } from "../utils/logger.js";

const backupDB = (req, res) => {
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
    backup.stderr.on("data", (error) => {
      logger.error(error.toString());
    });
    backup.on("close", (code) => {
      if (code == 0)
        return res.status(201).json({ message: "Backedup successfully" });
      else return res.status(500).json({ message: "server error" });
    });
  } catch (error) {
    logger.error(error);
  }
};
export { backupDB };
