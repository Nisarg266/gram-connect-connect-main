import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, FileText, MessageSquare, User, Menu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { key: "home", label: "Home", icon: Home, href: "/" },
  { key: "schemes", label: "Schemes", icon: FileText, href: "/schemes" },
  { key: "applications", label: "My Applications", icon: FileText, href: "/applications" },
  { key: "grievances", label: "Grievances", icon: MessageSquare, href: "/grievances" },
  { key: "profile", label: "Profile", icon: User, href: "/profile" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Framer Motion variants
  const drawerVariants = {
    hidden: { x: "100%" },
    visible: { x: 0, transition: { type: "spring", bounce: 0.2, duration: 0.5 } },
    exit: { x: "100%", transition: { duration: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.08, type: "spring", stiffness: 300 },
    }),
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b shadow-sm">
      <nav className="container mx-auto flex items-center justify-between h-16 px-4">
        {/* Logo/Brand */}
        <div className="font-bold text-lg text-blue-700">GramConnect</div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            return (
              <li key={item.key}>
                <Link
                  to={item.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors
                    ${isActive ? "bg-blue-100 text-blue-700" : "text-gray-700 hover:bg-gray-100"}
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Hamburger for Mobile */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          onClick={() => setOpen((o) => !o)}
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.aside
            className="fixed inset-0 z-50 bg-black/40"
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="absolute right-0 top-0 h-full w-64 bg-gradient-to-br from-blue-50 via-white to-blue-100 shadow-2xl rounded-l-2xl flex flex-col py-7 px-4 gap-5"
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="self-end mb-8 p-2 rounded-lg hover:bg-gray-100"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <Menu className="w-6 h-6" />
              </button>
              <ul className="flex flex-col gap-3">
                {NAV_ITEMS.map((item, i) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.href;
                  return (
                    <motion.li
                      key={item.key}
                      custom={i}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                    >
                      <Link
                        to={item.href}
                        className={`w-full flex items-center gap-2 px-3 py-3 rounded-xl text-base font-semibold shadow-sm transition-all duration-200
                          ${isActive ? "bg-blue-500 text-white shadow-md" : "bg-white text-blue-700 hover:bg-blue-100"}
                        `}
                        onClick={() => setOpen(false)}
                      >
                        <Icon className="w-6 h-6" />
                        <span>{item.label}</span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>
    </header>
  );
}
