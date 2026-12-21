/**
 * Origin policy for the bridge WebSocket server.
 *
 * Browsers attach an `Origin` header to every WebSocket handshake and let any
 * page open a socket to localhost, so the server must decide which origins may
 * talk to it. Non-browser clients (the CLI) send no `Origin` and are allowed;
 * they are kept off the network by binding to loopback (see `config.wsHost`).
 */

const EXTENSION_ORIGIN = /^(chrome|moz)-extension:\/\/[^/]+$/;
const WHATSAPP_ORIGIN = /^https:\/\/([a-z0-9-]+\.)*whatsapp\.com$/;

export function isOriginAllowed(origin: string | null, extraAllowed: string[] = []): boolean {
  if (origin === null) return true;
  if (EXTENSION_ORIGIN.test(origin)) return true;
  if (WHATSAPP_ORIGIN.test(origin)) return true;
  return extraAllowed.includes(origin);
}
