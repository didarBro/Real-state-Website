"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ContactInfo } from "@/types/api";
import { getContactInfoCached } from "@/lib/api/services";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    // Prevent multiple fetches
    if (hasFetchedRef.current) {
      return;
    }

    const fetchContactInfo = async () => {
      try {
        hasFetchedRef.current = true;
        const data = await getContactInfoCached();
        console.log("ContactInfo 333", data);
        setContactInfo(data);
      } catch (error) {
        console.error("Error fetching contact info:", error);
      }
    };

    fetchContactInfo();
  }, []);

  // Helper function to format URLs (add https:// if missing)
  const formatUrl = (url: string | undefined): string | undefined => {
    if (!url) return undefined;
    if (url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }
    return `https://${url}`;
  };

  // Format WhatsApp number for wa.me link
  const formatWhatsAppUrl = (
    whatsapp: string | undefined
  ): string | undefined => {
    if (!whatsapp) return undefined;
    // Remove any non-digit characters except +
    const cleaned = whatsapp.replace(/[^\d+]/g, "");
    return cleaned ? `https://wa.me/${cleaned.replace(/^\+/, "")}` : undefined;
  };

  // Get social links from backend data
  const instagramUrl = formatUrl(contactInfo?.instagram_url);
  const facebookUrl = formatUrl(contactInfo?.facebook_url);
  const whatsappUrl = formatWhatsAppUrl(contactInfo?.whatsapp);
  // YouTube URL - if backend has youtube_url field, use it, otherwise use default
  const youtubeUrl =
    formatUrl(
      (contactInfo as ContactInfo & { youtube_url?: string })?.youtube_url
    ) || "https://youtube.com";

  // Build social links array dynamically
  const socialLinks = [
    ...(instagramUrl
      ? [
          {
            name: "Instagram",
            href: instagramUrl,
            icon: (
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            ),
          },
        ]
      : []),
    ...(facebookUrl
      ? [
          {
            name: "Facebook",
            href: facebookUrl,
            icon: (
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            ),
          },
        ]
      : []),
    // YouTube - always show (can be made dynamic if backend adds youtube_url field)
    {
      name: "YouTube",
      href: youtubeUrl,
      icon: (
        <svg
          className="w-5 h-5"
          fill="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    // WhatsApp - show if available from backend
    ...(whatsappUrl
      ? [
          {
            name: "WhatsApp",
            href: whatsappUrl,
            icon: (
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            ),
          },
        ]
      : []),
  ];

  // Get contact info with fallbacks
  const phoneNumber = contactInfo?.phone || "+880-1715-668-144";
  const email = contactInfo?.email || "info@ecowaveconsultantstudio.com";

  const quickLinks = [
    { href: "/about-us", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/contact", label: "Contact" },
  ];

  // Footer gallery images
  const galleryImages = [
    "/images/footer/footer (1).png",
    "/images/footer/footer (2).png",
    "/images/footer/footer (3).png",
    "/images/footer/footer (4).png",
  ];

  return (
    <footer className="relative bg-[#1A1A1A] w-full overflow-hidden">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 md:px-10 sm:px-6 py-8 sm:py-12">
        {/* Top Section - Three Columns */}
        <div className="flex flex-col lg:flex-row lg:justify-between gap-8 lg:gap-12 mb-8 sm:mb-12">
          {/* Left Column - Company Information */}
          <div className="space-y-4 w-full lg:max-w-md">
            {/* Logo */}
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo/logo.png"
                alt="eco Wave Logo"
                width={500}
                height={120}
                className="h-20 sm:h-24 lg:h-26 w-auto"
              />
            </Link>

            {/* Description */}
            <p className="text-[#7B7B7B] text-xs sm:text-sm max-w-md leading-relaxed">
              Our strength is a close-knit team of people with different skills,
              working together to create meaningful and well-designed spaces.
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-2 sm:gap-3 pt-2">
              {(() => {
                console.log("Footer - contactInfo:", contactInfo);
                console.log("Footer - instagramUrl:", instagramUrl);
                console.log("Footer - facebookUrl:", facebookUrl);
                console.log("Footer - socialLinks:", socialLinks);
                console.log(
                  "Footer - socialLinks length:",
                  socialLinks?.length
                );
                return null;
              })()}
              {socialLinks?.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#4CAF50] hover:bg-[#45a049] rounded-full p-2 sm:p-2.5 transition-colors"
                  aria-label={social.name}
                >
                  <div className="text-white text-sm sm:text-base">
                    {social.icon}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 lg:gap-20 w-full lg:w-auto">
            {/* Middle Column - Quick Links */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-[#4CAF50] text-base sm:text-lg font-semibold">
                Quick Links
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#7B7B7B] hover:text-[#4CAF50] transition-colors text-xs sm:text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column - Contact Information */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-[#4CAF50] text-base sm:text-lg font-semibold">
                Contact
              </h3>
              <div className="space-y-2 sm:space-y-3">
                <p className="text-[#7B7B7B] text-xs sm:text-sm break-words">
                  {phoneNumber}
                </p>
                <p className="text-[#7B7B7B] text-xs sm:text-sm break-words">
                  {email}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section - Image Gallery */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mb-6 sm:mb-8">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative w-full aspect-[4/3] rounded overflow-hidden bg-gray-800"
            >
              <Image
                src={image}
                alt={`Gallery image ${index + 1}`}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          ))}
        </div>

        {/* Bottom Section - Copyright */}
        <div className="text-center border-t border-[#3C3C3C] pt-4 sm:pt-6">
          <p className="text-[#4CAF50] text-xs sm:text-sm px-2">
            © {currentYear} Startsmartz Technologies. All rights reserved.
          </p>
        </div>
      </div>

      {/* Background Watermark */}
      <div className="overflow-hidden">
        <div className="text-[#7BFF85] text-[60px] sm:text-[100px] md:text-[180px] lg:text-[220px] font-bold opacity-10 text-center leading-none">
          ECO WAVE
        </div>
      </div>
    </footer>
  );
};

export default Footer;
