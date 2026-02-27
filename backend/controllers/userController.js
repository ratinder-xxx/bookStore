import UserModel from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const signup = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;
    const user = await UserModel.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exits" });
    }
    const hash = await bcrypt.hash(password, 10);
    const createdUser = await UserModel.create({
      fullname,
      email,
      password: hash,
    });

    // const token = jwt.sign({id: createdUser._id, email: createdUser.email}, process.env.SECRET);

    res.status(200).json({
        // token,
        message: "User Registered Successfully"
    })
    
  } catch (error) {
    console.log("error", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!user || !isMatch) {
      return res.status(400).json({ message: "Invalid username or password!" });
    } else {
        res.status(200).json({
        user: {
            id: user._id,
            fullname: user.fullname,
            email:user.email
        },
        message: "Login Successfully"
    })
    }

    // const token = jwt.sign({id: createdUser._id, email: createdUser.email}, process.env.SECRET);

    // res.status(200).json({
    //     token,
    //     message: "User Registered Successfully"
    // })
    
  } catch (error) {
    console.log("error", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
