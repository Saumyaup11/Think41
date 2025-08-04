const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());


// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/ecommerce", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const uploadRoutes = require("./routes/upload");
app.use("/upload", uploadRoutes);

const dataRoutes = require("./routes/data");
app.use("/api", dataRoutes);

const customerRoutes = require("./routes/customers");
app.use("/api", customerRoutes);

const orderRoutes = require("./routes/orders");
app.use("/api", orderRoutes);


app.listen(5000, () => console.log("Server running on port 5000"));


