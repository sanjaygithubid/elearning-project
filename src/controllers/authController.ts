import { Request, Response, NextFunction } from "express";
import { User } from "../models/user.js";
import jwt, { SignOptions, Secret, Jwt } from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";

const signToken = (userId: number, role: string) => {
  const payload = { id: userId, role };
  return jwt.sign(
    payload, 
    env.JWT_SECRET, 
    { expiresIn: env.JWT_EXPIRES_IN } as SignOptions
  );
};


//registered by users
export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password, role } = req.body;
    const exists = await User.findOne({ where: { email } });

    if (exists) return next(new AppError("Email already registered", 409));

    const user = await User.create({ name, email, password, role });
    const token = signToken(user.id, user.role);

    res.status(201).json({
      data: { id: user.id, email: user.email, name: user.name, role: user.role },
      token
    });
  } catch (err) {
    next(err);
  }
};


//login by users
export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return next(new AppError("Please provide email and password", 400));

    const user = await User.findOne({ where: { email } });
    if (!user) return next(new AppError("Invalid credentials", 401));

    const valid = await user.comparePassword(password);
    if (!valid) return next(new AppError("Invalid credentials", 401));

    const token = signToken(user.id, user.role);
    res.json({
      data: { id: user.id, email: user.email, name: user.name, role: user.role },
      token
    });
  } catch (err) {
    next(err);
  }
};

//profile of logged in user
export const profile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) return next(new AppError("Unauthorized", 401));
    const user = await User.findByPk(req.user.id, { attributes: ["id", "name", "email", "role", "createdAt"] });
    if (!user) return next(new AppError("User not found", 404));
    res.json({ data: user });
  } catch (err) {
    next(err);
  }
};

//forgot password functionality
export const forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return next(new AppError("No user found with this email", 404));

    // Generate password reset token
    const resetToken = jwt.sign({ id: user.id }, env.JWT_SECRET, { expiresIn: "1h" });
    
    // In a real application, send this token via email
    // For demo purposes, we'll just return it
    res.json({ message: "Reset token generated", resetToken });
  } catch (err) {
    next(err);
  }
};


//reset password functionality
export const resetPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { token, newPassword } = req.body;
    const decoded = jwt.verify(token, env.JWT_SECRET) as { id: number };
    
    const user = await User.findByPk(decoded.id);
    if (!user) return next(new AppError("Invalid token or expired", 400));
    
    user.password = newPassword;
    await user.save();
    
    res.json({ message: "Password successfully reset" });
  } catch (err) {
    if (err instanceof jwt.JsonWebTokenError) {
      return next(new AppError("Invalid token or expired", 400));
    }
    next(err);
  }
};
