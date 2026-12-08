import { describe, expect, it } from "vitest";
import { site, WHATSAPP_LINK } from "@/config/site";

describe("WhatsApp contact links", () => {
  it("primary link uses wa.me with the business number and enquiry", () => {
    const url = new URL(WHATSAPP_LINK);
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/917000131325");
    expect(url.searchParams.get("text")).toContain("customised quotation");
  });
  it("secondary link uses the second number", () => {
    expect(new URL(site.whatsapp.secondaryLink).pathname).toBe("/918839413609");
  });
  it("phones dial the correct numbers", () => {
    expect(site.phones.map((p) => p.tel)).toEqual(["+917000131325", "+918839413609"]);
  });
});
