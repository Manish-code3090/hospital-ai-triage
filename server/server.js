import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import triageRouter from './routes/triage.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', triageRouter)

app.listen(8000,()=>{
console.log("App is runing on 8000");
})