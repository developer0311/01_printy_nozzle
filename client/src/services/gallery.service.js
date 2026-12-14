import api from "./api.js";

/* ==========================================================================
   Kolkata 3D Printing Gallery
   - Public: GET /api/kolkata-gallery  -> active images for the storefront
   - Admin:  all routes under /api/admin/kolkata-gallery (protected)
   ========================================================================== */

const galleryService = {
  /* Public: fetch active gallery images for the Kolkata landing page. */
  getGallery: () => api.get("/kolkata-gallery"),

  /* Admin: list all gallery images (including inactive). */
  getAdminGallery: () => api.get("/admin/kolkata-gallery"),

  /* Admin: upload one or more gallery images (multipart field "images"). */
  uploadGalleryImages: (files) => {
    const formData = new FormData();
    (Array.isArray(files) ? files : [files]).forEach((file) =>
      formData.append("images", file)
    );
    return api.post("/admin/kolkata-gallery", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  /* Admin: delete a gallery image by id. */
  deleteGalleryImage: (id) => api.delete(`/admin/kolkata-gallery/${id}`),
};

export default galleryService;
