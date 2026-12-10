import React from "react";
import "./Header.css";
import { FaHome } from "react-icons/fa";
import { FaDownload } from "react-icons/fa6";

interface NavigationItem {
  label: string;
  href: string;
}

const navigationItems: NavigationItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const Header: React.FC = () => {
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
            <a
              key={item.label}
              href={item.href}
              className={`nav-item ${index === 0 ? "active" : ""}`}
            >
              {index === 0 && <FaHome size= {18}/>}
              {item.label}
            </a>
          ))}
        </nav>

        {/* Download CV */}
        <a href="/resume.pdf" download className="download-cv-btn">
          <FaDownload size={14} color="#ffffff" style={{ color: '#ffffff', fill: '#ffffff' }} />
          <span>Download CV</span>
        </a>

      </div>
    </header>
  );
};

 