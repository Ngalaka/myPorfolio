"use client";

import Image from "next/image";
import Link from "next/link";
import { IoClose } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import React, { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="relative w-full">
      {/* Navbar Header */}
      <header className="sticky top-0 z-50 flex w-full h-auto items-center justify-between gap-2 bg-white px-4 sm:px-6 lg:px-8 py-4 shadow-sm shadow-yellow-100 lg:static">
        {/* Logo */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <Image
            src="/image/nogtech.png"
            alt="NOGTECH training"
            width={100}
            height={100}
            className="h-8 w-8 rounded-lg object-cover sm:h-12 sm:w-12"
          />

          <span className="text-base font-bold text-yellow-500 sm:text-lg">
            NOGTECH
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden h-auto w-180 items-center justify-between gap-2 lg:flex">
          <Link
            href="/"
            className="text-sm font-semibold text-black hover:text-yellow-500 transition"
          >
            HOME
          </Link>

          <Link
            href="/about"
            className="text-sm font-semibold text-black hover:text-yellow-500 transition"
          >
            ABOUT
          </Link>

          <Link
            href="/workSkill"
            className="text-sm font-semibold text-black hover:text-yellow-500 transition"
          >
            SERVICES
          </Link>

          <Link
            href="/testimonial"
            className="text-sm font-semibold text-black hover:text-yellow-500 transition"
          >
            TESTIMONIAL
          </Link>

          <Link
            href="/contact"
            className="text-sm font-semibold text-black hover:text-yellow-500 transition"
          >
            CONTACT
          </Link>
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden items-center justify-between gap-2 xl:flex">
          <Link
            href="/cv/Cvdownload.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-34 rounded-lg bg-blue-900 py-2 text-center text-sm font-bold text-white transition hover:bg-yellow-500"
          >
            View CV
          </Link>

          <Link
            href="/contact"
            className="w-34 rounded-lg bg-yellow-500 py-2 text-center text-sm font-bold text-white transition hover:bg-blue-900"
          >
            LET&apos;S TALK
          </Link>
        </div>

        {/* Mobile and Tablet Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex items-center justify-center rounded-md p-2 text-2xl text-blue-900 hover:bg-gray-100 transition lg:hidden"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? <IoClose /> : <GiHamburgerMenu />}
        </button>
      </header>

      {/* Mobile and Tablet Dropdown */}
      <div
        id="mobile-navigation"
        className={`absolute left-0 top-full z-40 w-full border-t border-gray-200 bg-white shadow-lg transition-all duration-300 lg:hidden ${
          isMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0 pointer-events-none"
        }`}
      >
        {/* Navigation Links */}
        <nav className="flex flex-col px-5 py-4 sm:px-8">
          <Link
            href="/"
            onClick={closeMenu}
            className="border-b border-gray-100 px-4 py-4 text-sm font-semibold text-gray-800 hover:bg-blue-50 hover:text-yellow-600 transition"
          >
            HOME
          </Link>

          <Link
            href="/about"
            onClick={closeMenu}
            className="border-b border-gray-100 px-4 py-4 text-sm font-semibold text-gray-800 hover:bg-blue-50 hover:text-yellow-600 transition"
          >
            ABOUT
          </Link>

          <Link
            href="/workSkill"
            onClick={closeMenu}
            className="border-b border-gray-100 px-4 py-4 text-sm font-semibold text-gray-800 hover:bg-blue-50 hover:text-yellow-600 transition"
          >
            SERVICES
          </Link>

          <Link
            href="/testimonial"
            onClick={closeMenu}
            className="border-b border-gray-100 px-4 py-4 text-sm font-semibold text-gray-800 hover:bg-blue-50 hover:text-yellow-600 transition"
          >
            TESTIMONIAL
          </Link>

          <Link
            href="/contact"
            onClick={closeMenu}
            className="border-b border-gray-100 px-4 py-4 text-sm font-semibold text-gray-800 hover:bg-blue-50 hover:text-yellow-600 transition"
          >
            CONTACT
          </Link>
        </nav>

        {/* Mobile and Tablet Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch gap-3 px-5 pb-5 sm:px-8">
          <Link
            href="/cv/Cvdownload.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="flex-1 rounded-lg bg-blue-900 px-4 py-3 text-center text-sm font-bold text-white hover:bg-blue-800 transition"
          >
            VIEW CV
          </Link>

          <Link
            href="/contact"
            onClick={closeMenu}
            className="flex-1 rounded-lg bg-yellow-500 px-4 py-3 text-center text-sm font-bold text-white hover:bg-blue-900 transition"
          >
            LET&apos;S TALK
          </Link>
        </div>
      </div>
    </div>
  );
}
