const express = require("express");

const {
  createBooking,
  getBookings,
  updateBookingStatus,
  getProviders,
  assignProvider,
  getProviderBookings,
  getMyBookings,
} = require("../controllers/bookingController");

const {
  authMiddleware,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const router = express.Router();

// CUSTOMER
router.post(
  "/",
  authMiddleware,
  authorizeRoles("customer"),
  createBooking
);

router.get(
  "/my-bookings",
  authMiddleware,
  authorizeRoles("customer"),
  getMyBookings
);

// ADMIN
router.get(
  "/",
  authMiddleware,
  authorizeRoles("admin"),
  getBookings
);

router.get(
  "/providers",
  authMiddleware,
  authorizeRoles("admin"),
  getProviders
);

router.put(
  "/:id/assign-provider",
  authMiddleware,
  authorizeRoles("admin"),
  assignProvider
);

// ADMIN + PROVIDER
router.put(
  "/:id/status",
  authMiddleware,
  authorizeRoles("admin", "provider"),
  updateBookingStatus
);

// PROVIDER
router.get(
  "/provider",
  authMiddleware,
  authorizeRoles("provider"),
  getProviderBookings
);

module.exports = router;