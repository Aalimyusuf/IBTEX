import React, { useState, useRef, useEffect } from "react";
import { IoMdMenu } from "react-icons/io";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaUser, FaSignInAlt, FaUserPlus, FaChevronDown } from "react-icons/fa";

const NavbarMenu = [
  { id: 1, title: "Home", path: "/" },
  { id: 2, title: "Services", path: "#services" },
  { id: 3, title: "About Us", path: "#about" },
  { id: 4, title: "Our Team", path: "#team" },
  { id: 5, title: "Contact Us", path: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const goLogin = () => {
    setIsDropdownOpen(false);
    navigate("/auth?mode=login");
  };

  const goSignup = () => {
    setIsDropdownOpen(false);
    navigate("/auth?mode=signup");
  };
const handleNavClick = (path: string) => {
  setIsOpen(false);

  if (path.startsWith("#")) {
    // Always go home first
    navigate("/");

    setTimeout(() => {
      const section = document.querySelector(path);
      section?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  } else {
    navigate(path);
  }
};


  return (
    <nav className="bg-linear-to-br from-[#e0e0e0] via-white to-[#f5f5f5] sticky top-0 z-50 shadow-sm">

      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-4 py-5 flex items-center justify-between"
      >

        {/* LOGO */}
        <h1
          onClick={() => navigate("/")}
          className="font-bold text-2xl bg-linear-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent cursor-pointer"
        >
          IBTEx
        </h1>

        {/* DESKTOP MENU */}
        <ul className="hidden lg:flex gap-6 items-center font-medium">
          {NavbarMenu.map((menu) => (
            <li key={menu.id}>
              <button
                onClick={() => handleNavClick(menu.path)}
                className="relative py-2 px-2 group"
              >
                {menu.title}
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-linear-to-r from-yellow-500 to-orange-500 transition-all duration-300 group-hover:w-full"></span>
              </button>
            </li>
          ))}

          {/* CLIENT AREA */}
          <div className="relative" ref={dropdownRef}>

            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 bg-linear-to-r from-yellow-500 to-orange-500 text-white px-6 py-2 rounded-full"
            >
              <FaUser />
              Client Area
              <FaChevronDown />
            </button>

            {/* DROPDOWN */}
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-xl overflow-hidden"
                >

                  <button
                    onClick={goLogin}
                    className="w-full flex items-center gap-3 p-4 hover:bg-gray-100"
                  >
                    <FaSignInAlt className="text-blue-500" />
                    Sign In
                  </button>

                  <button
                    onClick={goSignup}
                    className="w-full flex items-center gap-3 p-4 hover:bg-gray-100"
                  >
                    <FaUserPlus className="text-purple-500" />
                    Create Account
                  </button>

                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </ul>

        {/* MOBILE MENU ICON */}
        <IoMdMenu
          className="text-3xl lg:hidden cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        />
      </motion.div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-white shadow-md"
          >
            <ul className="flex flex-col items-center gap-6 py-6">

              {NavbarMenu.map((menu) => (
                <li key={menu.id}>
                  <button
                    onClick={() => handleNavClick(menu.path)}
                    className="text-lg"
                  >
                    {menu.title}
                  </button>
                </li>
              ))}

              <button
                onClick={() => {
                  setIsOpen(false);
                  goLogin();
                }}
                className="text-blue-600"
              >
                Sign In
              </button>

              <button
                onClick={() => {
                  setIsOpen(false);
                  goSignup();
                }}
                className="text-purple-600"
              >
                Sign Up
              </button>

            </ul>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
};

export default Navbar;