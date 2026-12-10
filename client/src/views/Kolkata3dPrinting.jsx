import React from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import {
  BUSINESS_ADDRESS,
  GOOGLE_MAPS_LINK,
  WHATSAPP_LINK,
} from "../data/businessInfo";
import "../../public/css/kolkata-3d-printing.css";

const PRINT_ITEMS = [
  {
    title: "Custom & Multicolour 3D Printing",
    text: "Print from .STL, .3MF, .OBJ, or .STEP files—or share a sketch for custom 3D modeling.",
    icon: "bi-boxes",
  },
  {
    title: "Materials Available",
    text: "PLA, PETG, TPU, ABS, and ASA for decorative, flexible, and high-strength functional parts.",
    icon: "bi-stack",
  },
  {
    title: "Prototyping & Enclosures",
    text: "Custom electronics enclosures, mechanical brackets, gears, miniatures, lithophanes, and personalized gifts.",
    icon: "bi-gear-wide-connected",
  },
  {
    title: "Robotics & Electronics Store",
    text: "In-stock ESP32, Arduino UNO/Nano, sensors, servo motors, displays, soldering kits, filaments, and lithium battery packs.",
    icon: "bi-cpu",
  },
];

const ORDER_STEPS = [
  {
    title: "Send your file",
    text: "Send your .STL / .3MF / .STEP file or sketch on WhatsApp (+91 98366 09063).",
  },
  {
    title: "Choose your specs",
    text: "Choose your material, colour, and quantity.",
  },
  {
    title: "Get it delivered",
    text: "Get a quick quote and receive your prints via Sodepur pickup or fast delivery.",
  },
];

const DELIVERY_AREAS = [
  "Barrackpore",
  "Khardaha",
  "Agarpara",
  "Belgharia",
  "Dum Dum",
  "Salt Lake",
  "Kolkata",
];

export default function Kolkata3dPrinting() {
  return (
    <div className="kolkata-page">
      <Seo
        title="3D Printing Service in Kolkata | Custom & Multicolour Prints – Printynozzle"
        description="Fast, affordable custom & multicolour 3D printing in Sodepur, Kolkata. Print .STL/.3MF files in PLA, PETG, TPU, ABS & ASA + robotics parts. WhatsApp for a quick quote."
        canonical="https://printynozzle.in/3d-printing-kolkata"
      />

      {/* ================= HERO ================= */}
      <section className="kolkata-hero">
        <div className="kolkata-hero-inner">
          <div className="kolkata-hero-copy">
            <span className="kolkata-eyebrow">
              <i className="bi bi-geo-alt"></i>
              Sodepur · Panihati · Kolkata
            </span>

            <h1 className="kolkata-title">
              Custom &amp; Multicolour 3D Printing Service in Kolkata
            </h1>

            <p className="kolkata-intro">
              Printynozzle is a Sodepur, Kolkata-based 3D printing shop,
              custom 3D model design studio, and electronics &amp; robotics
              components store. Whether you are a student building a college
              robotics project, an engineer testing a functional prototype,
              or looking for a custom 3D-printed gift, we deliver clean,
              accurate prints with fast turnaround.
            </p>

            <div className="kolkata-hero-actions">
              <a
                className="kolkata-btn kolkata-btn-primary"
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-whatsapp"></i>
                Get a Quote on WhatsApp
              </a>

              <Link className="kolkata-btn kolkata-btn-ghost" to="/contact">
                Contact &amp; Location
                <i className="bi bi-arrow-right"></i>
              </Link>
            </div>

            <ul className="kolkata-hero-points">
              <li>
                <i className="bi bi-check-circle-fill"></i>
                Fast local delivery in Kolkata
              </li>
              <li>
                <i className="bi bi-check-circle-fill"></i>
                Pan-India shipping
              </li>
              <li>
                <i className="bi bi-check-circle-fill"></i>
                Free shipping over ₹999
              </li>
            </ul>
          </div>

          <div className="kolkata-hero-visual">
            <img
              src="/images/3d_printer_hero.jpg"
              alt="3D printer printing a custom multicolour part at Printynozzle in Sodepur, Kolkata"
            />
            <div className="kolkata-hero-badge">
              <i className="bi bi-printer"></i>
              <span>
                <strong>Printynozzle</strong>
                Custom 3D printing in Kolkata
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHAT WE PRINT ================= */}
      <section className="kolkata-section">
        <div className="kolkata-section-head">
          <h2>What We Print &amp; Supply</h2>
          <p>
            From one-off prototypes to multicolour display pieces and
            ready-to-use robotics parts.
          </p>
        </div>

        <div className="kolkata-card-grid">
          {PRINT_ITEMS.map((item) => (
            <article className="kolkata-card" key={item.title}>
              <span className="kolkata-card-icon">
                <i className={`bi ${item.icon}`}></i>
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ================= HOW TO ORDER ================= */}
      <section className="kolkata-section kolkata-section-alt">
        <div className="kolkata-section-head">
          <h2>How to Order</h2>
          <p>Three simple steps from your file to a finished print.</p>
        </div>

        <div className="kolkata-steps">
          {ORDER_STEPS.map((step, index) => (
            <article className="kolkata-step" key={step.title}>
              <span className="kolkata-step-number">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ================= AREAS WE SERVE ================= */}
      <section className="kolkata-section">
        <div className="kolkata-section-head">
          <h2>Areas We Serve in Kolkata &amp; Across India</h2>
          <p>
            Pick up your order at our Sodepur shop or get it delivered to your
            doorstep.
          </p>
        </div>

        <div className="kolkata-area-grid">
          <div className="kolkata-area-card">
            <h3>
              <i className="bi bi-shop"></i>
              Pickup available at
            </h3>
            <a
              href={GOOGLE_MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="kolkata-address"
            >
              {BUSINESS_ADDRESS}
            </a>
            <a
              href={GOOGLE_MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="kolkata-map-link"
            >
              View on Google Maps <i className="bi bi-box-arrow-up-right"></i>
            </a>
          </div>

          <div className="kolkata-area-card">
            <h3>
              <i className="bi bi-truck"></i>
              Fast local delivery
            </h3>
            <div className="kolkata-chips">
              {DELIVERY_AREAS.map((area) => (
                <span key={area}>{area}</span>
              ))}
            </div>
            <p className="kolkata-area-note">
              Along with pan-India shipping via Printynozzle.
            </p>
            <p className="kolkata-shipping-note">
              <i className="bi bi-box-seam"></i>
              Free shipping on orders over ₹999.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="kolkata-cta">
        <div className="kolkata-cta-inner">
          <div>
            <h2>Ready to print your idea?</h2>
            <p>
              Send your 3D file, dimensions, or sketch on WhatsApp and get a
              quick quote from our Kolkata workshop.
            </p>
          </div>
          <a
            className="kolkata-btn kolkata-btn-primary kolkata-btn-lg"
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-whatsapp"></i>
            Get a Quote on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
