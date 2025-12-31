// services/orderService.js
import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import createError from "../utils/createError.js";

export const placeOrder = async (userId, orderData) => {
  const cart = await Cart.findOne({ user: userId });

  if (!cart || cart.items.length === 0) {
    throw createError(400, "Your cart is empty");
  }

  const order = await Order.create({
    user: userId,
    items: cart.items,
    totalPrice: orderData.totalPrice,
    status: "pending",
  });

  cart.items = [];
  await cart.save();

  return order;
};

export const getUserOrders = async (userId) => {
  return await Order.find({ user: userId }).sort("-createdAt");
};

export const updateOrderStatus = async (orderId, status) => {
  const order = await Order.findByIdAndUpdate(
    orderId,
    { status },
    { new: true }
  );

  if (!order) throw createError(404, "Order not found");
  return order;
};
