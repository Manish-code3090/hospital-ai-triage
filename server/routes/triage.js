import express from "express"
import { aiExtraction } from "../services/aiExtractor.js";
import { log } from "console";

const triageRouter = express.Router();

triageRouter.post('/aiExtraction', async (req,res)=>{
   try {
     const data = req.body;
     console.log(req.body);
     
   //  const responce =  await aiExtraction(data);
    res.send(1)
    
   } catch (error) {
    console.log(error);
    
   }
})


export default triageRouter