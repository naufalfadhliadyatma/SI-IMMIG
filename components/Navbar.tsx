"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Home,
  Calendar,
  Users,
  Info,
  Bell,
  BellRing,
  Clock,
  MapPin,
  FileText,
  User,
} from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [hasNewNotification, setHasNewNotification] = useState(true);

  // Sample notifications data
  const notifications = [
    {
      id: 1,
      title: "E-UNDANGAN",
      type: "meeting",
      date: "Rabu, 6 Agustus 2025",
      time: "19.30 WIB",
      agenda: "Rapat 17-an",
      location: "sdr Yoga",
      message:
        "Assalamualaikum Warahmatullahi Wabarakatuh\n\nMohon perhatian untuk Seluruh Panitia 17-an untuk menghadiri RAPAT yang akan dilaksanakan pada :",
      isNew: true,
      timestamp: "2 jam yang lalu",
    },
    {
      id: 2,
      title: "PENGUMUMAN",
      type: "announcement",
      date: "Jumat, 8 Agustus 2025",
      time: "20.00 WIB",
      agenda: "Evaluasi Kegiatan",
      location: "Masjid Nurul Huda",
      message:
        "Kepada seluruh anggota IMMIG diharapkan hadir dalam acara evaluasi kegiatan bulanan.",
      isNew: false,
      timestamp: "1 hari yang lalu",
    },
  ];

  // Navigation items with icons
  const navItems = [
    { name: "Beranda", href: "/", icon: Home },
    { name: "Aktifitas", href: "/activity", icon: Calendar },
    { name: "Anggota", href: "/anggota", icon: Users },
    { name: "Info", href: "/info", icon: Info },
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle notification toggle
  const toggleNotification = () => {
    setIsNotificationOpen(!isNotificationOpen);
    if (!isNotificationOpen) {
      setHasNewNotification(false);
    }
  };

  // Close notification when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isNotificationOpen && !event.target.closest(".notification-panel")) {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isNotificationOpen]);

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
            {/* Logo Section - Enhanced Design */}
            <Link href="/" className="flex items-center space-x-4 group">
              <div className="relative">
                {/* Animated background glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#335975] via-[#4A90E2] to-[#6CB4EE] rounded-2xl blur-lg opacity-20 group-hover:opacity-40 animate-pulse transition-all duration-500"></div>

                {/* Logo container with enhanced styling */}
                <div className="relative bg-gradient-to-br from-white via-[#F8FBFF] to-[#EEF4F9] p-3 rounded-2xl shadow-xl group-hover:shadow-2xl transition-all duration-500 transform group-hover:scale-110 border-2 border-gradient-to-r from-[#335975]/20 to-[#4A90E2]/20 group-hover:rotate-3">
                  {/* Inner glow effect */}
                  <div className="absolute inset-1 bg-gradient-to-br from-[#335975]/5 to-[#4A90E2]/5 rounded-xl"></div>

                  <Image
                    src="/images/logo.png"
                    alt="IMMIG Logo"
                    width={42}
                    height={42}
                    className="w-9 h-9 object-contain relative z-10 drop-shadow-lg"
                    priority
                  />

                  {/* Sparkle effects */}
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-[#FFD700] to-[#FFA500] rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300"></div>
                  <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-gradient-to-r from-[#4A90E2] to-[#335975] rounded-full opacity-0 group-hover:opacity-100 animate-bounce transition-opacity duration-300 delay-150"></div>
                </div>
              </div>

              <div className="hidden sm:block">
                {/* Enhanced text styling */}
                <div className="relative">
                  <h1 className="text-3xl lg:text-4xl font-black bg-gradient-to-r from-[#335975] via-[#4A90E2] to-[#6CB4EE] bg-clip-text text-transparent group-hover:from-[#6CB4EE] group-hover:via-[#4A90E2] group-hover:to-[#335975] transition-all duration-500 tracking-wide">
                    IMMIG
                  </h1>
                  {/* Text shadow effect */}
                  <div className="absolute inset-0 text-3xl lg:text-4xl font-black text-[#335975]/10 transform translate-x-1 translate-y-1 -z-10">
                    IMMIG
                  </div>
                </div>

                <div className="flex items-center space-x-2 -mt-1">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-[#335975] to-transparent rounded-full"></div>
                  <p className="text-xs font-semibold text-[#335975]/70 tracking-widest uppercase">
                    -------
                  </p>
                  <div className="w-8 h-0.5 bg-gradient-to-l from-[#4A90E2] to-transparent rounded-full"></div>
                </div>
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

              {/* Notification Button */}
              <div className="ml-6 pl-6 border-l border-gray-200 relative">
                <button
                  onClick={toggleNotification}
                  className="relative p-2.5 rounded-xl bg-[#EEF4F9] hover:bg-[#335975] hover:text-white transition-all duration-300 transform hover:scale-105 border border-gray-200 group"
                  aria-label="Toggle notifications"
                >
                  {hasNewNotification ? (
                    <BellRing className="w-5 h-5 text-gray-600 group-hover:text-white animate-bounce" />
                  ) : (
                    <Bell className="w-5 h-5 text-gray-600 group-hover:text-white" />
                  )}

                  {/* Notification badge */}
                  {hasNewNotification && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse">
                      <div className="absolute inset-0 bg-red-400 rounded-full animate-ping"></div>
                    </div>
                  )}
                </button>
              </div>
            </div>

            {/* Mobile menu button and notification */}
            <div className="lg:hidden flex items-center space-x-3">
              {/* Mobile IMMIG Text */}
              <div className="sm:hidden">
                <span className="text-xl font-bold bg-gradient-to-r from-[#335975] to-[#4A90E2] bg-clip-text text-transparent">
                  IMMIG
                </span>
              </div>

              {/* Mobile Notification Toggle */}
              <button
                onClick={toggleNotification}
                className="relative p-2 rounded-xl bg-[#EEF4F9] hover:bg-[#335975] hover:text-white transition-all duration-300 transform hover:scale-105"
                aria-label="Toggle notifications"
              >
                {hasNewNotification ? (
                  <BellRing className="w-5 h-5 text-gray-600 hover:text-white animate-bounce" />
                ) : (
                  <Bell className="w-5 h-5 text-gray-600 hover:text-white" />
                )}

                {hasNewNotification && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse">
                    <div className="absolute inset-0 bg-red-400 rounded-full animate-ping"></div>
                  </div>
                )}
              </button>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-xl bg-[#EEF4F9] hover:bg-[#335975] hover:text-white transition-all duration-300 transform hover:scale-105"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6 text-gray-600 hover:text-white" />
                ) : (
                  <Menu className="w-6 h-6 text-gray-600 hover:text-white" />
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
            </div>
          </div>
        </div>
      </nav>

      {/* Notification Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-96 bg-white shadow-2xl transform transition-transform duration-300 z-40 notification-panel ${
          isNotificationOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#335975] to-[#4A90E2] text-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Bell className="w-6 h-6" />
                <h2 className="text-xl font-bold">Notifikasi</h2>
              </div>
              <button
                onClick={() => setIsNotificationOpen(false)}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors duration-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Notifications List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 rounded-xl border transition-all duration-200 hover:shadow-lg ${
                  notification.isNew
                    ? "bg-blue-50 border-blue-200 shadow-md"
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div
                      className={`p-2 rounded-lg ${
                        notification.type === "meeting"
                          ? "bg-green-100 text-green-600"
                          : "bg-blue-100 text-blue-600"
                      }`}
                    >
                      {notification.type === "meeting" ? (
                        <Calendar className="w-4 h-4" />
                      ) : (
                        <FileText className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">
                        {notification.title}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {notification.timestamp}
                      </p>
                    </div>
                  </div>
                  {notification.isNew && (
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  )}
                </div>

                <div className="space-y-2 text-sm text-gray-700 mb-4">
                  <p className="leading-relaxed">{notification.message}</p>
                </div>

                <div className="space-y-2 bg-white p-3 rounded-lg border border-gray-100">
                  <div className="flex items-center space-x-2 text-sm">
                    <Calendar className="w-4 h-4 text-[#335975]" />
                    <span className="font-medium">{notification.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="w-4 h-4 text-[#335975]" />
                    <span className="font-medium">{notification.time}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <FileText className="w-4 h-4 text-[#335975]" />
                    <span className="font-medium">{notification.agenda}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <MapPin className="w-4 h-4 text-[#335975]" />
                    <span className="font-medium">{notification.location}</span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-500 text-center">
                  <p>Wassalamualaikum Warahmatullahi Wabarakatuh</p>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <button className="w-full py-2 text-sm text-[#335975] hover:text-[#4A90E2] font-medium transition-colors duration-200">
              Lihat Semua Notifikasi
            </button>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isNotificationOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 transition-opacity duration-300"
          onClick={() => setIsNotificationOpen(false)}
        ></div>
      )}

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
