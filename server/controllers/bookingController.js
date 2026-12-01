const Booking = require("../models/Booking");
const User = require("../models/User");

// ==========================================
// CREATE BOOKING
// CUSTOMER
// ==========================================

const createBooking = async (req, res) => {
  try {
    const {
      name,
      phone,
      address,
      service,
      date,
      time,
      description,
    } = req.body;

    // Check required fields
    if (
      !name ||
      !phone ||
      !address ||
      !service ||
      !date ||
      !time
    ) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    // Check logged-in user
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        message: "User authentication required",
      });
    }

    // Create booking
    const booking = await Booking.create({
      customer: req.user.id,
      name,
      phone,
      address,
      service,
      date,
      time,
      description,
      status: "Pending",
    });

    res.status(201).json({
      message: "Service booked successfully!",
      booking,
    });

  } catch (error) {
    console.error("Booking creation failed:", error);

    res.status(500).json({
      message: "Failed to create booking",
      error: error.message,
    });
  }
};


// ==========================================
// GET ALL BOOKINGS
// ADMIN
// ==========================================

const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("provider", "name email phone")
      .populate("customer", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      bookings,
    });

  } catch (error) {
    console.error("Failed to fetch bookings:", error);

    res.status(500).json({
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
};


// ==========================================
// GET MY BOOKINGS
// CUSTOMER
// ==========================================

const getMyBookings = async (req, res) => {
  try {
    // Check logged-in user
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        message: "User authentication required",
      });
    }

    console.log(
      "Fetching bookings for customer:",
      req.user.id
    );

    const bookings = await Booking.find({
      customer: req.user.id,
    })
      .populate("provider", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      bookings,
    });

  } catch (error) {
    console.error(
      "Failed to fetch my bookings:",
      error
    );

    res.status(500).json({
      message: "Failed to fetch your bookings",
      error: error.message,
    });
  }
};


// ==========================================
// UPDATE BOOKING STATUS
// ADMIN + PROVIDER
// ==========================================

const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "In Progress",
      "Completed",
      "Cancelled",
    ];

    // Check status
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid booking status",
      });
    }

    // Find booking
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      {
        status,
      },
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("provider", "name email phone")
      .populate("customer", "name email phone");

    // Booking not found
    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    console.log(
      "Booking status updated:",
      booking._id,
      status
    );

    res.status(200).json({
      message: "Booking status updated successfully",
      booking,
    });

  } catch (error) {
    console.error(
      "Status update failed:",
      error
    );

    res.status(500).json({
      message: "Failed to update booking status",
      error: error.message,
    });
  }
};


// ==========================================
// GET ALL PROVIDERS
// ADMIN
// ==========================================

const getProviders = async (req, res) => {
  try {
    const providers = await User.find(
      {
        role: "provider",
      },
      "name email phone"
    ).sort({
      name: 1,
    });

    res.status(200).json({
      providers,
    });

  } catch (error) {
    console.error(
      "Failed to fetch providers:",
      error
    );

    res.status(500).json({
      message: "Failed to fetch providers",
      error: error.message,
    });
  }
};


// ==========================================
// ASSIGN PROVIDER
// ADMIN
// ==========================================

const assignProvider = async (req, res) => {
  try {
    const { providerId } = req.body;
    const bookingId = req.params.id;

    console.log("=================================");
    console.log("ASSIGN PROVIDER REQUEST");
    console.log("Booking ID:", bookingId);
    console.log("Provider ID:", providerId);
    console.log("=================================");

    // Check provider ID
    if (!providerId) {
      return res.status(400).json({
        message: "Provider ID is required",
      });
    }

    // Check booking ID
    if (!bookingId) {
      return res.status(400).json({
        message: "Booking ID is required",
      });
    }

    // Find provider
    const provider = await User.findOne({
      _id: providerId,
      role: "provider",
    });

    if (!provider) {
      console.log(
        "Provider not found:",
        providerId
      );

      return res.status(404).json({
        message: "Provider not found",
      });
    }

    console.log(
      "Provider found:",
      provider.name
    );

    // Find booking
    const booking = await Booking.findById(
      bookingId
    );

    if (!booking) {
      console.log(
        "Booking not found:",
        bookingId
      );

      return res.status(404).json({
        message: "Booking not found",
      });
    }

    console.log(
      "Booking found:",
      booking.service,
      booking.name
    );

    // Assign provider
    booking.provider = provider._id;

    // Automatically confirm
    booking.status = "Confirmed";

    await booking.save();

    // Populate provider
    await booking.populate(
      "provider",
      "name email phone"
    );

    console.log(
      "Provider assigned successfully!"
    );

    res.status(200).json({
      message: "Provider assigned successfully",
      booking,
    });

  } catch (error) {
    console.error(
      "Provider assignment failed:",
      error
    );

    res.status(500).json({
      message: "Failed to assign provider",
      error: error.message,
    });
  }
};


// ==========================================
// GET PROVIDER BOOKINGS
// PROVIDER
// ==========================================

const getProviderBookings = async (req, res) => {
  try {
    // Check logged-in provider
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        message: "Provider authentication required",
      });
    }

    const providerId = req.user.id;

    console.log(
      "Fetching bookings for provider:",
      providerId
    );

    const bookings = await Booking.find({
      provider: providerId,
    })
      .populate("provider", "name email phone")
      .populate("customer", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      bookings,
    });

  } catch (error) {
    console.error(
      "Failed to fetch provider bookings:",
      error
    );

    res.status(500).json({
      message: "Failed to fetch provider bookings",
      error: error.message,
    });
  }
};


// ==========================================
// EXPORT ALL FUNCTIONS
// ==========================================

module.exports = {
  createBooking,
  getBookings,
  getMyBookings,
  updateBookingStatus,
  getProviders,
  assignProvider,
  getProviderBookings,
};