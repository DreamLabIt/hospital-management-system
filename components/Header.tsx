"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FiActivity, FiPhone, FiChevronDown, FiUser } from "react-icons/fi";
import { menuItems } from "@/app/data";
import type { MenuItem } from "@/types";

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [mobileOpen]);

  return (
    <header
      className={`px-5 md:px-20 lg:px-32 xl:px-40 py-4 transition-all duration-300 animate-slide-down ${
        isSticky
          ? "fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-60"
          : "relative z-60"
      }`}
    >
      <nav className="flex items-center gap-4 md:gap-6 border border-[#dceae4] rounded-xl p-2.5 flex-wrap bg-white hover-lift">
        {/* Logo */}
        <Link
          href="/"
          className="shrink-0 hover-scale"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="/logo.webp"
            alt="DreamLab Hospital"
            width={130}
            className="rounded-none"
          />
        </Link>

        {/* Menu Items */}
        <div className="hidden lg:flex gap-5 flex-1 font-medium text-sm">
          {menuItems.map((item: MenuItem) => (
            <div
              key={item.label}
              className="relative group flex items-center gap-1"
              tabIndex={0}
            >
              <Link
                href={item.href}
                className="inline-flex items-center gap-1 hover:text-[#0d8a5f] transition-colors duration-200 hover-scale"
              >
                {item.label}
              </Link>
              {item.subItems.length > 0 && (
                <>
                  <FiChevronDown className="text-xs transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
                  <ul className="hidden group-hover:block group-focus-within:block absolute top-full left-0 bg-white border border-[#dceae4] rounded-lg p-2 w-56 z-200 shadow-lg animate-slide-down">
                    {item.subItems.map((subItem) => (
                      <li key={subItem.href}>
                        <Link
                          href={subItem.href}
                          className="block p-1.5 hover:bg-gray-50 rounded transition-colors duration-200"
                        >
                          {subItem.label}
                        </Link>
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
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((v) => !v)}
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
              d={
                mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            id="mobile-nav"
            className="w-full lg:hidden border-t border-[#dceae4] pt-3 mt-1 animate-slide-down"
          >
            <div className="flex flex-col gap-1">
              {menuItems.map((item: MenuItem) => (
                <div key={item.label} className="rounded-lg">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-2 py-2 font-semibold text-sm text-gray-800 hover:bg-gray-50 rounded-md"
                  >
                    {item.label}
                  </Link>
                  {item.subItems.length > 0 && (
                    <div className="pl-3 pb-1">
                      {item.subItems.map((subItem) => (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-2 py-1.5 text-sm text-gray-600 hover:text-[#0d8a5f] hover:bg-gray-50 rounded-md"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
