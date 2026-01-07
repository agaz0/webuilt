"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // 🔒 Lock body scroll when menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  return (
    <>
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            Webuilt
          </Link>


          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 font-medium">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/case-studies">Case Studies</Link>
          </nav>

          {/* Mobile Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </header>

      {/* 🔥 Mobile Menu Overlay */}
      {open && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col">

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b">
            <span className="text-xl font-bold">Menu</span>
            <button
              className="text-3xl leading-none"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              ×
            </button>
          </div>

          {/* Menu Content */}
          <nav className="flex flex-col px-6 pt-10 gap-8 text-lg font-medium">
            <Link href="/" onClick={() => setOpen(false)}>
              Home
            </Link>
            <Link href="/services" onClick={() => setOpen(false)}>
              Services
            </Link>
            <Link href="/blog" onClick={() => setOpen(false)}>
              Blog
            </Link>
            <Link href="/case-studies" onClick={() => setOpen(false)}>
              Case Studies
            </Link>

            {/* CTA */}
            <div className="mt-10">

              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="
    block text-center
    bg-brand text-white
    py-4 rounded-xl
    font-semibold
    shadow-lg
    hover:bg-brandDark
    transition
  "
              >
                Get Free Consultation
              </Link>
    



            </div>
          </nav>
        </div>
      )}



    </>
  );
}
