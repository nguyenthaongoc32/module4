import UserModel from "../model/userModel.js";
import bcrypt from "bcryptjs"
import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";

export const Register = async(req,res) => {
    try{
        const {fullName , email , password , role } = req.body;
        const existingUser = await UserModel.findOne({email});
        if(existingUser) {
            return res.status(400).json({
                message : "Email already registered",
                success : false
            })
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const user = await UserModel.create({
            fullName,
            email,
            password:hashedPassword,
            role: role
        });

        res.status(201).json({
            success : true,
            message:"Registration successful",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
              },
            });
          } catch (error) {
            console.error("Register error:", error);
            res.status(500).json({
              success: false,
              message: "Server error during registration",
            });
          }
        };
        
        
        export const login = async (req, res) => {
          try {
            const { email, password } = req.body;
        
          
            const user = await UserModel.findOne({ email });
            if (!user) {
              return res.status(404).json({ message: "Email does not exist" });
            }
        
          
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
              return res.status(401).json({ message: "Incorrect password" });
            }
        
            
            const token = jwt.sign(
              {
                id: user._id,
                email: user.email,
                role: user.role, 
              },
              process.env.SECRET_KEY,
              { expiresIn: "7d" }
            );
        
            res.status(200).json({
              message: "Login successful",
              token,
              user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
              },
            });
          } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Server error" });
          }
        };
        

        const otpStore = {};

export const sendOtp = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await UserModel.findOne({ email });
    if (!user) {
      console.log("[SEND OTP] User not found:", email);
      return res.status(400).json({
        message: "Email does not exist",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);
    otpStore[email] = { otp, expire: Date.now() + 5 * 60 * 1000 };

    console.log("[SEND OTP] OTP generated:", otp, "for", email);

    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      
    });
    console.log("ENV TEST:", process.env.EMAIL_USER, process.env.EMAIL_PASS);
    await transporter.sendMail({
      from: `"Crypto" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "OTP Change Crypto password",
      html: `<p>Your OTP code is: <strong>${otp}</strong>. Expires in 5 minutes.</p>`,
    });

    res.json({ message: "OTP has been emailed" });
  } catch (err) {
    console.error("[SEND OTP] Error:", err);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const resetPasswordWithOtp = async (req, res) => {
  const { email, otp, newPassword } = req.body;
  try {
    const record = otpStore[email];
    if (!record) {
      return res.status(400).json({
        message: "OTP does not exist",
      });
    }

    if (record.otp != otp) {
      return res.status(400).json({
        message: "OTP is incorrect",
      });
    }

    if (record.expire < Date.now()) {
      return res.status(400).json({
        message: "OTP has expired",
      });
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "Email does not exist",
      });
    }

    const salt = bcrypt.genSaltSync(10);
    user.password = bcrypt.hashSync(newPassword, salt);
    await user.save();

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        email: user.email,
      },
      process.env.SECRET_KEY,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Password changed successfully",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("[RESET PASSWORD] Error:", err);
    res.status(500).json({
      message: "Server Error",
    });
  }
  

};
