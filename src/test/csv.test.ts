import { describe, expect, it } from "vitest";
import { serializeCsv } from "@/lib/csv";

describe("RSVP CSV export", () => {
  it("preserves commas, quotes, and multiline messages", () => {
    expect(serializeCsv([["Nume", "Mesaj"], ['Ana, "A"', "Bună\nZiua"]]))
      .toBe('"Nume","Mesaj"\r\n"Ana, ""A""","Bună\nZiua"');
  });

  it("exports user-controlled formula-like cells as literal text", () => {
    const cells = ["=example", "  +example", "-example", "@example", "\ttext"];
    expect(serializeCsv([cells, [2, -1]]))
      .toBe(cells.map((cell) => `"'${cell}"`).join(",") + '\r\n"2","-1"');
  });
});
