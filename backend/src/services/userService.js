// services/userService.js
import User from "../models/User.js";
import createError from "../utils/createError.js";

export const getUserProfile = async (userId) => {
  const user = await User.findById(userId).select("-password");
  if (!user) throw createError(404, "User not found");
  return user;
};

export const updateUserProfile = async (userId, updateData) => {
  const updated = await User.findByIdAndUpdate(userId, updateData, {
    new: true,
    runValidators: true,
  }).select("-password");

  if (!updated) throw createError(404, "User not found");
  return updated;
};
