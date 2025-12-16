/*
*********************************************************************************************************
 *  @Apex Class Name :   HealthSureServer
 *  @Author          :   <Pranay Saxena>(pranay.saxena@antrazal.com)
 *  @Company         :   Antrazal
 *  @Date            :   16-12-2025
 *  @Description     :   Entry point of the HealthSure Policy Operations Portal backend.
 *                       Initializes Express server, enables CORS and JSON parsing,
 *                       and registers patient and policy API routes.
 *
 *******************************************************************************************************
 *  JIRA ID     Developer                                               TITLE
 *  EZ-5        <Pranay Saxena>(pranay.saxena@antrazal.com)             Progressive add products LWC component development
********************************************************************************************************
*/

import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import policyRoutes from "./routes/policyRoute.js"
import patientRoutes from "./routes/patientRoutes.js"
dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/patients",patientRoutes);
app.use("/policies",policyRoutes);

app.get("/",(req,res)=>{
   return res.json({
   success: true,
   message: "WELCOME TO THE SERVER"
   });
});

app.listen(PORT,()=>{
   console.log(`Server is Running on ${PORT}`);
});