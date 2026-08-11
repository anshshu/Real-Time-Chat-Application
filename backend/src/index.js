// const express=require('express');// now this syntax is not valid bcz type is set to module instead of comman.js
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from 'dotenv';
import express from 'express';
import { connectDB } from './lib/db.js';
import authRoutes from "./routes/auth.route.js"; //.js is necessary as we r using type=module not common.js in package.json...
import messageRoutes from "./routes/message.routes.js";
import { app,server } from "./lib/socket.js";
import  path from "path";
dotenv.config();
// const app=express();
app

const port=process.env.PORT;
const __dirname=path.resolve();
const PORT=3001;
// app.use(express.json());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use(cookieParser()); 
app.use(cors({
  origin:"http://localhost:5173",
  credentials:true,
}))
app.use('/api/auth',authRoutes);
app.use('/api/messages',messageRoutes);

if(process.env.NODE_ENV==="production"){
  app.use(express.static(path.join(__dirname,"../frontend/dist")))

  app.get("*",(req,res)=>{
    res.sendFile(path.join(__dirname,"../frontend","dist","index.html"));
  })
}
// app.get('/',(req,res)=>{
//   res.send('server is running...');
// })
// app.get('/home',(req,res)=>{
//   res.send('This is the home page...');
// })

server.listen(PORT,()=>{
  console.log(port);
  console.log(`server runnig on port http://localhost:${PORT}`);
  connectDB();
})
