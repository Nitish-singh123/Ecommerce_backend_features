const express = require("express");
const connectDB = require("./config/db");
const app = express();
app.use(express.json());

const dotenv = require("dotenv");
dotenv.config();
const port = process.env.PORT;

const productRoute = require("./routes/productRoute");
app.use("/api", productRoute); // => /api/products

//connect to database
connectDB();

app.get("/", (req, res) => {
  res.send("Namaskaram!");
});

app.listen(port, () => {
  console.log(`Ecommerce app listening on port ${port}`);
});
