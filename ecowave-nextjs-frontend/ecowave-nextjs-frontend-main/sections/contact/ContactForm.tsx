"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import ReactCountryFlag from "react-country-flag";
import { submitContactForm } from "@/lib/api/services";
import { Loading } from "@/components/ui";
import type { ContactFormData } from "@/types/contactInfo.types";

// Zod validation schema
const contactFormSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be less than 50 characters")
    .regex(/^[a-zA-Z\s]+$/, "First name can only contain letters and spaces"),
  lastName: z
    .string()
    .min(1, "Last name is required")
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be less than 50 characters")
    .regex(/^[a-zA-Z\s]+$/, "Last name can only contain letters and spaces"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address")
    .max(100, "Email must be less than 100 characters"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^[0-9]+$/, "Phone number can only contain digits")
    .min(7, "Phone number must be at least 7 digits")
    .max(15, "Phone number must be less than 15 digits"),
  countryCode: z.string().min(1, "Country code is required"),
  message: z
    .string()
    .min(1, "Message is required")
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be less than 1000 characters"),
  agreeToTerms: z
    .boolean()
    .refine(
      (val) => val === true,
      "You must agree to the Terms of Use and Privacy Policy"
    ),
});

type ContactFormInputs = z.infer<typeof contactFormSchema>;

