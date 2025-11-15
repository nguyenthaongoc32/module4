import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import cors from "cors";

import authRouter from "./router/authRouter.js"
import tradeRouter from "./router/tradeRouter.js"
import userRouter from "./router/userRouter.js"
import coinRouter from"./router/coinRouter.js"
import portfolioRouter from './router/portfolioRouter.js';
import walletRouter from "./router/walletRouter.js"
dotenv.config();

const app = express();

mongoose.connect(process.env.MONGODB_URI);

app.use(express.json());
app.use(cors());
app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)
app.use("/api/trade",tradeRouter)
app.use("/api/coins",coinRouter)
app.use("/api/portfolio", portfolioRouter);
app.use("/api/wallet",walletRouter)

app.listen(8080, () => {
    console.log('Server is running!');
});





