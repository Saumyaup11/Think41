const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Order = require("../models/Order");

// Get all users (limit 10 for testing)
router.get("/users", async (req, res) => {
  const users = await User.find().limit(10);
  res.json(users);
});

// Get all orders (limit 10 for testing)
router.get("/orders", async (req, res) => {
  const orders = await Order.find().limit(10);
  res.json(orders);
});

// Get orders with user info (join-like)
router.get("/orders-with-users", async (req, res) => {
  const orders = await Order.aggregate([
    {
      $lookup: {
        from: "users",        // collection name in MongoDB
        localField: "user_id",
        foreignField: "id",
        as: "userDetails"
      }
    },
    { $unwind: "$userDetails" }
  ]).limit(10);

  res.json(orders);
});

module.exports = router;
