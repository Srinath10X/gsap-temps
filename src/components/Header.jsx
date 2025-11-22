"use client";

import "./Header.css";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const menuLinks = [
  { path: "/", label: "Home" },
  { path: "/work", label: "Work" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
  { path: "/lab", label: "Lab" },
];

export default function Header() {
  const tl = useRef();
  const container = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useGSAP(
    () => {
      gsap.set(".menu-link-item-holder", { y: 75 });

      tl.current = gsap
        .timeline({ paused: true })
        .to(".menu-overlay", {
          duration: 0.75,
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "power4.out",
        })
        .to(".menu-link-item-holder", {
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power4.inOut",
          delay: -0.5,
        });
    },
    { scope: container },
  );

  useEffect(() => {
    isMenuOpen ? tl.current.play() : tl.current.reverse();
  }, [isMenuOpen]);

  return (
    <header ref={container}>
      <div className="menu-bar">
        <Link href="/">Srinath10X</Link>
        <button onClick={toggleMenu} className="menu-open">
          Menu
        </button>
      </div>
      <div className="menu-overlay">
        <div className="menu-overlay-bar">
          <Link href="/">Srinath10X</Link>
          <button onClick={toggleMenu} className="menu-close">
            Close
          </button>
        </div>
        <div className="menu-copy">
          <div className="menu-links">
            {menuLinks.map(({ path, label }) => (
              <div key={path} className="menu-link-item">
                <div className="menu-link-item-holder">
                  <Link href={path} className="menu-link" onClick={toggleMenu}>
                    {label}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
