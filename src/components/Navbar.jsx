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
    <>
      {/* Top Blue Bar */}

      <div>
        {/* <header className=" fixed top-0 z-50 flex h-auto w-full items-center justify-between gap-2 bg-blue-500 px-4 sm:px-6 lg:px-8 py-4"> */}
        {/* Logo and Brand Name */}
        {/* Navbar */}
        <header className="  flex h-auto w-full items-center justify-between gap-2  shadow-sm shadow-yellow-100 bg-white px-4 sm:px-6 lg:px-8 py-4">
          {/* Logo and Brand Name */}

          <div className="flex shrink-0 items-center justify-between gap-2 sm:gap-4">
            <Image
              src="/image/nogtech.png"
              alt="NOGTECH training"
              width={100}
              height={100}
              className="h-8 w-8 rounded-lg object-cover sm:h-12 sm:w-12"
            />

            <span className="text-base font-bold text-yellow-500 sm:text-lg cursor-pointer">
              NOGTECH
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden h-auto w-180 items-center justify-between gap-2 lg:flex">
            <div className="flex items-center justify-center gap-2 transition duration-300 ease-in-out  hover:text-yellow-500">
              <Link
                href="/"
                className="text-sm font-semibold text-black transition duration-300 ease-in-out hover:text-yellow-500"
              >
                HOME
              </Link>
            </div>

            <div className="flex items-center justify-center gap-2 transition duration-300 ease-in-out hover:text-yellow-500">
              <Link
                href="/about"
                className="text-sm font-semibold text-black transition duration-300 ease-in-out hover:text-yellow-500"
              >
                ABOUT
              </Link>
            </div>

            <div className="flex items-center justify-center gap-2 transition duration-300 ease-in-out  hover:text-yellow-500">
              <Link
                href="workSkill"
                className="text-sm font-semibold  text-black transition duration-300 ease-in-out  hover:text-yellow-500"
              >
                SERVICES
              </Link>
            </div>

            <div className="flex items-center justify-center gap-2 transition duration-300 ease-in-out  hover:text-yellow-500">
              <Link
                href="/testimonial"
                className="text-sm font-semibold text-black transition duration-300 ease-in-out hover:text-yellow-500"
              >
                TESTIMONIAL
              </Link>
            </div>

            <div className="flex items-center justify-center gap-2 transition duration-300 ease-in-out hover:text-yellow-500">
              <Link
                href="/contact"
                className="text-sm font-semibold text-black transition duration-300 ease-in-out hover:text-yellow-500"
              >
                CONTACT
              </Link>
            </div>
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden items-center justify-between gap-2 xl:flex">
            <Link
              href="/cv/Cvdownload.pdf"
              className="w-34 rounded-lg bg-blue-900 py-2 text-center text-sm font-bold text-white transition duration-300 hover:bg-yellow-500"
            >
              View Cv
            </Link>

            <Link
              href="/contact"
              className="w-34 rounded-lg bg-yellow-500 py-2 text-center text-sm font-bold text-white transition duration-300 hover:bg-blue-900"
            >
              LETS TALK
            </Link>
          </div>

          {/* Mobile and Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center justify-center rounded-md p-2 text-2xl text-blue-900 transition duration-300 hover:bg-gray-100 lg:hidden"
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? <IoClose /> : <GiHamburgerMenu />}
          </button>
        </header>

        {/* Mobile and Tablet Navigation Menu */}
        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="fixed inset-x-0 top-[calc(4.375rem+4.375rem)] z-40 max-h-[calc(100vh-8.75rem)] overflow-y-auto border-t border-gray-200 bg-white px-5 py-5 shadow-lg sm:px-8 lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              <Link
                href="/"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-gray-800 transition duration-300 hover:bg-blue-50 hover:text-blue-900"
              >
                HOME
              </Link>

              <Link
                href="/about"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-gray-800 transition duration-300 hover:bg-blue-50 hover:text-blue-900"
              >
                ABOUT
              </Link>

              <Link
                href="/workSkill"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-gray-800 transition duration-300 hover:bg-blue-50 hover:text-blue-900"
              >
                SERVICES
              </Link>

              <Link
                href="/testimonial"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-gray-800 transition duration-300 hover:bg-blue-50 hover:text-blue-900"
              >
                TESTIMONIAL
              </Link>

              <Link
                href="/contact"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-gray-800 transition duration-300 hover:bg-blue-50 hover:text-blue-900"
              >
                CONTACT
              </Link>
            </nav>

            {/* Mobile and Tablet Action Buttons */}
            {/* Desktop Action Buttons */}
            <div className="hidden shrink-0 items-center justify-between gap-2 xl:flex">
              <Link
                href="/cv/Cvdownload.png"
                className="w-34 rounded-lg bg-blue-900 py-2 text-center text-sm font-bold text-white transition duration-300 hover:yellow-blue-500"
              >
                View Cv
              </Link>

              <Link
                href="/contact"
                className="w-34 rounded-lg bg-yellow-500 py-2 text-center text-sm font-bold text-white transition duration-300 hover:bg-blue-900"
              >
                Let Talk
              </Link>
            </div>

            {/* Mobile and Tablet Controls */}
            <div className="flex shrink-0 items-center gap-2 xl:hidden">
              {/* Register Button */}
              <Link
                href="/cv/Cvdownload.pdf"
                className="rounded-lg bg-blue-900 px-3 py-2 text-xs font-bold text-white transition duration-300 hover:bg-blue-800 sm:px-4 sm:text-sm"
              >
                View Cv
              </Link>

              {/* Hamburger / Close Button */}
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center justify-center rounded-md p-2 text-2xl text-blue-900 transition duration-300 hover:bg-gray-100"
                aria-label={
                  isMenuOpen ? "Close navigation menu" : "Open navigation menu"
                }
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
              >
                {isMenuOpen ? <IoClose /> : <GiHamburgerMenu />}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
