const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Order = require("../models/Order");

// 📍 Utility for standard JSON response
const sendResponse = (res, status, success, message, data = null) => {
  res.status(status).json({ success, message, data });
};

// ✅ 1. List all customers with pagination
router.get("/customers", async (req, res) => {
  try {
    // Default page = 1, limit = 10
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const customers = await User.find().skip(skip).limit(limit);
    const total = await User.countDocuments();

    sendResponse(res, 200, true, "Customers fetched successfully", {
      customers,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
        limit
      }
    });
  } catch (err) {
    sendResponse(res, 500, false, "Server error", { error: err.message });
  }
});

// ✅ 2. Get specific customer details + order count
router.get("/customers/:id", async (req, res) => {
  try {
    const customerId = parseInt(req.params.id);

    // Handle invalid ID
    if (isNaN(customerId)) {
      return sendResponse(res, 400, false, "Invalid customer ID");
    }

    // Find the customer
    const customer = await User.findOne({ id: customerId });
    if (!customer) {
      return sendResponse(res, 404, false, "Customer not found");
    }

    // Count orders for this customer
    const orderCount = await Order.countDocuments({ user_id: customerId });

    sendResponse(res, 200, true, "Customer fetched successfully", {
      customer,
      orderCount
    });
  } catch (err) {
    sendResponse(res, 500, false, "Server error", { error: err.message });
  }
});

module.exports = router;
