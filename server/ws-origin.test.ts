import { describe, expect, it } from "bun:test";
import { isOriginAllowed } from "./ws-origin.ts";

describe("isOriginAllowed", () => {
  it("allows clients that send no Origin (CLI)", () => {
    expect(isOriginAllowed(null)).toBe(true);
  });

  it("allows the browser extension and WhatsApp Web", () => {
    expect(isOriginAllowed("chrome-extension://abcdefghijklmnop")).toBe(true);
    expect(isOriginAllowed("https://web.whatsapp.com")).toBe(true);
  });

  it("rejects arbitrary web pages", () => {
    expect(isOriginAllowed("https://evil.example")).toBe(false);
    expect(isOriginAllowed("http://localhost:3000")).toBe(false);
    expect(isOriginAllowed("null")).toBe(false);
  });

  it("rejects look-alike WhatsApp origins", () => {
    expect(isOriginAllowed("https://web.whatsapp.com.evil.example")).toBe(false);
    expect(isOriginAllowed("https://evilwhatsapp.com")).toBe(false);
    expect(isOriginAllowed("http://web.whatsapp.com")).toBe(false);
  });

  it("honours the configured extra origins", () => {
    expect(isOriginAllowed("https://app.example", ["https://app.example"])).toBe(true);
    expect(isOriginAllowed("https://other.example", ["https://app.example"])).toBe(false);
  });
});
