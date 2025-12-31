// services/authService.js
import User from "../models/User.js";
import createError from "../utils/createError.js";
import generateToken from "../utils/generateToken.js";

export const registerUser = async (name, email, password) => {
  const existing = await User.findOne({ email });
  if (existing) throw createError(400, "Email already registered");

  const user = await User.create({ name, email, password });
  const token = generateToken(user._id);

  return { user, token };
};

export const loginUser = async (email, password) => {
  const user = await User.findOne({ email }).select("+password");
  if (!user) throw createError(400, "Invalid email or password");

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw createError(400, "Invalid email or password");

  const token = generateToken(user._id);

  return { user, token };
};
