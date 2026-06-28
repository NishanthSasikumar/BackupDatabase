import express from "express"
import dotenv from  "dotenv"
import cron from "node-cron"
import { logger } from "./utils/logger.js";
import { backupDB } from "./routes/backupDB.js";

dotenv.config();
const app = express();

app.listen(process.env.PORT,()=>{
    logger.info(`Server starts running ${process.env.PORT}`);
})

cron.schedule("*/1 * * * *",()=>{
    backupDB();
})