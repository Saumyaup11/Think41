const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const User = require("../models/User");

// 📍 Utility for standard JSON responses
const sendResponse = (res, status, success, message, data = null) => {
  res.status(status).json({ success, message, data });
};

// ✅ 1. Get all orders of a specific customer
router.get("/customers/:id/orders", async (req, res) => {
  try {
    const customerId = parseInt(req.params.id);

    if (isNaN(customerId)) {
      return sendResponse(res, 400, false, "Invalid customer ID");
    }

    const customer = await User.findOne({ id: customerId });
    if (!customer) {
      return sendResponse(res, 404, false, "Customer not found");
    }

    const orders = await Order.find({ user_id: customerId });

    sendResponse(res, 200, true, "Orders fetched successfully", {
      customer: {
        id: customer.id,
        first_name: customer.first_name,
        last_name: customer.last_name,
        email: customer.email
      },
      totalOrders: orders.length,
      orders
    });
  } catch (err) {
    sendResponse(res, 500, false, "Server error", { error: err.message });
  }
});

// ✅ 2. Get specific order details
router.get("/orders/:orderId", async (req, res) => {
  try {
    const orderId = parseInt(req.params.orderId);

    if (isNaN(orderId)) {
      return sendResponse(res, 400, false, "Invalid order ID");
    }

    const order = await Order.findOne({ order_id: orderId });
    if (!order) {
      return sendResponse(res, 404, false, "Order not found");
    }

    // Attach customer info
    const customer = await User.findOne({ id: order.user_id });

    sendResponse(res, 200, true, "Order fetched successfully", {
      order,
      customer: customer
        ? {
            id: customer.id,
            first_name: customer.first_name,
            last_name: customer.last_name,
            email: customer.email
          }
        : "Customer details not available"
    });
  } catch (err) {
    sendResponse(res, 500, false, "Server error", { error: err.message });
  }
});

module.exports = router;
