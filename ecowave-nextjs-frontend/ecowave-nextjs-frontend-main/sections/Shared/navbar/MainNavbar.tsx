"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui";
import { getServicesHeroData } from "@/lib/api/services";
import type { ServiceHeroData } from "@/types/api";

const MainNavbar = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [servicesHeroData, setServicesHeroData] = useState<ServiceHeroData[]>(
    []
  );

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === path;
    }
    if (path === "") {
      return false; // Empty href (like Services parent) should not be marked as active
    }
    return pathname.startsWith(path);
  };

  // Check if any submenu item is active
  const isAnySubmenuActive = (submenu?: { href: string; label: string }[]) => {
    if (!submenu) return false;
    return submenu.some((item) => isActive(item.href));
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Fetch services hero data from API
  useEffect(() => {
    const fetchServicesData = async () => {
      try {
        const data = await getServicesHeroData();
        setServicesHeroData(data);
      } catch (error) {
        console.error("Error fetching services hero data:", error);
      }
    };

    fetchServicesData();
  }, []);

  // Convert services hero data to submenu format
  const servicesSubmenu = servicesHeroData.map((service) => ({
    href: `/services/${service.slug}`,
    label: service.hero.title,
  }));

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about-us", label: "About Us" },
    {
      href: "",
      label: "Services",
      submenu: servicesSubmenu.length > 0 ? servicesSubmenu : undefined,
    },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/ar-ismaiel-parvez", label: "AR.Ismaiel Parvez" },
    { href: "/blog", label: "Blog" },
  ];

  return (
    <div className="bg-[#191919] h-20 w-full">
      <div className="container mx-auto px-4 md:px-10 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo Section - Left */}
          <Link href="/" className="flex items-center gap-2 z-50">
            <Image
              src="/images/logo/logo.png"
              alt="ecoWave Logo"
              width={200}
              height={60}
              className="h-16 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation - Middle */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => {
                  if (link.submenu) {
                    setIsServicesDropdownOpen(true);
                  }
                }}
                onMouseLeave={() => {
                  if (link.submenu) {
                    setIsServicesDropdownOpen(false);
                  }
                }}
              >
                <Link
                  href={link.href}
                  className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-1 ${
                    link.submenu
                      ? isAnySubmenuActive(link.submenu)
                        ? "bg-[#141414] border border-[#333333] text-[#FFFFFF] font-medium"
                        : "text-[#7E7E81] hover:text-white hover:bg-[#2a2a2a]/50 font-medium"
                      : isActive(link.href)
                      ? "bg-[#141414] border border-[#333333] text-[#FFFFFF] font-medium"
                      : "text-[#7E7E81] hover:text-white hover:bg-[#2a2a2a]/50 font-medium"
                  }`}
                >
                  {link.label}
                  {link.submenu && (
                    <svg
                      className={`w-4 h-4 transition-transform ${
                        isServicesDropdownOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  )}
                </Link>
                {link.submenu && isServicesDropdownOpen && (
                  <div className="absolute top-full left-0 pt-2 w-72 z-50">
                    <div className="bg-[#191919] border border-[#333333] rounded-xl shadow-2xl overflow-hidden backdrop-blur-sm">
                      <div className="py-2">
                        {link.submenu.map((subItem, index) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className={`group relative block px-5 py-3.5 text-sm transition-all duration-200 ${
                              isActive(subItem.href)
                                ? "bg-gradient-to-r from-[#141414] to-[#1a1a1a] text-green-400 font-semibold border-l-2 border-green-500"
                                : "text-gray-300 hover:text-white hover:bg-[#2a2a2a]/80 hover:pl-6"
                            } ${
                              index !== link.submenu!.length - 1
                                ? "border-b border-[#2a2a2a]/50"
                                : ""
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                                  isActive(subItem.href)
                                    ? "bg-green-500"
                                    : "bg-gray-500 group-hover:bg-green-500"
                                }`}
                              />
                              <span className="flex-1">{subItem.label}</span>
                              <svg
                                className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ${
                                  isActive(subItem.href) ? "opacity-100" : ""
                                }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M9 5l7 7-7 7"
                                />
                              </svg>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop Contact Us Button - Right */}
          <div className="hidden lg:flex items-center">
            <Button href="/contact" size="sm">
              Contact Us
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={toggleMobileMenu}
              className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#22c55e] rounded-md p-2 cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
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
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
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
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-black w-full ${
          isMobileMenuOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="container mx-auto px-4">
          <nav className="pt-4 pb-4 border-t border-gray-700">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <div key={link.href}>
                  {link.submenu ? (
                    <div>
                      <button
                        onClick={() =>
                          setIsMobileServicesOpen(!isMobileServicesOpen)
                        }
                        className={`w-full flex items-center justify-between py-2 px-4 rounded-lg transition-colors ${
                          isAnySubmenuActive(link.submenu)
                            ? "text-white font-bold bg-[#2a2a2a]"
                            : "text-gray-300 hover:text-white hover:bg-[#2a2a2a]/50 font-medium"
                        }`}
                      >
                        {link.label}
                        <svg
                          className={`w-4 h-4 transition-transform ${
                            isMobileServicesOpen ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          isMobileServicesOpen
                            ? "max-h-[400px] opacity-100"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="pl-6 pt-2 space-y-1">
                          {link.submenu.map((subItem) => (
                            <Link
                              key={subItem.href}
                              href={subItem.href}
                              onClick={closeMobileMenu}
                              className={`block py-2 px-4 rounded-lg transition-colors text-sm ${
                                isActive(subItem.href)
                                  ? "text-green-500 font-medium bg-[#2a2a2a]"
                                  : "text-gray-200 hover:text-green-500 hover:bg-[#2a2a2a]/50"
                              }`}
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={closeMobileMenu}
                      className={`py-2 px-4 rounded-lg transition-colors ${
                        isActive(link.href)
                          ? "text-white font-bold bg-[#2a2a2a]"
                          : "text-gray-300 hover:text-white hover:bg-[#2a2a2a]/50 font-medium"
                      }`}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
              <Button
                href="/contact"
                onClick={closeMobileMenu}
                className="text-center mt-2"
                size="sm"
              >
                Contact Us
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default MainNavbar;
