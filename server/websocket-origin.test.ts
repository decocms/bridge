import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import { startWebSocketServer, stopWebSocketServer } from "./websocket.ts";

let port = 0;

beforeAll(async () => {
  const server = await startWebSocketServer(0);
  port = server!.port!;
});

afterAll(() => {
  stopWebSocketServer();
});

function open(origin?: string): Promise<"open" | "rejected"> {
  return new Promise((resolve) => {
    const ws = new WebSocket(
      `ws://127.0.0.1:${port}`,
      origin ? ({ headers: { Origin: origin } } as never) : undefined,
    );
    ws.onopen = () => {
      ws.close();
      resolve("open");
    };
    ws.onerror = () => resolve("rejected");
  });
}

describe("WebSocket handshake origin policy", () => {
  it("rejects a handshake from an arbitrary web page", async () => {
    expect(await open("https://evil.example")).toBe("rejected");
  });

  it("accepts the WhatsApp Web content script", async () => {
    expect(await open("https://web.whatsapp.com")).toBe("open");
  });

  it("accepts clients without an Origin header", async () => {
    expect(await open()).toBe("open");
  });

  it("does not serve the status page to a foreign origin", async () => {
    const res = await fetch(`http://127.0.0.1:${port}`, {
      headers: { Origin: "https://evil.example" },
    });
    expect(res.status).toBe(403);
  });
});
