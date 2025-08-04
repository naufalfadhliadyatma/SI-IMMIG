"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  Menu,
  X,
  Home,
  Calendar,
  Users,
  Info,
  ChevronDown,
} from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Navigation items with icons
  const navItems = [
    { name: "Beranda", href: "/", icon: Home },
    { name: "Aktifitas", href: "/activity", icon: Calendar },
    { name: "Anggota", href: "/anggota", icon: Users },
    { name: "Info", href: "/info", icon: Info },
  ];

  // Simulate scroll effect (in real Next.js app, you'd use useEffect with scroll listener)
  const handleScroll = () => {
    setIsScrolled(!isScrolled);
  };

  return (
    <>
      {/* Main Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-lg shadow-lg border-b border-[#EEF4F9]"
            : "bg-white/90 backdrop-blur-md shadow-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo Section */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#335975] to-blue-500 rounded-full blur opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-[#335975] to-[#4A90E2] p-2.5 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-105">
                  <Image
                    src="/images/logo_immig.png"
                    alt="IMMIG Logo"
                    width={32}
                    height={32}
                    className="w-8 h-8 object-contain filter brightness-0 invert"
                  />
                </div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-[#335975] to-[#4A90E2] bg-clip-text text-transparent group-hover:from-[#4A90E2] group-hover:to-[#335975] transition-all duration-300">
                  IMMIG
                </h1>
                <p className="text-xs text-gray-500 -mt-1">
                  Youth Organization
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group relative px-4 py-2 rounded-xl transition-all duration-300 hover:bg-[#EEF4F9]"
                >
                  <div className="flex items-center space-x-2">
                    <item.icon className="w-4 h-4 text-gray-600 group-hover:text-[#335975] transition-colors duration-300" />
                    <span className="text-gray-700 font-medium group-hover:text-[#335975] transition-colors duration-300">
                      {item.name}
                    </span>
                  </div>
                  {/* Active/Hover indicator */}
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#335975] to-[#4A90E2] group-hover:w-3/4 transition-all duration-300 rounded-full"></div>
                </Link>
              ))}

              {/* CTA Button */}
              <div className="ml-6 pl-6 border-l border-gray-200">
                <button className="bg-gradient-to-r from-[#335975] to-[#4A90E2] text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg shadow-[#335975]/25 hover:shadow-xl hover:shadow-[#335975]/40 transition-all duration-300 transform hover:scale-105 hover:-translate-y-0.5">
                  Join IMMIG
                </button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center space-x-4">
              {/* Mobile IMMIG Text */}
              <div className="sm:hidden">
                <span className="text-xl font-bold text-[#335975]">IMMIG</span>
              </div>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-xl bg-[#EEF4F9] hover:bg-[#335975] hover:text-white transition-all duration-300 transform hover:scale-105"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={`lg:hidden transition-all duration-300 ease-in-out ${
            isMenuOpen
              ? "max-h-96 opacity-100"
              : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="bg-white/95 backdrop-blur-lg border-t border-[#EEF4F9] shadow-lg">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 hover:bg-[#EEF4F9] transform hover:translate-x-2 ${
                    index === 0 ? "animate-fade-in-up" : ""
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="p-2 bg-gradient-to-br from-[#335975]/10 to-[#4A90E2]/10 rounded-lg">
                    <item.icon className="w-5 h-5 text-[#335975]" />
                  </div>
                  <span className="text-gray-700 font-medium">{item.name}</span>
                </Link>
              ))}

              {/* Mobile CTA Button */}
              <div className="pt-4 border-t border-gray-200 mt-4">
                <button className="w-full bg-gradient-to-r from-[#335975] to-[#4A90E2] text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  Join IMMIG
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Scroll Effect Demo Button (Remove in production) */}
      <div className="fixed bottom-4 right-4 z-40">
        <button
          onClick={handleScroll}
          className="bg-[#335975] text-white px-4 py-2 rounded-lg shadow-lg text-sm hover:bg-[#4A90E2] transition-colors duration-300"
        >
          Toggle Scroll Effect
        </button>
      </div>

      {/* Spacer for fixed navbar */}
      <div className="h-16 lg:h-20"></div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
        }
      `}</style>
    </>
  );
}
