
const Item = require("../models/Item");

// GET DASHBOARD STATISTICS
exports.getDashboardStats = async (req, res) => {
  try {
    const totalReports = await Item.countDocuments();

    const totalLost = await Item.countDocuments({
      reportType: "Lost"
    });

    const totalFound = await Item.countDocuments({
      reportType: "Found"
    });

    const totalOpen = await Item.countDocuments({
      status: "Open"
    });

    const totalReturned = await Item.countDocuments({
      status: "Returned"
    });

    res.status(200).json({
      success: true,
      statistics: {
        totalReports,
        totalLost,
        totalFound,
        totalOpen,
        totalReturned
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
