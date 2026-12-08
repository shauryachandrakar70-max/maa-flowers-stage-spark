import { describe, expect, it } from "vitest";
import { categories } from "@/data/services";
import { strings } from "@/i18n/content";

describe("service catalogue", () => {
  it("shows exactly the six requested categories in priority order", () => {
    expect(categories.map((category) => category.id)).toEqual([
      "wedding",
      "religious",
      "birthday",
      "corporate",
      "room",
      "stage-sfx",
    ]);
    expect(categories[0]?.featured).toBe(true);
    expect(categories.filter((category) => category.featured)).toHaveLength(1);
  });

  it("lists all ten wedding services and no extras", () => {
    const wedding = categories.find((category) => category.id === "wedding");
    expect(wedding?.groups[0]?.items).toHaveLength(10);
    expect(wedding?.groups[0]?.items.map((item) => item.en)).toEqual([
      "Wedding Stage Decoration",
      "Wedding Mandap Decoration",
      "Floral Entry Gate",
      "Bride and Groom Seating Decoration",
      "Wedding Aisle Decoration",
      "Wedding Entrance Decoration",
      "Wedding Car Decoration",
      "Wedding Varmala Stage",
      "Reception Stage Decoration",
      "Haldi and Mehendi Decoration",
    ]);
  });

  it("replaces the unoffered gifting category with stage special effects", () => {
    expect(categories.some((category) => category.id === "floral-gifting")).toBe(false);
    const sfx = categories.find((category) => category.id === "stage-sfx");
    expect(sfx?.index).toBe("06");
    expect(sfx?.groups.flatMap((group) => group.items.map((item) => item.en))).toEqual([
      "Stage Fireworks",
    ]);
  });

  it("presents pandal services first within religious decorations", () => {
    const religious = categories.find((category) => category.id === "religious");
    expect(religious?.groups[0]?.title?.en).toBe("Pandal Decorations");
    expect(religious?.groups[0]?.items.map((item) => item.en)).toEqual([
      "Ganesh Chaturthi Pandal Decoration",
      "Durga Puja Pandal Decoration",
      "Navratri Pandal Decoration",
      "Other Religious & Festival Pandal Decorations",
    ]);
    expect(religious?.groups[1]?.items).toHaveLength(12);
  });

  it("provides natural Hindi text for every category and service", () => {
    for (const category of categories) {
      expect(category.title.hi.length).toBeGreaterThan(0);
      expect(category.desc.hi.length).toBeGreaterThan(0);
      for (const group of category.groups) {
        expect(group.items.length).toBeGreaterThan(0);
        for (const item of group.items) {
          expect(item.hi.length).toBeGreaterThan(0);
          expect(item.hi).not.toBe(item.en);
        }
      }
    }
  });

  it("keeps the exact language-switch labels in both modes", () => {
    expect(strings.en.languageSwitch.toHindi).toBe("हिन्दी में बदलें");
    expect(strings.hi.languageSwitch.toEnglish).toBe("Switch to English");
    expect(strings.en.hero.tagline).toBe("We decorate your moments. We make them memories.");
    expect(strings.en.hero).not.toHaveProperty("subtitle");
    expect(strings.hi.hero).not.toHaveProperty("subtitle");
  });
});
