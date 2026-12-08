import { describe, expect, it } from "vitest";
import { site, WHATSAPP_LINK } from "@/config/site";

describe("WhatsApp contact link", () => {
  it("opens the direct WhatsApp web destination for the business number with the enquiry intact", () => {
    const url = new URL(WHATSAPP_LINK);
    expect(url.origin).toBe("https://api.whatsapp.com");
    expect(url.pathname).toBe("/send");
    expect(url.searchParams.get("phone")).toBe("917000131325");
    expect(url.searchParams.get("text")).toContain("MAA Flowers and Stage SFX");
    expect(url.searchParams.get("text")).toContain("customised quotation");
    expect(site.whatsapp.link).toBe(WHATSAPP_LINK);
  });
});