// Country code options with country codes for flags
const countryOptions = [
  { code: "+880", countryCode: "BD", name: "Bangladesh" },
  { code: "+1", countryCode: "US", name: "United States" },
  { code: "+44", countryCode: "GB", name: "United Kingdom" },
  { code: "+91", countryCode: "IN", name: "India" },
  { code: "+86", countryCode: "CN", name: "China" },
];

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
  const countryDropdownRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    watch,
    setValue,
  } = useForm<ContactFormInputs>({
    resolver: zodResolver(contactFormSchema),
    mode: "onChange", // Validate on change for real-time feedback
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      countryCode: "+880",
      message: "",
      agreeToTerms: false,
    },
  });

  const selectedCountryCode = watch("countryCode");
  const selectedCountry =
    countryOptions.find((opt) => opt.code === selectedCountryCode) ||
    countryOptions[0];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        countryDropdownRef.current &&
        !countryDropdownRef.current.contains(event.target as Node)
      ) {
        setIsCountryDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const onSubmit = async (data: ContactFormInputs) => {
    // Reset previous states
    setSubmitError(null);
    setSubmitSuccess(false);
    setIsSubmitting(true);

    try {
      // Convert form data to ContactFormData format
      const formData: ContactFormData = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        countryCode: data.countryCode,
        message: data.message,
        agreeToTerms: data.agreeToTerms,
      };

      const response = await submitContactForm(formData);

      if (response.success) {
        // Success - reset form and show success message
        reset();
        setSubmitSuccess(true);

        // Hide success message after 5 seconds
        setTimeout(() => {
          setSubmitSuccess(false);
        }, 5000);
      } else {
        setSubmitError(
          response.message || "Failed to submit form. Please try again."
        );
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitError(
        error instanceof Error
          ? error.message
          : "An error occurred while submitting the form. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-10 sm:py-16 lg:pb-20 bg-white relative">
      {/* Loading overlay during form submission */}
      {isSubmitting && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-40 flex items-center justify-center">
          <Loading
            variant="spinner"
            size="lg"
            type="inline"
            text="Sending your message..."
          />
        </div>
      )}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-[30px] items-stretch">
          {/* Left Side - Image with Logo and Text */}
          <div className="relative w-full lg:w-[412px] h-[300px] sm:h-[400px] md:h-[450px] lg:h-[519px] shrink-0">
            <Image
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
              alt="EcoWave Building"
              fill
              className="object-cover rounded-lg"
              sizes="(max-width: 1024px) 100vw, 412px"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-to-b from-black/40 to-black/60 rounded-lg"></div>

            {/* Logo and Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
              {/* Logo Image */}
              <div className="mb-4 sm:mb-6 relative w-32 h-14 sm:w-40 sm:h-16 lg:w-48 lg:h-20">
                <Image
                  src="/images/logo/logo.png"
                  alt="EcoWave Logo"
                  fill
                  className="object-contain"
                />
              </div>
              {/* <h2 className="text-white text-2xl sm:text-3xl lg:text-4xl font-bold text-center px-4">
                Lorem Ipsum
              </h2> */}
            </div>
          </div>

          {/* Divider Border */}
          <div className="hidden lg:block w-px bg-[#3DB246] shrink-0 self-stretch"></div>

          {/* Right Side - Contact Form */}
          <div className="bg-white flex-1 lg:pl-[30px] pt-6 lg:pt-0">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4 sm:space-y-5 lg:space-y-6"
            >
              {/* Name Fields Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-4">
                {/* First Name */}
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium text-black mb-2"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    {...register("firstName")}
                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#F5F5F5] border-0 rounded-lg focus:outline-none focus:ring-2 ${
                      errors.firstName
                        ? "focus:ring-red-500 border border-red-300"
                        : "focus:ring-[#3DB246]"
                    } text-black placeholder:text-gray-400 text-sm sm:text-base`}
                    placeholder="Enter First Name"
                  />
                  {errors.firstName && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>

                {/* Last Name */}
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium text-black mb-2"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    {...register("lastName")}
                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#F5F5F5] border-0 rounded-lg focus:outline-none focus:ring-2 ${
                      errors.lastName
                        ? "focus:ring-red-500 border border-red-300"
                        : "focus:ring-[#3DB246]"
                    } text-black placeholder:text-gray-400 text-sm sm:text-base`}
                    placeholder="Enter Last Name"
                  />
                  {errors.lastName && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Email and Phone Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-4">
                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-black mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    {...register("email")}
                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#F5F5F5] border-0 rounded-lg focus:outline-none focus:ring-2 ${
                      errors.email
                        ? "focus:ring-red-500 border border-red-300"
                        : "focus:ring-[#3DB246]"
                    } text-black placeholder:text-gray-400 text-sm sm:text-base`}
                    placeholder="Enter Email"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Phone Number with Country Code */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-black mb-2"
                  >
                    Phone Number
                  </label>
                  <div className="flex gap-2">
                    {/* Custom Country Code Selector */}
                    <div className="relative" ref={countryDropdownRef}>
                      <button
                        type="button"
                        onClick={() =>
                          setIsCountryDropdownOpen(!isCountryDropdownOpen)
                        }
                        className="w-28 sm:w-32 px-2 sm:px-3 py-2.5 sm:py-3 bg-[#F5F5F5] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3DB246] text-black text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer"
                        style={{ minWidth: "112px" }}
                      >
                        <ReactCountryFlag
                          countryCode={selectedCountry.countryCode}
                          svg
                          style={{
                            width: "20px",
                            height: "20px",
                            borderRadius: "50%",
                            objectFit: "cover",
                          }}
                          title={selectedCountry.name}
                        />
                        <span className="text-xs sm:text-sm">
                          {selectedCountry.code}
                        </span>
                        <svg
                          className={`w-4 h-4 transition-transform ${
                            isCountryDropdownOpen ? "rotate-180" : ""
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

                      {/* Dropdown Menu */}
                      {isCountryDropdownOpen && (
                        <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 w-full min-w-[140px]">
                          {countryOptions.map((option) => (
                            <button
                              key={option.code}
                              type="button"
                              onClick={() => {
                                setValue("countryCode", option.code);
                                setIsCountryDropdownOpen(false);
                              }}
                              className={`w-full px-3 py-2.5 flex items-center gap-2 text-left hover:bg-gray-100 transition-colors cursor-pointer ${
                                selectedCountryCode === option.code
                                  ? "bg-green-50"
                                  : ""
                              }`}
                            >
                              <ReactCountryFlag
                                countryCode={option.countryCode}
                                svg
                                style={{
                                  width: "20px",
                                  height: "20px",
                                  borderRadius: "50%",
                                  objectFit: "cover",
                                }}
                                title={option.name}
                              />
                              <span className="text-sm text-black">
                                {option.code}
                              </span>
                              <span className="text-xs text-gray-500 ml-auto">
                                {option.name}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    {/* Hidden input for form registration */}
                    <input type="hidden" {...register("countryCode")} />
                    <input
                      type="tel"
                      id="phone"
                      {...register("phone")}
                      className={`flex-1 px-3 sm:px-4 py-2.5 sm:py-3 bg-[#F5F5F5] border-0 rounded-lg focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? "focus:ring-red-500 border border-red-300"
                          : "focus:ring-[#3DB246]"
                      } text-black placeholder:text-gray-400 text-sm sm:text-base`}
                      placeholder="Enter Phone Number"
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-black mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  {...register("message")}
                  rows={5}
                  className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#F5F5F5] border-0 rounded-lg focus:outline-none focus:ring-2 ${
                    errors.message
                      ? "focus:ring-red-500 border border-red-300"
                      : "focus:ring-[#3DB246]"
                  } text-black placeholder:text-gray-400 resize-none text-sm sm:text-base`}
                  placeholder="Enter your Message"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Terms Checkbox and Submit Button */}
              <div className="space-y-4 sm:space-y-5">
                {/* Success Message */}
                {submitSuccess && (
                  <div className="p-3 sm:p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                    <p className="text-sm sm:text-base text-green-800">
                      ✅ Thank you! Your message has been sent successfully.
                      We&apos;ll get back to you soon.
                    </p>
                  </div>
                )}

                {/* Error Message */}
                {submitError && (
                  <div className="p-3 sm:p-4 bg-red-50 border border-red-200 rounded-lg text-center">
                    <p className="text-sm sm:text-base text-red-800">
                      ❌ {submitError}
                    </p>
                  </div>
                )}

                {/* Checkbox and Button Row */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
                  <label className="flex gap-2 sm:gap-3 cursor-pointer items-center">
                    <input
                      type="checkbox"
                      {...register("agreeToTerms")}
                      disabled={isSubmitting}
                      className="mt-0.5 sm:mt-1 w-4 h-4 text-[#3DB246] border-gray-300 rounded focus:ring-[#3DB246] shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                    <span className="text-xs pt-1.5 sm:text-sm text-black leading-relaxed">
                      I agree with Terms of Use and Privacy Policy
                    </span>
                  </label>
                  {errors.agreeToTerms && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.agreeToTerms.message}
                    </p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting || !isValid}
                    className="w-full sm:w-auto px-8 sm:px-12 py-2.5 sm:py-3 bg-[#3DB246] hover:bg-[#20b955] disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors duration-300 text-sm sm:text-base cursor-pointer"
                  >
                    {isSubmitting ? "Sending..." : "Send"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
