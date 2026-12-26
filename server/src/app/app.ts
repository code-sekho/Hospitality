import express from "express"  
import morgan from "morgan";
const app = express(); 
//  for console 
app.use(express.json()); 
app.use(morgan("dev"));




export default app;