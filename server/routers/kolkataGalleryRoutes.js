const express = require("express");
const router = express.Router();
const { getPublicGallery } = require("../controllers/admin/kolkataGalleryController");

/* Public: active gallery images for the /3d-printing-kolkata landing page. */
router.get("/", getPublicGallery);

module.exports = router;
