import winston from "winston";

const {timestamp,combine,colorize,printf} = winston.format;

const myLogger = printf(({timestamp,level,message})=>{
    return `${timestamp} ${level} ${message}`;
})
const logger = winston.createLogger({
    level : "http",
    transports : [
        new winston.transports.Console()
    ],
    format : combine(timestamp(),colorize(),myLogger)

})

export {logger};