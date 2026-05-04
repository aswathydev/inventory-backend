const express = require("express");
const router = express.Router();

const inventoryController = require("../controllers/inventoryController");

router.route("/")
  .get(inventoryController.getAllProducts)
  .post(inventoryController.addProduct);

router.route("/:id")
    .get(inventoryController.getProductById)
    .put(inventoryController.updateProduct)
    .delete(inventoryController.deleteProduct)
    
module.exports = router;