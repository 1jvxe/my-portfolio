import React, { useEffect, useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const handleScroll = () => {
      const scrollPos = window.scrollY + 200; // adjust for offset
      sections.forEach((section) => {
        if (
          scrollPos >= section.offsetTop &&
          scrollPos < section.offsetTop + section.offsetHeight
        ) {
          setActive(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav className="navbar">
      <ul>
        <li className={active === "home" ? "active" : ""}>
          <a href="#home">Home</a>
        </li>
        <li className={active === "about" ? "active" : ""}>
          <a href="#about">About</a>
        </li>
        <li className={active === "projects" ? "active" : ""}>
          <a href="#projects">Projects</a>
        </li>
        <li className={active === "contact" ? "active" : ""}>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
  );
}
