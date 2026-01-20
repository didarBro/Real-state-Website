"use client";

import { useState, useEffect, useRef } from "react";
import type { ContactInfo } from "@/types/api";
import { getContactInfoCached } from "@/lib/api/services";
import { Loading } from "@/components/ui";
import { shareCurrentPage } from "@/lib/utils";
import { Facebook, Instagram, Youtube } from "lucide-react";

interface ContactCardsProps {
  contactInfo?: ContactInfo | null; // Optional: if provided from Server Component
}

const ContactCards = ({
  contactInfo: initialContactInfo,
}: ContactCardsProps) => {
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(
    initialContactInfo || null
  );
  const [loading, setLoading] = useState(!initialContactInfo);
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    // If contactInfo already provided, skip fetching
    if (initialContactInfo) {
      hasFetchedRef.current = true;
      return;
    }

    // Prevent multiple fetches
    if (hasFetchedRef.current) {
      return;
    }

    const fetchContactInfo = async () => {
      try {
        hasFetchedRef.current = true;
        setLoading(true);
        const data = await getContactInfoCached();
        setContactInfo(data);
      } catch (error) {
        console.error("Error fetching contact info:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchContactInfo();
  }, [initialContactInfo]);

  if (loading) {
    return (
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#F7F7F7]">
        <Loading
          variant="skeleton"
          size="md"
          type="container"
          text="Loading contact information..."
          minHeight="300px"
        />
      </section>
    );
  }
  // Helper function to format URLs (add https:// if missing)
  const formatUrl = (url: string | undefined): string | undefined => {
    if (!url) return undefined;
    if (url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }
    return `https://${url}`;
  };

  // Format phone for tel: links; keeps plus/digits only
  const formatPhoneHref = (phone: string | undefined): string => {
    const cleaned = (phone || "").replace(/[^\d+]/g, "");
    return cleaned ? `tel:${cleaned}` : "tel:";
  };


  console.log("Contact Info:", contactInfo);
  // Default fallback values if API data is not available
  const email = contactInfo?.email || "ecowave.bd@gmail.com";
  const phoneNumber = contactInfo?.phone || "+880-1912-444111";
  const location = contactInfo?.location || "ecowave.bd@gmail.com";
  const instagram = formatUrl(contactInfo?.instagram_url);
  const facebook = formatUrl(contactInfo?.facebook_url);
  const youTube = formatUrl(contactInfo?.youtube_url);
  const phoneHref = formatPhoneHref(phoneNumber);
  // Note: linkedin is not in backend schema, only used for share URL

  // Get current page URL for sharing
  const currentPageUrl =
    typeof globalThis.window !== "undefined" ? globalThis.window.location.href : "";

  // Create LinkedIn share URL
  const linkedinShareUrl = currentPageUrl
    ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        currentPageUrl
      )}`
    : null;

  // Helper function to format phone number for WhatsApp (remove all non-digits)
  const formatPhoneForWhatsApp = (phone: string): string => {
    return phone.replaceAll(/\D/g, "");
  };

  // Create Gmail compose URL
  const gmailUrl = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(email)}`;

  // Create WhatsApp URL
  const whatsappUrl = `https://wa.me/${formatPhoneForWhatsApp(phoneNumber)}`;

  // Create Google Maps URL
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;

  const contactItems = [
    {
      id: 1,
      icon: (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.66732 23.3334C4.02565 23.3334 3.47654 23.1051 3.01998 22.6485C2.56343 22.192 2.33476 21.6425 2.33398 21V7.00002C2.33398 6.35835 2.56265 5.80924 3.01998 5.35269C3.47732 4.89613 4.02643 4.66746 4.66732 4.66669H23.334C23.9757 4.66669 24.5252 4.89535 24.9825 5.35269C25.4398 5.81002 25.6681 6.35913 25.6673 7.00002V21C25.6673 21.6417 25.439 22.1912 24.9825 22.6485C24.5259 23.1059 23.9764 23.3341 23.334 23.3334H4.66732ZM14.0007 14.9625C14.0979 14.9625 14.2002 14.9477 14.3075 14.9182C14.4148 14.8886 14.5167 14.8451 14.6132 14.7875L22.8673 9.62502C23.0229 9.5278 23.1395 9.40647 23.2173 9.26102C23.2951 9.11558 23.334 8.95496 23.334 8.77919C23.334 8.3903 23.1687 8.09863 22.8382 7.90419C22.5076 7.70974 22.1673 7.71947 21.8173 7.93335L14.0007 12.8334L6.18398 7.93335C5.83398 7.71947 5.49371 7.7148 5.16315 7.91935C4.8326 8.12391 4.66732 8.41052 4.66732 8.77919C4.66732 8.97363 4.70621 9.14396 4.78398 9.29019C4.86176 9.43641 4.97843 9.54802 5.13398 9.62502L13.3882 14.7875C13.4854 14.8459 13.5877 14.8898 13.695 14.9194C13.8023 14.9489 13.9042 14.9633 14.0007 14.9625Z"
            fill="#141414"
          />
        </svg>
      ),
      text: email,
      link: gmailUrl,
      openInNewTab: true,
    },
    {
      id: 2,
      icon: (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.06803 2.8455L10.3245 2.44417C11.5005 2.0685 12.7582 2.67634 13.2622 3.864L14.2655 6.23C14.703 7.26017 14.4604 8.47233 13.6659 9.226L11.4574 11.3237C11.5935 12.579 12.015 13.8145 12.722 15.0302C13.3943 16.206 14.2952 17.2354 15.3715 18.0577L18.0269 17.171C19.0325 16.8362 20.128 17.2223 20.7452 18.1288L22.1825 20.2405C22.9012 21.2952 22.7717 22.7488 21.8815 23.6425L20.9272 24.6003C19.9775 25.5535 18.6219 25.9 17.3665 25.508C14.4048 24.584 11.6814 21.8412 9.19636 17.2795C6.70825 12.7101 5.83014 8.83361 6.56203 5.65017C6.87003 4.31084 7.82437 3.24334 9.07037 2.8455"
            fill="#141414"
          />
        </svg>
      ),
      text: phoneNumber,
      link: phoneHref,
      openInNewTab: false,
    },
    {
      id: 3,
      icon: (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14.0007 13.4166C13.2271 13.4166 12.4852 13.1094 11.9383 12.5624C11.3913 12.0154 11.084 11.2735 11.084 10.5C11.084 9.72643 11.3913 8.98457 11.9383 8.43759C12.4852 7.8906 13.2271 7.58331 14.0007 7.58331C14.7742 7.58331 15.5161 7.8906 16.063 8.43759C16.61 8.98457 16.9173 9.72643 16.9173 10.5C16.9173 10.883 16.8419 11.2623 16.6953 11.6161C16.5487 11.97 16.3339 12.2915 16.063 12.5624C15.7922 12.8332 15.4707 13.0481 15.1168 13.1946C14.7629 13.3412 14.3837 13.4166 14.0007 13.4166ZM14.0007 2.33331C11.8347 2.33331 9.75749 3.19373 8.22595 4.72527C6.6944 6.25682 5.83398 8.33405 5.83398 10.5C5.83398 16.625 14.0007 25.6666 14.0007 25.6666C14.0007 25.6666 22.1673 16.625 22.1673 10.5C22.1673 8.33405 21.3069 6.25682 19.7754 4.72527C18.2438 3.19373 16.1666 2.33331 14.0007 2.33331Z"
            fill="#141414"
          />
        </svg>
      ),
      text: location,
      link: googleMapsUrl,
      openInNewTab: true,
    },
    {
      id: 4,
      icon: (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M24.5 14L16.3333 5.83331V10.5C8.16667 11.6666 4.66667 17.5 3.5 23.3333C6.41667 19.25 10.5 17.3833 16.3333 17.3833V22.1666L24.5 14Z"
            fill="#141414"
          />
        </svg>
      ),
      isSocial: true,
      socialLinks: {
        instagram,
        facebook,
      },
    },
  ];

  return (
    <section className=" py-1 sm:py-2 md:py-3 lg:py-4 bg-[#F7F7F7]">
      <div className=" container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {contactItems.map((item) => (
            <div
              key={item.id}
              className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 relative group flex flex-col items-center justify-center"
            >
              {/* Arrow Icon - Top Right */}
              <div className="absolute top-6 right-6">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.75 17L17 0.75M17 0.75L4.8125 0.750001M17 0.75V12.9375"
                    stroke="#141414"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>

              {/* Icon */}
              {item.isSocial ? (
                <button
                  onClick={() => shareCurrentPage()}
                  className="mb-4 cursor-pointer hover:opacity-70 transition-opacity duration-300 rounded-full p-2.5 border border-[#EEEEEE]"
                  aria-label="Share this page"
                >
                  {item.icon}
                </button>
              ) : (
                <div className="mb-4 rounded-full p-2.5 border border-[#EEEEEE]">
                  {item.icon}
                </div>
              )}

              {/* Text/Links */}
              {item.isSocial ? (
                <div className="flex gap-5  items-center flex-wrap justify-center">
                  {facebook && (
                    <a
                      href={facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-black hover:text-[#3DB246] font-medium text-base transition-colors duration-300"
                    >
                      <Facebook className="text-blue-400 hover:scale-105 transition-all duration-200"/>
                    </a>
                  )}
                
                  {item.socialLinks?.instagram && (
                    <a
                      href={item.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-black hover:text-[#3DB246] font-medium text-base transition-colors duration-300"
                    >
                      <Instagram className="text-pink-400 hover:scale-105 transition-all duration-200"/>
                    </a>
                  )}
                    {youTube && (
                    <a
                      href={youTube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-black hover:text-[#3DB246] font-medium text-base transition-colors duration-300"
                    >
                      <Youtube size={28} className="text-red-400 hover:scale-105 transition-all duration-200"/>
                    </a>
                  )}
                </div>
              ) : (
                <a
                  href={item.link}
                  target={item.openInNewTab === false ? undefined : "_blank"}
                  rel={item.openInNewTab === false ? undefined : "noopener noreferrer"}
                  className="text-black hover:text-[#3DB246] font-medium text-base transition-colors duration-300 wrap-break-word text-center"
                >
                  {item.text}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactCards;
