"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiMenu,
  FiX,
  FiMail,
  FiPhoneCall,
} from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import logo from "@/assets/images/logo.png";
import "./navbar.scss";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Products", href: "/products" },
  { name: "Services", href: "/services" },
  { name: "Industries", href: "/industries" },
  { name: "Projects", href: "/projects" },
  { 
    name: "Resources", 
    href: "/resources",
    children: [
      { name: "Certifications & Approvals", href: "/certifications" },
{ name: "Channel Partners", href: "/channel-partners" },
{ name: "Careers", href: "/careers" },
{ name: "Blog / Resources", href: "/blog" },
{ name: "FAQ", href: "/faq" },
    ]
  },
  { name: "Contact Us", href: "/contact-us" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  
  const closeMenu = () => {
    setMenuOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <header className="site-header">
      <div className="header-top">
        <div className="container">
          <div className="header-top-inner">
            <div className="top-contact">
              <a href="mailto:info@keew.com">
                <FiMail />
                <span>info@keew.com</span>
              </a>
              <span className="top-divider"></span>
              <a href="tel:+919999999999">
                <FiPhoneCall />
                <span>+91 99999 99999</span>
              </a>
            </div>
            <div className="top-socials">
              <a href="#" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="#" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href="#" aria-label="YouTube">
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>
      </div>

      <nav className="main-navbar">
        <div className="container">
          <div className="navbar-inner">
            <Link href="/" className="brand-logo" onClick={closeMenu}>
              <Image src={logo} alt="KEEW Logo" priority className="logo-image" />
            </Link>

            <div className={`nav-menu ${menuOpen ? "active" : ""}`}>
              <div className="mobile-menu-head">
                <span>Menu</span>
                <button className="menu-close" onClick={closeMenu}>
                  <FiX />
                </button>
              </div>

              <ul className="nav-links">
                {navLinks.map((link) => (
                  <li key={link.name} className={link.children ? "has-dropdown" : ""}>
                    {link.children ? (
                      <>
                        <a
                          href={link.href}
                          className="dropdown-parent"
                          onClick={(e) => {
                            e.preventDefault();
                            if (window.innerWidth <= 991) toggleDropdown(link.name);
                          }}
                          onMouseEnter={() => window.innerWidth > 991 && setActiveDropdown(link.name)}
                        >
                          {link.name}
                          <span className="dropdown-arrow">›</span>
                        </a>

                        <ul 
                          className={`dropdown-menu ${activeDropdown === link.name ? 'show' : ''}`}
                          onMouseEnter={() => window.innerWidth > 991 && setActiveDropdown(link.name)}
                          onMouseLeave={() => window.innerWidth > 991 && setActiveDropdown(null)}
                        >
                          {link.children.map((child) => (
                            <li key={child.name}>
                              <Link href={child.href} onClick={closeMenu}>
                                {child.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <Link href={link.href} onClick={closeMenu}>
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>

              <Link href="/contact-us" className="btn btn-primary mobile-quote-btn" onClick={closeMenu}>
                Get a Quote <FiArrowUpRight />
              </Link>
            </div>

            <div className="navbar-actions">
              <Link href="/contact-us" className="btn btn-primary quote-btn">
                Get a Quote <FiArrowUpRight />
              </Link>
              <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
                <FiMenu />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {menuOpen && <div className="menu-overlay" onClick={closeMenu}></div>}
    </header>
  );
}