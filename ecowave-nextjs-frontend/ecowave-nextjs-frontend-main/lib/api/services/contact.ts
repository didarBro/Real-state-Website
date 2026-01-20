import { apiFetch } from "../config";
import type { ContactInfo, ContactInfoApiResponse } from "@/types/api";
import type {
  ContactFormData,
  ContactFormApiResponse,
} from "@/types/contactInfo.types";

export async function getContactInfoCached(): Promise<ContactInfo | null> {
  try {
    const response = await apiFetch<ContactInfoApiResponse>("contact-info", {
      cache: "no-cache", // Fetch fresh data but allow revalidation
      next: { revalidate: 3600 }, // Revalidate every  1h
    });

    if (!response.success || !response.data) {
      return null;
    }

    // Handle both response structures:
    // 1. data.contactInfo (nested structure)
    // 2. data directly (flat structure - actual API response)
    if ("contactInfo" in response.data && response.data.contactInfo) {
      return response.data.contactInfo;
    }

    // If data is directly ContactInfo (not wrapped)
    const data = response.data as unknown;
    if (
      data &&
      typeof data === "object" &&
      ("phone" in data || "email" in data || "location" in data)
    ) {
      return data as ContactInfo;
    }

    return null;
  } catch (error) {
    console.error("Error fetching contact info from backend:", error);
    return null;
  }
}

export async function submitContactForm(
  formData: ContactFormData
): Promise<ContactFormApiResponse> {
  try {
    // Transform frontend data to match backend API format
    // Backend expects: firstName, lastName, email, phoneNumber (combined), message
    // Frontend has: firstName, lastName, email, phone, countryCode, message, agreeToTerms
    const requestBody = {
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      phoneNumber: `${formData.countryCode}${formData.phone.trim()}`,
      message: formData.message.trim(),
    };

    const response = await apiFetch<ContactFormApiResponse>(
      "contact-info/contact-form",
      {
        method: "POST",
        body: JSON.stringify(requestBody),
      }
    );
    return response;
  } catch (error) {
    console.error("Error submitting contact form to backend:", error);
    throw error;
  }
}
