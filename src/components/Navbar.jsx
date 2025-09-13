import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, FileText, MessageSquare, User, Menu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  const NAV_ITEMS = [
    { key: "home", label: t('nav.home'), icon: Home, href: "/" },
    { key: "schemes", label: t('nav.schemes'), icon: FileText, href: "/schemes" },
    { key: "applications", label: t('nav.applications'), icon: FileText, href: "/applications" },
    { key: "grievances", label: t('nav.grievances'), icon: MessageSquare, href: "/grievances" },
    { key: "profile", label: t('nav.profile'), icon: User, href: "/profile" },
  ];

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
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg">G</span>
          </div>
          <div className="flex flex-col">
            <div className="font-bold text-lg text-blue-700">{t('brand.name')}</div>
            <div className="text-xs text-gray-600">{t('brand.tagline')}</div>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-4">
          <ul className="flex gap-2">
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
          <LanguageSwitcher variant="navbar" />
        </div>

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
              
              {/* Language Switcher for Mobile */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <h3 className="text-sm font-medium text-gray-600 mb-3">{t('language.select')}</h3>
                <LanguageSwitcher variant="default" />
              </div>
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>
    </header>
  );
}
