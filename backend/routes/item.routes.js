
const express = require("express");
const router = express.Router();

const {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem
} = require("../controllers/item.controller");

// Create a new item
router.post("/", createItem);

// Get all items
router.get("/", getAllItems);

// Get item by ID
router.get("/:id", getItemById);

// Update item by ID
router.put("/:id", updateItem);

// Delete item by ID
router.delete("/:id", deleteItem);

module.exports = router;
