// services/menuService.js
import MenuItem from "../models/MenuItem.js";
import createError from "../utils/createError.js";

export const getAllMenuItems = async () => {
  return await MenuItem.find();
};

export const getMenuItemById = async (id) => {
  const item = await MenuItem.findById(id);
  if (!item) throw createError(404, "Menu item not found");
  return item;
};

export const createMenuItem = async (data) => {
  return await MenuItem.create(data);
};

export const updateMenuItem = async (id, data) => {
  const updated = await MenuItem.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  if (!updated) throw createError(404, "Menu item not found");
  return updated;
};

export const deleteMenuItem = async (id) => {
  const deleted = await MenuItem.findByIdAndDelete(id);
  if (!deleted) throw createError(404, "Menu item not found");
  return deleted;
};
