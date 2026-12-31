"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FiActivity, FiPhone, FiChevronDown, FiUser } from "react-icons/fi";
import { menuItems } from "@/app/data";
import type { MenuItem } from "@/types";

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`px-5 md:px-20 lg:px-32 xl:px-40 py-4 transition-all duration-300 animate-slide-down ${
        isSticky
          ? "fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-50"
          : ""
      }`}
    >
      <nav className="flex items-center gap-4 md:gap-6 border border-[#dceae4] rounded-xl p-2.5 flex-wrap bg-white hover-lift">
        {/* Logo */}
        <a href="/" className="shrink-0 hover-scale">
          <img
            src="/logo.webp"
            alt="DreamLab Hospital"
            width={130}
            className="rounded-none"
          />
        </a>

        {/* Menu Items */}
        <div className="hidden lg:flex gap-5 flex-1 font-medium text-sm">
          {menuItems.map((item: MenuItem) => (
            <div
              key={item.label}
              className="relative group cursor-pointer flex items-center gap-1 hover-scale"
              tabIndex={0}
            >
              {item.label}
              {item.subItems.length > 0 && (
                <>
                  <FiChevronDown className="text-xs transition-transform duration-300 group-hover:rotate-180" />
                  <ul className="hidden group-hover:block group-focus-within:block absolute top-full left-0 bg-white border border-[#dceae4] rounded-lg p-2 w-48 z-50 shadow-lg animate-slide-down">
                    {item.subItems.map((subItem) => (
                      <li
                        key={subItem}
                        className="p-1.5 hover:bg-gray-50 rounded cursor-pointer transition-colors duration-200"
                      >
                        {subItem}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 md:gap-3 ml-auto flex-wrap">
          {/* Book Appointment */}
          <a
            className="hidden sm:inline-flex items-center gap-2 px-3 md:px-4 py-2 md:py-2.5 border border-[#0d8a5f] rounded-lg text-[#0d8a5f] font-semibold text-xs md:text-sm bg-white hover:bg-[#0d8a5f] hover:text-white transition-all duration-300 hover-scale"
            href="tel:01558220134"
          >
            <FiPhone className="text-base" />
            <span className="hidden md:inline">Book Appointment</span>
          </a>

          {/* Emergency Call */}
          <a
            className="inline-flex items-center gap-2 px-3 md:px-4 py-2 md:py-2.5 bg-amber-600 border-amber-600 rounded-lg text-white font-semibold text-xs md:text-sm hover:bg-amber-700 transition-all duration-300 hover-scale animate-pulse-soft"
            href="tel:01558220134"
          >
            <FiActivity className="text-base" />
            <span className="hidden md:inline">Emergency</span>
          </a>

          {/* Login Button */}
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-3 md:px-4 py-2 md:py-2.5 bg-[#0f6b45] text-white rounded-lg font-semibold text-xs md:text-sm hover:bg-[#0d8a5f] transition-all duration-300 hover-scale"
          >
            <FiUser className="text-base" />
            <span>Login</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden ml-2 p-2 text-[#0f6b45] hover-scale"
          aria-label="Menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </nav>
    </header>
  );
}
