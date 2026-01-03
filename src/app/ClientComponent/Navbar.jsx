'use client'
import React from 'react';
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from 'next/image';
const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    "Services",
    "Coverage",
    "About Us",
    "Pricing",
    "Blog",
    "Contact",
  ];

  return (
    <nav className="w-full shadow bg-white">
      <div className="mx-auto w-11/12 px-4">
        <div className="flex p-3  items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex justify-center items-end rounded relative" >
              <img className='-rotate-30 h-[100%] ' src="logo.png" alt="" />
              <span className="text-2xl font-semibold  text-gray-900">
                Zap<span className="text-gray-700">Shift</span>
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-700">
            {navLinks.map((item) => (
              <li
                key={item}
                className="cursor-pointer hover:text-black transition"
              >
                {item}
              </li>
            ))}
          </ul>

          {/* Right Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button className="rounded-md border cursor-pointer hover:bg-lime-500 px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-100">
              Sign In
            </button>
            <button className="rounded-md cursor-pointer bg-lime-400 px-4 py-2 text-sm font-semibold text-black hover:bg-lime-500">
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {
        open && (
          <div className="lg:hidden border-t bg-white">
            <ul className="flex flex-col gap-4 px-4 py-4 text-sm font-medium text-gray-700">
              {navLinks.map((item) => (
                <li
                  key={item}
                  className="cursor-pointer hover:text-black"
                >
                  {item}
                </li>
              ))}
              <div className="flex gap-3 pt-2">
                <button className="w-full rounded-md border px-4 py-2">
                  Sign In
                </button>
                <button className="w-full rounded-md bg-lime-400 px-4 py-2 font-semibold">
                  Sign Up
                </button>
              </div>
            </ul>
          </div>
        )
      }
    </nav >
  );
};

export default Navbar;