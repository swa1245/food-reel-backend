import express from "express";
import type { Request, Response } from "express";
import { userModel } from "../model/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();

export const register = async (req: Request, res: Response) => {
  const { fullName, email, password } = req.body;
  if (!fullName || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const isUserExist = await userModel.findOne({ email });
  if (isUserExist) {
    return res.status(400).json({ message: "User already exists" });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await userModel.create({
    fullName,
    email,
    password: hashedPassword,
  });
  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET as string
  );
  res.cookie("token", token)
  return res
    .status(201)
    .json({ message: "User registered successfully", user });
};

export const login = async(req:Request,res:Response)=>{
    const {email,password} = req.body
    if(!email||!password){
      return res.status(400).json({
        message:"all fileds are reuired "
      })
    }
    const user = await userModel.findOne({email})
    if(!user){
      return res.status(400).json({
        message:"invalid email or password"
      })
    }
    const isPasswordValid = await bcrypt.compare(password,user.password)
    if(!isPasswordValid){
      return res.status(400).json({
        message:"all fileds are reuired "
      })
    }
    const token = jwt.sign({
      id : user._id
    },process.env.JWT_SECRET as string)
    res.cookie("token", token)
  return res
    .status(201)
    .json({ message: "User login Succesfully", user });

}


