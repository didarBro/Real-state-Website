/**
 * Social media share URLs generator
 */
export const getSocialShareUrls = (
  url: string,
  title: string,
  description?: string
) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedDescription = encodeURIComponent(description || title);

  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    instagram: `https://www.instagram.com/`, // Instagram doesn't support direct URL sharing, user can copy link
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
    reddit: `https://reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`,
    pinterest: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedDescription}`,
  };
};

/**
 * Open share URL in a new window
 */
export const openShareWindow = (url: string): void => {
  if (typeof window !== "undefined") {
    window.open(
      url,
      "_blank",
      "width=600,height=400,scrollbars=yes,resizable=yes"
    );
  }
};

/**
 * Share utility function to share current page
 * Works on mobile (Web Share API) and desktop (clipboard fallback)
 */
export const shareCurrentPage = async (options?: {
  title?: string;
  text?: string;
  url?: string;
}): Promise<void> => {
  const currentUrl =
    typeof window !== "undefined" ? options?.url || window.location.href : "";
  const pageTitle =
    typeof document !== "undefined"
      ? options?.title || document.title
      : "EcoWave";
  const shareText = options?.text || `Check out ${pageTitle}`;

  // Check if Web Share API is available (mobile browsers)
  if (typeof navigator !== "undefined" && navigator.share) {
    try {
      await navigator.share({
        title: pageTitle,
        text: shareText,
        url: currentUrl,
      });
    } catch (error) {
      // User cancelled or error occurred
      if ((error as Error).name !== "AbortError") {
        // Fallback to clipboard if share fails
        await copyToClipboard(currentUrl);
      }
    }
  } else {
    // Fallback: Copy to clipboard
    await copyToClipboard(currentUrl);
  }
};

/**
 * Copy text to clipboard with fallback
 * Returns true if successful, false otherwise
 */
export const copyToClipboard = async (text: string): Promise<boolean> => {
  if (typeof navigator === "undefined" || !navigator.clipboard) {
    // Fallback for older browsers
    return fallbackCopyToClipboard(text);
  }

  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // If clipboard API fails, use fallback
    return fallbackCopyToClipboard(text);
  }
};

/**
 * Fallback method to copy text to clipboard
 * Returns true if successful, false otherwise
 */
const fallbackCopyToClipboard = (text: string): boolean => {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.left = "-999999px";
  textArea.style.top = "-999999px";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  try {
    const successful = document.execCommand("copy");
    document.body.removeChild(textArea);
    return successful;
  } catch (err) {
    console.error("Failed to copy:", err);
    document.body.removeChild(textArea);
    // Last resort: show prompt
    prompt("Copy this link:", text);
    return false;
  }
};
