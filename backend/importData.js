const mongoose = require("mongoose");
const fs = require("fs");
const csv = require("csv-parser");
const User = require("./models/User");
const Order = require("./models/Order");

mongoose.connect("mongodb://127.0.0.1:27017/ecommerce", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Import Users
async function importUsers() {
  const results = [];
  fs.createReadStream("backend/uploads/users.csv")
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
      console.log("✅ Users Imported:", results.length);
      mongoose.connection.close();
    });
}

// Import Orders
async function importOrders() {
  const results = [];
  fs.createReadStream("backend/uploads/orders.csv")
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
      console.log("✅ Orders Imported:", results.length);
      mongoose.connection.close();
    });
}

// Run both imports
importUsers().then(() => importOrders());
