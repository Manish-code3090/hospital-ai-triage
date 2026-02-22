import express from "express"
import { aiExtraction } from "../services/aiExtractor";

const triageRouter = express.Router();

triageRouter.get('/aiExtraction', async (req,res)=>{
   try {
     const data = req.body;
    const responce =  await aiExtraction(data);
    res.send(responce)
    
   } catch (error) {
    console.log(error);
    
   }
})


export default triageRouter