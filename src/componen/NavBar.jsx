import React from "react";
import Case from "./Case";
import Navlink from "./NavLink";
import { Link } from "react-router";

export default function Navbar() {
  return (
    <div className="bg-blue-200 shadow-md rounded-full mx-4 mt-4">
      <Case>
        <div className="flex items-center justify-between py-3 px-6">
          {/* Logo / Brand */}
          <Link
            className="text-lg font-extrabold tracking-wide text-blue-600 hover:text-blue-700 transition"
            to="/"
          >
             React Starter
          </Link>

          {/* Menu */}
          <div className="flex items-center space-x-6">
            <Navlink
              href="/"
              className="text-blue-700 font-medium hover:bg-blue-300 hover:text-pink-900 px-3 py-1 rounded-full transition"
            >
              Home
            </Navlink>
            <Navlink
              href="/about"
              className="text-pink-700 font-medium hover:bg-blue-300 hover:text-blue-900 px-3 py-1 rounded-full transition"
            >
              About
            </Navlink>
            <Navlink
              href="/gallery"
              className="text-blue-700 font-medium hover:bg-blue-300 hover:text-pink-900 px-3 py-1 rounded-full transition"
            >
              Gallery
            </Navlink>
          </div>
        </div>
      </Case>
    </div>
  );
}