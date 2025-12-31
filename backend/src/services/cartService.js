// services/cartService.js
import Cart from "../models/Cart.js";
import createError from "../utils/createError.js";

export const getCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId }).populate("items.menuItem");

  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }
  return cart;
};

export const addToCart = async (userId, menuItem, quantity) => {
  let cart = await Cart.findOne({ user: userId });

  if (!cart) cart = await Cart.create({ user: userId, items: [] });

  const itemIndex = cart.items.findIndex(
    (i) => i.menuItem.toString() === menuItem
  );

  if (itemIndex >= 0) {
    cart.items[itemIndex].quantity += quantity;
  } else {
    cart.items.push({ menuItem, quantity });
  }

  await cart.save();
  return cart;
};

export const removeFromCart = async (userId, menuItem) => {
  const cart = await Cart.findOne({ user: userId });

  if (!cart) throw createError(404, "Cart not found");

  cart.items = cart.items.filter((i) => i.menuItem.toString() !== menuItem);

  await cart.save();
  return cart;
};
