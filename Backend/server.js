const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("./models/User");
const Product = require("./models/Product");

const app = express();
app.use(express.json());
app.use(cors());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/roleAuth");

// Signup
app.post("/signup", async (req, res) => {
  const { username, email, password, role } = req.body;

  const exist = await User.findOne({ username });
  if (exist) return res.json({ message: "User Exists" });

  const hash = await bcrypt.hash(password, 10);
  await new User({ username, email, password: hash, role }).save();

  res.json({ message: "Signup Success" });
});

// Login
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });
  if (!user) return res.json({ message: "User Not Found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.json({ message: "Wrong Password" });

  const token = jwt.sign({ id: user._id, role: user.role }, "secret");

  res.json({ token, role: user.role });
});

function verify(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.json({ message: "No Token" });

  jwt.verify(token, "secret", (err, data) => {
    if (err) return res.json({ message: "Token Error" });
    req.user = data;
    next();
  });
}

// Get Products
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Admin Add Product
app.post("/addproduct", verify, async (req, res) => {
  if (req.user.role !== "admin") return res.json({ message: "Not Allowed" });

  await new Product({ name: req.body.name }).save();
  res.json({ message: "Product Added" });
});

// Admin Delete Product
app.delete("/deleteproduct/:id", verify, async (req, res) => {
  if (req.user.role !== "admin") return res.json({ message: "Not Allowed" });

  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server Running on 5000"));
