import express from "express"
import dotenv from  "dotenv"
import { logger } from "./utils/logger.js";
import { backupDB } from "./routes/backupDB.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use("/",backupDB)
app.listen(process.env.PORT,()=>{
    logger.info(`Server starts running ${process.env.PORT}`);
})