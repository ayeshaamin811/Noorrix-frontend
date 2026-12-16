"use client";
import { useState } from "react";
import Link from "next/link";
import {
  FaExchangeAlt,
  FaCarSide,
  FaTruckMoving,
  FaTools,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";
import "./ServicesSlider.css"

const services = [
  {
    label: "Part Exchange",
    icon: FaExchangeAlt,
    description: "Part Exchange",
    content:
      "Looking to upgrades your vehicle? Our Part Exchange service makes it effortless. We offer competitive valuations for your current car, giving you the best possible price towards your next vehicle. Our team handles all the paperwork, so you can drive away in your new car with minimal hassle. We accept all makes and models, regardless of age or condition.",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
  },
  {
    label: "Vehicle Sourcing",
    icon: FaCarSide,
    description: "Vehicle Sourcing",
    content:
      "Can't find the car you're looking for? Our Vehicle Sourcing service is here to help. Tell us your dream car — make, model, colour, spec — and we'll track it down for you across our nationwide network. Whether it's a rare edition or a specific trim level, our experts leave no stone unturned to bring your perfect vehicle to your door.",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80",
  },
  {
    label: "Delivery",
    icon: FaTruckMoving,
    description: "Delivery",
    content:
      "Can't make it to our forecourt? Delivery is available, so we can bring your new car straight to your door. Choose your car, give us your address and a date that suits you, and our team will arrange the rest. We prepare and safety-check every car before it leaves, then hand over the keys and all the paperwork when it arrives.",
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80",
  },
  {
    label: "Servicing",
    icon: FaTools,
    description: "Servicing",
    content:
      "Keep your vehicle running at its best with our comprehensive servicing packages. From routine oil changes and tyre rotations to full annual services, our certified technicians use manufacturer-approved parts and the latest diagnostic equipment. We offer flexible booking slots including weekend appointments, and provide a full health check report with every service.",
    image:
      "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=800&q=80",
  },
];

export default function CarServices() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section className="car-services-section wrapper">
      <div className="cs-wrapper">
        <div className="cs-header">
          <p className="cs-eyebrow">What We Offer</p>
          <h2 className="cs-title sec-title">
            Our Cars Services
          </h2>
        </div>

        <div className="cs-grid">
          {/* LEFT: Tabs */}
          <nav className="cs-tabs" aria-label="Service tabs">
            {services.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <button
                  key={svc.label}
                  className={`cs-tab${active === i ? " active" : ""}`}
                  onClick={() => setActive(i)}
                  aria-selected={active === i}
                >
                  <Icon className="cs-tab-icon" />
                  <span>{svc.label}</span>
                  <FaArrowRight className="cs-tab-arrow" />
                </button>
              );
            })}
          </nav>

          {/* MIDDLE: Content */}
          <div className="cs-content">
            <div className="cs-content-badge">
              <current.icon />
              {current.label}
            </div>
            <h3 className="cs-content-title">{current.description}</h3>
            <p className="cs-content-body">{current.content}</p>
            <Link href="/contact" className="cs-cta">
              Get a Quote <FaArrowRight />
            </Link>
          </div>

          {/* RIGHT: Image */}
          <div className="cs-image-panel">
            <img
              src={current.image}
              alt={current.label}
              loading="lazy"
            />
            <div className="cs-image-overlay" />
            {/* <div className="cs-location-pin">
              <FaMapMarkerAlt />
              Lahore, Pakistan
            </div> */}
            <button className="cs-how-btn">How to get here</button>
          </div>
        </div>
      </div>
    </section>
  );
}