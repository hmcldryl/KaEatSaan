import { FoodOutlet } from "@/types/foodOutlet";

const SITE_URL = "https://kaeatsaan.com";

/**
 * Share a picked outlet with the native share sheet, or copy it to the clipboard
 * where the share sheet is unavailable.
 */
export async function shareOutlet(
  outlet: FoodOutlet,
): Promise<"shared" | "copied" | "cancelled" | "failed"> {
  const { latitude, longitude, address } = outlet.location;
  const title = "KaEatSaan";
  const text = [
    `Kain tayo sa ${outlet.name}!`,
    `📍 ${address}`,
    `Map: https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`,
  ].join("\n");
  const url = `${SITE_URL}/outlet?id=${encodeURIComponent(outlet.id)}`;

  try {
    if (navigator.share) {
      await navigator.share({ title, text, url });
      return "shared";
    }
    await navigator.clipboard.writeText(`${text}\n${url}`);
    return "copied";
  } catch (error) {
    // The user closing the share sheet is not a failure.
    if (error instanceof Error && error.name === "AbortError") return "cancelled";
    return "failed";
  }
}
