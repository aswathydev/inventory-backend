const express = require("express");
const app = express(); 

const inventoryRoutes = require("./routes/inventoryRoutes");

app.use(express.json());

app.use("/inventory", inventoryRoutes);

app.listen(5000, () => {
    console.log("Server Running Successfully.");
})