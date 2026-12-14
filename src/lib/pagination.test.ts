import { describe, expect, it } from "vitest";

import { pageHref } from "@/lib/pagination";

describe("pageHref", () => {
  it("keeps the plain address for the first page", () => {
    expect(pageHref("/admin/repertorio", 1)).toBe("/admin/repertorio");
  });

  it("adds the page number from the second page on", () => {
    expect(pageHref("/admin/repertorio", 7)).toBe("/admin/repertorio?page=7");
  });

  it("keeps the filters that are set and drops the empty ones", () => {
    expect(
      pageHref("/admin/agenda", 3, { status: "draft", q: undefined }),
    ).toBe("/admin/agenda?status=draft&page=3");
    expect(pageHref("/admin/agenda", 1, { status: "draft" })).toBe(
      "/admin/agenda?status=draft",
    );
  });
});
