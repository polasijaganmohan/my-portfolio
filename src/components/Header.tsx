import React from "react";
import "./Header.css";
import { FaHome } from "react-icons/fa";
import { FaDownload } from "react-icons/fa6";
import { Link } from "react-router";
import reactNativeDeveloperPdf from "../assets/public/React_nativeDeveloper.pdf";

interface NavigationItem {
  label: string;
  href: string;
}

const navigationItems: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/aboutScreen" },
  { label: "Skills", href: "/myCoreSkills" },
  // { label: "Projects", href: "/projectScreen" },
  // { label: "Experience", href: "/experienceScreen" },
  // { label: "Testimonials", href: "/testimonials" },
  { label: "Connect", href: "/letsConnect" },
];

export const Header: React.FC = () => {
    const downloadFileName = "Jaganmohan_Polasi_Senior_React_Native_Developer.pdf";


  return (
    <header className="portfolio-header">
      <div className="header-container">

        {/* Brand Logo */}
        <a href="#home" className="header-brand">
          <span className="brand-logo">JM</span>

          <span className="brand-name">
            Jagan Mohan Polasi
          </span>
        </a>

        {/* Navigation */}
        <nav
          className="header-navigation"
          aria-label="Main navigation"
        >
           
          {navigationItems.map((item, index) => (
            <Link
              key={item.label}
              to={item.href}
              className="learn-more-btn"
            >
              {index === 0 && <FaHome size={18} />}
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Download CV */}

        <a   
          href={reactNativeDeveloperPdf}
          download={downloadFileName}
           className="download-cv-btn">
          <FaDownload size={14} color="#ffffff" style={{ color: '#ffffff', fill: '#ffffff' }} />
          <span>Download CV</span>
        </a>

      </div>
    </header>
  );
};

 