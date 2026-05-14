import { Request, Response } from "express";
import { userModel } from "../models/UserModel";
import { UserI } from "../types/UserI";

export const getUsers = async (req: Request, res: Response) => {
  let users = await userModel.findOne();
  res.status(200).json({ message: "All users", payload: users });
};

export const postUsers = async (req: Request, res: Response) => {
  const user: UserI = req.body;
  const userExists = await userModel.findOne({ username: user.username });
  if (userExists) {
    res.status(400).json({ message: "User Already Exists" });
  } else {
    const newUser = new userModel(user);
    const saveUser = await newUser.save();
    res.status(200).json({ message: "User Posted ", payload: saveUser });
  }
};
