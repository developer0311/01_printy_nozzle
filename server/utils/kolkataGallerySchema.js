const db = require("../config/db");

/**
 * Self-healing schema for the Kolkata 3D printing gallery.
 *
 * Creates the `kolkata_gallery` table (idempotent) used to store images
 * uploaded from the Admin → Kolkata Gallery tab and displayed on the
 * /3d-printing-kolkata landing page.
 *
 * Idempotent — safe to run on every boot. Failures are logged, never thrown.
 */

let ensurePromise = null;

const ensureKolkataGallerySchema = async () => {
  if (ensurePromise) return ensurePromise;
  ensurePromise = (async () => {
    let conn;
    try {
      conn = await db.getConnection();
      await conn.query(`
        CREATE TABLE IF NOT EXISTS \`kolkata_gallery\` (
          \`id\` INT AUTO_INCREMENT PRIMARY KEY,
          \`image_url\` VARCHAR(500) NOT NULL,
          \`public_id\` VARCHAR(200) DEFAULT NULL,
          \`alt_text\` VARCHAR(200) DEFAULT NULL,
          \`caption\` VARCHAR(200) DEFAULT NULL,
          \`is_active\` TINYINT(1) NOT NULL DEFAULT 1,
          \`sort_order\` INT NOT NULL DEFAULT 0,
          \`created_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);
      console.log("✅ kolkata_gallery table ensured");
    } catch (e) {
      console.warn(`⚠️ kolkata gallery schema check skipped: ${e.message}`);
    } finally {
      if (conn) conn.release();
    }
  })();
  return ensurePromise;
};

// Fire-and-forget on require so fresh deploys self-heal without manual SQL.
ensureKolkataGallerySchema().catch(() => {});

module.exports = { ensureKolkataGallerySchema };
