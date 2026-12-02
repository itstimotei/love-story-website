import { describe, expect, it } from "vitest";
import { safeHref } from "@/lib/safeHref";

describe("invitation links", () => {
  it.each(["https://maps.google.com/", "/details", "#rsvp"])("accepts %s", (href) => {
    expect(safeHref(href)).toBe(href);
  });

  it.each(["javascript:void(0)", "data:text/plain,example", "file:///example", "http://", ""])(
    "omits unsupported or invalid links (%s)",
    (href) => expect(safeHref(href)).toBeUndefined(),
  );
});
