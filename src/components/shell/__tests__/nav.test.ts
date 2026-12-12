import { describe, it, expect } from "vitest";
import type { EngineerProfileHero } from "@/types";
import { getNavItems, type NavItem } from "../nav";

function profileOf({
  github,
  linkedin,
}: {
  github: { state: "available" | "pending" | "private"; url: string | null };
  linkedin: { state: "available" | "pending" | "private"; url: string | null };
}): EngineerProfileHero {
  return {
    fullName: "Ahmad Hossamo",
    handle: "ahmad.hossamo",
    headline: "Co-Founder & Technical Leader",
    location: "Tartus, Syria",
    summaryProse: "Experienced developer.",
    email: "ahmadhossamo789@gmail.com",
    github,
    linkedin,
  } as EngineerProfileHero;
}

describe("getNavItems", () => {
  it("renders all six links in AC-2 order when every artifact is available", () => {
    const items = getNavItems(
      profileOf({
        github: { state: "available", url: "https://github.com/ahmadhossamo" },
        linkedin: { state: "available", url: "https://linkedin.com/in/ahmad" },
      }),
    );

    expect(items).toHaveLength(6);
    expect(items.map((i) => i.label)).toEqual([
      "Overview",
      "Experience",
      "Systems",
      "Resume",
      "GitHub",
      "LinkedIn",
    ]);

    const github = items[4] as Extract<NavItem, { type: "link" }>;
    const linkedin = items[5] as Extract<NavItem, { type: "link" }>;
    expect(github.type).toBe("link");
    expect(github.external).toBe(true);
    expect(github.href).toBe("https://github.com/ahmadhossamo");
    expect(linkedin.href).toBe("https://linkedin.com/in/ahmad");
    expect(linkedin.external).toBe(true);
  });

  it("replaces a pending github with a badge and keeps linkedin link", () => {
    const items = getNavItems(
      profileOf({
        github: { state: "pending", url: null },
        linkedin: { state: "available", url: "https://linkedin.com/in/ahmad" },
      }),
    );

    expect(items).toHaveLength(6);
    expect(items[4]).toMatchObject({
      type: "badge",
      label: "GitHub · Pending",
      state: "pending",
    });
    expect(items[5]).toMatchObject({
      type: "link",
      label: "LinkedIn",
      href: "https://linkedin.com/in/ahmad",
    });
  });

  it("replaces a private github with a badge", () => {
    const items = getNavItems(
      profileOf({
        github: { state: "private", url: null },
        linkedin: { state: "available", url: "https://linkedin.com/in/ahmad" },
      }),
    );

    expect(items[4]).toMatchObject({
      type: "badge",
      label: "GitHub · Private Repo",
      state: "private",
    });
  });

  it("replaces a pending linkedin with a badge and keeps github link", () => {
    const items = getNavItems(
      profileOf({
        github: { state: "available", url: "https://github.com/ahmadhossamo" },
        linkedin: { state: "pending", url: null },
      }),
    );

    expect(items[4]).toMatchObject({
      type: "link",
      label: "GitHub",
      href: "https://github.com/ahmadhossamo",
    });
    expect(items[5]).toMatchObject({
      type: "badge",
      label: "LinkedIn · Pending",
      state: "pending",
    });
  });

  it("replaces both github and linkedin with badges when both are private", () => {
    const items = getNavItems(
      profileOf({
        github: { state: "private", url: null },
        linkedin: { state: "private", url: null },
      }),
    );

    expect(items).toHaveLength(6);
    expect(items[4]).toMatchObject({ type: "badge", state: "private" });
    expect(items[5]).toMatchObject({ type: "badge", state: "private" });
    const links = items.filter((i) => i.type === "link");
    expect(links).toHaveLength(4);
    expect((links as { href: string }[]).map((l) => l.href)).toEqual([
      "/",
      "/experience",
      "/#systems",
      "/resume",
    ]);
  });

  it("never emits a badge with an href or a link without an href", () => {
    const cases: Array<{
      github: { state: "available" | "pending" | "private"; url: string | null };
      linkedin: { state: "available" | "pending" | "private"; url: string | null };
    }> = [
      {
        github: { state: "available", url: "https://github.com/x" },
        linkedin: { state: "available", url: "https://linkedin.com/x" },
      },
      {
        github: { state: "pending", url: null },
        linkedin: { state: "private", url: null },
      },
      {
        github: { state: "private", url: null },
        linkedin: { state: "available", url: "https://linkedin.com/x" },
      },
    ];
    for (const c of cases) {
      const items = getNavItems(profileOf(c));
      for (const item of items) {
        if (item.type === "badge") {
          expect((item as { href?: string }).href).toBeUndefined();
        } else {
          expect(typeof item.href).toBe("string");
          expect(item.href.length).toBeGreaterThan(0);
        }
      }
    }
  });
});
