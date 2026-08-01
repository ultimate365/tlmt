"use client";
import React from "react";
import Image from "next/image";
import logo from "../images/tlmt.jpg";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg tlmt-navbar sticky-top shadow-sm">
      <div className="container">
        <a
          className="navbar-brand d-flex align-items-center gap-3"
          href="#home"
        >
          <div className="tlmt-logo-wrapper rounded-circle overflow-hidden border border-2 border-warning shadow-sm">
            <Image
              src={logo}
              alt="The Little Mango Tree logo"
              width={58}
              height={58}
              priority
              className="tlmt-logo"
            />
          </div>
          <div className="d-flex flex-column">
            <span className="tlmt-brand-name">The Little Mango Tree</span>
            <small className="tlmt-brand-tag">
              Inspired by your Fashion Sense
            </small>
          </div>
        </a>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#tlmtNavbar"
          aria-controls="tlmtNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="tlmtNavbar">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            {navItems.map((item) => (
              <li className="nav-item" key={item.label}>
                <a className="nav-link px-3 py-2 rounded-pill" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
            <li className="nav-item ms-lg-2">
              <a
                className="btn btn-outline-dark rounded-pill px-3"
                href="#contact"
              >
                <i className="bi bi-calendar-check me-2"></i>
                Appointment
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
