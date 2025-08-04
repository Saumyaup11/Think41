const express = require("express");
const router = express.Router();
const fs = require("fs");
const csv = require("csv-parser");
const multer = require("multer");

const User = require("../models/User");
const Order = require("../models/Order");

const upload = multer({ dest: "backend/uploads/" });

// Upload users.csv
router.post("/users", upload.single("file"), async (req, res) => {
  try {
    const results = [];
    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("data", (data) => {
        results.push({
          id: parseInt(data.id),
          first_name: data.first_name,
          last_name: data.last_name,
          email: data.email,
          age: parseInt(data.age),
          gender: data.gender,
          state: data.state,
          street_address: data.street_address,
          postal_code: data.postal_code,
          city: data.city,
          country: data.country,
          latitude: parseFloat(data.latitude),
          longitude: parseFloat(data.longitude),
          traffic_source: data.traffic_source,
          created_at: new Date(data.created_at)
        });
      })
      .on("end", async () => {
        await User.insertMany(results);
        res.json({ message: "Users uploaded successfully!", count: results.length });
      });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Upload orders.csv
router.post("/orders", upload.single("file"), async (req, res) => {
  try {
    const results = [];
    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("data", (data) => {
        results.push({
          order_id: parseInt(data.order_id),
          user_id: parseInt(data.user_id),
          status: data.status,
          gender: data.gender,
          created_at: new Date(data.created_at),
          returned_at: data.returned_at ? new Date(data.returned_at) : null,
          shipped_at: data.shipped_at ? new Date(data.shipped_at) : null,
          delivered_at: data.delivered_at ? new Date(data.delivered_at) : null,
          num_of_item: parseInt(data.num_of_item)
        });
      })
      .on("end", async () => {
        await Order.insertMany(results);
        res.json({ message: "Orders uploaded successfully!", count: results.length });
      });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
