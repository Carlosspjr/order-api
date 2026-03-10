const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const orderRoutes = require("./routes/orderRoutes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/", orderRoutes);

app.get("/", (req, res) => {

  res.send("API de pedidos funcionando 🚀");

});

const PORT = 3000;

app.listen(PORT, () => {

  console.log(`Servidor rodando em http://localhost:${PORT}`);

});