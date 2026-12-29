
const Item = require("../models/Item");

// CREATE ITEM
exports.createItem = async (req, res) => {
  try {
    const {
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail
    } = req.body;

    const newItem = await Item.create({
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail
    });

    res.status(201).json({
      success: true,
      message: "Item reported successfully",
      item: newItem
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


// GET ALL ITEMS + SEARCH + FILTER
exports.getAllItems = async (req, res) => {
  try {
    const { search, reportType, category, status } = req.query;

    let filter = {};

    if (search) {
      filter.itemName = {
        $regex: search,
        $options: "i"
      };
    }

    if (reportType) filter.reportType = reportType;
    if (category) filter.category = category;
    if (status) filter.status = status;

    const items = await Item.find(filter).sort({
      createdAt: -1
    });

    res.status(200).json({
      success: true,
      count: items.length,
      items
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET SINGLE ITEM BY ID
exports.getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    res.status(200).json({
      success: true,
      item
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid item ID"
    });
  }
};


// UPDATE ITEM
exports.updateItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Item updated successfully",
      item
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


// DELETE ITEM
exports.deleteItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Item deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid item ID"
    });
  }
};
