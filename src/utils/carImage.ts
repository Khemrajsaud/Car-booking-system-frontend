import { ASSETS_BASE_URL } from "../config/env";

const PLACEHOLDER =
  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&auto=format&fit=crop";

export const resolveCarImageUrl = (image: string | null | undefined): string => {
  if (!image) return PLACEHOLDER;

  const trimmed = String(image).trim();

  if (
    trimmed.includes("example.com") ||
    trimmed === "" ||
    trimmed === "null" ||
    trimmed === "undefined"
  ) {
    return PLACEHOLDER;
  }

  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:") ||
    trimmed.startsWith("blob:")
  ) {
    return trimmed;
  }

  const normalizedPath = trimmed.startsWith("/") ? trimmed.slice(1) : trimmed;
  return `${ASSETS_BASE_URL}/${normalizedPath}`;
};
