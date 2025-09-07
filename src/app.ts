//  create server
import express from "express";
import { connectDb } from './config/db.js'
import cookieParser from "cookie-parser";
import authRoute from "./routes/auth.js";
const app = express();

connectDb();
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth',authRoute)
export default app;
